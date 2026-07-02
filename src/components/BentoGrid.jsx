import React from 'react';
import { twMerge } from 'tailwind-merge';
import clsx from 'clsx';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function BentoGrid({ className, children }) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-[1fr_1.6fr_1fr] gap-[14px] w-full max-w-[1180px] mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
}
