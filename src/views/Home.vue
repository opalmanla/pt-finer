<script>
import { ref, get } from 'firebase/database'
import { db } from '../firebase-config'

export default {
  data() {
    return {
      pts: [],
      search: '',
      orderBy: 'name',
      chosenCapabilities: [],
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
    capabilities() {
      return this.$store.state.capabilities
    },
    filteredPTs() {
      const searchLower = this.search.toLowerCase()
      return this.pts
        .filter((pt) => {
          const nameMatch = pt.name.toLowerCase().includes(searchLower)
          const aboutMatch = pt.about.toLowerCase().includes(searchLower)
          if (!nameMatch && !aboutMatch) return false
          if (this.chosenCapabilities.length > 0) {
            const hasAllCapabilities = this.chosenCapabilities.every((req) =>
              pt.capabilities.includes(req),
            )
            if (!hasAllCapabilities) return false
          }
          return true
        })
        .sort((a, b) => {
          if (this.orderBy === 'name') {
            return (a.name || '').localeCompare(b.name || '')
          } else if (this.orderBy === 'cost') {
            return (Number(a.cost) || 0) - (Number(b.cost) || 0)
          } else if (this.orderBy === 'costdesc') {
            return (Number(b.cost) || 0) - (Number(a.cost) || 0)
          }
          return 0
        })
        .slice(0, 10)
    },
  },
  methods: {
    async fetchPT() {
      this.isLoading = true
      try {
        const ptsRef = ref(db, 'users')
        const snapshot = await get(ptsRef)
        const data = snapshot.val()
        if (data) {
          this.pts = Object.keys(data).map((key) => ({
            uid: key,
            ...data[key],
          }))
        } else {
          this.pts = []
        }
      } catch (error) {
        console.error('Error fetching PTs:', error)
      } finally {
        this.isLoading = false
      }
    },
  },
  mounted() {
    this.fetchPT()
  },
}
</script>

<template>
  <div>
    <div class="mb-8 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center">
        <input
          type="text"
          v-model="search"
          placeholder="Search"
          class="rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 sm:max-w-xs"
        />
        <select
          v-model="orderBy"
          class="rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        >
          <option value="name" selected>Name</option>
          <option value="cost">Cost</option>
          <option value="costdesc">Cost (Descending)</option>
        </select>
      </div>
      <div class="mt-3 flex flex-wrap gap-3">
        <span
          v-for="capability in capabilities"
          :key="capability"
          class="inline-flex items-center gap-1.5 text-sm"
        >
          <input type="checkbox" :value="capability" v-model="chosenCapabilities" /> {{ capability }}
        </span>
      </div>
    </div>

    <div v-if="isLoading" class="rounded-lg border border-gray-200 bg-white p-6 text-center shadow-sm">
      <p class="text-gray-500">Loading...</p>
    </div>
    <div v-else-if="filteredPTs.length > 0" class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="filteredPT in filteredPTs"
        :key="filteredPT.uid"
        class="flex flex-col justify-between rounded-lg border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md"
      >
        <div>
          <h2 class="text-lg font-semibold text-gray-900">{{ filteredPT.name }}</h2>
          <p class="mt-1 text-sm text-gray-500">{{ filteredPT.capabilities?.join(', ').substring(0, 15) + '...' }}</p>
          <p class="mt-1 font-medium text-gray-900">&euro;{{ filteredPT.cost }}</p>
        </div>
        <router-link
          :to="{ name: 'pt-detail', params: { id: filteredPT.uid } }"
          class="mt-4 inline-block rounded-md bg-indigo-600 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-indigo-700"
        >
          View Details
        </router-link>
      </div>
    </div>
    <div v-else class="rounded-lg border border-gray-200 bg-white p-6 text-center shadow-sm">
      <p class="text-gray-500">No Personal Trainers found</p>
    </div>
  </div>
</template>
