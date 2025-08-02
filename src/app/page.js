'use client';

import { useSession } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Users, Mail, Github, Chrome } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';

export default function Home() {
  const { data: session, status } = useSession();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            NextJS Auth Starter
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            A production-ready authentication and user management system built with Next.js,
            NextAuth.js, MongoDB, and Tailwind CSS. Get started in minutes with email/password,
            Google, and GitHub authentication.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {session ? (
              <Link href="/dashboard">
                <Button size="lg" className="text-lg px-8 py-3">
                  Go to Dashboard
                </Button>
              </Link>
            ) : (
              <>
                <Link href="/auth/signup">
                  <Button size="lg" className="text-lg px-8 py-3">
                    Get Started
                  </Button>
                </Link>
                <Link href="/auth/signin">
                  <Button variant="outline" size="lg" className="text-lg px-8 py-3">
                    Sign In
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Everything You Need for Authentication
          </h2>
          <p className="text-lg text-gray-600">
            Built with modern technologies and best practices
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <Shield className="h-10 w-10 text-blue-600 mb-2" />
              <CardTitle>Secure Authentication</CardTitle>
              <CardDescription>
                Email/password with bcrypt hashing, OAuth with Google and GitHub,
                and secure session management with NextAuth.js
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Users className="h-10 w-10 text-green-600 mb-2" />
              <CardTitle>User Management</CardTitle>
              <CardDescription>
                Complete user profiles, email verification, password reset,
                and role-based access control out of the box
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Mail className="h-10 w-10 text-purple-600 mb-2" />
              <CardTitle>Email Workflows</CardTitle>
              <CardDescription>
                Automated email verification, password reset, welcome emails,
                and notifications using Nodemailer
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>

      {/* Tech Stack Section */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Built with Modern Technologies
            </h2>
            <p className="text-lg text-gray-600">
              Production-ready stack with the latest tools and frameworks
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-black rounded-lg flex items-center justify-center mb-3">
                <span className="text-white font-bold text-xl">N</span>
              </div>
              <h3 className="font-semibold">Next.js 15</h3>
              <p className="text-sm text-gray-600">React Framework</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mb-3">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold">NextAuth.js</h3>
              <p className="text-sm text-gray-600">Authentication</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-green-600 rounded-lg flex items-center justify-center mb-3">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <h3 className="font-semibold">MongoDB</h3>
              <p className="text-sm text-gray-600">Database</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-cyan-500 rounded-lg flex items-center justify-center mb-3">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <h3 className="font-semibold">Tailwind CSS</h3>
              <p className="text-sm text-gray-600">Styling</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Clone this repository and have a full authentication system running in minutes
          </p>

          {!session && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signup">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                  Create Account
                </Button>
              </Link>
              <Link href="/auth/signin">
                <Button size="lg" variant="outline" className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-blue-600">
                  Sign In
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
