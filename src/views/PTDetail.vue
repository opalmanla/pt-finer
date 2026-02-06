<script>
import { ref, get, set } from 'firebase/database'
import { db } from '../firebase-config'

export default {
    data() {
        return {
            id: this.$route.params.id,
            pt: null,
            name: '',
            email: '',
            info: '',
            chosenCapabilities: [],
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
        async fetchDetail() {
            const ptRef = ref(db, 'users/' + this.id)
            const ptSnapshot = await get(ptRef)
            this.pt = ptSnapshot.val()
        },
        async sendRequest() {
            this.msg = ''
            if (this.name.length < 3) {
                this.msg += 'Please enter your name\n'
            }
            if (!/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(this.email)) {
                this.msg += 'Please enter a valid email\n'
            }
            if (this.info.length < 20) {
                this.msg += 'Please enter your info\n'
            }
            if (this.msg !== '') {
                return
            }
            try {
                const requestRef = ref(db, 'requests/' + this.id + '/' + Date.now())
                await set(requestRef, {
                    ptId: this.id,
                    name: this.name,
                    email: this.email,
                    capabilities: this.chosenCapabilities,
                    info: this.info,
                    status: 'Pending',
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                })
                this.name = ''
                this.email = ''
                this.info = ''
                this.msg = 'Request sent successfully'
            } catch (error) {
                this.msg = error.message
            }
        },
    },
    mounted() {
        this.fetchDetail()
    },
}
</script>

<template>
    <div>
        <h1 class="mb-6 text-2xl font-bold text-gray-900">PT Detail</h1>
        <div v-if="pt" class="space-y-8">
            <div class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                <div class="space-y-4">
                    <div>
                        <p class="text-sm font-medium text-gray-500">Name</p>
                        <p class="text-lg font-semibold text-gray-900">{{ pt.name }}</p>
                    </div>
                    <div>
                        <p class="text-sm font-medium text-gray-500">About</p>
                        <p class="text-gray-900">{{ pt.about }}</p>
                    </div>
                    <div>
                        <p class="text-sm font-medium text-gray-500">Capabilities</p>
                        <div class="mt-1 flex flex-wrap gap-2">
                            <span v-for="capability in pt.capabilities" :key="capability" class="rounded-full bg-indigo-50 px-3 py-1 text-sm text-indigo-700">{{ capability }}</span>
                        </div>
                    </div>
                    <div>
                        <p class="text-sm font-medium text-gray-500">Cost</p>
                        <p class="text-lg font-semibold text-gray-900">&euro;{{ pt.cost }}</p>
                    </div>
                    <div>
                        <p class="text-sm font-medium text-gray-500">Email</p>
                        <a :href="'mailto:' + pt.email" class="text-indigo-600 hover:underline">{{ pt.email }}</a>
                    </div>
                </div>
            </div>

            <div class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                <h2 class="mb-4 text-xl font-bold text-gray-900">Send Request</h2>
                <form @submit.prevent="sendRequest">
                    <div class="mb-4">
                        <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Name</label>
                        <input id="name" type="text" v-model="name" placeholder="Name" required class="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500">
                    </div>
                    <div class="mb-4">
                        <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input id="email" type="email" v-model="email" placeholder="Email" required class="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500">
                    </div>
                    <div class="mb-4">
                        <label for="capabilities" class="block text-sm font-medium text-gray-700 mb-1">Capabilities</label>
                        <div class="flex flex-wrap gap-3">
                            <span v-for="capability in pt.capabilities" :key="capability" class="inline-flex items-center gap-1.5 text-sm">
                                <input type="checkbox" :value="capability" v-model="chosenCapabilities"> {{ capability }}
                            </span>
                        </div>
                    </div>
                    <div class="mb-4">
                        <label for="info" class="block text-sm font-medium text-gray-700 mb-1">Info</label>
                        <textarea id="info" v-model="info" placeholder="Info" required rows="4" class="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"></textarea>
                    </div>
                    <button type="submit" class="w-full rounded-md bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700">Send Request</button>
                    <div v-if="msg !== ''" :class="msg === 'Request sent successfully' ? 'mt-4 rounded-md bg-green-50 p-3 text-sm text-green-700' : 'mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700'">
                        <p>{{ msg }}</p>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>
