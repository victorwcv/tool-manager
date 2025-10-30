import { RouterProvider } from "react-router";
import { router } from "@/router";
import { Toaster } from "sonner";
import { PwaUpdater } from "./components/PwaUpdater";

export const App: React.FC = () => {
  return (
    <>
      <Toaster position="bottom-right" duration={5000} />
      <RouterProvider router={router} />
      <PwaUpdater />
    </>
  );
};

export default App;
