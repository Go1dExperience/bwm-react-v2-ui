import { cn } from "@/lib/utils";

const TriangleDown = (props: React.ComponentPropsWithoutRef<"svg">) => {
  return (
    <div
      className={cn(
        "border-solid border-t-black border-t-8 border-x-transparent border-x-8 border-b-0 hover:border-t-gray-500",
        props.className
      )}
    ></div>
  );
};
export default TriangleDown;
