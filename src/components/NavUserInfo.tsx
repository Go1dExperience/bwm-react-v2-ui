import { Link } from "react-router";

import TriangleDown from "@/assets/triangle-down";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { useAuth } from "@/contexts/AuthContext";

export default function NavUserInfo() {
  const { user, logout } = useAuth();
  console.log(user)
  if (!user) {
    return null;
  }
  return (
    <>
      <h1 className="font-bold text-lg text-white">{user.username}</h1>
      <DropdownMenu>
        <DropdownMenuTrigger className="bg-black!">
          <TriangleDown className="border-t-white" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem className="cursor-pointer">
            <Link
              to="/rentals/create"
              className="font-bold"
            >
              Create Property
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator className="bg-slate-300" />
          <DropdownMenuItem className="block">
            <Link
              to="/rentals/manage"
              className="font-bold"
            >
              Manage Properties
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator className="bg-slate-300" />
          <DropdownMenuItem className="block">
            <Link
              to="/bookings/manage"
              className="font-bold"
            >
              Manage Bookings
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator className="bg-slate-300" />
          <DropdownMenuItem className="block">
            <h2
              onClick={logout}
              className="font-bold text-sm text-link cursor-pointer"
            >
              Log Out
            </h2>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
