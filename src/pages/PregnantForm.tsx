import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const pregnantFormSchema = z.object({
  username: z
    .string()
    .min(3, { message: "Username must be at least 3 characters long" })
    .max(10, { message: "Username must be at most 10 characters long" }),
  age: z.number().min(18, { message: "Age must be at least 18" }),
  gender: z.enum(["pria", "wanita"]),
  pregnant: z.boolean().optional(),
});

type PregnantFormSchema = z.infer<typeof pregnantFormSchema>;

const PregnantForm = () => {
  const form = useForm<PregnantFormSchema>({
    resolver: zodResolver(pregnantFormSchema),
  });

  const handleRegisterUser = (values: PregnantFormSchema) => {
    console.log(values);
  };
  return (
    <div>
      <h1>Pregnant Form</h1>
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
          <label htmlFor="age">Umur</label>
          <input
            className="border border-blue-400"
            type="number"
            {...form.register("age", { valueAsNumber: true })}
          />
          <span>{form.formState.errors.age?.message}</span>
        </div>
        <div className="flex flex-row gap-4">
          <label htmlFor="gender">Jenis Kelamin</label>
          <select
            className="border border-blue-400"
            {...form.register("gender")}
          >
            <option value="pria">Pria</option>
            <option value="wanita">Wanita</option>
          </select>
          <span>{form.formState.errors.gender?.message}</span>
        </div>
        {form.watch("gender") === "wanita" && (
          <div className="flex flex-row gap-4">
            <label htmlFor="pregnant">Hamil</label>
            <input
              className="border border-blue-400"
              type="checkbox"
              {...form.register("pregnant")}
            />
          </div>
        )}
        <button>Submit</button>
      </form>
    </div>
  );
};

export default PregnantForm;
