import type { Router } from 'vue-router'
import { isLogin } from '@/utils/auth'

const whiteList = ['/login']

const createGuard = (router: Router): void => {
    router.beforeEach((to, from, next) => {
        if (isLogin()) {
            if (to.path === '/login') {
                next('/')
            } else {
                next()
            }
        } else {
            if (whiteList.includes(to.path)) {
                next()
            } else {
                next('/login')
            }
        }
    })
}

export default createGuard
