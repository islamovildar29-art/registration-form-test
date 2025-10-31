interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: React.ReactNode;
}

export default function Checkbox({ checked, onChange, label }: CheckboxProps) {
  return (
    <label className="flex items-start gap-3 cursor-pointer select-none group py-2.5">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />
      <div className="p-0.5">
        <div
          className={`
            w-[18px] h-[18px] rounded-[6px] border flex items-center justify-center
            transition-all duration-200 ease-in-out
            ${checked 
              ? 'bg-primary border-primary' 
              : 'border-neutral-muted bg-white group-hover:border-neutral-muted'
            }
          `}
        >
          {checked && (
            <svg
              className="text-white"
              width="8.5"
              height="6.5"
              viewBox="0 0 8.5 6.5"
              fill="none"
              stroke="currentColor"
              style={{
                transform: 'translate(0.5px, 0.5px)'
              }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M1 3.25L3.25 5.5L7.5 1"
              />
            </svg>
          )}
        </div>
      </div>
      <span className="font-montserrat font-medium text-sm leading-5 tracking-normal text-custom-gray">
        {label}
      </span>
    </label>
  );
}