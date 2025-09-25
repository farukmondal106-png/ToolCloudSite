import { useState, useEffect } from "react";
import { User } from "firebase/auth";
import { onAuthStateChange, handleRedirectResult, signInWithGoogle, logoutUser } from "@/lib/firebase";
import { useAuth as useAuthContext } from "@/contexts/AuthContext";

export function useFirebaseAuth() {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { login, logout } = useAuthContext();

  useEffect(() => {
    const unsubscribe = onAuthStateChange(async (user) => {
      setFirebaseUser(user);
      
      if (user) {
        // User signed in with Firebase, now authenticate with our backend
        try {
          await login(user.email!, user.uid);
        } catch (error) {
          console.error("Backend authentication failed:", error);
        }
      }
      
      setIsLoading(false);
    });

    // Check for redirect result on page load
    handleRedirectResult()
      .then((result) => {
        if (result) {
          // User signed in via redirect
          console.log("User signed in via redirect:", result.user);
        }
      })
      .catch((error) => {
        console.error("Redirect authentication failed:", error);
      });

    return () => unsubscribe();
  }, [login]);

  const signInWithGoogleRedirect = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error("Google sign-in failed:", error);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      await logoutUser();
      await logout();
    } catch (error) {
      console.error("Sign out failed:", error);
      throw error;
    }
  };

  return {
    firebaseUser,
    isLoading,
    signInWithGoogle: signInWithGoogleRedirect,
    signOut,
  };
}

export { useAuth } from "@/contexts/AuthContext";
