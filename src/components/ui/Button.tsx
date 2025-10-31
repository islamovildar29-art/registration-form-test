interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  className?: string;
}

const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled = false,
  className = '',
}: ButtonProps) => {
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary-light active:bg-primary-dark',
    secondary: 'bg-secondary text-secondary-dark hover:bg-secondary-light active:bg-secondary',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full h-[60px] rounded-[10px] 
        py-4 px-9
        gap-2
        tracking-[0.05em]
        text-xs font-bold font-montserrat 
        flex items-center justify-center
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;