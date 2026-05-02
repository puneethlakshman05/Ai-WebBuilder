import { betterAuth } from "better-auth"
import { mongodbAdapter } from "better-auth/adapters/mongodb"
import mongoose from "mongoose"

export function createAuth() {
  return betterAuth({
    database: mongodbAdapter(mongoose.connection.db),

    emailAndPassword: { enabled: true },

    trustedOrigins: process.env.TRUSTED_ORIGINS?.split(',') || [],
    baseURL: process.env.BETTER_AUTH_URL,
    secret: process.env.BETTER_AUTH_SECRET,

    advanced: {
      cookies: {
        session_token: {
          name: 'auth_session',
          attributes: {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            path: '/',
          }
        }
      }
    },

    session: {
      expiresIn: 60 * 60 * 24 * 7
    }
  })
}
