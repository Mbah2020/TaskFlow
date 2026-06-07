import { useEffect, useMemo, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../services/firebase";
import { loginUser, logoutUser, registerUser } from "../services/authActions";
import { AuthContext } from "./authContext";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const [actionError, setActionError] = useState(null);

  useEffect(() => {
    if (!auth) {
      setInitializing(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setInitializing(false);
    });

    return unsubscribe;
  }, []);

  const register = async (credentials) => {
    setActionError(null);
    try {
      await registerUser(credentials);
    } catch (error) {
      setActionError(error.message);
      throw error;
    }
  };

  const login = async (credentials) => {
    setActionError(null);
    try {
      await loginUser(credentials);
    } catch (error) {
      setActionError(error.message);
      throw error;
    }
  };

  const logout = async () => {
    setActionError(null);
    try {
      await logoutUser();
    } catch (error) {
      setActionError(error.message);
      throw error;
    }
  };

  const value = useMemo(
    () => ({
      user,
      initializing,
      actionError,
      register,
      login,
      logout,
      clearActionError: () => setActionError(null),
    }),
    [user, initializing, actionError]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
