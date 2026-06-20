import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { DataProvider } from "./context/DataContext";
import { ProtectedLayout } from "./components/ProtectedLayout";
import { LoginPage } from "./pages/LoginPage";
import { HomePage } from "./pages/HomePage";
import { IngresoHistoriaPage } from "./pages/IngresoHistoriaPage";
import { ConsultaPacientesPage } from "./pages/ConsultaPacientesPage";
import { AdminPage } from "./pages/AdminPage";

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route element={<ProtectedLayout />}>
            <Route path="/home" element={<HomePage />} />
            <Route path="/ingreso" element={<IngresoHistoriaPage />} />
            <Route path="/consulta" element={<ConsultaPacientesPage />} />
          </Route>

          <Route element={<ProtectedLayout requireRole="admin" />}>
            <Route path="/admin" element={<AdminPage />} />
          </Route>

          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </DataProvider>
    </AuthProvider>
  );
}