import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const registerFormSchema = z
  .object({
    username: z
      .string()
      .min(3, { message: "Username must be at least 3 characters long" })
      .max(10, { message: "Username must be at most 10 characters long" }),
    password: z
      .string()
      .min(6, { message: "Password must be at least 6 characters long" })
      .max(20, { message: "Password must be at most 20 characters long" }),
    confirmPassword: z.string(),
    age: z.number().min(18, { message: "Age must be at least 18" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterFormSchema = z.infer<typeof registerFormSchema>;

const FormPage = () => {
  const form = useForm<RegisterFormSchema>({
    resolver: zodResolver(registerFormSchema),
  });

  const handleRegisterUser = (values: RegisterFormSchema) => {
    // Validate values at runtime using the zod schema so the schema is used as a value
    // const parsed = registerFormSchema.parse(values);
    console.log(values);
    form.setValue("username", "");
    form.setValue("password", "");
    form.setValue("confirmPassword", "");
    form.setValue("age", 0);
  };

  return (
    <div>
      <h1>React hook form</h1>
      <form onSubmit={form.handleSubmit(handleRegisterUser)}>
        <div className="flex flex-row gap-4">
          <label htmlFor="username">Nama</label>
          <input
            className="border border-blue-400"
            type="text"
            {...form.register("username")}
          />
          <span>{form.formState.errors.username?.message}</span>
        </div>
        <div className="flex flex-row gap-4">
          <label htmlFor="password">Password</label>
          <input
            className="border border-blue-400"
            type="password"
            {...form.register("password")}
          />
          <span>{form.formState.errors.password?.message}</span>
        </div>
        <div className="flex flex-row gap-4">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            className="border border-blue-400"
            type="password"
            {...form.register("confirmPassword")}
          />
          <span>{form.formState.errors.confirmPassword?.message}</span>
        </div>
        <div className="flex flex-row gap-4">
          <label htmlFor="age">Age</label>
          <input
            className="border border-blue-400"
            type="number"
            {...form.register("age", { valueAsNumber: true })}
          />
          <span>{form.formState.errors.age?.message}</span>
        </div>
        <button>Register</button>
      </form>
    </div>
  );
};

export default FormPage;
