import type { Session } from '../rtk/authSlice'
import { apiSlice } from './apiSlice'

export interface Credentials {
  name: string
  email: string
  password: string
}

const authApi = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<Session, Credentials>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
    }),
    register: build.mutation<{ message: string }, Credentials>({
      query: (body) => ({ url: '/auth/register', method: 'POST', body }),
    }),
  }),
})

export const { useLoginMutation, useRegisterMutation } = authApi
