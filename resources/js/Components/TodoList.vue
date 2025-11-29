<template>
    <div class="space-y-3">
        <div
            v-for="todo in todoStore.filteredTodos"
            :key="todo.id"
            class="bg-white rounded-lg shadow-sm p-4 flex items-start space-x-4 hover:shadow-md transition"
        >
            <!-- Checkbox -->
            <input
                type="checkbox"
                :checked="todo.completed"
                @change="toggleComplete(todo)"
                class="mt-1 w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />

            <!-- Content -->
            <div class="flex-1 min-w-0">
                <div class="flex items-center space-x-2">
                    <h3 :class="['text-lg font-semibold', todo.completed ? 'line-through text-gray-400' : 'text-gray-800']">
                        {{ todo.title }}
                    </h3>
                    <span v-if="todo.category" :style="{ backgroundColor: todo.category.color }" class="px-2 py-1 text-xs text-white rounded">
                        {{ todo.category.name }}
                    </span>
                </div>

                <p v-if="todo.description" class="text-gray-600 text-sm mt-1">{{ todo.description }}</p>

                <div class="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                    <span v-if="todo.due_date">
                        📅 {{ formatDate(todo.due_date) }}
                    </span>
                    <span>{{ formatTime(todo.created_at) }}</span>
                </div>
            </div>

            <!-- Actions -->
            <div class="flex space-x-2">
                <button
                    v-if="!todo.completed"
                    @click="editTodo(todo)"
                    class="px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded hover:bg-blue-200 transition"
                >
                    Edit
                </button>
                <button
                    @click="deleteTodo(todo)"
                    class="px-3 py-1 text-sm bg-red-100 text-red-600 rounded hover:bg-red-200 transition"
                >
                    Delete
                </button>
            </div>
        </div>

        <div v-if="todoStore.filteredTodos.length === 0" class="text-center py-12 text-gray-500">
            <p>No todos found. Create one to get started!</p>
        </div>
    </div>
</template>

<script setup>
import { useTodoStore } from '../stores/todos';

const todoStore = useTodoStore();

const emit = defineEmits(['edit']);

const toggleComplete = async (todo) => {
    await todoStore.toggleComplete(todo.id);
};

const editTodo = (todo) => {
    emit('edit', todo);
};

const deleteTodo = async (todo) => {
    if (confirm('Are you sure you want to delete this todo?')) {
        await todoStore.deleteTodo(todo.id);
    }
};

const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;

    if (diff < 60000) {
        return 'just now';
    } else if (diff < 3600000) {
        return Math.floor(diff / 60000) + 'm ago';
    } else if (diff < 86400000) {
        return Math.floor(diff / 3600000) + 'h ago';
    } else {
        return Math.floor(diff / 86400000) + 'd ago';
    }
};
</script>
