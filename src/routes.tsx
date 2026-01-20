import { createBrowserRouter } from "react-router-dom";
import { DefaultLayout } from "./layouts";
import { ErrorPage } from "./pages/ErrorPage";
import { Feed } from "./pages/Feed";
import Login from "./pages/Auth/LogIn";
import SignUp from "./pages/Auth/SignUp";
import ResetPassword from "./pages/Auth/ResetPassword";
import Contact from "./pages/Contact";

const router = createBrowserRouter([
  {
    path: "/",
    element: <DefaultLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Feed /> },
      { path: "/signin", element: <Login /> },
      { path: "/signup", element: <SignUp /> },
      { path: "/reset-password", element: <ResetPassword /> },
      { path: "/contact", element: <Contact /> },
    ],
  }
]);
  
export default router;
