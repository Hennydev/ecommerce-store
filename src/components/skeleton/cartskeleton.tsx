import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export const CartSkeleton= ()=> {
  return (
    <div className="p-4 w-full mx-auto">
      <h2 className="text-2xl font-bold mb-4">
        <Skeleton width={200} />
      </h2>

      {/* Cart items */}
      {[...Array(3)].map((_, i) => (
        <div key={i} className="flex justify-between items-center mb-4">
          <div className="flex-1">
            <Skeleton width={150} height={20} />
          </div>
          <div>
            <Skeleton width={50} height={20} />
          </div>
        </div>
      ))}

      <div className="mt-6 flex justify-between font-bold">
        <Skeleton width={100} height={20} />
        <Skeleton width={80} height={20} />
      </div>

      <button className="mt-6 w-full py-2 bg-gray-300 rounded">
        <Skeleton width={"100%"} height={30} />
      </button>
    </div>
  );
}
export default CartSkeleton
