import React from 'react';
import ToggleOffIcon from '@/components/icons/ToggleOffIcon';
import ToggleOnIcon from '@/components/icons/ToggleOnIcon';

interface SwitchProps {
  checked: boolean;
  onChange: () => void;
}

export default function Switch({ checked, onChange }: SwitchProps) {
  return (
    <button
      type="button"
      className="focus:outline-none"
      onClick={onChange}
      aria-checked={checked}
      role="switch"
    >
      {checked ? (
        <ToggleOnIcon width={40} height={40} />
      ) : (
        <ToggleOffIcon width={40} height={40} />
      )}
      <span className="sr-only">Toggle setting</span>
    </button>
  );
}