import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { MotionTierProvider, Toaster, TooltipProvider } from "@kit/index";
import { App } from "./preview/App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionTierProvider>
      <TooltipProvider>
        <App />
        <Toaster />
      </TooltipProvider>
    </MotionTierProvider>
  </StrictMode>,
);
