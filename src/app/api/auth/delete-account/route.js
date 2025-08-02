import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';

export async function DELETE(request) {
  try {
    const session = await auth();

    if (!session?.user?.email) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { password, confirmText } = await request.json();

    // Validate confirmation text
    if (confirmText !== 'DELETE MY ACCOUNT') {
      return NextResponse.json(
        { error: 'Confirmation text does not match. Please type "DELETE MY ACCOUNT" exactly.' },
        { status: 400 }
      );
    }

    await connectDB();

    // Get user from database
    const user = await User.findOne({ email: session.user.email });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // For users with passwords (non-OAuth), verify password
    if (user.password) {
      if (!password) {
        return NextResponse.json(
          { error: 'Password is required to delete your account' },
          { status: 400 }
        );
      }

      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
        return NextResponse.json(
          { error: 'Password is incorrect' },
          { status: 400 }
        );
      }
    }

    // Delete user from our custom collection
    await User.findByIdAndDelete(user._id);

    // Also delete from NextAuth collections (users, accounts, sessions)
    const db = user.db;
    
    // Delete from NextAuth users collection
    await db.collection('users').deleteMany({ email: session.user.email });
    
    // Delete from NextAuth accounts collection
    await db.collection('accounts').deleteMany({ userId: user._id });
    
    // Delete from NextAuth sessions collection
    await db.collection('sessions').deleteMany({ userId: user._id });

    return NextResponse.json(
      { message: 'Account deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Delete account error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
