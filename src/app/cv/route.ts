import { CV_PDF_BASE64 } from "@/data/cvBase64";

// Menyajikan CV asli pemilik portofolio sebagai unduhan PDF dari domain
// sendiri (tombol Download CV di section About menunjuk ke sini).
export function GET() {
  const bytes = Buffer.from(CV_PDF_BASE64, "base64");
  return new Response(bytes, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="CV-Yuga-Adi-Kusuma.pdf"',
      "Cache-Control": "public, max-age=86400",
    },
  });
}
