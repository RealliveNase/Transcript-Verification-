import { NextResponse } from "next/server";
import { scanTranscriptText } from "@/transcript-scanner/transcript-parser";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({ text: "" }));
  const scan = scanTranscriptText(String(body.text || ""), String(body.contractAddress || "CTRANS-HASH-32"));

  return NextResponse.json({
    status: scan.tamperStatus === "matched" ? "verified" : "tamper_alert",
    scan,
    proof: "Compare extractedHashInput against the transcript hash stored by the school on Stellar.",
  });
}
