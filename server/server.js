import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import mongoose from 'mongoose'
import { toNodeHandler } from 'better-auth/node'
import { createAuth } from './utils/auth.js'

dotenv.config()
const app = express()

app.use(cors({
  origin: process.env.TRUSTED_ORIGINS?.split(',') || [],
  credentials: true
}))

app.use(express.json())


const userProfileSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    unique: true
  },
  name: String,
  credits: { type: Number, default: 20 },
  totalCreation: { type: Number, default: 0 },
  image: String
}, { timestamps: true });

const UserProfile = mongoose.model("UserProfile", userProfileSchema);

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB Connected")

    const auth = createAuth()

    // ✅ CORRECT ROUTE
    app.all(/^\/api\/auth\/.*/, toNodeHandler(auth))


   app.get("/api/profile", async (req, res) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers });
    if (!session?.user) return res.status(401).json({ msg: "Unauthorized" });

    let profile = await UserProfile.findOne({ userId: session.user.id });

    // Auto create if first login
    if (!profile) {
      profile = await UserProfile.create({
        userId: session.user.id,
        name: session.user.name || "User"
      });
    }

    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.put("/api/profile", async (req, res) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers });
    if (!session?.user) return res.status(401).json({ msg: "Unauthorized" });

    const updated = await UserProfile.findOneAndUpdate(
      { userId: session.user.id },
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



    app.get('/', (req, res) => {
      res.send('Server running')
    })

    app.listen(5000, () => {
      console.log('Server running on port 5000')
    })
  })
  .catch(err => console.error("Mongo error:", err))
