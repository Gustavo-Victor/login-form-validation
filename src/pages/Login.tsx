import {
  Wrapper,
  FormContainer,
  FormTitle,
  FormGroup,
  ErrorText,
} from "./style";
import Input from "../components/Input";
import Button from "../components/Button";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "../schemas/yupSchemas";
import { type ILoginData } from "./types";

export default function Login() {
  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({ resolver: yupResolver(loginSchema), mode: "onBlur", reValidateMode: "onChange" });

  const onSubmit: SubmitHandler<ILoginData> = (formData) => {
    console.log(formData);
  };

  return (
    <Wrapper>
      <FormContainer>
        <FormTitle>Login</FormTitle>
        <form action="#" method="POST" onSubmit={handleSubmit(onSubmit)}>
          <FormGroup>
            <Controller
              name="email"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <Input
                  {...field}
                  name="email"
                  type="email"
                  required={false}
                  placeholder="Email"
                />
              )}
            />
            {errors.email && <ErrorText>{errors.email?.message}</ErrorText>}
          </FormGroup>
          <FormGroup>
            <Controller
              name="password"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <Input
                  {...field}
                  name="password"
                  type="password"
                  required={false}
                  placeholder="Password"
                />
              )}
            />
            {errors.password && (
              <ErrorText>{errors.password?.message}</ErrorText>
            )}
          </FormGroup>
          <Button disabled={isValid ? false : true} type="submit">Enter</Button>
        </form>
      </FormContainer>
    </Wrapper>
  );
}
