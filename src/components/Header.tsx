import { Link } from "react-router";

import NavButton from "./NavButton";
import NavUserInfo from "./NavUserInfo";

export default function Header() {
  return (
    <nav className="px-32 py-4 bg-black text-white flex justify-between items-center">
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
      <div className="flex gap-4 items-center">
        <NavButton />
        <NavUserInfo />
      </div>
    </nav>
  );
}
