"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export default function Audit() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState("");

  const handleAudit = async () => {
    if (!code) return;
    setLoading(true);
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await res.json();
      setReport(data.auditReport || data.error);
    } catch (err) {
      setReport("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-6xl w-full mx-auto">
        {/* Code Editor */}
        <Card className="overflow-hidden">
          <CardHeader className="border-b bg-muted/40 py-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Source Code
            </CardTitle>
          </CardHeader>

          <CardContent className="p-0">
            <div className="bg-zinc-950 text-zinc-100 min-h-[450px]">
              <Textarea
                placeholder="// Paste your code here..."
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="
              min-h-[400px]
              resize-none
              rounded-none
              border-0
              bg-transparent
              font-mono
              text-sm
              focus-visible:ring-0
              p-5
            "
              />
            </div>

            <div className="p-4 border-t">
              <Button
                className="w-full"
                onClick={handleAudit}
                disabled={loading || !code}
              >
                {loading ? "Auditing Code..." : "Review Code"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* AI Report */}
        <Card className="overflow-hidden">
          <CardHeader className="border-b bg-muted/40 py-3">
            <CardTitle className="text-sm flex items-center gap-2">
              🤖 AI Audit Report
            </CardTitle>
          </CardHeader>

          <CardContent className="p-0">
            <div
              className="
          min-h-[450px]
          bg-zinc-900
          text-zinc-100
          p-5
          overflow-auto
        "
            >
              {report ? (
                <pre
                  className="
              whitespace-pre-wrap
              font-mono
              text-sm
              leading-relaxed
            "
                >
                  {report}
                </pre>
              ) : (
                <div
                  className="
              h-full
              flex
              items-center
              justify-center
              text-zinc-400
              text-sm
            "
                >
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
