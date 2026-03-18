import { Btn } from "./style";
import { type IButton } from "./types";

export default function Button({ children, type="button", disabled=false }: IButton) {
  return <Btn disabled={disabled} type={type}>{children}</Btn>;
}
