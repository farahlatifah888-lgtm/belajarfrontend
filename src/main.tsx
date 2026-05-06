import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";

// Import komponen kamu
import App from "./App.tsx";
import SignIn from "./auth/signin.tsx";
import SignUp from "./auth/signup.tsx";
import AdminDashboard from "./admin/FutsalBooking.tsx";
import Test from "./test.tsx";
import ExplorePage from "./user/ExplorePage.tsx";
import BookingPage from "./test.tsx";
import Management from "./admin/Management.tsx";
import Transacion from "./admin/Transaction.tsx"
// 1. Buat konfigurasi router
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // Halaman utama
  },
  {
    path: "/signin",
    element: <SignIn />, // Halaman Sign In
  },
  {
    path: "/signup",
    element: <SignUp />, // Halaman Sign Up
  }, {
    path: "/admin",
    element: <AdminDashboard />
  },
  {
    path: "/test",
    element: <Test />
  },
  {
    path: "/explore",
    element: <ExplorePage />
  },
  {
    path: "/booking",
    element: <BookingPage />
  }, {
    path: "Management",
    element: <Management />
  }, {
    path: "Transaction",
    element: <Transacion />
  }
]);

// 2. Gunakan RouterProvider di dalam render
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);