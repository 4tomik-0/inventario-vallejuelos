import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { Toaster } from "react-hot-toast";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "#1e1b4b",
          color: "#fff",
          borderRadius: "10px",
          fontFamily: "Inter, sans-serif",
        },
        success: {
          iconTheme: {
            primary: "#4ade80",
            secondary: "#1e1b4b",
          },
        },
        error: {
          iconTheme: {
            primary: "#ef4444",
            secondary: "#1e1b4b",
          },
        },
      }}
    />
  </React.StrictMode>
);
