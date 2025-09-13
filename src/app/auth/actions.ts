"use server";

import { auth } from "@/lib/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { z } from "zod";

const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export async function signUpWithEmailAndPasswordAction(values: z.infer<typeof signUpSchema>) {
  try {
    const validatedValues = signUpSchema.safeParse(values);
    if (!validatedValues.success) {
      return JSON.stringify({ error: "Invalid input." });
    }
    
    const { email, password } = validatedValues.data;
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return JSON.stringify({ userId: userCredential.user.uid });
  } catch (error: any) {
    return JSON.stringify({ error: error.message });
  }
}

export async function signInWithEmailAndPasswordAction(values: z.infer<typeof loginSchema>) {
    try {
        const validatedValues = loginSchema.safeParse(values);
        if (!validatedValues.success) {
            return JSON.stringify({ error: "Invalid input." });
        }
        
        const { email, password } = validatedValues.data;
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return JSON.stringify({ userId: userCredential.user.uid });
    } catch (error: any) {
        return JSON.stringify({ error: error.message });
    }
}

export async function signOutAction() {
    try {
        await auth.signOut();
        return JSON.stringify({ success: true });
    } catch (error: any) {
        return JSON.stringify({ error: error.message });
    }
}
