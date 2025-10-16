import { lazy, Suspense } from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import ProtectRoutes from "./ProtectRoutes";
import DashboardLayout from "@/layout/DashboardLayout/DashboardLayout";

export const ROUTES = {
  auth: "/auth",
  dashboard: "/dashboard",
  caro: "/caro",
  counter: "/counter",
  dynamicElement: "/dynamic-element",
  phoneBook:"/phone-book",
};

const Login = lazy(() => import("@/pages/Login"));
const Dashboard = lazy(() => import("@/pages/Dashboard"));
const Caro = lazy(() => import("@/pages/Caro/Caro"));
const CaroTest = lazy(() => import("@/pages/CaroTest/CaroTest"));
const Counter = lazy(() => import("@/pages/Counter/Counter"));
const DynamicElement = lazy(() => import("@/pages/DynamicElement/DynamicElement"));
const PhoneBook = lazy(()=> import("@/pages/PhoneBook/PhoneBook"))

export default function AppRoutes() {
  return (
    <Suspense fallback={"loading..."}>
      <Routes>
        <Route path="/" element={<Navigate to={ROUTES.auth} replace />} />
        <Route path={ROUTES.auth} element={<Login />} />

        <Route element={<ProtectRoutes />}>
          <Route element={<DashboardLayout />}>
            <Route path={ROUTES.dashboard} element={<Dashboard />} />
            <Route path={ROUTES.caro} element={<CaroTest />} />
            <Route path={ROUTES.counter} element={<Counter />} />
            <Route path={ROUTES.dynamicElement} element={<DynamicElement />} />
            <Route path={ROUTES.phoneBook} element={<PhoneBook />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
}
