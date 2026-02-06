<script>
import { ref, get } from 'firebase/database'
import { db } from '../firebase-config'

export default {
  data() {
    return {
      requests: [],
      isLoading: true,
    }
  },
  computed: {
    user() {
      return this.$store.state.user
    },
    isAuthenticated() {
      return this.$store.getters.isAuthenticated
    },
    pendingRequests() {
      return this.requests.filter((request) => request.status === 'Pending')
    },
  },
  methods: {
    async fetchRequests() {
      try {
        const requestsRef = ref(db, 'requests/' + this.user.uid)
        const requestsSnapshot = await get(requestsRef)
        const data = requestsSnapshot.val()
        if (data) {
          this.requests = Object.keys(data).map((key) => ({
            id: key,
            ...data[key],
          }))
        }
      } catch (error) {
        console.error('Error fetching requests:', error)
      } finally {
        this.isLoading = false
      }
    },
  },
  mounted() {
    this.fetchRequests()
  },
}
</script>

<template>
  <div>
    <div class="mb-6 flex items-center gap-3">
      <h1 class="text-2xl font-bold text-gray-900">Requests Inbox</h1>
      <span class="rounded-full bg-indigo-100 px-2.5 py-0.5 text-sm font-medium text-indigo-800">{{ pendingRequests.length }}</span>
      <router-link :to="{ name: 'requests-history' }" class="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">History</router-link>
    </div>
    <div v-if="isLoading" class="rounded-lg border border-gray-200 bg-white p-6 text-center shadow-sm">
      <p class="text-gray-500">Loading...</p>
    </div>
    <div v-else-if="pendingRequests.length > 0" class="space-y-4">
      <div v-for="request in pendingRequests" :key="request.id" class="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md">
        <div>
          <p class="font-semibold text-gray-900">{{ request.name }}</p>
          <p class="truncate text-sm text-gray-500">{{ request.info.substring(0, 15) + '...' }}</p>
          <p class="text-xs text-gray-400">{{ request.createdAt }}</p>
        </div>
        <router-link :to="{ name: 'request-detail', params: { id: request.id } }" class="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">View Request</router-link>
      </div>
    </div>
    <div v-else class="rounded-lg border border-gray-200 bg-white p-6 text-center shadow-sm">
      <p class="text-gray-500">No new requests found</p>
    </div>
  </div>
</template>
