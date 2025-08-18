import { useForm } from "react-hook-form";
import { z } from "zod";

import { registerFormSchema } from "@/lib/form-schema";
import { zodResolver } from "@hookform/resolvers/zod";

export const useRegisterForm = () => {
  const form = useForm<z.infer<typeof registerFormSchema>>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      email: "",
      username: "",
      password: "",
      confirmPassword: "",
    },
  });
  function onSubmit(data: z.infer<typeof registerFormSchema>) {
    console.log("Form submitted with data:", data);
    // Here you would typically handle the login logic, e.g., calling an API
  }
  return { form, onSubmit };
};
