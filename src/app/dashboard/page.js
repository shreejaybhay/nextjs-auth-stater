'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { User, Mail, Calendar, Shield, Clock } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import { useUser } from '@/contexts/UserContext';

export default function DashboardPage() {
  const { userDetails, loading, error, session, status } = useUser();



  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
            <p className="text-gray-600 mb-4">You need to be signed in to view this page.</p>
            <Link href="/auth/signin">
              <Button>Sign In</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome back, {userDetails?.name || session?.user?.name}!
            </h1>
            <p className="text-gray-600">
              Here's your account overview and recent activity.
            </p>
          </div>

          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Profile Card */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Profile</CardTitle>
                <User className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4">
                  {(userDetails?.image || session?.user?.image) ? (
                    <img
                      src={userDetails?.image || session?.user?.image}
                      alt={userDetails?.name || session?.user?.name}
                      className="h-12 w-12 rounded-full"
                    />
                  ) : (
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="h-6 w-6" />
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-medium">{userDetails?.name || session?.user?.name}</p>
                    <p className="text-xs text-muted-foreground">{userDetails?.role || session?.user?.role || 'User'}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Email Status Card */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Email Status</CardTitle>
                <Mail className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm">{session.user.email}</p>
                  <div className="flex items-center space-x-2">
                    <div className={`h-2 w-2 rounded-full ${userDetails?.emailVerified ? 'bg-green-500' : 'bg-yellow-500'}`} />
                    <span className="text-xs text-muted-foreground">
                      {userDetails?.emailVerified ? 'Verified' : 'Pending verification'}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Account Security Card */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Security</CardTitle>
                <Shield className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm">Account secured</p>
                  <p className="text-xs text-muted-foreground">
                    Two-factor authentication available
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Account Details */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Account Details</CardTitle>
              <CardDescription>
                Your account information and settings
              </CardDescription>
            </CardHeader>
            <CardContent>
              {userDetails ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-500">Full Name</label>
                    <p className="text-sm">{userDetails.name}</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-500">Email Address</label>
                    <p className="text-sm">{userDetails.email}</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-500">Account Role</label>
                    <p className="text-sm capitalize">{userDetails.role}</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-500">Member Since</label>
                    <p className="text-sm">
                      {userDetails.createdAt ?
                        new Date(userDetails.createdAt).toLocaleDateString() :
                        'Recently joined'
                      }
                    </p>
                  </div>
                  {userDetails.lastLogin && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-500">Last Login</label>
                      <p className="text-sm">
                        {userDetails.lastLogin ?
                          new Date(userDetails.lastLogin).toLocaleString() :
                          'Never'
                        }
                      </p>
                    </div>
                  )}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-500">Email Verified</label>
                    <p className="text-sm">
                      {userDetails.emailVerified ?
                        new Date(userDetails.emailVerified).toLocaleDateString() :
                        'Not verified'
                      }
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>
                Manage your account and settings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                <Link href="/profile">
                  <Button variant="outline">
                    <User className="mr-2 h-4 w-4" />
                    Edit Profile
                  </Button>
                </Link>
                <Button variant="outline" disabled>
                  <Shield className="mr-2 h-4 w-4" />
                  Security Settings
                </Button>
                <Button variant="outline" disabled>
                  <Clock className="mr-2 h-4 w-4" />
                  Activity Log
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
