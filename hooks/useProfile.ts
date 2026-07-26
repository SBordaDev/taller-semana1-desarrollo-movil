import { useState, useEffect } from 'react';
import { Profile } from '../types';
import { LAB_PROFILE } from '../constants/MockData';

export const useProfile = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulamos una carga de red para demostrar buenas prácticas
    const timer = setTimeout(() => {
      setProfile(LAB_PROFILE);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return { profile, loading };
};