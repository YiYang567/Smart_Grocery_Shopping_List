import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
<<<<<<< HEAD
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

type AuthContextType = {
  user: User | null;
  loading: boolean;
  register: (
    email: string,
    password: string,
    displayName: string,
  ) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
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
=======
  login as loginUser,
  logout as logoutUser,
  register as registerUser,
  type User,
} from "../services/authService";

import { getCurrentUser, updateCurrentUser } from "../services/userService";

import { clearTokens, getAccessToken } from "../services/tokenStorage";

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (
    displayName: string,
    email: string,
    password: string,
  ) => Promise<void>;
  updateProfile: (displayName: string, bio: string | null) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const accessToken = await getAccessToken();

        if (accessToken) {
          const currentUser = await getCurrentUser();
          setUser(currentUser);
        }
      } catch (error) {
        console.error("Could not restore session:", error);
        await clearTokens();
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    restoreSession();
  }, []);

  const signIn = async (email: string, password: string) => {
    const loggedInUser = await loginUser(email, password);
    setUser(loggedInUser);
  };

  const signUp = async (
    displayName: string,
    email: string,
    password: string,
  ) => {
    const newUser = await registerUser(displayName, email, password);
    setUser(newUser);
  };

  const updateProfile = async (displayName: string, bio: string | null) => {
    const updatedUser = await updateCurrentUser(displayName, bio);
    setUser(updatedUser);
  };

  const signOut = async () => {
    await logoutUser();
    setUser(null);
  };
>>>>>>> 80ff63f4fe2de931ee7e95fb191d73abdeb0dea3

  return (
    <AuthContext.Provider
      value={{
        user,
<<<<<<< HEAD
        loading,
        register: handleRegister,
        login: handleLogin,
        logout: handleLogout,
=======
        isLoading,
        signIn,
        signUp,
        updateProfile,
        signOut,
>>>>>>> 80ff63f4fe2de931ee7e95fb191d73abdeb0dea3
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
<<<<<<< HEAD
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
=======
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
>>>>>>> 80ff63f4fe2de931ee7e95fb191d73abdeb0dea3
