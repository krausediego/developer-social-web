import { createIsomorphicFn } from '@tanstack/react-start'
import { getRequestHeader } from '@tanstack/react-start/server'
import axios from 'axios'
import type { AxiosRequestConfig } from 'axios'

export const API_BASE_URL =
  import.meta.env.VITE_API_URL ?? 'http://localhost:3333'

const getRequestCookie = createIsomorphicFn()
  .server(() => getRequestHeader('cookie'))
  .client(() => undefined)

export const axiosInstance = <T>(config: AxiosRequestConfig): Promise<T> => {
  const cookie = getRequestCookie()
  return axios({
    ...config,
    baseURL: API_BASE_URL,
    headers: cookie ? { ...config.headers, cookie } : config.headers,
    withCredentials: true,
  }).then(({ data }) => data)
}
