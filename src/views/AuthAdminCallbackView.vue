<template>
  <div class="callback">

    <h1>Token: </h1>
    <p>{{token}}</p>
  </div>
</template>

<script setup>
import {onMounted, ref} from 'vue'
import { useRouter, useRoute } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const route = useRoute()
const token = ref('Getting the token...')
onMounted(async () => {
  const code = route.query.code
  const sanjupApiUrl = import.meta.env.VITE_SANJUP_URL

  if (code) {
    const data = {
      grant_type: 'authorization_code',
      client_id: import.meta.env.VITE_SANJUP_ADMIN_CLIENT_ID,
      client_secret: import.meta.env.VITE_SANJUP_ADMIN_CLIENT_SECRET,
      code: code
    }
    console.log('dddd', data)
    try {
      // ارسال کد به سرور لاراول برای دریافت توکن
      const response = await axios.post(`${sanjupApiUrl}/oauth/token`, data)

      token.value = response.data.access_token

      // ذخیره توکن در لوکال استوریج یا کوکی
      localStorage.setItem('access_token', token.value)
      localStorage.setItem('refresh_token', response.data.refresh_token)

      // هدایت به صفحه اصلی
      // router.push('/')
    } catch (error) {
      console.error('خطا در دریافت توکن:', error)
      alert('خطا در احراز هویت')
    }
  } else {
    // اگر کدی وجود نداشت، شاید کاربر لغو کرده یا خطایی رخ داده
    router.push('/')
  }
})

const getToken = () => {

}
</script>