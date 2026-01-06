import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [loading, setLoading] = useState(false);
  const [htmlCode, setHtmlCode] = useState('');

  const processImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      setLoading(true);
      try {
        const res = await axios.post('http://localhost:5000/api/convert', {
          image: reader.result
        });
        setHtmlCode(res.data.html);
      } catch (err) {
        alert("Error connecting to server.");
      }
      setLoading(false);
    };
  };

  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', fontFamily: 'system-ui' }}>
      <h1>Image to dompdf Layout Tool</h1>
      <p>Upload a screenshot to get <b>dompdf-safe</b> (CSS 2.1) HTML code.</p>
      
      <div style={{ border: '2px dashed #ccc', padding: '20px', textAlign: 'center' }}>
        <input type="file" onChange={processImage} accept="image/*" />
      </div>

      {loading && <p>🤖 Analyzing layout & locking styles... Please wait.</p>}

      {htmlCode && (
        <div style={{ marginTop: '30px' }}>
          <h3>Generated dompdf HTML:</h3>
          <textarea 
            readOnly 
            value={htmlCode}
            style={{ width: '100%', height: '300px', fontFamily: 'monospace', padding: '10px' }}
          />
          <button 
            onClick={() => navigator.clipboard.writeText(htmlCode)}
            style={{ marginTop: '10px', padding: '10px 20px', cursor: 'pointer' }}
          >
            Copy to Clipboard
          </button>
        </div>
      )}
    </div>
  );
}

export default App;