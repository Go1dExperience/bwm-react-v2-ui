import { useForm } from "react-hook-form";
import { z } from "zod";

import { loginFormSchema } from "@/lib/form-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";

import { tryCatch } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router";

export const useLoginForm = () => {
  const { login } = useAuth();
  const form = useForm<z.infer<typeof loginFormSchema>>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const navigate = useNavigate();
  const { mutate } = useMutation({
    mutationFn: async (payload: z.infer<typeof loginFormSchema>) => {
      const [data, error] = await tryCatch(() => login(payload));
      if (error) {
        throw error;
      }
      return data!;
    },
    onSuccess: () => {
      navigate("/rentals");
    },
    onError: (error) => {
      console.error("Login failed:", error);
    },
  });
  function onSubmit(data: z.infer<typeof loginFormSchema>) {
    mutate(data);
  }
  return { form, onSubmit };
};
