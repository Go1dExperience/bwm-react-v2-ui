import { Link } from "react-router";
import { Button } from "@/components/ui/button";

type Props = {
  isAuth: boolean;
};
export default function NavButton({ isAuth }: Props) {
  if (isAuth) {
    return <Button className="font-bold text-sm">Log Out</Button>;
  }
  return (
    <>
      <Button className="font-bold text-sm">
        <Link to="/login">Log In</Link>
      </Button>
      <Button className="font-bold text-sm">
        <Link to="/register">Sign Up</Link>
      </Button>
    </>
  );
}
