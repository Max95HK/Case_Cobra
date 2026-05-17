import MaxWidthWrapper from "./MaxWidthWrapper";
import ReviewGrid from "./ReviewGrid";

const Reviews = () => {
  return (
    <MaxWidthWrapper classname="relative max-w-5xl">
      <img aria-hidden src="/images/what-people-are-buying.png" alt="text and an arrow"  className="absolute select-none hidden xl:block -left-32 top-1/3"/>

      <ReviewGrid />
    </MaxWidthWrapper>
  );
};

export default Reviews;
