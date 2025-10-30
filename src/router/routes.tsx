import { type RouteObject } from "react-router";
import { AdminLayout, AuthLayout, UserLayout } from "@/layouts";
import {
  CatalogPage,
  DashboardPage,
  HistoryPage,
  LoansPage,
  LoginPage,
  MyLoansPage,
  RegisterPage,
  ReturnPage,
  ToolsPage,
  UsersPage,
} from "@/pages";

export const routes: RouteObject[] = [
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },
    ],
  },
  {
    element: <UserLayout />,
    children: [
      { path: "/", element: <CatalogPage /> },
      { path: "/loans", element: <MyLoansPage /> },
    ],
  },
  {
    element: <AdminLayout />,
    children: [
      { path: "/admin", element: <DashboardPage /> },
      { path: "/admin/tools", element: <ToolsPage /> },
      { path: "/admin/loans", element: <LoansPage /> },
      { path: "/admin/return", element: <ReturnPage /> },
      { path: "/admin/history", element: <HistoryPage /> },
      { path: "/admin/users", element: <UsersPage /> },
    ],
  },
  { path: "*", element: <div className="p-6">404 – Página no encontrada</div> },
];
