import { Link } from "react-router";
import { Button } from "./ui/button";

type Props = {
  isAuth: boolean;
};
export default function NavUserInfo({ isAuth }: Props) {
  if (!isAuth) {
    return null;
  }
  return (
    <div className="font-bold text-sm">
      <Button className="bg-none border-none p-0 m-2.5 text-blue-500 cursor-pointer">
        Ownser Section
      </Button>
      <div>
        <Link to="/rentals/create">Create new property</Link>
        <Link to="/rentals/manage">Manage your properties</Link>
        <Link to="/bookings/manage">Manage your bookings</Link>
      </div>
    </div>
  );
}
