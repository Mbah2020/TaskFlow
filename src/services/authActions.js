import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "./firebase";
import { getAuthErrorMessage } from "./authService";

export async function registerUser({ email, password, displayName }) {
  if (!auth) throw new Error("Firebase is not configured.");

  try {
    const credential = await createUserWithEmailAndPassword(
      auth,
      email.trim(),
      password
    );

    if (displayName.trim()) {
      await updateProfile(credential.user, {
        displayName: displayName.trim(),
      });
    }

    return credential.user;
  } catch (error) {
    throw new Error(getAuthErrorMessage(error));
  }
}

export async function loginUser({ email, password }) {
  if (!auth) throw new Error("Firebase is not configured.");

  try {
    const credential = await signInWithEmailAndPassword(
      auth,
      email.trim(),
      password
    );
    return credential.user;
  } catch (error) {
    throw new Error(getAuthErrorMessage(error));
  }
}

export async function logoutUser() {
  if (!auth) throw new Error("Firebase is not configured.");

  try {
    await signOut(auth);
  } catch (error) {
    throw new Error(getAuthErrorMessage(error));
  }
}
