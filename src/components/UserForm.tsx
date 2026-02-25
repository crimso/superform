import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Field, FieldDescription, FieldLabel } from "./ui/field";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

//Zod schema

const schema = z.object({
  firstName: z.string().min(1, "Jméno je povinné"),
  lastName: z.string().min(4, "Přijmení musí mít alespoň 4 znaky"),
});

// Ze Zod schématu odvodíme typescriptový typ
type Inputs = z.infer<typeof schema>;

// type Inputs = {
//   firstName: string;
//   lastName: string;
// };

export function UserForm() {
  const { control, handleSubmit } = useForm<Inputs>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: "Alena",
      lastName: "Novakova",
    },
    mode: "onTouched",
  });

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name="firstName"
        control={control}
        render={({ field }) => (
          <Field>
            <FieldLabel htmlFor={field.name}>Jméno</FieldLabel>

            <Input id={field.name} {...field} />
            <FieldDescription>Jmeno here here</FieldDescription>
          </Field>
        )}
      />
      <Controller
        name="lastName"
        control={control}
        render={({ field }) => (
          <Field>
            <FieldLabel htmlFor={field.name}>Příjmení</FieldLabel>
            <Input id={field.name} {...field} />
            <FieldDescription>Prijmeni here</FieldDescription>
          </Field>
        )}
      />

      {/* <Input placeholder="Jméno" {...register("firstName")} />

      <Input placeholder="Příjmení" {...register("lastName")} /> */}

      <Button type="submit">Odeslat</Button>
    </form>
  );
}
