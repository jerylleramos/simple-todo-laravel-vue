<template>
    <Layout>
        <div class="max-w-6xl mx-auto">
            <div class="flex justify-between items-center mb-8">
                <h2 class="text-3xl font-bold text-gray-800">My Todos</h2>
                <button
                    v-if = "!editingTodo"
                    @click="showNewTodoForm = !showNewTodoForm"
                    class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                    {{ showNewTodoForm ? '✕ Close' : '+ Add Todo' }}
                </button>
            </div>

            <!-- New Todo Form -->
            <div v-if="showNewTodoForm" class="mb-8">
                <TodoForm @submitted="handleTodoSubmitted" @cancel="showNewTodoForm = false" />
            </div>

            <!-- Edit Todo Form -->
            <div v-if="editingTodo" class="mb-8">
                <TodoForm :initialData="editingTodo" @submitted="handleTodoSubmitted" @cancel="editingTodo = null" />
            </div>

            <!-- Filter Bar -->
            <div v-if="!showNewTodoForm && !editingTodo">
                <FilterBar />
                <!-- Todo List -->
                <div v-if="todoStore.loading && todoStore.todos.length === 0" class="text-center py-12">
                    <p class="text-gray-500">Loading todos...</p>
                </div>
                <TodoList @edit="editingTodo = $event" />
            </div>
        </div>
    </Layout>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import FilterBar from '../Components/FilterBar.vue';
import Layout from '../Components/Layout.vue';
import TodoForm from '../Components/TodoForm.vue';
import TodoList from '../Components/TodoList.vue';
import { useAuthStore } from '../stores/auth';
import { useTodoStore } from '../stores/todos';

const todoStore = useTodoStore();
const authStore = useAuthStore();

const showNewTodoForm = ref(false);
const editingTodo = ref(null);

const handleTodoSubmitted = () => {
    showNewTodoForm.value = false;
    editingTodo.value = null;
    todoStore.fetchTodos();
};

onMounted(async () => {
    if (!authStore.isAuthenticated) {
        authStore.initializeAuth();
    }
    await todoStore.fetchCategories();
    await todoStore.fetchTodos();
});
</script>
