import axios from 'axios';
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

export const useTodoStore = defineStore('todos', () => {
    const todos = ref([]);
    const categories = ref([]);
    const loading = ref(false);
    const error = ref(null);
    const filters = ref({
        search: '',
        status: null,
        category_id: null,
        sort: 'latest',
    });

    const filteredTodos = computed(() => {
        return todos.value.sort((a, b) => {
            if (filters.value.sort === 'due_date') {
                const dateA = a.due_date ? new Date(a.due_date) : new Date('9999-12-31');
                const dateB = b.due_date ? new Date(b.due_date) : new Date('9999-12-31');
                return dateA - dateB;
            }
            return new Date(b.created_at) - new Date(a.created_at);
        });
    });

    const fetchTodos = async () => {
        loading.value = true;
        error.value = null;
        try {
            const params = {};
            if (filters.value.search) params.search = filters.value.search;
            if (filters.value.status) params.status = filters.value.status;
            if (filters.value.category_id) params.category_id = filters.value.category_id;
            if (filters.value.sort === 'due_date') params.sort = 'due_date';

            const response = await axios.get('/todos', { params });
            todos.value = response.data.data || response.data;
        } catch (err) {
            error.value = err.response?.data?.message || 'Failed to fetch todos';
        } finally {
            loading.value = false;
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await axios.get('/categories');
            categories.value = response.data;
        } catch (err) {
            console.error('Failed to fetch categories:', err);
        }
    };

    const createTodo = async (title, description, dueDate, categoryId) => {
        loading.value = true;
        error.value = null;
        try {
            const response = await axios.post('/todos', {
                title,
                description,
                due_date: dueDate,
                category_id: categoryId,
            });
            todos.value.push(response.data);
            return response.data;
        } catch (err) {
            error.value = err.response?.data?.message || 'Failed to create todo';
            throw err;
        } finally {
            loading.value = false;
        }
    };

    const updateTodo = async (id, updates) => {
        loading.value = true;
        error.value = null;
        try {
            const response = await axios.patch(`/todos/${id}`, updates);
            const index = todos.value.findIndex((t) => t.id === id);
            if (index !== -1) {
                todos.value[index] = response.data;
            }
            return response.data;
        } catch (err) {
            error.value = err.response?.data?.message || 'Failed to update todo';
            throw err;
        } finally {
            loading.value = false;
        }
    };

    const toggleComplete = async (id) => {
        try {
            const response = await axios.patch(`/todos/${id}/toggle`);
            const index = todos.value.findIndex((t) => t.id === id);
            if (index !== -1) {
                todos.value[index] = response.data;
            }
            return response.data;
        } catch (err) {
            error.value = err.response?.data?.message || 'Failed to toggle todo';
            throw err;
        }
    };

    const deleteTodo = async (id) => {
        loading.value = true;
        error.value = null;
        try {
            await axios.delete(`/todos/${id}`);
            todos.value = todos.value.filter((t) => t.id !== id);
        } catch (err) {
            error.value = err.response?.data?.message || 'Failed to delete todo';
            throw err;
        } finally {
            loading.value = false;
        }
    };

    const createCategory = async (name, color) => {
        try {
            const response = await axios.post('/categories', { name, color });
            categories.value.push(response.data);
            return response.data;
        } catch (err) {
            console.error('Failed to create category:', err);
            throw err;
        }
    };

    const updateFilter = (key, value) => {
        filters.value[key] = value;
        fetchTodos();
    };

    const clearFilters = () => {
        filters.value = {
            search: '',
            status: null,
            category_id: null,
            sort: 'latest',
        };
        fetchTodos();
    };

    return {
        todos,
        categories,
        loading,
        error,
        filters,
        filteredTodos,
        fetchTodos,
        fetchCategories,
        createTodo,
        updateTodo,
        toggleComplete,
        deleteTodo,
        createCategory,
        updateFilter,
        clearFilters,
    };
});
