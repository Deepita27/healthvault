'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, db } from '@/lib/firebase/config';
import { doc, getDoc } from 'firebase/firestore';
import { usePathname, useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isInsuranceIdMissing: boolean;
  verified: boolean;
  setVerified: (verified: boolean) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  isInsuranceIdMissing: false,
  verified: false,
  setVerified: () => {},
});

export const FirebaseAuthProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isInsuranceIdMissing, setIsInsuranceIdMissing] = useState(false);
  const [verified, setVerified] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUser(user);
        const userDocRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists() && userDoc.data().insuranceId) {
          setIsInsuranceIdMissing(false);
        } else {
          setIsInsuranceIdMissing(true);
        }
      } else {
        setUser(null);
        setVerified(false);
        setIsInsuranceIdMissing(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (loading) return;

    const isAuthPage = ['/login', '/signup', '/security-question'].includes(pathname);
    const isNoInsurancePage = pathname === '/no-insurance';

    if (!user && !isAuthPage && pathname !== '/') {
        router.push('/login');
    }

    if (user && !verified && !isAuthPage) {
        router.push('/security-question');
    }
    
    if (user && verified && isInsuranceIdMissing && !isNoInsurancePage) {
        router.push('/no-insurance');
    }
    
    if (user && verified && !isInsuranceIdMissing && (isAuthPage || isNoInsurancePage)) {
        router.push('/dashboard');
    }

  }, [user, loading, verified, isInsuranceIdMissing, router, pathname]);

  const value = {
    user,
    loading,
    isInsuranceIdMissing,
    verified,
    setVerified,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
