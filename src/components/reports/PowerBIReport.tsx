"use client";

import { PowerBIEmbed } from "powerbi-client-react";
import { models } from "powerbi-client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface PowerBIReportProps {
  title?: string;
  embedUrl: string;
  reportId: string;
}

export default function PowerBIReport({
  title = "Analytics Dashboard",
  embedUrl,
  reportId,
}: PowerBIReportProps) {
  return (
    <Card className="h-full">
      {title && (
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
      )}
      <CardContent className="p-0">
        <div className="w-full" style={{ height: "calc(100vh - 200px)", minHeight: "600px" }}>
          <PowerBIEmbed
            embedConfig={{
              type: "report",
              id: reportId,
              embedUrl: embedUrl,
              accessToken: undefined, // Public embed doesn't need token
              tokenType: models.TokenType.Embed,
              settings: {
                panes: {
                  filters: {
                    expanded: false,
                    visible: true,
                  },
                  pageNavigation: {
                    visible: true,
                  },
                },
                background: models.BackgroundType.Transparent,
                zoomLevel: 120,
              },
            }}
            cssClassName="power-bi-report-container"
            getEmbeddedComponent={(embeddedReport) => {
              console.log("Power BI Report loaded:", embeddedReport);
            }}
          />
        </div>
      </CardContent>
    </Card>
  );
}
