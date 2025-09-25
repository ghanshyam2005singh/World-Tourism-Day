import html2canvas from "html2canvas";
import jsPDF from "jspdf";

/**
 * Exports a DOM element as a PDF.
 * @param elementId The id of the DOM element to export (e.g., certificate preview div)
 * @param fileName The name of the PDF file to download
 */
export async function exportCertificateAsPDF(elementId: string, fileName = "certificate.pdf") {
  const input = document.getElementById(elementId);
  if (!input) {
    throw new Error("Certificate element not found");
  }

  // Use html2canvas to render the element
  const canvas = await html2canvas(input, { scale: 2 });
  const imgData = canvas.toDataURL("image/png");

  // Create PDF
  const pdf = new jsPDF({
    orientation: "landscape",
    unit: "pt",
    format: [canvas.width, canvas.height],
  });

  pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
  pdf.save(fileName);
}