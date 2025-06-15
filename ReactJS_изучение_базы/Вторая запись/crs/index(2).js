import { createRoot } from "react-dom/client";
import React from "react";
import App from './App'
import './css/main.css'

const root = createRoot(document.getElementById("app"));

root.render(<App />);
