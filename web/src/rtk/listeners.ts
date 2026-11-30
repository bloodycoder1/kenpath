import { createListenerMiddleware } from '@reduxjs/toolkit'
import { apiSlice } from '../api/apiSlice'
import { loggedIn, loggedOut } from './authSlice'

// Side effects of login and logout live here, not inside reducers.
export const listener = createListenerMiddleware()

listener.startListening({
  actionCreator: loggedIn,
  effect: (action) => {
    localStorage.setItem('token', action.payload.token)
    localStorage.setItem('name', action.payload.user.name)
  },
})

listener.startListening({
  actionCreator: loggedOut,
  effect: (_action, { dispatch }) => {
    localStorage.removeItem('token')
    localStorage.removeItem('name')
    // Clear cached data so the next user never sees it.
    dispatch(apiSlice.util.resetApiState())
  },
})
