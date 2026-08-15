'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Lock, Mail, User, GraduationCap, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input, Label } from '@/components/ui/input'
import { AuthShell } from '@/components/auth/auth-shell'
import { GoogleButton } from '@/components/auth/google-button'

export default function SignupPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => router.push('/dashboard'), 900)
  }

  return (
    <AuthShell>
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight">
          Create your account
        </h1>
        <p className="mt-2 text-muted-foreground">
          Start discovering your ideal career path today.
        </p>
      </div>

      <div className="mt-8">
        <GoogleButton label="Sign up with Google" />
        <div className="my-6 flex items-center gap-4 text-xs text-muted-foreground">
          <div className="h-px flex-1 bg-border" />
          OR SIGN UP WITH EMAIL
          <div className="h-px flex-1 bg-border" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <div className="relative">
              <User className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="name" required placeholder="Aarav Sharma" className="pl-10" />
            </div>
          </div>
          <div>
            <Label htmlFor="program">Program / Course</Label>
            <div className="relative">
              <GraduationCap className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="program"
                required
                placeholder="B.Tech Computer Science"
                className="pl-10"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="email">Student Email</Label>
            <div className="relative">
              <Mail className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                required
                placeholder="you@university.edu"
                className="pl-10"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                required
                placeholder="Create a strong password"
                className="pl-10"
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="gradient-brand h-11 w-full text-white"
          >
            {loading ? 'Creating account...' : 'Create Account'}
            {!loading && <ArrowRight className="size-4" />}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </AuthShell>
  )
}
