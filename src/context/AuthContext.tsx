import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  register as apiRegister,
  login as apiLogin,
  getMe,
  logout as apiLogout,
  type User,
} from "../services/auth";

import {
  initializeSession,
  endSession,
} from "../services/api";
import {
  updateCurrentUser,
  type UserProfileChanges,
} from "../services/userService";

type AuthContextType = {
  user: User | null;
  loading: boolean;
  register: (
    email: string,
    password: string,
    displayName: string,
  ) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  updateProfile: (changes: UserProfileChanges) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkSession() {
      try {
        const hasSession = await initializeSession();

        if (hasSession) {
          const currentUser = await getMe();
          setUser(currentUser);
        }
      } catch (error) {
        console.log("Session check failed:", error);
        await endSession();
      } finally {
        setLoading(false);
      }
    }

    checkSession();
  }, []);

  async function handleLogin(email: string, password: string) {
    const loggedInUser = await apiLogin(email, password);
    setUser(loggedInUser);
  }

  async function handleRegister(
    email: string,
    password: string,
    displayName: string,
  ) {
    const registeredUser = await apiRegister(email, password, displayName);
    setUser(registeredUser);
  }

  async function handleLogout() {
    await apiLogout();
    setUser(null);
  }

  async function handleUpdateProfile(changes: UserProfileChanges) {
    if (!user) {
      throw new Error("You must be signed in to update your profile.");
    }

    const updatedUser = await updateCurrentUser(changes);
    setUser(updatedUser);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register: handleRegister,
        login: handleLogin,
        updateProfile: handleUpdateProfile,
        logout: handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}