<template>
    <div class="bg-white rounded-lg shadow-md p-6">
        <h2 class="text-2xl font-bold mb-6 text-gray-800">{{ isEditing ? 'Edit Todo' : 'Add New Todo' }}</h2>

        <form @submit.prevent="handleSubmit" class="space-y-4">
            <div>
                <label for="title" class="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                <input
                    v-model="form.title"
                    type="text"
                    id="title"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter todo title"
                    required
                />
            </div>

            <div>
                <label for="description" class="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                    v-model="form.description"
                    id="description"
                    rows="3"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter todo description"
                ></textarea>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label for="dueDate" class="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                    <input
                        v-model="form.due_date"
                        type="datetime-local"
                        id="dueDate"
                        :min="minDueDate"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>

                <div>
                    <label for="category" class="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <select
                        v-model.number="form.category_id"
                        id="category"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="">Select a category</option>
                        <option v-for="category in todoStore.categories" :key="category.id" :value="category.id">
                            {{ category.name }}
                        </option>
                    </select>
                </div>
            </div>

            <div class="flex space-x-3">
                <button
                    type="submit"
                    :disabled="todoStore.loading"
                    class="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:opacity-50"
                >
                    {{ isEditing ? 'Update Todo' : 'Add Todo' }}
                </button>
                <button
                    v-if="isEditing"
                    type="button"
                    @click="$emit('cancel')"
                    class="px-6 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition"
                >
                    Cancel
                </button>
            </div>

            <div v-if="todoStore.error" class="text-red-500 text-sm">{{ todoStore.error }}</div>
        </form>
    </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { useTodoStore } from '../stores/todos';

const todoStore = useTodoStore();

const props = defineProps({
    initialData: {
        type: Object,
        default: null,
    },
});

const emit = defineEmits(['submitted', 'cancel']);

const form = ref({
    title: '',
    description: '',
    due_date: '',
    category_id: null,
});

const isEditing = computed(() => !!props.initialData);

watch(
    () => props.initialData,
    (newData) => {
        if (newData) {
            form.value = {
                title: newData.title,
                description: newData.description || '',
                due_date: newData.due_date ? newData.due_date.slice(0, 16) : '',
                category_id: newData.category_id || null,
            };
        } else {
            form.value = {
                title: '',
                description: '',
                due_date: '',
                category_id: null,
            };
        }
    },
    { immediate: true }
);

const handleSubmit = async () => {
    try {
        if (isEditing.value) {
            await todoStore.updateTodo(props.initialData.id, form.value);
        } else {
            await todoStore.createTodo(
                form.value.title,
                form.value.description,
                form.value.due_date,
                form.value.category_id
            );
            form.value = {
                title: '',
                description: '',
                due_date: '',
                category_id: null,
            };
        }
        emit('submitted');
    } catch (err) {
        console.error('Form submission error:', err);
    }
};

const getMinDateTimeString = () => {
    const now = new Date();
    const pad = (num) => String(num).padStart(2, '0');

    // Manually extract local date components
    const year = now.getFullYear();
    const month = pad(now.getMonth() + 1); // getMonth() is 0-indexed
    const day = pad(now.getDate());
    const hour = pad(now.getHours());
    const minute = pad(now.getMinutes());

    return `${year}-${month}-${day}T${hour}:${minute}`;
};

const minDueDate = computed(() => {
    return getMinDateTimeString();
});
</script>
