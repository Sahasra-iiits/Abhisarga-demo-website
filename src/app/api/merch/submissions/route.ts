import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { isGoogleDriveConfigured, uploadDesignToDrive } from "@/lib/googleDrive";

const ALLOWED_MIME = new Set([
  "image/png",
  "image/jpeg",
  "application/pdf",
]);
const MAX_BYTES = 15 * 1024 * 1024; // 15 MB

function generateSubmissionId(): string {
  return `ABH-DES-${randomBytes(3).toString("hex").toUpperCase()}`;
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const studentName = String(formData.get("studentName") ?? "").trim();
    const collegeEmail = String(formData.get("collegeEmail") ?? "").trim();
    const studentId = String(formData.get("studentId") ?? "").trim();
    const department = String(formData.get("department") ?? "").trim();
    const designTitle = String(formData.get("designTitle") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();
    const merchType = String(formData.get("merchType") ?? "").trim();
    const acceptedOriginality = formData.get("acceptedOriginality") === "true";
    const acceptedRules = formData.get("acceptedRules") === "true";
    const file = formData.get("designFile");

    if (!studentName || !collegeEmail || !designTitle || !description) {
      return NextResponse.json(
        { ok: false, error: "Please complete all required fields." },
        { status: 400 }
      );
    }
    if (!collegeEmail.includes("@")) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid college email address." },
        { status: 400 }
      );
    }
    if (!["t-shirt", "hoodie", "both"].includes(merchType)) {
      return NextResponse.json(
        { ok: false, error: "Invalid merchandise type selected." },
        { status: 400 }
      );
    }
    if (!acceptedOriginality || !acceptedRules) {
      return NextResponse.json(
        { ok: false, error: "Both the originality declaration and rules acceptance are mandatory." },
        { status: 400 }
      );
    }
    if (!(file instanceof File)) {
      return NextResponse.json(
        { ok: false, error: "Please attach your design file (PNG, JPG, or PDF)." },
        { status: 400 }
      );
    }
    if (!ALLOWED_MIME.has(file.type)) {
      return NextResponse.json(
        { ok: false, error: "Unsupported format. Allowed formats: PNG, JPG/JPEG, PDF." },
        { status: 400 }
      );
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { ok: false, error: "File exceeds the 15 MB upload limit." },
        { status: 400 }
      );
    }

    const submissionId = generateSubmissionId();
    const driveConfigured = isGoogleDriveConfigured();

    // Honest storage check: never pretend files were uploaded to Google Drive if unconfigured
    if (!driveConfigured) {
      return NextResponse.json(
        {
          ok: true,
          status: "integration_pending",
          submissionId,
          driveConfigured: false,
          message:
            "Submission validated successfully! Official Google Drive storage is awaiting organiser credentials, so this file was NOT uploaded to Drive yet.",
          meta: {
            submissionId,
            designTitle,
            merchType,
            department,
            studentIdPresent: Boolean(studentId),
            filename: file.name,
            fileSizeBytes: file.size,
          },
        },
        { status: 202 }
      );
    }

    const upload = await uploadDesignToDrive({
      submissionId,
      filename: file.name,
      mimeType: file.type,
      sizeBytes: file.size,
    });

    return NextResponse.json({
      ok: upload.uploaded,
      status: upload.uploaded ? "uploaded" : "pending_adapter",
      submissionId,
      driveConfigured: true,
      message: upload.message,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process submission request." },
      { status: 500 }
    );
  }
}
