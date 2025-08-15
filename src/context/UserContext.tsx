import React, { createContext, useContext, useState, ReactNode } from "react";

type User = {
  name: string;
  email: string;
  phone: string;
  profileImage?: string | null;
};

type UserContextType = {
  user: User;
  updateUser: (data: Partial<User>) => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User>({
    name: "",
    email: "john@example.com",
    phone: "1234567890",
    profileImage: null,
  });

  const updateUser = (data: Partial<User>) => {
    setUser((prev) => ({ ...prev, ...data })); // ✅ merge instead of replace
  };

  return (
    <UserContext.Provider value={{ user, updateUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};
