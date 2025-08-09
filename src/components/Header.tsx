import { Link } from "react-router";
import NavButton from "./NavButton";

export default function Header() {
  const isAuth = false;
  return (
    <nav className="px-10 py-4 mb-10 bg-black text-white flex justify-between items-center">
      <Link
        to="/rentals"
        className="text-3xl font-extrabold flex items-center gap-2"
      >
        BookWithMe
        <img
          src="/src/assets/logo.svg"
          alt="Logo"
          className="logo"
          style={{ height: 28 }}
        />
      </Link>
      <div className="flex gap-2 items-center">
        <h1 className="font-bold text-sm">Admin</h1>
        <NavButton isAuth={isAuth} />
      </div>
    </nav>
  );
}
