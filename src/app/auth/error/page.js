'use client';

import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { AlertCircle, Mail } from 'lucide-react';
import Link from 'next/link';

export default function AuthErrorPage() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');

  const getErrorMessage = (errorType) => {
    switch (errorType) {
      case 'CredentialsSignin':
        return {
          title: 'Sign In Failed',
          message: 'Please verify your email address before signing in. Check your inbox for the verification link.',
          showResendLink: true
        };
      case 'EmailSignin':
        return {
          title: 'Email Sign In Error',
          message: 'There was a problem sending the sign in email. Please try again.',
          showResendLink: false
        };
      case 'OAuthSignin':
        return {
          title: 'OAuth Sign In Error',
          message: 'There was a problem signing in with your OAuth provider. Please try again.',
          showResendLink: false
        };
      case 'OAuthCallback':
        return {
          title: 'OAuth Callback Error',
          message: 'There was a problem with the OAuth callback. Please try signing in again.',
          showResendLink: false
        };
      case 'OAuthCreateAccount':
        return {
          title: 'Account Creation Error',
          message: 'Could not create an account with your OAuth provider. Please try again.',
          showResendLink: false
        };
      case 'EmailCreateAccount':
        return {
          title: 'Account Creation Error',
          message: 'Could not create an account with your email. Please try again.',
          showResendLink: false
        };
      case 'Callback':
        return {
          title: 'Callback Error',
          message: 'There was a problem with the authentication callback. Please try again.',
          showResendLink: false
        };
      case 'OAuthAccountNotLinked':
        return {
          title: 'Account Already Exists',
          message: 'An account with this email address already exists. Please sign in using your email and password, or try linking your accounts from your profile settings after signing in.',
          showResendLink: false
        };
      case 'EmailSignInError':
        return {
          title: 'Email Sign In Error',
          message: 'There was a problem with email sign in. Please try again.',
          showResendLink: false
        };
      case 'CredentialsSignInError':
        return {
          title: 'Invalid Credentials',
          message: 'The email or password you entered is incorrect. Please check your credentials and try again.',
          showResendLink: false
        };
      default:
        return {
          title: 'Authentication Error',
          message: 'An unexpected error occurred during authentication. Please try again.',
          showResendLink: false
        };
    }
  };

  const errorInfo = getErrorMessage(error);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md mx-auto">
        <CardHeader className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
            <AlertCircle className="h-6 w-6 text-red-600" />
          </div>
          <CardTitle className="text-2xl text-gray-900 mt-4">
            {errorInfo.title}
          </CardTitle>
          <CardDescription>
            We encountered an issue with your sign in attempt
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert variant="destructive">
            <AlertDescription>
              {errorInfo.message}
            </AlertDescription>
          </Alert>

          <div className="space-y-3">
            <Link href="/auth/signin">
              <Button className="w-full">
                Try Again
              </Button>
            </Link>

            {errorInfo.showResendLink && (
              <Link href="/auth/resend-verification">
                <Button variant="outline" className="w-full">
                  <Mail className="mr-2 h-4 w-4" />
                  Resend Verification Email
                </Button>
              </Link>
            )}

            <Link href="/auth/signup">
              <Button variant="ghost" className="w-full">
                Create New Account
              </Button>
            </Link>
          </div>

          <div className="text-center">
            <Link 
              href="/" 
              className="text-sm text-muted-foreground hover:text-primary"
            >
              ← Back to Home
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
