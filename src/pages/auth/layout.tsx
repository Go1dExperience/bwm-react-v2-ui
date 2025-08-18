import { Outlet } from "react-router";
export default function AuthLayout() {
  return (
    <div className="flex flex-row">
      <div className="flex-1/3 flex items-center">
        <Outlet />
      </div>
      <div className="flex-2/3 flex flex-col relative space-y-4 ml-auto items-center justify-center">
        <h2 className="text-center text-5xl absolute text-white w-1/2 mb-0 top-1/2 p-4 -translate-y-1/2 z-50 font-black my-auto">
          Hundreds of awesome places in reach in a few clicks
        </h2>
        <img
          src="/src/assets/auth-banner.jpg"
          alt="Auth Layout"
          className="w-1/2 h-auto object-fit brightness-50"
        />
      </div>
    </div>
  );
}
