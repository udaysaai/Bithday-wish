'use client';

import React, { useState } from 'react';
import BirthdayCard from '../components/BirthdayCard';
import NameForm from '../components/NameForm';

export default function Home() {
  const [recipientName, setRecipientName] = useState('');
  const [isNameSet, setIsNameSet] = useState(false);

  const handleNameSubmit = (name: string) => {
    setRecipientName(name);
    setIsNameSet(true);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-gradient-to-b from-pink-100 to-purple-200">
      {!isNameSet ? (
        <NameForm onNameSubmit={handleNameSubmit} />
      ) : (
        <BirthdayCard recipientName={recipientName} />
      )}
    </main>
  );
} 