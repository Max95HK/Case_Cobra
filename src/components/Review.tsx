import { cn } from "@/lib/utils";
import { animationDelay } from "@/lib/utils";
import Phone from "./Phone";

interface ReviewProps extends React.ComponentProps<"div"> {
  imgSrc: string;
}

const Review = ({ imgSrc, className, ...props }: ReviewProps) => {
  return (
    <div
      className={cn(
        "animate-fade-in rounded-[2.25rem] bg-white p-6 opacity-0 shadow-xl shadow-slate-900/5",
        className
      )}
      style={{ animationDelay }}
      {...props}
    >
      <Phone imgSrc={imgSrc} />
    </div>
  );
};

export default Review;
