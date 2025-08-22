"use client";
import { getUserApi } from "@/services/authService";
import { useEffect, useState } from "react";



export default function WelcomePage({children}) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function fetchUser() {
      try {
        const data = await getUserApi();
        setUser(data);
      } catch (err) {
        console.error(err);
      }
    }
    fetchUser();
  }, []);

  if (!user) return <div className="text-center mt-10">در حال بارگذاری...</div>;

  return (
    <div className="flex items-center justify-center h-screen text-2xl font-bold">
          خوش آمدی {user.name} 
          {children}
    </div>
  );
}
