import { createContext, useContext, useState, useCallback } from "react";

export interface UserProfile {
  name: string;
  username: string;
  avatar: string;
  bio: string;
}

interface UserContextValue {
  user: UserProfile;
  updateUser: (updates: Partial<UserProfile>) => void;
}

export const DEFAULT_USER: UserProfile = {
  name: "Brandon Hayes",
  username: "@brandonhayes",
  avatar: "/figmaAssets/fan-brandon-hayes.png",
  bio: "Die-hard sports fan. Canes, Pack, and Duke all day. PNC Arena regular. 🏒🏈🏀",
};

const UserContext = createContext<UserContextValue>({
  user: DEFAULT_USER,
  updateUser: () => {},
});

export function useUser(): UserContextValue {
  return useContext(UserContext);
}

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem("fb-user");
      return saved ? { ...DEFAULT_USER, ...JSON.parse(saved) } : DEFAULT_USER;
    } catch {
      return DEFAULT_USER;
    }
  });

  const updateUser = useCallback((updates: Partial<UserProfile>) => {
    setUser((prev) => {
      const next = { ...prev, ...updates };
      try { localStorage.setItem("fb-user", JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);

  return (
    <UserContext.Provider value={{ user, updateUser }}>
      {children}
    </UserContext.Provider>
  );
}
