const TOKEN_KEY = 'vertex_admin_token'
const USER_INFO_KEY = 'vertex_admin_user_info'
const MENU_KEY = 'vertex_admin_menu'

const getToken = (): string | null => {
    return localStorage.getItem(TOKEN_KEY)
}

const setToken = (token: string): void => {
    localStorage.setItem(TOKEN_KEY, token)
}

const clearToken = (): void => {
    localStorage.removeItem(TOKEN_KEY)
}

const isLogin = (): boolean => {
    return !!localStorage.getItem(TOKEN_KEY)
}

const getUserInfo = (): any | null => {
    const userInfo = localStorage.getItem(USER_INFO_KEY)
    return userInfo ? JSON.parse(userInfo) : null
}

const setUserInfo = (user: any): void => {
    localStorage.setItem(USER_INFO_KEY, JSON.stringify(user))
}

const clearUserInfo = (): void => {
    localStorage.removeItem(USER_INFO_KEY)
}

const getMenu = (): any[] => {
    const menu = localStorage.getItem(MENU_KEY)
    return menu ? JSON.parse(menu) : []
}

const setMenu = (menu: any[]): void => {
    localStorage.setItem(MENU_KEY, JSON.stringify(menu))
}

const clearMenu = (): void => {
    localStorage.removeItem(MENU_KEY)
}

const clearAll = (): void => {
    clearToken()
    clearUserInfo()
    clearMenu()
}

export {
    getToken,
    setToken,
    clearToken,
    isLogin,
    getUserInfo,
    setUserInfo,
    clearUserInfo,
    getMenu,
    setMenu,
    clearMenu,
    clearAll
}
