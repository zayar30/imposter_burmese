import { useEffect, useId, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";

export default function QrScanner({ onScan, onCancel, copy }) {
  const generatedId = useId();
  const scannerId = `qr-reader-${generatedId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [error, setError] = useState("");
  const onScanRef = useRef(onScan);
  const copyRef = useRef(copy);

  useEffect(() => {
    onScanRef.current = onScan;
  }, [onScan]);
  useEffect(() => {
    copyRef.current = copy;
  }, [copy]);

  useEffect(() => {
    const scanner = new Html5Qrcode(scannerId);
    let active = true;
    const startPromise = scanner.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: { width: 240, height: 240 } },
      (value) => {
        if (!active) return;
        active = false;
        scanner.stop()
          .then(() => scanner.clear())
          .then(() => onScanRef.current(value))
          .catch((scanError) => setError(scanError.message || "Could not stop the camera."));
      },
      () => {},
    ).then(() => {
      if (!active && scanner.isScanning) return scanner.stop().then(() => scanner.clear());
      return undefined;
    }).catch((scanError) => {
      if (active) setError(copyRef.current.camera);
    });

    return () => {
      active = false;
      startPromise.then(() => {
        if (scanner.isScanning) return scanner.stop().then(() => scanner.clear());
        return undefined;
      }).catch((scanError) => {
        console.error("Could not stop QR scanner:", scanError);
      });
    };
  }, [scannerId]);

  return (
    <div className="qr-scanner-backdrop">
      <section className="qr-scanner card" role="dialog" aria-modal="true" aria-label="Scan room QR code">
        <h2>{copy.scanTitle}</h2>
        <div id={scannerId} />
        {error && <p className="multiplayer-error">{error}</p>}
        <button className="secondary-button" onClick={onCancel}>{copy.close}</button>
      </section>
    </div>
  );
}
