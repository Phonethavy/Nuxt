<template>
    <NavBav />
    <div class="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4">
        <div class="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-2xl">

            <div class="text-center">
                <h2 class="mt-2 text-2xl font-extrabold text-gray-900">
                    เข้าสู่ระบบ หรือ ลงทะเบียน
                </h2>
                <p class="mt-1 text-sm text-gray-600">
                    สู่โลกแห่งการซื้อ-ขายรถที่โปร่งใสและเป็นมิตรกับคุณ
                </p>
            </div>

            <div class="flex border-b border-gray-200 mb-6">
                <button @click="currentMode = 'login'" :class="[
                    'w-1/2 py-3 text-lg font-semibold transition duration-300',
                    currentMode === 'login'
                        ? 'text-red-600 border-b-4 border-red-600'
                        : 'text-gray-500 hover:text-gray-700'
                ]">
                    เข้าสู่ระบบ
                </button>
                <button @click="currentMode = 'register'" :class="[
                    'w-1/2 py-3 text-lg font-semibold transition duration-300',
                    currentMode === 'register'
                        ? 'text-red-600 border-b-4 border-red-600'
                        : 'text-gray-500 hover:text-gray-700'
                ]">
                    ลงทะเบียน
                </button>
            </div>

            <form v-if="currentMode === 'login'" class="space-y-6" @submit.prevent="handleLogin">

                <InputGroup label="อีเมล" type="email" placeholder="you@example.com" v-model="loginForm.email"
                    required />

                <InputGroup label="รหัสผ่าน" type="password" placeholder="••••••••" v-model="loginForm.password"
                    required />

                <div class="flex items-center justify-between">
                    <div class="flex items-center">
                        <input id="remember-me" name="remember-me" type="checkbox"
                            class="h-4 w-4 text-red-600 border-gray-300 rounded focus:ring-red-500">
                        <label for="remember-me" class="ml-2 block text-sm text-gray-900">
                            จำฉันไว้
                        </label>
                    </div>
                    <div class="text-sm">
                        <a href="#" class="font-medium text-red-600 hover:text-red-500">
                            ลืมรหัสผ่าน?
                        </a>
                    </div>
                </div>

                <button type="submit"
                    class="w-full py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition shadow-lg">
                    เข้าสู่ระบบ
                </button>

                <div class="relative">
                    <div class="absolute inset-0 flex items-center">
                        <div class="w-full border-t border-gray-300"></div>
                    </div>
                    <div class="relative flex justify-center text-sm"><span
                            class="px-2 bg-white text-gray-500">หรือ</span></div>
                </div>

                <button
                    class="w-full py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition">
                    เข้าสู่ระบบด้วย Facebook
                </button>
            </form>

            <form v-if="currentMode === 'register'" class="space-y-6" @submit.prevent="handleRegister">

                <InputGroup label="ชื่อ-นามสกุล" type="text" placeholder="ชื่อจริง นามสกุล" v-model="registerForm.name"
                    required />
                <InputGroup label="อีเมล" type="email" placeholder="you@example.com" v-model="registerForm.email"
                    required />
                <InputGroup label="เบอร์โทรศัพท์" type="tel" placeholder="0XX-XXX-XXXX" v-model="registerForm.phone"
                    required />
                <InputGroup label="รหัสผ่าน" type="password" placeholder="••••••••" v-model="registerForm.password"
                    required />

                <div class="flex items-start">
                    <div class="flex items-center h-5">
                        <input id="agree-terms" name="agree-terms" type="checkbox"
                            class="focus:ring-red-500 h-4 w-4 text-red-600 border-gray-300 rounded" required>
                    </div>
                    <div class="ml-3 text-sm">
                        <label for="agree-terms" class="font-medium text-gray-700">ฉันยอมรับ
                            <a href="#" class="text-red-600 hover:text-red-500">ข้อกำหนดและเงื่อนไข</a>
                        </label>
                    </div>
                </div>

                <button type="submit"
                    class="w-full py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition shadow-lg">
                    ลงทะเบียน
                </button>
            </form>

        </div>
    </div>
    <AppFooter />
</template>

<script setup>
import { ref, reactive } from 'vue';
import InputGroup from '~/components/InputGroup.vue'; // ต้อง Import เมื่อสร้างไฟล์แยก
import NavBav from '~/components/index/NavBav.vue';
import AppFooter from '~/components/AppFooter.vue';

definePageMeta({
    layout: 'default'
});

const currentMode = ref('login');

const loginForm = reactive({
    email: '',
    password: '',
});

const registerForm = reactive({
    name: '',
    email: '',
    phone: '',
    password: '',
});

const handleLogin = () => {
    console.log('Login attempt:', loginForm);
    alert(`Attempting login for: ${loginForm.email}`);
};

const handleRegister = () => {
    console.log('Register attempt:', registerForm);
    alert(`Attempting register for: ${registerForm.email}`);
};
</script>