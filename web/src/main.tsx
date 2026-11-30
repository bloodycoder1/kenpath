import { StrictMode } from 'react'
import App from './App.tsx'
import ThemeProvider from './contextapi/ThemeProvider.tsx'
import './index.css'
import { store } from './rtk/store.ts'
import { Provider } from 'react-redux'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </Provider>
  </StrictMode>,
)
