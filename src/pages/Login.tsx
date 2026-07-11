import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/global/auth/hooks';
import { loginUser, clearError } from '@/store/global/auth/authSlice';

export const LoginDynamic = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const dispatch = useAppDispatch();
  const { isLoading, error, isAuthenticated, user } = useAppSelector((state) => state.auth);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
  };

  if (isAuthenticated) {
    return <div>Salam, {user?.name}! Siz ulgama girdiňiz.</div>;
  }

  return (
    <form onSubmit={handleSubmit} className="p-4 max-w-sm mx-auto space-y-4">
      {error && (
        <div className="text-red-500 text-sm p-2 bg-red-50 rounded">
          {error}
        </div>
      )}
      
      <input
        type="email"
        value={email}
        onChange={(e) => {
          if (error) dispatch(clearError());
          setEmail(e.target.value);
        }}
        placeholder="E-poçtaňyz"
        className="w-full border p-2 rounded"
        required
      />
      
      <input
        type="password"
        value={password}
        onChange={(e) => {
          if (error) dispatch(clearError());
          setPassword(e.target.value);
        }}
        placeholder="Paroluňyz"
        className="w-full border p-2 rounded"
        required
      />

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-primary text-white p-2 rounded disabled:opacity-50"
      >
        {isLoading ? 'Girilýär...' : 'Içerik gir'}
      </button>
    </form>
  );
};