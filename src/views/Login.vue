<template>
    <div class="flex items-start justify-center py-12">
        <div class="w-full max-w-md rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
            <h2 class="mb-6 text-center text-2xl font-bold text-gray-900">Login</h2>
            <form @submit.prevent="login">
                <div class="mb-4">
                    <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input id="email" type="email" v-model="email" placeholder="Email" required class="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500">
                </div>
                <div class="mb-4">
                    <label for="password" class="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <input id="password" type="password" v-model="password" placeholder="Password" required class="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500">
                </div>
                <button type="submit" class="w-full rounded-md bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700">Login</button>
                <div v-if="msg !== ''" class="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">
                    <p>{{ msg }}</p>
                </div>
            </form>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            email: '',
            password: '',
            msg: "",
        }
    },
    methods: {
        async login() {
            this.msg = "";
            if (!/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(this.email)) {
                this.msg += "Please enter a valid email\n";
            }
            if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\^$*.\[\]{}()?"!@#%&\/\\,><':;|_~])[A-Za-z\d\^$*.\[\]{}()?"!@#%&\/\\,><':;|_~]{6,30}$/.test(this.password)) {
                this.msg += "Please enter a valid password\n";
            }
            if (this.msg !== "") {
                return;
            }
            try {
                await this.$store.dispatch('login', {
                    email: this.email,
                    password: this.password,
                });
            } catch (error) {
                this.msg = error.message
            }
        },
    },
}
</script>
