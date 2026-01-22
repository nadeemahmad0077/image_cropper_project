import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase";

import { detectAndWarpDocument } from "../utils/documentDetector.js";
import { renderPdfToCanvas } from "../utils/pdfRenderer.js";

import "../styles/upload.css";

export default function UploadPanel() {
  const [fileQueue, setFileQueue] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [scannedResult, setScannedResult] = useState(null);
  const [processing, setProcessing] = useState(false);

  const addToQueue = (incomingFiles) => {
    const fileArray = Array.from(incomingFiles || []);
    setFileQueue((oldQueue) => oldQueue.concat(fileArray));
  };

  const processNextFile = async () => {
    if (processing) return;
    if (fileQueue.length === 0) return;

    const nextFile = fileQueue[0];
    setSelectedFile(nextFile);
    setProcessing(true);

    try {
      const baseCanvas =
        nextFile.type === "application/pdf"
          ? await renderPdfToCanvas(nextFile)
          : await fileToCanvas(nextFile);

      const transformed = detectAndWarpDocument(baseCanvas);
      const resultCanvas = document.createElement("canvas");

      let usedAutoCrop = true;

      if (transformed) {
        cv.imshow(resultCanvas, transformed);
      } else {
        usedAutoCrop = false;
        resultCanvas.width = baseCanvas.width;
        resultCanvas.height = baseCanvas.height;
        const ctx = resultCanvas.getContext("2d");
        ctx.drawImage(baseCanvas, 0, 0);
      }

      const imageOutput = resultCanvas.toDataURL("image/png");
      setScannedResult(imageOutput);

      await addDoc(collection(db, "uploads"), {
        userId: auth.currentUser.uid,
        filename: nextFile.name,
        autoCrop: usedAutoCrop,
        status: "processed",
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      alert("Scan failed");
    }

    setFileQueue((oldQueue) => oldQueue.slice(1));
    setProcessing(false);
  };

  return (
    <div className="upload-section">
      <h2>Scan Documents</h2>

      <div
        className="drop-zone"
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          addToQueue(event.dataTransfer.files);
        }}
      >
        Drag & drop images or PDFs here
      </div>

      <div className="upload-actions">
        <input
          type="file"
          multiple
          accept="image/*,application/pdf"
          onChange={(event) => addToQueue(event.target.files)}
        />

        <button onClick={processNextFile} disabled={processing}>
          {processing ? "Scanning..." : "Process Next"}
        </button>

        <span>Queue: {fileQueue.length}</span>
      </div>

      {scannedResult && selectedFile && (
        <>
          <div className="preview-wrapper">
            <div className="preview-grid">
              <div className="preview-box">
                <h4>Original</h4>
                <img src={URL.createObjectURL(selectedFile)} alt="original" />
              </div>

              <div className="preview-box">
                <h4>Scanned</h4>
                <img src={scannedResult} alt="scanned" />
              </div>
            </div>
          </div>

          <div className="download-btn">
            <a href={scannedResult} download="scanned.png">
              <button>Download</button>
            </a>
          </div>
        </>
      )}
    </div>
  );
}

function fileToCanvas(file) {
  return new Promise((resolve, reject) => {
    const previewImage = new Image();

    previewImage.onload = () => {
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = previewImage.width;
      tempCanvas.height = previewImage.height;

      const ctx = tempCanvas.getContext("2d");
      ctx.drawImage(previewImage, 0, 0);

      resolve(tempCanvas);
    };

    previewImage.onerror = () => reject(new Error("Image load failed"));
    previewImage.src = URL.createObjectURL(file);
  });
}
