'use client'
import PageTitle from "@/components/PageTitle"
import Link from "next/link"
import { useState } from "react"
import { Eye, EyeOff, Mail, Lock, UserPlus } from "lucide-react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"

export default function Login() {
    const router = useRouter()
    const [isLogin, setIsLogin] = useState(true)
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        name: '',
        confirmPassword: ''
    })
    const [errors, setErrors] = useState({})

    const validate = () => {
        const newErrors = {}
        if (!formData.email) newErrors.email = 'Email is required'
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format'
        if (!formData.password) newErrors.password = 'Password is required'
        else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters'
        if (!isLogin) {
            if (!formData.name) newErrors.name = 'Name is required'
            if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match'
        }
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!validate()) return

        setLoading(true)
        try {
            if (isLogin) {
                // Sign in with credentials
                const result = await signIn('credentials', {
                    email: formData.email.trim().toLowerCase(),
                    password: formData.password,
                    redirect: false,
                })

                if (result?.error) {
                    setErrors({ general: result.error })
                } else {
                    router.push('/')
                }
            } else {
                // Create new user
                const response = await fetch('/api/users', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        id: `user-${Date.now()}`,
                        name: formData.name,
                        email: formData.email.trim().toLowerCase(),
                        password: formData.password,
                        image: '',
                        cart: {}
                    })
                })

                const data = await response.json()

                if (data.success) {
                    // Auto sign in after registration
                    await signIn('credentials', {
                        email: formData.email,
                        password: formData.password,
                        redirect: false,
                    })
                    router.push('/')
                } else {
                    setErrors({ general: data.error })
                }
            }
        } catch (error) {
            console.error('Auth error:', error)
            setErrors({ general: 'An error occurred. Please try again.' })
        } finally {
            setLoading(false)
        }
    }

    const handleOAuthSignIn = async (provider) => {
        setLoading(true)
        try {
            await signIn(provider, { callbackUrl: '/' })
        } catch (error) {
            console.error('OAuth error:', error)
            setErrors({ general: 'Sign in failed. Please try again.' })
            setLoading(false)
        }
    }

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value})
        if (errors[e.target.name]) setErrors({...errors, [e.target.name]: ''})
        if (errors.general) setErrors({...errors, general: ''})
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <Link href="/" className="inline-block mb-6" aria-label="Merit - Home">
                        <span className="text-3xl font-bold tracking-tight text-neutral-900">Merit</span>
                        <span className="text-brand-500">.</span>
                    </Link>
                    <PageTitle heading={isLogin ? 'Welcome Back' : 'Create Account'} text={isLogin ? 'Sign in to your account' : 'Join Merit today'} />
                </div>

                <div className="card p-6 md:p-8">
                    {errors.general && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                            {errors.general}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} noValidate>
                        {!isLogin && (
                            <div className="mb-6">
                                <label htmlFor="name" className="label">Full Name</label>
                                <div className="relative">
                                    <UserPlus className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 size-5" aria-hidden="true" />
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className={`input pl-10 ${errors.name ? 'border-error' : ''}`}
                                        autoComplete="name"
                                        required={!isLogin}
                                        disabled={loading}
                                        placeholder="Enter your full name"
                                    />
                                </div>
                                {errors.name && <p className="form-error">{errors.name}</p>}
                            </div>
                        )}

                        <div className="mb-6">
                            <label htmlFor="email" className="label">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 size-5" aria-hidden="true" />
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={`input pl-10 ${errors.email ? 'border-error' : ''}`}
                                    autoComplete="email"
                                    placeholder="Enter your email address"
                                    disabled={loading}
                                    required
                                />
                            </div>
                            {errors.email && <p className="form-error">{errors.email}</p>}
                        </div>

                        <div className="mb-6">
                            <label htmlFor="password" className="label">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 size-5" aria-hidden="true" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    id="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className={`input pl-10 pr-10 ${errors.password ? 'border-error' : ''}`}
                                    autoComplete={isLogin ? 'current-password' : 'new-password'}
                                    placeholder="Enter your Password"
                                    disabled={loading}
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}
                                </button>
                            </div>
                            {errors.password && <p className="form-error">{errors.password}</p>}
                        </div>

                        {!isLogin && (
                            <div className="mb-6">
                                <label htmlFor="confirmPassword" className="label">Confirm Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 size-5" aria-hidden="true" />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        className={`input pl-10 pr-10 ${errors.confirmPassword ? 'border-error' : ''}`}
                                        autoComplete="new-password"
                                        placeholder="Confirm your Password"
                                        disabled={loading}
                                        required
                                    />
                                </div>
                                {errors.confirmPassword && <p className="form-error">{errors.confirmPassword}</p>}
                            </div>
                        )}

                        <div className="flex items-center justify-between mb-6">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="checkbox" disabled={loading} />
                                <span className="text-sm text-neutral-600">Remember me</span>
                            </label>
                            {isLogin && (
                                <Link href="/forgot-password" className="text-sm text-brand-600 hover:text-brand-700 font-medium">Forgot password?</Link>
                            )}
                        </div>

                        <button type="submit" className="btn btn-primary btn-lg w-full mb-6" disabled={loading}>
                            {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
                        </button>

                        <div className="relative mb-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-neutral-200" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white text-neutral-500">Or continue with</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 mb-6">
                            <button
                                type="button"
                                onClick={() => handleOAuthSignIn('google')}
                                disabled={loading}
                                className="btn btn-secondary btn-md justify-center gap-2"
                            >
                                <svg className="size-5" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                                Google
                            </button>
                            <button
                                type="button"
                                onClick={() => handleOAuthSignIn('github')}
                                disabled={loading}
                                className="btn btn-secondary btn-md justify-center gap-2"
                            >
                                <svg className="size-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                                GitHub
                            </button>
                        </div>

                        <p className="text-center text-sm text-neutral-600">
                            {isLogin ? "Don't have an account?" : 'Already have an account?'} {' '}
                            <button
                                type="button"
                                onClick={() => { setIsLogin(!isLogin); setErrors({}); setFormData({email: '', password: '', name: '', confirmPassword: ''}); }}
                                className="text-brand-600 hover:text-brand-700 font-medium"
                                disabled={loading}
                            >
                                {isLogin ? 'Sign up' : 'Sign in'}
                            </button>
                        </p>
                    </form>
                </div>

                <p className="text-center text-sm text-neutral-500 mt-6">
                    By continuing, you agree to our <Link href="/terms" className="underline hover:text-neutral-900">Terms of Service</Link> and <Link href="/privacy" className="underline hover:text-neutral-900">Privacy Policy</Link>.
                </p>
            </div>
        </div>
    )
}