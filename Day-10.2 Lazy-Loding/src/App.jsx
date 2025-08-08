import React from "react";
import { Routes, Route } from "react-router-dom"

import Main from "./Componets/Main";
import { Suspense } from "react";
// ====================================
const Dashboard = React.lazy(() => import('./Componets/Dashboard'))
const Profile = React.lazy(() => import('./Componets/Profile'))



function App() {
  return (
    <div>
      <h1> App</h1><br />
      <Main />
      <Routes>
        {/* <Route element={<Dashboard />} path="/dashboard" />
        <Route element={<Profile />} path="/profile" /> */}
        <Route element={<Suspense fallback="lodaing...1"><Dashboard /></Suspense>} path="/dashboard" />
        <Route element={<Suspense fallback="loding..2"><Profile /></Suspense>} path="/profile" />
      </Routes>
    </div>

  )
}

export default App