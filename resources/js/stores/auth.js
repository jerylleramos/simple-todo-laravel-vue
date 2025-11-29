import axios from 'axios';
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

export const useAuthStore = defineStore('auth', () => {
    const user = ref(null);
    const token = ref(localStorage.getItem('token'));
    const loading = ref(false);
    const error = ref(null);

    const isAuthenticated = computed(() => !!user.value && !!token.value);

    const register = async (name, email, password, passwordConfirmation) => {
        loading.value = true;
        error.value = null;
        try {
            const response = await axios.post('/register', {
                name,
                email,
                password,
                password_confirmation: passwordConfirmation,
            });
            token.value = response.data.token;
            user.value = response.data.user;
            localStorage.setItem('token', token.value);
            axios.defaults.headers.common['Authorization'] = `Bearer ${token.value}`;
            return true;
        } catch (err) {
            error.value = err.response?.data?.message || 'Registration failed';
            return false;
        } finally {
            loading.value = false;
        }
    };

    const login = async (email, password) => {
        loading.value = true;
        error.value = null;
        try {
            const response = await axios.post('/login', { email, password });
            token.value = response.data.token;
            user.value = response.data.user;
            localStorage.setItem('token', token.value);
            axios.defaults.headers.common['Authorization'] = `Bearer ${token.value}`;
            return true;
        } catch (err) {
            error.value = err.response?.data?.message || 'Login failed';
            return false;
        } finally {
            loading.value = false;
        }
    };

    const logout = async () => {
        try {
            await axios.post('/logout');
        } catch (err) {
            console.error('Logout error:', err);
        } finally {
            user.value = null;
            token.value = null;
            localStorage.removeItem('token');
            delete axios.defaults.headers.common['Authorization'];
        }
    };

    const fetchUser = async () => {
        if (!token.value) return;
        try {
            const response = await axios.get('/user');
            user.value = response.data;
        } catch (err) {
            console.error('Fetch user error:', err);
            token.value = null;
            localStorage.removeItem('token');
        }
    };

    const initializeAuth = async () => { // ADD ASYNC HERE
        if (token.value) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token.value}`;
            // AWAIT THE FETCH USER CALL
            await fetchUser();
        }
    };

    return {
        user,
        token,
        loading,
        error,
        isAuthenticated,
        register,
        login,
        logout,
        fetchUser,
        initializeAuth,
    };
});
