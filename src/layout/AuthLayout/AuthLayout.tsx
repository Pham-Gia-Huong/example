import React, { ReactNode } from "react";
import "./AuthLayout.scss";

const AuthLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="auth-layout">
      <div className="auth-wrapper">
        <h1 className="text-lg text-center">Sign in to your account</h1>
        <p className="text-base-secondary text-center">credential: admin@gmail.com / 123</p>
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
