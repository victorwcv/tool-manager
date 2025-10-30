import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { FirebaseProvider, QueryProvider } from "@/providers";
import App from "./App";
import ConfirmDialogProvider from "./providers/ConfirmDialogProvider";

import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FirebaseProvider>
      <QueryProvider>
        <ConfirmDialogProvider>
          <App />
        </ConfirmDialogProvider>
      </QueryProvider>
    </FirebaseProvider>
  </StrictMode>
);
