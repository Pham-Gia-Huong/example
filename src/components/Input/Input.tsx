import React from "react";
import './Input.scss'

type InputProps = {
  label: string;
  value?: string;
  onChange?: (value: string) => void;
  name?: string;
};
const Input = React.forwardRef<HTMLInputElement, InputProps>((props: InputProps, ref) => {
  return (
    <div className="input-wrapper">
      <label htmlFor={props.name}>{props.label}</label>
      <input name={props.name} ref={ref} id={props.name} value={props.value} onChange={(e) => props?.onChange?.(e.target.value)} />
    </div>
  );
});

Input.displayName = "Input";
export default Input;
