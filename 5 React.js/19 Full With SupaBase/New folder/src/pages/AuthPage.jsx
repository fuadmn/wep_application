import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function AuthPage({ mode }) {
  const isSignup = mode === 'signup'
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    if (isSignup && data.get('password') !== data.get('confirmPassword')) {
      setError('Those passwords don’t match. Please try again.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  return (
    <main className="min-h-[calc(100vh-72px)] bg-[#eeede7] px-5 py-10 sm:px-8 sm:py-16">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-2xl bg-white shadow-sm md:grid-cols-[0.9fr_1.1fr]">
        <aside className="relative hidden min-h-[600px] overflow-hidden bg-ink p-10 text-white md:flex md:flex-col md:justify-between">
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(180deg,rgba(24,34,31,.1),#18221f),url('https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85')", backgroundPosition: 'center', backgroundSize: 'cover' }} />
          <Link to="/" className="brand-mark relative text-white"><span className="brand-icon brand-icon-light">d.</span><span className="text-[15px] font-bold tracking-[-0.05em]">THE DAILY SIGNAL</span></Link>
          <div className="relative">
            <span className="font-display text-7xl leading-none text-accent">“</span>
            <blockquote className="mt-2 font-display text-[30px] leading-tight">Stay curious.<br />Stay connected<br />to what matters.</blockquote>
            <p className="mt-5 text-xs text-white/65">Independent journalism for an interesting world.</p>
          </div>
          <p className="relative text-[10px] uppercase tracking-[0.16em] text-white/50">Good stories make a difference.</p>
        </aside>
        <section className="px-6 py-8 sm:px-12 sm:py-12">
          <Link to="/" className="inline-flex items-center gap-2 text-xs font-semibold text-muted transition hover:text-ink"><ArrowLeft size={14} /> Back to home</Link>
          <div className="mx-auto mt-9 max-w-sm">
            <p className="eyebrow">{isSignup ? 'Your next chapter starts here' : 'Welcome back'}</p>
            <h1 className="mt-2 font-display text-4xl tracking-tight">{isSignup ? 'Join the conversation.' : 'Good to see you.'}</h1>
            <p className="mt-2 text-sm leading-6 text-muted">{isSignup ? 'Create your free account and make room for more perspective.' : 'Sign in to pick up where you left off.'}</p>
            {submitted ? (
              <div className="mt-8 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-900">
                <div className="flex items-center gap-2 font-semibold"><Check size={18} /> Form validation complete</div>
                <p className="mt-1.5 text-xs leading-5 text-emerald-800">This is a frontend demo. Connect an authentication provider to {isSignup ? 'create accounts' : 'sign in'}.</p>
              </div>
            ) : (
              <>
                <button type="button" onClick={() => setError('Google sign-in is not connected yet. Use your email to continue.')} className="mt-7 flex w-full items-center justify-center gap-3 rounded-lg border border-line py-3 text-sm font-semibold text-ink transition hover:bg-paper">
                  <span className="font-bold text-base text-[#4285f4]">G</span> Continue with Google
                </button>
                <div className="my-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-wider text-muted"><span className="h-px flex-1 bg-line" /> or with email <span className="h-px flex-1 bg-line" /></div>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  {isSignup && <label className="form-label">Your name<input className="form-input" type="text" name="name" autoComplete="name" placeholder="Alex Morgan" required /></label>}
                  <label className="form-label">Email address<input className="form-input" type="email" name="email" autoComplete="email" placeholder="you@example.com" required /></label>
                  <label className="form-label">Password<input className="form-input" type="password" name="password" autoComplete={isSignup ? 'new-password' : 'current-password'} placeholder={isSignup ? 'At least 8 characters' : 'Enter your password'} minLength={8} required /></label>
                  {isSignup && <label className="form-label">Confirm password<input className="form-input" type="password" name="confirmPassword" autoComplete="new-password" placeholder="Type your password again" minLength={8} required /></label>}
                  {!isSignup && <div className="flex justify-end"><button type="button" onClick={() => setError('Password reset is not connected yet. Please contact support.')} className="text-xs font-medium text-muted hover:text-accent">Forgot password?</button></div>}
                  {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs leading-5 text-red-700">{error}</p>}
                  {isSignup && <label className="flex items-start gap-2 text-[11px] leading-5 text-muted"><input required type="checkbox" className="mt-1 accent-accent" /> I agree to the Terms of Service and Privacy Policy.</label>}
                  <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-ink py-3.5 text-sm font-semibold text-white transition hover:bg-accent">{isSignup ? 'Create my account' : 'Sign in'} <ArrowRight size={16} /></button>
                </form>
                <p className="mt-6 text-center text-xs text-muted">{isSignup ? 'Already a member?' : 'New to The Daily Signal?'} <Link to={isSignup ? '/login' : '/signup'} className="font-semibold text-ink hover:text-accent">{isSignup ? 'Log in' : 'Create a free account'}</Link></p>
              </>
            )}
          </div>
        </section>
      </div>
      <p className="mt-5 text-center text-[10px] text-muted">By continuing, you agree to our Terms of Service and Privacy Policy.</p>
    </main>
  )
}
