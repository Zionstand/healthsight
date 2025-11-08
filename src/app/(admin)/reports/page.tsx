import { Metadata } from "next";
import PowerBIReport from "@/components/reports/PowerBIReport";

export const metadata: Metadata = {
  title: "Reports & Analytics | HealthSight",
  description: "View comprehensive reports and analytics dashboards",
};

// Disable static generation for this page since it contains client-side only components
export const dynamic = 'force-dynamic';

// Parse the Power BI embed URL to extract reportId
// URL: https://app.powerbi.com/view?r=eyJrIjoiYWM4NDZmZjMtYWU5OC00OWYwLTgxNWEtODM1NzgwYWQxYTg4IiwidCI6IjJkZjMyNDhlLTc5YTItNGI5NC1iNzM1LTA1NTZkMTVhNTkzZiJ9&pageName=f87eebf6820a8b10ad58
const POWER_BI_EMBED_URL = "https://app.powerbi.com/view?r=eyJrIjoiYWM4NDZmZjMtYWU5OC00OWYwLTgxNWEtODM1NzgwYWQxYTg4IiwidCI6IjJkZjMyNDhlLTc5YTItNGI5NC1iNzM1LTA1NTZkMTVhNTkzZiJ9&pageName=f87eebf6820a8b10ad58";
const REPORT_ID = "ac846ff3-ae98-49f0-815a-835780ad1a88"; // Extracted from the encoded URL

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Reports & Analytics
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Comprehensive analytics and insights for PHC facilities
        </p>
      </div>

      <PowerBIReport
        title=""
        embedUrl={POWER_BI_EMBED_URL}
        reportId={REPORT_ID}
      />
    </div>
  );
}
