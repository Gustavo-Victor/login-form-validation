import { InputElement } from "./style";
import { type IInput } from "./types";

export default function Input({
  name,
  type,
  required = false,
  placeholder,
  ...rest
}: IInput) {
  return (
    <InputElement
      name={name}
      type={type}
      id={name}
      required={required}
      placeholder={placeholder}
      {...rest}
    />
  );
}
