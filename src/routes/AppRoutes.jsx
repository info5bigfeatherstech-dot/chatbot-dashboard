import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "@/components/layout/MainLayout";
import AITools from "@/pages/AITools";
import Conversations from "@/pages/Conversations";
import Customers from "@/pages/Customers";
import Dashboard from "@/pages/Dashboard";
import Languages from "@/pages/Languages";
import ModelsAPI from "@/pages/ModelsAPI";
import PerformanceLogs from "@/pages/PerformanceLogs";
import SecurityLimits from "@/pages/SecurityLimits";
import Settings from "@/pages/Settings";
import UsageCosts from "@/pages/UsageCosts";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="conversations" element={<Conversations />} />
        <Route
          path="conversations/:conversationId"
          element={<Conversations />}
        />
        <Route path="customers" element={<Customers />} />
        <Route path="customers/:customerId" element={<Customers />} />
        <Route path="ai-tools" element={<AITools />} />
        <Route path="ai-tools/:toolId" element={<AITools />} />
        <Route path="models-api" element={<ModelsAPI />} />
        <Route path="usage-costs" element={<UsageCosts />} />
        <Route path="performance-logs" element={<PerformanceLogs />} />
        <Route path="performance-logs/:logId" element={<PerformanceLogs />} />
        <Route path="security-limits" element={<SecurityLimits />} />
        <Route path="languages" element={<Languages />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}
