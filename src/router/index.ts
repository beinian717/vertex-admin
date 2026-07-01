import {createRouter,createWebHashHistory} from 'vue-router'
import routes from './basicRoute'
import createGuard from './guard'

const router=createRouter({
    history:createWebHashHistory(),
    routes
})

createGuard(router)

export default router
