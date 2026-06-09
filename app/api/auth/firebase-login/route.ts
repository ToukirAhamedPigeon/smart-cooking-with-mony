import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const { uid, email, name, photoURL, provider } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // Find or create user
    let user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      // Create new user
      user = await prisma.user.create({
        data: {
          email,
          name: name || email.split('@')[0],
          avatar: photoURL || '',
          clerkId: uid, // Store Firebase UID
          role: 'CUSTOMER',
        },
      });
      console.log(`New user created: ${email}`);
    } else {
      // Update existing user with latest Firebase data
      user = await prisma.user.update({
        where: { email },
        data: {
          name: name || user.name,
          avatar: photoURL || user.avatar,
          clerkId: uid,
        },
      });
      console.log(`User updated: ${email}`);
    }

    // Generate JWT token for API authentication
    const token = jwt.sign(
      { 
        userId: user.id, 
        email: user.email, 
        role: user.role,
        name: user.name 
      },
      process.env.JWT_SECRET!,
      { expiresIn: '7d' }
    );

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    console.error('Firebase login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}