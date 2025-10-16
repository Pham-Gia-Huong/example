import Button from "@/components/Button/Button";
import Card from "@/components/Card/Card";
import Input from "@/components/Input/Input";
import { useAuthContext } from "@/hooks/useAuth";
import AuthLayout from "@/layout/AuthLayout/AuthLayout";
import { ROUTES } from "@/routes/routes";
import React from "react";
import { Navigate } from "react-router-dom";

const Login = () => {
  const { isAuthenticated, login, error } = useAuthContext();

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    login({ email, password });
  };

  if (isAuthenticated) {
    return <Navigate to={ROUTES.dashboard} />;
  }

  return (
    <AuthLayout>
      <form onSubmit={handleLogin}>
        <Card>
          <Input label="Email" name="email" />
          <Input label="Password" name="password" />
          <Button className="mt-2">login</Button>
          {error ? <span style={{ color: "red" }}>{error}</span> : null}
        </Card>
      </form>
    </AuthLayout>
  );
};

export default Login;
