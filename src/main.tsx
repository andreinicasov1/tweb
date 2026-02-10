import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { RoleProvider } from "./state/role";
import { ProblemsProvider } from "./state/problems";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RoleProvider>
      <ProblemsProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ProblemsProvider>
    </RoleProvider>
  </React.StrictMode>
);
