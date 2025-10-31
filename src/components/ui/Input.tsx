interface InputProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: 'text' | 'email' | 'password';
  placeholder?: string;
  error?: string;
  className?: string;
}

export default function Input({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  error,
  className = '',
}: InputProps) {
  return (
    <div className={`space-y-1 ${className}`}>
      <label
        className="
          font-montserrat font-medium text-sm leading-5 tracking-normal text-custom-gray
        "
      >
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`
          w-full h-[60px]
          rounded-[16px]
          border border-neutral-muted
          px-3 py-2.5
          bg-input-bg
          placeholder:font-montserrat
          placeholder:text-[16px] placeholder:font-medium
          placeholder:leading-[24px] placeholder:text-custom-gray
          focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary
          ${error ? 'border-red-500' : ''}
          transition-all duration-200
        `}
      />

      {error && (
        <p className="text-red-500 text-sm font-montserrat">
          {error}
        </p>
      )}
    </div>
  );
}