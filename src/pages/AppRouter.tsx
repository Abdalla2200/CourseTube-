import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "../App";
import NotFound from "../components/UI/NotFound";
import Home from "./Home";
import MyCourses from "./MyCourses";
import CoursePlayer from "./CoursePlayer";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "myCourses", element: <MyCourses /> },
      { path: "myCourses/:courseId", element: <CoursePlayer /> },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
