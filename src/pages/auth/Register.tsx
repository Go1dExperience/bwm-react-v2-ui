import { Navigate } from "react-router";

import { useAuth } from "@/contexts/AuthContext";
import RegisterForm from "@/features/auth/components/RegisterForm";

export default function Register() {
  const { user } = useAuth();
  if (user) {
    return <Navigate to="/rentals" />;
  }
  return <RegisterForm />;
}
