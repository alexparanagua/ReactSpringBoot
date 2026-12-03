'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/resources';
import LoginPage from './login/page';
import GaleriaPage from './galeria/page';

export default function Home() {
  const auth = useAuth();
  const [isValid, setIsValid] = useState<boolean | null>(null);

  useEffect(() => {
    setIsValid(auth.isSessionValid());
  }, []);

  // Enquanto o navegador ainda não rodou o useEffect (evita tela em branco e erro de hidratação)
  if (isValid === null) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-indigo-950 text-white">
        <p className="text-xl font-semibold">Carregando...</p>
      </div>
    );
  }

  return isValid ? <GaleriaPage /> : <LoginPage />;
}
