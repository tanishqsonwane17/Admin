import React from "react";
import AnalyticsCards from "../components/AnalyticsCards";
import Charts from "../components/Charts";
import RecentActivity from "../components/RecentActivity";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <AnalyticsCards />
      <Charts />
      <RecentActivity />
    </div>
  );
};

export default Dashboard;
