import { cn } from "@/lib/utils";

interface PhoneProps extends React.ComponentProps<"div"> {
  imgSrc: string;
  dark?: boolean;
}

const Phone = ({ imgSrc, className, dark = false, ...props }: PhoneProps) => {
  return (
    <div
      className={cn(
        "relative pointer-events-none z-50 overflow-hidden",
        className
      )}
      {...props}
    >
      <img
        src={
          dark
            ? "/images/phone-template-dark-edges.png"
            : "/images/phone-template-white-edges.png"
        }
        alt="An image of a phone"
        className="pointer-events-none z-50 select-none"
      />
      <div className="absolute -z-10 inset-0">
        <img
          src={imgSrc}
          alt="Overlaying phone image"
          className="object-cover min-w-full min-h-full"
        />
      </div>
    </div>
  );
};

export default Phone;
