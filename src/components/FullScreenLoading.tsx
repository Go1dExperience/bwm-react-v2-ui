export default function FullScreenLoading() {
  return (
    <div className="flex items-center justify-center bg-gray-100 h-full">
      <div
        className="inline-block h-24 w-24 animate-spin rounded-full border-8 border-solid border-link border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
        role="status"
      >
        <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
          Loading...
        </span>
      </div>
    </div>
  );
}
