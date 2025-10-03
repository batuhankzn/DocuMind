import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import UploadForm from "./components/UploadForm";

function App() {
  const [output, setOutput] = useState("");
  const [summary, setSummary] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summaryType, setSummaryType] = useState("brief");
  const [language, setLanguage] = useState("turkish");
  const [customPrompt, setCustomPrompt] = useState("");
  const [useCustomPrompt, setUseCustomPrompt] = useState(false);

  const handleOutput = (result) => {
    setOutput(result);
    setError("");
  };

  const handleError = (errorMsg) => {
    setError(errorMsg);
    setOutput("");
  };

  const handleLoading = (loading) => {
    setIsLoading(loading);
  };

  const handleSummarize = async () => {
    if (!output.trim()) {
      setError("Önce bir dosya dönüştürün");
      return;
    }

    setIsSummarizing(true);
    setError("");

    try {
      const response = await fetch("http://localhost:8000/summarize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          markdown_content: output,
          summary_type: useCustomPrompt ? "custom" : summaryType,
          language: language,
          custom_prompt: useCustomPrompt ? customPrompt : undefined
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `HTTP ${response.status}: ${response.statusText}`);
      }

      if (data.success) {
        setSummary(data.summary);
      } else {
        throw new Error(data.error || "Özet oluşturulamadı");
      }
    } catch (error) {
      console.error("Summary error:", error);
      setError(error.message || "Özet oluşturulurken bir hata oluştu");
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <div style={{ 
      padding: 20, 
      maxWidth: 1200, 
      margin: "0 auto",
      fontFamily: "system-ui, -apple-system, sans-serif"
    }}>
      <header style={{ textAlign: "center", marginBottom: 40 }}>
        <h1 style={{ 
          color: "#2c3e50", 
          marginBottom: 10,
          fontSize: "2.5rem",
          fontWeight: "bold"
        }}>
          🧠 DocuMind
        </h1>
        <p style={{ 
          color: "#7f8c8d", 
          fontSize: "1.1rem",
          margin: 0
        }}>
          Akıllı belge analizi ve Markdown dönüştürme platformu
        </p>
        <p style={{ 
          color: "#95a5a6", 
          fontSize: "0.9rem",
          margin: "5px 0 0 0"
        }}>
          PDF, Word, TXT ve diğer belgelerinizi AI ile analiz edin ve Markdown formatına dönüştürün
        </p>
      </header>

      <UploadForm 
        setOutput={handleOutput}
        setError={handleError}
        setLoading={handleLoading}
        isLoading={isLoading}
      />

      {error && (
        <div style={{
          background: "#fee",
          border: "1px solid #fcc",
          borderRadius: 8,
          padding: 15,
          margin: "20px 0",
          color: "#c33"
        }}>
          <strong>❌ Hata:</strong> {error}
        </div>
      )}

      {output && (
        <div style={{ marginTop: 30 }}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 15
          }}>
            <h2 style={{
              color: "#2c3e50",
              margin: 0,
              fontSize: "1.5rem"
            }}>
              🧠 DocuMind AI Analizi
            </h2>
            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={handleSummarize}
                disabled={isSummarizing}
                style={{
                  background: isSummarizing ? "#95a5a6" : "#e67e22",
                  color: "white",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: 6,
                  cursor: isSummarizing ? "not-allowed" : "pointer",
                  fontSize: "14px"
                }}
              >
                {isSummarizing ? "⏳ Analiz ediliyor..." : "🧠 Analiz Et"}
              </button>
            </div>
          </div>

          {/* Prompt Seçimi */}
          <div style={{
            background: "#f8f9fa",
            border: "1px solid #e9ecef",
            borderRadius: 8,
            padding: 20,
            marginBottom: 20
          }}>
            <h3 style={{ margin: "0 0 15px 0", color: "#2c3e50", fontSize: "1.1rem" }}>
              🎯 DocuMind Analiz Türü
            </h3>
            
            <div style={{ marginBottom: 15 }}>
              <label style={{ display: "flex", alignItems: "center", marginBottom: 10, cursor: "pointer" }}>
                <input
                  type="radio"
                  name="promptType"
                  checked={!useCustomPrompt}
                  onChange={() => setUseCustomPrompt(false)}
                  style={{ marginRight: 8 }}
                />
                <span style={{ fontWeight: "bold" }}>Hazır Şablonlar</span>
              </label>
              
              {!useCustomPrompt && (
                <div style={{ marginLeft: 20, display: "flex", gap: 15, flexWrap: "wrap" }}>
                  <div>
                    <label style={{ display: "block", marginBottom: 5, fontSize: "14px" }}>Analiz Türü:</label>
                    <select
                      value={summaryType}
                      onChange={(e) => setSummaryType(e.target.value)}
                      style={{
                        padding: "6px 12px",
                        borderRadius: 4,
                        border: "1px solid #ddd",
                        fontSize: "14px"
                      }}
                    >
                      <option value="brief">📊 Hızlı Analiz</option>
                      <option value="detailed">📋 Kapsamlı Analiz</option>
                      <option value="bullet_points">📝 Madde Madde Analiz</option>
                    </select>
                  </div>
                  
                  <div>
                    <label style={{ display: "block", marginBottom: 5, fontSize: "14px" }}>Dil:</label>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      style={{
                        padding: "6px 12px",
                        borderRadius: 4,
                        border: "1px solid #ddd",
                        fontSize: "14px"
                      }}
                    >
                      <option value="turkish">🇹🇷 Türkçe</option>
                      <option value="english">🇺🇸 English</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            <div>
              <label style={{ display: "flex", alignItems: "center", marginBottom: 10, cursor: "pointer" }}>
                <input
                  type="radio"
                  name="promptType"
                  checked={useCustomPrompt}
                  onChange={() => setUseCustomPrompt(true)}
                  style={{ marginRight: 8 }}
                />
                <span style={{ fontWeight: "bold" }}>Özel Analiz</span>
              </label>
              
              {useCustomPrompt && (
                <div style={{ marginLeft: 20 }}>
                  <textarea
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    placeholder="Özel analiz talimatı verin... Örnek: Bu belgeyi analiz edip SWOT analizi yapın."
                    style={{
                      width: "100%",
                      minHeight: "80px",
                      padding: "10px",
                      borderRadius: 4,
                      border: "1px solid #ddd",
                      fontSize: "14px",
                      resize: "vertical"
                    }}
                  />
                  <div style={{ fontSize: "12px", color: "#7f8c8d", marginTop: 5 }}>
                    💡 İpucu: Hangi analizi istediğinizi belirtin (SWOT, risk analizi, özet, vb.)
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {summary && (
        <div style={{ marginTop: 30 }}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 15
          }}>
            <h2 style={{
              color: "#2c3e50",
              margin: 0,
              fontSize: "1.5rem"
            }}>
              📊 DocuMind Analiz Raporu
            </h2>
            <button
              onClick={() => {
                navigator.clipboard.writeText(summary);
                alert("Analiz raporu panoya kopyalandı!");
              }}
              style={{
                background: "#9b59b6",
                color: "white",
                border: "none",
                padding: "8px 16px",
                borderRadius: 6,
                cursor: "pointer",
                fontSize: "14px"
              }}
            >
              📋 Kopyala
            </button>
          </div>
          <div style={{ 
            background: "#f0f8ff", 
            border: "1px solid #b3d9ff",
            borderRadius: 8,
            padding: 20, 
            fontSize: "14px",
            lineHeight: "1.6",
            color: "#2c3e50"
          }}>
            <ReactMarkdown
              components={{
                h1: ({children}) => <h1 style={{color: "#2c3e50", fontSize: "1.5rem", marginBottom: "1rem", borderBottom: "2px solid #3498db", paddingBottom: "0.5rem"}}>{children}</h1>,
                h2: ({children}) => <h2 style={{color: "#2c3e50", fontSize: "1.3rem", marginTop: "1.5rem", marginBottom: "0.8rem", borderLeft: "4px solid #3498db", paddingLeft: "0.8rem"}}>{children}</h2>,
                h3: ({children}) => <h3 style={{color: "#2c3e50", fontSize: "1.1rem", marginTop: "1.2rem", marginBottom: "0.6rem"}}>{children}</h3>,
                ul: ({children}) => <ul style={{marginLeft: "1.5rem", marginBottom: "1rem"}}>{children}</ul>,
                ol: ({children}) => <ol style={{marginLeft: "1.5rem", marginBottom: "1rem"}}>{children}</ol>,
                li: ({children}) => <li style={{marginBottom: "0.3rem"}}>{children}</li>,
                p: ({children}) => <p style={{marginBottom: "0.8rem"}}>{children}</p>,
                strong: ({children}) => <strong style={{color: "#2c3e50", fontWeight: "bold"}}>{children}</strong>,
                em: ({children}) => <em style={{color: "#7f8c8d", fontStyle: "italic"}}>{children}</em>,
                code: ({children}) => <code style={{background: "#ecf0f1", padding: "2px 6px", borderRadius: "3px", fontSize: "0.9em", color: "#e74c3c"}}>{children}</code>,
                blockquote: ({children}) => <blockquote style={{borderLeft: "4px solid #3498db", paddingLeft: "1rem", marginLeft: "0", color: "#7f8c8d", fontStyle: "italic"}}>{children}</blockquote>,
                hr: () => <hr style={{border: "none", borderTop: "2px solid #bdc3c7", margin: "1.5rem 0"}} />
              }}
            >
              {summary}
            </ReactMarkdown>
          </div>
        </div>
      )}

      {output && (
        <div style={{ marginTop: 30 }}>
          <div style={{ 
            display: "flex", 
            justifyContent: "space-between", 
            alignItems: "center",
            marginBottom: 15
          }}>
            <h2 style={{ 
              color: "#2c3e50", 
              margin: 0,
              fontSize: "1.5rem"
            }}>
              📝 DocuMind Markdown Çıktısı
            </h2>
            <button
              onClick={() => {
                navigator.clipboard.writeText(output);
                alert("Markdown çıktısı panoya kopyalandı!");
              }}
              style={{
                background: "#3498db",
                color: "white",
                border: "none",
                padding: "8px 16px",
                borderRadius: 6,
                cursor: "pointer",
                fontSize: "14px"
              }}
            >
              📋 Kopyala
            </button>
          </div>
          <div style={{ 
            background: "#f8f9fa", 
            border: "1px solid #e9ecef",
            borderRadius: 8,
            padding: 20, 
            fontSize: "14px",
            lineHeight: "1.5",
            overflow: "auto",
            maxHeight: "500px"
          }}>
            <ReactMarkdown
              components={{
                h1: ({children}) => <h1 style={{color: "#2c3e50", fontSize: "1.4rem", marginBottom: "0.8rem", borderBottom: "2px solid #3498db", paddingBottom: "0.4rem"}}>{children}</h1>,
                h2: ({children}) => <h2 style={{color: "#2c3e50", fontSize: "1.2rem", marginTop: "1.2rem", marginBottom: "0.6rem", borderLeft: "3px solid #3498db", paddingLeft: "0.6rem"}}>{children}</h2>,
                h3: ({children}) => <h3 style={{color: "#2c3e50", fontSize: "1rem", marginTop: "1rem", marginBottom: "0.4rem"}}>{children}</h3>,
                ul: ({children}) => <ul style={{marginLeft: "1.2rem", marginBottom: "0.8rem"}}>{children}</ul>,
                ol: ({children}) => <ol style={{marginLeft: "1.2rem", marginBottom: "0.8rem"}}>{children}</ol>,
                li: ({children}) => <li style={{marginBottom: "0.2rem"}}>{children}</li>,
                p: ({children}) => <p style={{marginBottom: "0.6rem"}}>{children}</p>,
                strong: ({children}) => <strong style={{color: "#2c3e50", fontWeight: "bold"}}>{children}</strong>,
                em: ({children}) => <em style={{color: "#7f8c8d", fontStyle: "italic"}}>{children}</em>,
                code: ({children}) => <code style={{background: "#ecf0f1", padding: "1px 4px", borderRadius: "2px", fontSize: "0.85em", color: "#e74c3c"}}>{children}</code>,
                blockquote: ({children}) => <blockquote style={{borderLeft: "3px solid #3498db", paddingLeft: "0.8rem", marginLeft: "0", color: "#7f8c8d", fontStyle: "italic"}}>{children}</blockquote>,
                hr: () => <hr style={{border: "none", borderTop: "1px solid #bdc3c7", margin: "1rem 0"}} />
              }}
            >
              {output}
            </ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
