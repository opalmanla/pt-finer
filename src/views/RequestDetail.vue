<script>
import { ref, get, update } from 'firebase/database'
import { db } from '../firebase-config'

export default {
    data() {
        return {
            id: this.$route.params.id,
            request: null,
            msg: '',
        }
    },
    computed: {
        user() {
            return this.$store.state.user
        },
        isAuthenticated() {
            return this.$store.getters.isAuthenticated
        }
    },
    methods: {
        async fetchRequest() {
            try {
                const requestRef = ref(db, 'requests/' + this.user.uid + '/' + this.id)
                const requestSnapshot = await get(requestRef)
                this.request = requestSnapshot.val()
            } catch (error) {
                console.log(error)
            }
        },
        async updateRequest() {
            try {
                const requestRef = ref(db, 'requests/' + this.user.uid + '/' + this.id)
                await update(requestRef, {
                    status: this.request.status === 'Handled' ? 'Pending' : 'Handled',
                    updatedAt: new Date().toISOString(),
                })
                this.fetchRequest()
                this.msg = 'Request updated successfully'
            } catch (error) {
                this.msg = error.message
            }
        },
    },
    mounted() {
        this.fetchRequest()
    },
}
</script>

<template>
    <div>
        <h1 class="mb-6 text-2xl font-bold text-gray-900">Request Detail</h1>
        <div v-if="request">
            <div class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                <dl class="space-y-4">
                    <div>
                        <dt class="text-sm font-medium text-gray-500">Name</dt>
                        <dd class="text-gray-900">{{ request.name }}</dd>
                    </div>
                    <div>
                        <dt class="text-sm font-medium text-gray-500">Email</dt>
                        <dd><a :href="'mailto:' + request.email" class="text-indigo-600 hover:underline">{{ request.email }}</a></dd>
                    </div>
                    <div>
                        <dt class="text-sm font-medium text-gray-500">Info</dt>
                        <dd class="text-gray-900">{{ request.info }}</dd>
                    </div>
                    <div>
                        <dt class="text-sm font-medium text-gray-500">Status</dt>
                        <dd>
                            <span :class="request.status === 'Handled' ? 'rounded-full bg-green-100 px-2.5 py-0.5 text-sm font-medium text-green-800' : 'rounded-full bg-yellow-100 px-2.5 py-0.5 text-sm font-medium text-yellow-800'">{{ request.status }}</span>
                        </dd>
                    </div>
                    <div>
                        <dt class="text-sm font-medium text-gray-500">Created At</dt>
                        <dd class="text-gray-900">{{ request.createdAt }}</dd>
                    </div>
                </dl>
            </div>
            <form @submit.prevent="updateRequest" class="mt-6">
                <button type="submit" :class="request.status === 'Pending' ? 'rounded-md bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700' : 'rounded-md bg-yellow-500 px-4 py-2 font-semibold text-white hover:bg-yellow-600'">{{ request.status === 'Pending' ? 'Mark as Handled' : 'Mark as Pending' }}</button>
            </form>
            <div v-if="msg !== ''" class="mt-4 rounded-md bg-green-50 p-3 text-sm text-green-700">
                <p>{{ msg }}</p>
            </div>
        </div>
    </div>
</template>
