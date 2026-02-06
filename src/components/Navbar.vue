<script>
import { RouterLink } from 'vue-router'

export default {
    methods: {
        async logout() {
            await this.$store.dispatch('logout')
        }
    },
    computed: {
        isAuthenticated() {
            return this.$store.getters.isAuthenticated
        }
    }
}
</script>

<template>
    <ul class="flex items-center gap-1">
        <li><RouterLink :to="{ name: 'home' }" class="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-indigo-600">Home</RouterLink></li>
        <li><RouterLink v-if="!isAuthenticated" :to="{ name: 'login' }" class="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-indigo-600">Login</RouterLink></li>
        <li><RouterLink v-if="!isAuthenticated" :to="{ name: 'signup' }" class="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-indigo-600">Signup</RouterLink></li>
        <li><RouterLink v-if="isAuthenticated" :to="{ name: 'requests' }" class="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-indigo-600">Requests</RouterLink></li>
        <li><RouterLink v-if="isAuthenticated" :to="{ name: 'profile' }" class="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-indigo-600">Profile</RouterLink></li>
        <li><button v-if="isAuthenticated" @click="logout" class="rounded-md px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50">Logout</button></li>
    </ul>
</template>
