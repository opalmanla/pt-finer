<script>
export default {
    data() {
        return {
            email: '',
            password: '',
            name: '',
            about: '',
            chosenCapabilities: [],
            cost: '',
            msg: '',
        }
    },
    computed: {
        capabilities() {
            return this.$store.state.capabilities
        },
    },
    methods: {
        async signup() {
            this.msg = '';
            if (!/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(this.email)) {
                this.msg += 'Please enter a valid email\n';
            }
            if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\^$*.\[\]{}()?"!@#%&\/\\,><':;|_~])[A-Za-z\d\^$*.\[\]{}()?"!@#%&\/\\,><':;|_~]{6,30}$/.test(this.password)) {
                this.msg += 'Please enter a valid password\n';
            }
            if (this.name.length < 3) {
                this.msg += 'Please enter your name\n';
            }
            if (this.about.length < 20) {
                this.msg += 'Please enter your about\n';
            }
            if (this.capabilities.length === 0) {
                this.msg += 'Please select at least one capability\n';
            }
            if (this.cost === '') {
                this.msg += 'Please enter your cost\n';
            }
            if (this.msg !== '') {
                return;
            }
            try {
                await this.$store.dispatch('signup', {
                    credentials: {
                        email: this.email,
                        password: this.password,
                    },
                    newUser: {
                        name: this.name,
                        about: this.about,
                        role: 'pt',
                        email: this.email,
                        capabilities: this.chosenCapabilities,
                        cost: this.cost,
                    }
                })
            } catch (error) {
                this.msg = error.message
            }
        },
    },
}
</script>

<template>
    <div class="flex items-start justify-center py-12">
        <div class="w-full max-w-lg rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
            <h2 class="mb-6 text-center text-2xl font-bold text-gray-900">Signup</h2>
            <form @submit.prevent="signup">
                <div class="mb-4">
                    <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input id="name" type="text" v-model="name" placeholder="Name" class="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" required>
                </div>
                <div class="mb-4">
                    <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input id="email" type="email" v-model="email" placeholder="Email" class="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" required>
                </div>
                <div class="mb-4">
                    <label for="password" class="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <input id="password" type="password" v-model="password" placeholder="Password" class="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" required>
                </div>
                <div class="mb-4">
                    <label for="about" class="block text-sm font-medium text-gray-700 mb-1">About</label>
                    <textarea id="about" v-model="about" placeholder="About" rows="4" class="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" required></textarea>
                </div>
                <div class="mb-4">
                    <label for="capabilities" class="block text-sm font-medium text-gray-700 mb-1">Capabilities</label>
                    <div class="flex flex-wrap gap-3">
                        <span v-for="capability in capabilities" :key="capability" class="inline-flex items-center gap-1.5 text-sm">
                            <input type="checkbox" :value="capability" v-model="chosenCapabilities" /> {{ capability }}
                        </span>
                    </div>
                </div>
                <div class="mb-4">
                    <label for="cost" class="block text-sm font-medium text-gray-700 mb-1">Cost</label>
                    <input id="cost" type="number" v-model="cost" placeholder="Cost" class="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500">
                </div>
                <button type="submit" class="w-full rounded-md bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700">Signup</button>
                <div v-if="msg !== ''" class="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">
                    <p>{{ msg }}</p>
                </div>
            </form>
        </div>
    </div>
</template>
