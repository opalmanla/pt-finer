import { createStore } from 'vuex'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth } from '../firebase-config'
import router from '../router'
import { db } from '../firebase-config'
import { set, ref, get } from 'firebase/database'

export default createStore({
    state: {
        user: null,
        capabilities: [
        'Cardio',
        'Strength',
        'Flexibility',
        'Balance',
        'Yoga',
        'Zumba',
        'Pilates',
        'CrossFit',
        'Weightlifting',
        'Bootcamp',
      ],
    },
    mutations: {
        setUser(state, user) {
            state.user = user
        },
    },
    actions: {
        async login({ commit }, credentials) {
            try {
                await signInWithEmailAndPassword(
                    auth,
                    credentials.email,
                    credentials.password,
                )
                const userRef = ref(db, 'users/' + auth.currentUser.uid)
                const userSnapshot = await get(userRef)
                const loggedUser = userSnapshot.val()
                commit('setUser', { ...auth.currentUser, name: loggedUser.name, role: loggedUser.role })
                router.push({ name: 'home' })
            } catch (error) {
                throw error
            }
        },
        async logout({ commit }) {
            try {
                await signOut(auth)
                commit('setUser', null)
                router.push({ name: 'login' })
            } catch (error) {
                throw error
            }
        },
        async signup({ commit }, { credentials, newUser }) {
            try {
                await createUserWithEmailAndPassword(
                    auth,
                    credentials.email,
                    credentials.password,
                )
                const createdUser = await set(ref(db, 'users/' + auth.currentUser.uid), {
                    name: newUser.name,
                    about: newUser.about,
                    role: newUser.role,
                    capabilities: newUser.capabilities,
                    cost: newUser.cost,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                })
                commit('setUser', { ...auth.currentUser, name: newUser.name, role: newUser.role })
                router.push({ name: 'home' })
            } catch (error) {
                throw error
            }
        },
    },
    getters: {
        isAuthenticated: (state) => !!state.user,
    },
})