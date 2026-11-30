import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react'
import { loggedOut, type AuthState } from '../rtk/authSlice'

const getToken = (state: unknown) => (state as { auth: AuthState }).auth.token

const rawBaseQuery = fetchBaseQuery({
  baseUrl: '/api',
  prepareHeaders: (headers, { getState }) => {
    const token = getToken(getState())
    if (token) headers.set('Authorization', `Bearer ${token}`)
    return headers
  },
})

// An expired session Will sends the user back to the login route.
const baseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions,
) => {
  const hadToken = Boolean(getToken(api.getState()))
  const result = await rawBaseQuery(args, api, extraOptions)
  if (result.error?.status === 401 && hadToken) api.dispatch(loggedOut())
  return result
}

// One base API. Endpoints are added to it with injectEndpoints.
export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery,
  tagTypes: ['Reading'],
  endpoints: () => ({}),
})
