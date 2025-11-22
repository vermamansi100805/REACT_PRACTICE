import { createRoot } from "react-dom/client";
import "./global.css";
import App from "./App.jsx";
import UserProvider from "./context/UserContext.jsx";
import AuthProvider from "./context/AuthContext.jsx";
createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <UserProvider>
      <App />
    </UserProvider>
  </AuthProvider>
);
