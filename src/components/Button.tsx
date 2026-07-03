import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  href?: string;
}

export function Button({ children, className = '', href, ...props }: ButtonProps) {
  const baseClasses = "inline-flex items-center justify-center bg-brand-gold hover:bg-brand-gold-hover text-white px-8 py-4 rounded-full font-medium transition-colors duration-300 shadow-sm";
  
  if (href) {
    const isExternal = href.startsWith('http');
    return (
      <a 
        href={href} 
        className={`${baseClasses} ${className}`}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={`${baseClasses} ${className}`} {...props}>
      {children}
    </button>
  );
}
