<script>
import { update, ref, get } from 'firebase/database'
import { db } from '../firebase-config'
// import {updatePassword, updateEmail} from 'firebase/auth'

export default {
    data() {
        return {
            ptProfile: null,
            msg: '',
        }
    },
    computed: {
        user() {
            return this.$store.state.user
        },
        capabilities() {
            return this.$store.state.capabilities
        }
    },
    methods: {
        async fetchProfile() {
            try {
                const ptProfileRef = ref(db, 'users/' + this.user.uid)
                const ptProfileSnapshot = await get(ptProfileRef)
                this.ptProfile = ptProfileSnapshot.val()
            } catch (error) {
                this.msg = error.message
            }
        },
        async updateProfile() {
            this.msg = ''
            if (this.ptProfile.name.length < 3) {
                this.msg += 'Please enter your name\n'
            }
            if (this.ptProfile.about.length < 20) {
                this.msg += 'Please enter your about\n'
            }
            if (this.ptProfile.capabilities.length === 0) {
                this.msg += 'Please select at least one capability\n'
            }
            if (this.ptProfile.cost <= 0) {
                this.msg += 'Please enter a valid cost\n'
            }
            if (this.msg !== '') {
                return
            }
            try {
                const ptProfileRef = ref(db, 'users/' + this.user.uid)
                await update(ptProfileRef, {
                    ...this.ptProfile,
                    updatedAt: new Date().toISOString(),
                })
                this.msg = 'Profile updated successfully'
            } catch (error) {
                this.msg = error.message
            }
        },
    },
    mounted() {
        this.fetchProfile()
    },
}
</script>

<template>
    <div class="flex items-start justify-center py-12">
        <div class="w-full max-w-lg rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
            <h1 class="mb-6 text-center text-2xl font-bold text-gray-900">Profile</h1>
            <form v-if="ptProfile" @submit.prevent="updateProfile">
                <div class="mb-4">
                    <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input id="name" type="text" v-model="ptProfile.name" placeholder="Name" class="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500">
                </div>
                <div class="mb-4">
                    <label for="about" class="block text-sm font-medium text-gray-700 mb-1">About</label>
                    <textarea id="about" v-model="ptProfile.about" placeholder="About" rows="4" class="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"></textarea>
                </div>
                <div class="mb-4">
                    <label for="capabilities" class="block text-sm font-medium text-gray-700 mb-1">Capabilities</label>
                    <div class="flex flex-wrap gap-3">
                        <span v-for="capability in capabilities" :key="capability" class="inline-flex items-center gap-1.5 text-sm">
                            <input type="checkbox" :value="capability" v-model="ptProfile.capabilities" /> {{ capability }}
                        </span>
                    </div>
                </div>
                <div class="mb-4">
                    <label for="cost" class="block text-sm font-medium text-gray-700 mb-1">Cost</label>
                    <input id="cost" type="number" v-model="ptProfile.cost" placeholder="Cost" class="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500">
                </div>
                <button type="submit" class="w-full rounded-md bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700">Update Profile</button>
                <div v-if="msg !== ''" :class="msg === 'Profile updated successfully' ? 'mt-4 rounded-md bg-green-50 p-3 text-sm text-green-700' : 'mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700'">
                    <p>{{ msg }}</p>
                </div>
            </form>
        </div>
    </div>
</template>
