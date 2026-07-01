import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { loginApi } from '@/api/user'
import {
  getToken,
  setToken,
  getUserInfo,
  setUserInfo,
  getMenu,
  setMenu,
  clearAll
} from '@/utils/auth'
import router from '@/router'

interface UserInfo {
  username: string
  roles: string[]
  [key: string]: any
}

interface LoginData {
  username: string
  password: string
}

interface LoginResponse {
  token: string
  user: UserInfo
  menuList: any[]
}

const useUserStore = defineStore('user', () => {
  const token = ref<string>(getToken() || '')
  const userInfo = ref<UserInfo | null>(getUserInfo())
  const menuList = ref<any[]>(getMenu())

  const username = computed(() => userInfo.value?.username || '')
  const roles = computed(() => userInfo.value?.roles || [])
  const isLoggedIn = computed(() => !!token.value)

  const login = async (loginForm: LoginData): Promise<void> => {
    const res = await loginApi(loginForm) as LoginResponse
    const { token: newToken, user, menuList: newMenuList } = res

    token.value = newToken
    userInfo.value = user
    menuList.value = newMenuList

    setToken(newToken)
    setUserInfo(user)
    setMenu(newMenuList)
  }

  const logout = (): void => {
    clearAll()
    token.value = ''
    userInfo.value = null
    menuList.value = []
    router.push('/login')
  }

  return {
    token,
    userInfo,
    menuList,
    username,
    roles,
    isLoggedIn,
    login,
    logout
  }
})

export default useUserStore
