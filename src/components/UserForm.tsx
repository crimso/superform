import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Field, FieldDescription, FieldLabel } from "./ui/field";

type Inputs = {
  firstName: string;
  lastName: string;
};

export function UserForm() {
  const { control, handleSubmit } = useForm<Inputs>();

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
            <Input placeholder="beloka" {...field} />
          </Field>
        )}
      />
      <Controller
        name="lastName"
        control={control}
        render={({ field }) => {
          return <Input placeholder="heloka" {...field} />;
        }}
      />

      {/* <Input placeholder="Jméno" {...register("firstName")} />

      <Input placeholder="Příjmení" {...register("lastName")} /> */}

      <Button type="submit">Odeslat</Button>
    </form>
  );
}
