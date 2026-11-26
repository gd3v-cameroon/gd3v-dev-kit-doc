import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/caveat/600.css";
import "./index.css";
import App from "./App";
import { ChronoProvider, Toaster } from "@gd3v/ui";
import { PopupProvider } from "@gd3v/hooks";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ChronoProvider locale="en-US" weekStartsOn={1}>
        <PopupProvider defaultPlacement="center">
          <App />
          <Toaster position="auto" maxVisible={3} />
        </PopupProvider>
      </ChronoProvider>
    </BrowserRouter>
  </StrictMode>
);
