<template>
    <div class="min-h-screen bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center px-4">
        <div class="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
            <h1 class="text-3xl font-bold text-center text-gray-800 mb-8">
                <span class="text-blue-600">Todo</span> App
            </h1>

            <form @submit.prevent="handleRegister" class="space-y-4">
                <div>
                    <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                        v-model="form.name"
                        type="text"
                        id="name"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="John Doe"
                        required
                    />
                </div>

                <div>
                    <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                        v-model="form.email"
                        type="email"
                        id="email"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="your@email.com"
                        required
                    />
                </div>

                <div>
                    <label for="password" class="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <input
                        v-model="form.password"
                        type="password"
                        id="password"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="••••••••"
                        required
                    />
                    <p class="text-xs text-gray-500 mt-1">At least 8 characters</p>
                </div>

                <div>
                    <label for="passwordConfirm" class="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                    <input
                        v-model="form.passwordConfirm"
                        type="password"
                        id="passwordConfirm"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="••••••••"
                        required
                    />
                </div>

                <div v-if="authStore.error" class="text-red-500 text-sm">{{ authStore.error }}</div>

                <button
                    type="submit"
                    :disabled="authStore.loading"
                    class="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 font-semibold"
                >
                    {{ authStore.loading ? 'Registering...' : 'Register' }}
                </button>
            </form>

            <div class="mt-6 text-center">
                <p class="text-gray-600">Already have an account?</p>
                <RouterLink to="/login" class="text-blue-600 hover:text-blue-700 font-semibold">
                    Login here
                </RouterLink>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const authStore = useAuthStore();
const router = useRouter();

const form = ref({
    name: '',
    email: '',
    password: '',
    passwordConfirm: '',
});

const handleRegister = async () => {
    if (form.value.password !== form.value.passwordConfirm) {
        authStore.error = 'Passwords do not match';
        return;
    }
    const success = await authStore.register(
        form.value.name,
        form.value.email,
        form.value.password,
        form.value.passwordConfirm
    );
    if (success) {
        router.push('/todos');
    }
};
</script>
