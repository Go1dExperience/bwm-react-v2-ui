import { useAuth } from "@/contexts/AuthContext";
import { Navigate, Outlet } from "react-router";
import FullScreenLoading from "./FullScreenLoading";

type Props = {
  redirectPath?: string;
  children?: React.ReactNode;
};

export default function ProtectedComponent({
  redirectPath = "/login",
  children,
}: Props) {
  const { user, loading } = useAuth();
  if (loading) {
    return <FullScreenLoading />;
  }
  if (!user) {
    return (
      <Navigate
        to={redirectPath}
        replace
      />
    );
  }
  return children ? children : <Outlet />;
}
