import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import UserCard from "../components/UserCard";

const tugasFormSchema = z.object({
  name: z
    .string()
    .min(3, { message: "Name must be at least 3 characters long" })
    .max(50, { message: "Name must be less than 50 characters long" }),
  email: z.string().email({ message: "Invalid email address" }),
  password: z
    .string()
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/, {
      message:
        "Password must contain at least one lowercase letter, one uppercase letter, and one number",
    })
    .min(8, { message: "Password must be at least 8 characters long" }),
  age: z.number().min(18, { message: "Age must be at least 18" }),
});

type TugasFormSchema = z.infer<typeof tugasFormSchema>;

const TugasForm = () => {
  const [formData, setFormData] = useState<TugasFormSchema[]>([]);

  const form = useForm<TugasFormSchema>({
    resolver: zodResolver(tugasFormSchema),
  });

  const handleSubmit = (values: TugasFormSchema) => {
    setFormData([...formData, values]);
    form.setValue("name", "");
    form.setValue("email", "");
    form.setValue("password", "");
    form.setValue("age", 0);
  };

  return (
    <div>
      <h1>TugasForm</h1>
      <form onSubmit={form.handleSubmit(handleSubmit)}>
        <div>
          <label htmlFor="name">Nama</label>
          <input
            className="border border-gray-300 rounded-md p-2"
            type="text"
            placeholder="Name"
            {...form.register("name")}
          />
          <span>{form.formState.errors.name?.message}</span>
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input
            className="border border-gray-300 rounded-md p-2"
            type="email"
            placeholder="Email"
            {...form.register("email")}
          />
          <span>{form.formState.errors.email?.message}</span>
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            className="border border-gray-300 rounded-md p-2"
            type="password"
            placeholder="Password"
            {...form.register("password")}
          />
          <span>{form.formState.errors.password?.message}</span>
        </div>
        <div>
          <label htmlFor="age">Age</label>
          <input
            className="border border-gray-300 rounded-md p-2"
            type="number"
            placeholder="Age"
            {...form.register("age", { valueAsNumber: true })}
          />
          <span>{form.formState.errors.age?.message}</span>
        </div>
        <button type="submit">Submit</button>
      </form>

      <div>
        {formData.map((item) => (
          <div className="flex flex-col gap-2">
            <UserCard
              key={item.name}
              name={item.name}
              email={item.email}
              age={item.age}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TugasForm;
