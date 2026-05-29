import { useEffect, useState } from "react";
import AuthPage from "./components/AuthPage.jsx";
import HomePage from "./components/HomePage.jsx";

function getPageFromHash() {
  const hash = window.location.hash.replace("#", "");
  if (hash === "login" || hash === "register") return hash;
  return "home";
}

export default function App() {
  const [page, setPage] = useState(getPageFromHash);

  useEffect(() => {
    const handleHashChange = () => setPage(getPageFromHash());
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  if (page === "login") return <AuthPage mode="login" />;
  if (page === "register") return <AuthPage mode="register" />;
  return <HomePage />;
}
