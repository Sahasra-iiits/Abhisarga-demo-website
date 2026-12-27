/**
 * SERVER-SIDE GOOGLE DRIVE STORAGE ADAPTER
 *
 * Never import this file inside client components.
 * Configure securely via server-side environment variables once the
 * Abhisarga organizing team provides the official Drive folder & service account:
 *
 *   GOOGLE_DRIVE_FOLDER_ID=<official-folder-id>
 *   GOOGLE_SERVICE_ACCOUNT_CREDENTIALS=<json-string-of-service-account-key>
 */

export interface DriveUploadResult {
  uploaded: boolean;
  configured: boolean;
  fileId?: string;
  message: string;
}

export function isGoogleDriveConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_DRIVE_FOLDER_ID &&
      process.env.GOOGLE_SERVICE_ACCOUNT_CREDENTIALS
  );
}

/**
 * Placeholder upload interface ready for googleapis Drive v3 integration.
 * Refuses to fake a successful upload when credentials are absent.
 */
export async function uploadDesignToDrive(params: {
  submissionId: string;
  filename: string;
  mimeType: string;
  sizeBytes: number;
}): Promise<DriveUploadResult> {
  if (!isGoogleDriveConfigured()) {
    return {
      uploaded: false,
      configured: false,
      message:
        "Google Drive storage is not yet configured. Set GOOGLE_DRIVE_FOLDER_ID and GOOGLE_SERVICE_ACCOUNT_CREDENTIALS on the server to enable live Drive uploads.",
    };
  }

  // Once credentials are provisioned, authenticate using JWT/service account
  // and upload the validated stream into process.env.GOOGLE_DRIVE_FOLDER_ID.
  void params;
  return {
    uploaded: false,
    configured: true,
    message: "Google Drive adapter credentials detected; attach googleapis stream uploader before production launch.",
  };
}
