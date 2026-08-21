"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { cax } from "@/lib/cax";
import { AuditResponse } from "./types/audit";

export default function Audit() {
  const [code, setCode] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [report, setReport] = useState<string>("");

  const handleAudit = async () => {
    try {
      const { data } = await cax.post<AuditResponse>("/api/audit/", { code });
      setReport(data?.auditReport);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to generate report";
      console.log("eror message", errorMessage);
    }
  };
  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-6xl w-full mx-auto my-7">
        <Card className="overflow-hidden flex flex-col h-[550px]">
          <CardHeader className="border-b bg-muted/40 py-3 shrink-0">
            <CardTitle className="text-sm flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Source Code
            </CardTitle>
          </CardHeader>

          <CardContent className="p-0 flex-1 flex flex-col min-h-0">
            <div className="bg-zinc-950 text-zinc-100 flex-1 overflow-y-auto">
              <Textarea
                placeholder="// Paste your code here..."
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="h-full min-h-full resize-none rounded-none border-0 bg-transparent font-mono text-sm focus-visible:ring-0 p-5"
              />
            </div>

            <div className="p-4 border-t shrink-0">
              <Button
                className="w-full"
                onClick={handleAudit}
                disabled={loading || !code.trim()}
              >
                {loading ? "Auditing Code..." : "Review Code"}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden flex flex-col h-[550px]">
          <CardHeader className="border-b bg-muted/40 py-3 shrink-0">
            <CardTitle className="text-sm flex items-center gap-2">
              🤖 AI Audit Report
            </CardTitle>
          </CardHeader>

          <CardContent className="p-0 flex-1 min-h-0">
            <div className="h-full bg-zinc-900 text-zinc-100 p-5 overflow-y-auto">
              {report ? (
                <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed">
                  {report}
                </pre>
              ) : (
                <div className="h-full flex items-center justify-center text-zinc-400 text-sm">
                  AI feedback will appear here...
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
