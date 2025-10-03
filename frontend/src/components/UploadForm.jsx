import React, { useState } from "react";

function UploadForm({ setOutput, setError, setLoading, isLoading }) {
  const [file, setFile] = useState(null);
  const [files, setFiles] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [multipleMode, setMultipleMode] = useState(false);

  // Desteklenen dosya türleri
  const allowedTypes = ['.pdf', '.docx', '.doc', '.txt', '.md', '.rtf'];
  const maxFileSize = 10 * 1024 * 1024; // 10MB

  const validateFile = (file) => {
    if (!file) return "Dosya seçilmedi";
    
    const ext = '.' + file.name.split('.').pop().toLowerCase();
    if (!allowedTypes.includes(ext)) {
      return `Desteklenmeyen dosya türü. Desteklenen türler: ${allowedTypes.join(', ')}`;
    }
    
    if (file.size > maxFileSize) {
      return "Dosya boyutu çok büyük (max 10MB)";
    }
    
    return null;
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    
    if (multipleMode) {
      const validFiles = [];
      let hasError = false;
      
      for (const selectedFile of selectedFiles) {
        const error = validateFile(selectedFile);
        if (error) {
          setError(error);
          hasError = true;
          break;
        } else {
          validFiles.push(selectedFile);
        }
      }
      
      if (!hasError) {
        setError("");
        setFiles(validFiles);
      }
    } else {
      const selectedFile = selectedFiles[0];
      const error = validateFile(selectedFile);
      
      if (error) {
        setError(error);
        setFile(null);
      } else {
        setError("");
        setFile(selectedFile);
      }
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      
      if (multipleMode) {
        const validFiles = [];
        let hasError = false;
        
        for (const droppedFile of droppedFiles) {
          const error = validateFile(droppedFile);
          if (error) {
            setError(error);
            hasError = true;
            break;
          } else {
            validFiles.push(droppedFile);
          }
        }
        
        if (!hasError) {
          setError("");
          setFiles(validFiles);
        }
      } else {
        const droppedFile = droppedFiles[0];
        const error = validateFile(droppedFile);
        
        if (error) {
          setError(error);
          setFile(null);
        } else {
          setError("");
          setFile(droppedFile);
        }
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (multipleMode) {
      if (files.length === 0) {
        setError("Lütfen en az bir dosya seçin");
        return;
      }
    } else {
      if (!file) {
        setError("Lütfen bir dosya seçin");
        return;
      }
    }

      setLoading(true);
      setError("");

      try {
        console.log("Starting upload...");
        console.log("Backend URL: http://localhost:8000");
        console.log("File:", file ? file.name : "No file");
        console.log("Files:", files ? files.length : "No files");
      const formData = new FormData();
      
      if (multipleMode) {
        files.forEach(file => {
          formData.append("files", file);
        });
        
        const res = await fetch("http://localhost:8000/upload-multiple", {
          method: "POST",
          body: formData,
        });
        
        console.log("Upload-multiple response status:", res.status);
        console.log("Upload-multiple response headers:", res.headers);

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || `HTTP ${res.status}: ${res.statusText}`);
        }

        if (data.success) {
          setOutput(data.markdown);
        } else {
          throw new Error(data.error || "Dönüştürme başarısız");
        }
      } else {
        formData.append("file", file);

        const res = await fetch("http://localhost:8000/upload", {
          method: "POST",
          body: formData,
        });
        
        console.log("Upload response status:", res.status);
        console.log("Upload response headers:", res.headers);

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || `HTTP ${res.status}: ${res.statusText}`);
        }

        if (data.success) {
          setOutput(data.markdown);
        } else {
          throw new Error(data.error || "Dönüştürme başarısız");
        }
      }
      } catch (error) {
        console.error("Upload error:", error);
        console.error("Error details:", {
          name: error.name,
          message: error.message,
          stack: error.stack
        });
        setError(error.message || "Dosya yüklenirken bir hata oluştu");
      } finally {
        setLoading(false);
      }
  };

  return (
    <div style={{
      background: "#fff",
      border: "2px dashed #ddd",
      borderRadius: 12,
      padding: 40,
      textAlign: "center",
      marginBottom: 30,
      transition: "all 0.3s ease",
      borderColor: dragActive ? "#3498db" : "#ddd",
      backgroundColor: dragActive ? "#f8f9ff" : "#fff"
    }}>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 20 }}>
          <div style={{ 
            display: "flex", 
            gap: 10, 
            marginBottom: 15,
            justifyContent: "center"
          }}>
            <button
              type="button"
              onClick={() => {
                setMultipleMode(false);
                setFile(null);
                setFiles([]);
                setError("");
              }}
              style={{
                background: !multipleMode ? "#27ae60" : "#95a5a6",
                color: "white",
                border: "none",
                padding: "8px 16px",
                borderRadius: 6,
                cursor: "pointer",
                fontSize: "14px"
              }}
            >
              📄 Tek Dosya
            </button>
            <button
              type="button"
              onClick={() => {
                setMultipleMode(true);
                setFile(null);
                setFiles([]);
                setError("");
              }}
              style={{
                background: multipleMode ? "#27ae60" : "#95a5a6",
                color: "white",
                border: "none",
                padding: "8px 16px",
                borderRadius: 6,
                cursor: "pointer",
                fontSize: "14px"
              }}
            >
              📚 Çoklu Dosya
            </button>
          </div>
        </div>

        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          style={{
            padding: 20,
            border: "2px dashed #ccc",
            borderRadius: 8,
            marginBottom: 20,
            cursor: "pointer",
            transition: "all 0.3s ease",
            borderColor: dragActive ? "#3498db" : "#ccc",
            backgroundColor: dragActive ? "#f0f8ff" : "#fafafa"
          }}
        >
          <div style={{ fontSize: "3rem", marginBottom: 15 }}>📁</div>
          <p style={{ 
            fontSize: "1.1rem", 
            color: "#666", 
            margin: "0 0 10px 0" 
          }}>
            {multipleMode ? "Dosyaları buraya sürükleyin veya seçin" : "Dosyayı buraya sürükleyin veya seçin"}
          </p>
          <p style={{ 
            fontSize: "0.9rem", 
            color: "#999", 
            margin: 0 
          }}>
            Desteklenen formatlar: PDF, DOCX, DOC, TXT, MD, RTF (max 10MB)
            {multipleMode && " • Maksimum 10 dosya"}
          </p>
          <input
            type="file"
            onChange={handleFileChange}
            accept={allowedTypes.join(',')}
            multiple={multipleMode}
            style={{ display: "none" }}
            id="file-input"
          />
          <label
            htmlFor="file-input"
            style={{
              display: "inline-block",
              background: "#3498db",
              color: "white",
              padding: "10px 20px",
              borderRadius: 6,
              cursor: "pointer",
              marginTop: 15,
              fontSize: "14px"
            }}
          >
            📂 {multipleMode ? "Dosyaları Seç" : "Dosya Seç"}
          </label>
        </div>

        {!multipleMode && file && (
          <div style={{
            background: "#e8f5e8",
            border: "1px solid #4caf50",
            borderRadius: 8,
            padding: 15,
            marginBottom: 20,
            textAlign: "left"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: "1.2rem" }}>📄</span>
              <div>
                <div style={{ fontWeight: "bold", color: "#2e7d32" }}>
                  {file.name}
                </div>
                <div style={{ fontSize: "0.9rem", color: "#666" }}>
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </div>
              </div>
            </div>
          </div>
        )}

        {multipleMode && files.length > 0 && (
          <div style={{
            background: "#e8f5e8",
            border: "1px solid #4caf50",
            borderRadius: 8,
            padding: 15,
            marginBottom: 20,
            textAlign: "left"
          }}>
            <div style={{ marginBottom: 10, fontWeight: "bold", color: "#2e7d32" }}>
              📚 Seçilen Dosyalar ({files.length})
            </div>
            {files.map((file, index) => (
              <div key={index} style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: 10,
                marginBottom: 8,
                padding: "8px 0",
                borderBottom: index < files.length - 1 ? "1px solid #ddd" : "none"
              }}>
                <span style={{ fontSize: "1.1rem" }}>📄</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: "bold", color: "#2e7d32", fontSize: "0.9rem" }}>
                    {file.name}
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "#666" }}>
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const newFiles = files.filter((_, i) => i !== index);
                    setFiles(newFiles);
                  }}
                  style={{
                    background: "#e74c3c",
                    color: "white",
                    border: "none",
                    borderRadius: 4,
                    padding: "4px 8px",
                    cursor: "pointer",
                    fontSize: "12px"
                  }}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        <button
          type="submit"
          disabled={(!multipleMode && !file) || (multipleMode && files.length === 0) || isLoading}
          style={{
            background: isLoading ? "#95a5a6" : "#27ae60",
            color: "white",
            border: "none",
            padding: "12px 30px",
            borderRadius: 8,
            cursor: isLoading ? "not-allowed" : "pointer",
            fontSize: "16px",
            fontWeight: "bold",
            transition: "all 0.3s ease",
            opacity: ((!multipleMode && !file) || (multipleMode && files.length === 0) || isLoading) ? 0.6 : 1
          }}
        >
          {isLoading ? (
            <>
              <span style={{ marginRight: 8 }}>⏳</span>
              {multipleMode ? "Analiz ediliyor..." : "Analiz ediliyor..."}
            </>
          ) : (
            <>
              <span style={{ marginRight: 8 }}>🚀</span>
              {multipleMode ? `DocuMind'e Yükle & Analiz Et (${files.length} dosya)` : "DocuMind'e Yükle & Analiz Et"}
            </>
          )}
        </button>
      </form>
    </div>
  );
}

export default UploadForm;
