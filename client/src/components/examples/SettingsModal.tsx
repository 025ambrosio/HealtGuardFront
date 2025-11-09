import { useState } from 'react';
import SettingsModal from '../SettingsModal';
import { Button } from '@/components/ui/button';

export default function SettingsModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Settings</Button>
      <SettingsModal
        open={open}
        onClose={() => setOpen(false)}
        currentUrl="https://api.example.com"
        onSave={(url) => console.log('Saved URL:', url)}
      />
    </div>
  );
}
