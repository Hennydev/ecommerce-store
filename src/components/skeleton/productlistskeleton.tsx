import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export const ProductListSkeleton = () => {
  return (
    <div className="mx-auto w-[95%] max-w-8xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="w-full  rounded-xl p-3 shadow-sm"
        >
          {/* Image Skeleton */}
          <Skeleton
            height={220}
            borderRadius={12}
            width="100%"
          />

          {/* Text Skeletons */}
          <div className="mt-3 space-y-2">
            <Skeleton height={20} width="70%" />
            <Skeleton height={20} width="40%" />

            <div className="mt-4 space-y-1">
              <Skeleton height={16} width="90%" />
              <Skeleton height={16} width="60%" />
            </div>

            {/* Button Skeleton */}
            <div className="mt-4">
              <Skeleton height={36} width="100%" borderRadius={8} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductListSkeleton;