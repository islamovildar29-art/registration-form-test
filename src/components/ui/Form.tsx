interface FormProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
}

export default function Form({ children, title, className = '' }: FormProps) {
  return (
    <div
      className={`
        max-w-[536px] min-h-[508px] bg-white rounded-[48px] 
        pt-[56px] pb-[40px] px-[68px]
        shadow-[0_4px_16px_0_rgba(0,0,0,0.08),_0_0_16px_0_rgba(0,0,0,0.08)]
        flex flex-col gap-8
        max-xs:max-w-full max-xs:min-h-[444px]
        max-xs:rounded-[24px]
        max-xs:py-[24px] max-xs:px-[20px]
        max-xs:gap-6
        ${className}
      `}
    >
      {title && (
        <h1 className="font-[Montserrat] font-semibold text-[44px] text-center tracking-[0px] leading-[44px] max-xs:text-[32px] max-xs:leading-[36px]">
          {title}
        </h1>
      )}

      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}