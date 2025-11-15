import NextAuth from 'next-auth';
import type { NextAuthOptions } from 'next-auth';

export default function createNextAuthHandler(options: NextAuthOptions) {
  return NextAuth(options);
}