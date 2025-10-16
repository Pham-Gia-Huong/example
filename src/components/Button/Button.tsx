import React, { ReactNode } from "react";
import "./Button.scss";

type ButtonProps = {
  children?: ReactNode;
  onClick?: () => void;
  type?: "primary" | "secondary" | "outline" | "icon";
  size?: "block" | "inline";
  className?: string;
  icon?: ReactNode;
};
const Button: React.FC<ButtonProps> = ({ onClick, type, size = "block", children, className, icon }) => {
  return (
    <div className={`button-wrapper ${type}`}>
      <span className="icon-wrapper">{icon}</span>
      <button type="submit" className={`button button-${type} button-${size} ${className}`} onClick={onClick}>
        {children}
      </button>
    </div>
  );
};

export default Button;
