import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

export default function NavButton() {
  const { user } = useAuth();
  if (user) {
    return null;
  }
  return (
    <>
      <Button className="font-black text-sm bg-white!">
        <Link to="/login">LOG IN</Link>
      </Button>
      <Button className="font-black text-sm bg-white!">
        <Link to="/register">SIGN UP</Link>
      </Button>
    </>
  );
}
