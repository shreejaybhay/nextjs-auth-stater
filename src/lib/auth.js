import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import GitHubProvider from 'next-auth/providers/github';
import CredentialsProvider from 'next-auth/providers/credentials';
import { MongoDBAdapter } from '@auth/mongodb-adapter';
import { MongoClient } from 'mongodb';
import connectDB from './mongodb';
import User from '@/models/User';

const client = new MongoClient(process.env.MONGODB_URI);
const clientPromise = client.connect();

export const authOptions = {
  // Temporarily remove adapter to handle account linking manually
  // adapter: MongoDBAdapter(clientPromise),
  // Allow account linking
  allowDangerousEmailAccountLinking: true,
  providers: [
    // Email/Password Provider
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password are required');
        }

        try {
          await connectDB();
          
          // Find user by email
          const user = await User.findOne({ email: credentials.email });
          
          if (!user) {
            throw new Error('No user found with this email');
          }

          // Email verification is now handled by our custom API route
          // If we reach here, the user should already be verified
          if (!user.emailVerified) {
            console.log('Unverified user attempted NextAuth signin - this should not happen');
            return null;
          }

          // Check password
          const isPasswordValid = await user.comparePassword(credentials.password);
          
          if (!isPasswordValid) {
            throw new Error('Invalid password');
          }

          // Update last login
          user.lastLogin = new Date();
          await user.save();

          return {
            id: user._id.toString(),
            email: user.email,
            name: user.name,
            image: user.image,
            role: user.role
          };
        } catch (error) {
          console.error('Auth error:', error);
          throw new Error(error.message || 'Authentication failed');
        }
      }
    }),

    // Google Provider
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),

    // GitHub Provider
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
  ],

  pages: {
    signIn: '/auth/signin',
    signUp: '/auth/signup',
    error: '/auth/error',
    verifyRequest: '/auth/verify-request',
  },

  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.id = user.id;
      }
      return token;
    },

    async session({ session, token }) {
      if (token) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    },

    async signIn({ user, account, profile }) {
      // For credentials provider, user is already validated
      if (account?.provider === 'credentials') {
        return true;
      }

      // For OAuth providers, handle account linking manually
      if (account?.provider === 'google' || account?.provider === 'github') {
        try {
          await connectDB();

          // Check if user already exists in our custom User model
          let existingUser = await User.findOne({ email: user.email });

          if (existingUser) {
            // Update existing user with OAuth info
            existingUser.lastLogin = new Date();
            existingUser.emailVerified = new Date(); // Always verify OAuth emails

            // Update profile info if needed
            if (profile?.name && existingUser.name !== profile.name) {
              existingUser.name = profile.name;
            }
            if ((profile?.picture || profile?.avatar_url) && !existingUser.image) {
              existingUser.image = profile.picture || profile.avatar_url;
            }
            await existingUser.save();
            
            // Update the user object with the database ID for JWT
            user.id = existingUser._id.toString();
            user.role = existingUser.role;
            
            console.log(`OAuth sign in successful for existing user: ${user.email}`);
          } else {
            // Create new user for OAuth sign in
            const newUser = new User({
              email: user.email,
              name: user.name || profile?.name,
              image: user.image || profile?.picture || profile?.avatar_url,
              emailVerified: new Date(),
              lastLogin: new Date(),
              role: 'user'
            });
            
            await newUser.save();
            
            // Update the user object with the database ID for JWT
            user.id = newUser._id.toString();
            user.role = newUser.role;
            
            console.log(`Created new user via OAuth: ${user.email}`);
          }

          return true;
        } catch (error) {
          console.error('OAuth sign in error:', error);
          return false;
        }
      }

      return true;
    },

    async jwt({ token, user, account }) {
      // For OAuth users, ensure email verification is set
      if (account?.provider === 'google' || account?.provider === 'github') {
        try {
          await connectDB();

          // Find and update the user to ensure email is verified
          const dbUser = await User.findOne({ email: user?.email || token.email });
          if (dbUser) {
            // Always update OAuth users to be verified
            dbUser.emailVerified = new Date();
            dbUser.lastLogin = new Date();
            await dbUser.save();
            console.log(`Updated OAuth user email verification: ${dbUser.email}`);
          }
        } catch (error) {
          console.error('JWT callback error:', error);
        }
      }

      return token;
    },
  },

  events: {
    async signIn({ user, account }) {
      console.log(`User ${user.email} signed in with ${account?.provider || 'credentials'}`);
    },
    async signOut() {
      console.log(`User signed out`);
    },
  },

  debug: process.env.NODE_ENV === 'development',
};

export const { handlers, auth, signIn, signOut } = NextAuth(authOptions);
