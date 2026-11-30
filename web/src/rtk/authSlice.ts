import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface Session {
  token: string
  user: { name: string; email: string }
}

export interface AuthState {
  token: string | null
  name: string | null
}

// Restore the login after a page refresh.
const initialState: AuthState = {
  token: localStorage.getItem('token'),
  name: localStorage.getItem('name'),
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loggedIn: (state, action: PayloadAction<Session>) => {
      state.token = action.payload.token
      state.name = action.payload.user.name
    },
    loggedOut: (state) => {
      state.token = null
      state.name = null
    },
  },
  selectors: {
    selectToken: (state) => state.token,
    selectName: (state) => state.name,
  },
})

export const { loggedIn, loggedOut } = authSlice.actions
export const { selectToken, selectName } = authSlice.selectors
export default authSlice.reducer
