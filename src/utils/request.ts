import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from "axios";
import { ElNotification } from "element-plus";
import { getToken, clearAll } from "./auth";
import router from "@/router";

const WHITE_LIST = ['/login']

let isRedirecting = false

const service: AxiosInstance = axios.create({
    baseURL: 'https://www.vertex.com',
    timeout: 5000
})

service.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const url = config.url || ''
        const isWhiteListed = WHITE_LIST.some(item => url.includes(item))

        if (!isWhiteListed) {
            const token = getToken()
            if (token) {
                config.headers.Authorization = `Bearer ${token}`
            }
        }

        return config
    },
    (error) => {
        ElNotification.error({
            title: '请求失败',
            message: error.message
        })
        return Promise.reject(error)
    }
)

service.interceptors.response.use(
    (response: AxiosResponse) => {
        const res = response.data

        if (res.code === 200) {
            return res.data
        } else {
            ElNotification.error({
                title: '请求错误',
                message: res.message || '未知错误'
            })
            return Promise.reject(new Error(res.message || '未知错误'))
        }
    },
    (error) => {
        if (error.response) {
            const { status } = error.response

            if (status === 401) {
                if (!isRedirecting) {
                    isRedirecting = true
                    clearAll()
                    ElNotification.error({
                        title: '登录已过期',
                        message: '请重新登录'
                    })
                    router.push('/login')
                }
            } else {
                ElNotification.error({
                    title: '响应错误',
                    message: error.response.data?.message || error.message
                })
            }
        } else {
            ElNotification.error({
                title: '网络错误',
                message: '网络连接失败，请检查网络'
            })
        }

        return Promise.reject(error)
    }
)

export default service
