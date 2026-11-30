import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// One base API. Endpoints are added to it later with injectEndpoints.
export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Reading'],
  endpoints: () => ({}),
})
