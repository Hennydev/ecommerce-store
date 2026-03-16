import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export const SingleProductSkeleton= ()=> {
  return (
    <div className="p-4 w-[80%] mx-auto flex items-center space-x-4 justify-center">
      <div className="text-2xl font-bold mb-4">
        <Skeleton width={200} height={250} />
      </div>

      <div className="mb-4 w-full">
        <h1 className="flex-1">
          <Skeleton width={250} height={20} />
        </h1>
        <h2>
          <Skeleton width={100} height={20} />
        </h2>
        <p className=" mt-4 font-bold">
          <Skeleton width={200} height={20} />
          <Skeleton width={150} height={20} />
        </p>
        <button className="mt-6 w-[100] py-2">
          <Skeleton width={"100%"} height={30} />
        </button>
      </div>
    </div>
  );
}
export default SingleProductSkeleton
