import { apiSlice } from './apiSlice'
import type { Reading, ReadingInput, ReportData } from './types'

// "Reading" tags make the list and reports reload after every change.
const readingsApi = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getReadings: build.query<Reading[], void>({
      query: () => '/readings',
      providesTags: ['Reading'],
    }),
    getReports: build.query<ReportData, string>({
      query: (date) => ({ url: '/reports', params: { date } }),
      providesTags: ['Reading'],
    }),
    addReading: build.mutation<unknown, ReadingInput>({
      query: (body) => ({ url: '/readings', method: 'POST', body }),
      invalidatesTags: ['Reading'],
    }),
    updateReading: build.mutation<unknown, ReadingInput & { id: number }>({
      query: ({ id, ...body }) => ({ url: `/readings/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Reading'],
    }),
    deleteReading: build.mutation<unknown, number>({
      query: (id) => ({ url: `/readings/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Reading'],
    }),
  }),
})

export const {
  useGetReadingsQuery,
  useGetReportsQuery,
  useAddReadingMutation,
  useUpdateReadingMutation,
  useDeleteReadingMutation,
} = readingsApi
