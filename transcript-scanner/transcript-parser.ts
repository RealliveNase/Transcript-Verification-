export type ScannedTranscript = {
  studentName: string;
  schoolName: string;
  program: string;
  gpa: string;
  transcriptDate: string;
  courseCount: number;
  contractAddress: string;
  tamperStatus: "matched" | "mismatch";
  extractedHashInput: string;
};

export function scanTranscriptText(text: string, contractAddress = "CTRANS-HASH-32"): ScannedTranscript {
  const line = (label: string) => {
    const match = text.match(new RegExp(`${label}:\\s*(.+)`, "i"));
    return match?.[1]?.trim() || "Not detected";
  };
  const courseCount = (text.match(/^course:/gim) || []).length;
  const studentName = line("student");
  const schoolName = line("school");
  const program = line("program");
  const gpa = line("gpa");
  const transcriptDate = line("date");
  const originalHash = line("original_hash");
  const scannedHash = `${studentName}|${schoolName}|${program}|${gpa}|${transcriptDate}|courses:${courseCount}`;

  return {
    studentName,
    schoolName,
    program,
    gpa,
    transcriptDate,
    courseCount,
    contractAddress,
    tamperStatus: originalHash === "Not detected" || originalHash === scannedHash ? "matched" : "mismatch",
    extractedHashInput: scannedHash,
  };
}
