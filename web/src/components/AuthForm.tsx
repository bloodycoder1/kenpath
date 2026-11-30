import { useState, type ChangeEvent, type SubmitEvent } from 'react'
import { useLoginMutation, useRegisterMutation } from '../api/authApi'
import { getErrorMessage } from '../api/getErrorMessage'
import { loggedIn } from '../rtk/authSlice'
import { useAppDispatch } from '../rtk/hooks'

export default function AuthForm() {
  const dispatch = useAppDispatch()
  const [login, loginState] = useLoginMutation()
  const [register, registerState] = useRegisterMutation()
  const [isRegister, setIsRegister] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [message, setMessage] = useState('')

  const busy = loginState.isLoading || registerState.isLoading
  const error = loginState.error ?? registerState.error

  const change = (e: ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  function resetMessages() {
    setMessage('')
    loginState.reset()
    registerState.reset()
  }

  async function submit(e: SubmitEvent) {
    e.preventDefault()
    resetMessages()
    try {
      if (isRegister) {
        const data = await register(form).unwrap()
        setMessage(data.message)
        setIsRegister(false)
      } else {
        dispatch(loggedIn(await login(form).unwrap()))
      }
    } catch {
      // The error is already available from the mutation state.
    }
  }

  function switchMode() {
    setIsRegister(!isRegister)
    resetMessages()
  }

  return (
    <form className="card mx-auto max-w-sm" onSubmit={submit} noValidate>
      <h2 className="mb-3 text-xl font-semibold">{isRegister ? 'Sign up' : 'Log in'}</h2>
      {message && <p className="alert-success">{message}</p>}
      {error && (
        <p className="alert-error" role="alert">
          {getErrorMessage(error)}
        </p>
      )}
      {isRegister && (
        <label className="field">
          Name
          <input className="input" name="name" value={form.name} onChange={change} />
        </label>
      )}
      <label className="field">
        Email
        <input className="input" name="email" type="email" value={form.email} onChange={change} />
      </label>
      <label className="field">
        Password
        <input className="input" name="password" type="password" value={form.password} onChange={change} />
      </label>
      <button className="btn btn-primary" disabled={busy}>
        {isRegister ? 'Create account' : 'Log in'}
      </button>
      <button
        type="button"
        className="mt-3 block cursor-pointer text-teal-700 dark:text-teal-400"
        onClick={switchMode}
      >
        {isRegister ? 'Already have an account? Log in' : 'New here? Sign up'}
      </button>
    </form>
  )
}
