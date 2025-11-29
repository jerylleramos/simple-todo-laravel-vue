<template>
    <div class="bg-white rounded-lg shadow-md p-4 mb-6">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <!-- Search -->
            <div>
                <label for="search" class="block text-sm font-medium text-gray-700 mb-1">Search</label>
                <input
                    type="text"
                    id="search"
                    v-model="searchQuery"
                    @input="updateSearch"
                    placeholder="Search todos..."
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
            </div>

            <!-- Status Filter -->
            <div>
                <label for="status" class="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                    id="status"
                    :value="todoStore.filters.status || ''"
                    @change="updateStatus"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                    <option value="">All Todos</option>
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                </select>
            </div>

            <!-- Category Filter -->
            <div>
                <label for="category" class="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                    id="category"
                    :value="todoStore.filters.category_id || ''"
                    @change="updateCategory"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                    <option value="">All Categories</option>
                    <option v-for="category in todoStore.categories" :key="category.id" :value="category.id">
                        {{ category.name }}
                    </option>
                </select>
            </div>

            <!-- Sort -->
            <div>
                <label for="sort" class="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
                <select
                    id="sort"
                    :value="todoStore.filters.sort"
                    @change="updateSort"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                    <option value="latest">Latest</option>
                    <option value="due_date">Due Date</option>
                </select>
            </div>
        </div>

        <div class="mt-4 flex space-x-2">
            <button
                @click="clearFilters"
                class="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
            >
                Clear Filters
            </button>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useTodoStore } from '../stores/todos';

const todoStore = useTodoStore();
const searchQuery = ref(todoStore.filters.search);

const updateSearch = () => {
    todoStore.updateFilter('search', searchQuery.value);
};

const updateStatus = (event) => {
    todoStore.updateFilter('status', event.target.value || null);
};

const updateCategory = (event) => {
    todoStore.updateFilter('category_id', event.target.value ? parseInt(event.target.value) : null);
};

const updateSort = (event) => {
    todoStore.updateFilter('sort', event.target.value);
};

const clearFilters = () => {
    searchQuery.value = '';
    todoStore.clearFilters();
};
</script>
