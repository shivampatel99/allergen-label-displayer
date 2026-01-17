import React, { useState } from "react";
import * as XLSX from "xlsx";

export default function FileUpload({ onParsed }) {
  const [error, setError] = useState(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.name.endsWith(".xlsx") && !file.name.endsWith(".csv")) {
      setError("Only Excel or CSV files are supported");
      return;
    }

    const reader = new FileReader();

    reader.onload = (evt) => {
      const workbook = XLSX.read(evt.target.result, { type: "binary" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const data = XLSX.utils.sheet_to_json(sheet);
      onParsed(file, data);
    };

    reader.readAsBinaryString(file);
  };

  return (
    <div>
      <input type="file" accept=".xlsx,.csv" onChange={handleFile} />
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
