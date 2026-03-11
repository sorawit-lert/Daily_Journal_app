import React, { useState } from 'react';
import HomeScreen from './src/screens/HomeScreen';
import AddEditScreen from './src/screens/AddEditScreen';

/* ===== TYPE ===== */
export type Journal = {
  id: string;
  title: string;     // ✅ เพิ่มหัวข้อ
  dateTime: string;
  text: string;
};

export default function App() {
  const [screen, setScreen] = useState<'home' | 'add' | 'edit'>('home');
  const [selected, setSelected] = useState<Journal | null>(null);

  /* ===== HOME SCREEN ===== */
  if (screen === 'home') {
    return (
      <HomeScreen
        goAdd={() => {
          setSelected(null);
          setScreen('add');
        }}
        goEdit={(item: Journal) => {
          setSelected(item);
          setScreen('edit');
        }}
      />
    );
  }

  /* ===== ADD / EDIT SCREEN ===== */
  return (
    <AddEditScreen
      item={screen === 'edit' ? selected : null}
      goBack={() => {
        setScreen('home');
      }}
    />
  );
}