import React, { useState, useRef } from 'react';
import Papa from 'papaparse';
import { UploadCloud, FileText, CheckCircle, AlertTriangle } from 'lucide-react';
import './BulkUpload.css';

const BulkUpload = () => {
  const [formData, setFormData] = useState({
    academicYear: '',
    semester: '',
    courseName: '',
    section: ''
  });
  
  const [file, setFile] = useState(null);
  const [csvData, setCsvData] = useState([]);
  const [headers, setHeaders] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  
  const fileInputRef = useRef(null);

  const handleDropdownChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.type !== 'text/csv' && !selectedFile.name.endsWith('.csv')) {
        setError('Please upload a valid CSV file.');
        setFile(null);
        setCsvData([]);
        setHeaders([]);
        return;
      }
      setError('');
      setFile(selectedFile);
      setSuccess(false);

      Papa.parse(selectedFile, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          if (results.data && results.data.length > 0) {
            setHeaders(Object.keys(results.data[0]));
            setCsvData(results.data);
          } else {
            setError('The CSV file appears to be empty.');
          }
        },
        error: (err) => {
          setError('Error parsing CSV file: ' + err.message);
        }
      });
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      // Create a synthetic event
      handleFileChange({ target: { files: e.dataTransfer.files } });
      e.dataTransfer.clearData();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.academicYear || !formData.semester || !formData.courseName || !formData.section) {
      setError('Please select all required metadata fields.');
      return;
    }
    if (!file || csvData.length === 0) {
      setError('Please upload a valid CSV file with data.');
      return;
    }
    
    // Simulate API submission
    setError('');
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setFile(null);
      setCsvData([]);
      setHeaders([]);
      setFormData({ academicYear: '', semester: '', courseName: '', section: '' });
      if (fileInputRef.current) fileInputRef.current.value = '';
    }, 4000);
  };

  return (
    <div className="page-container">
      <div className="upload-header">
        <h1 className="page-title">Bulk Result Uploader</h1>
        <p className="page-subtitle">Upload student results section-wise via CSV.</p>
      </div>

      <div className="card upload-card">
        {error && (
          <div className="alert-error">
            <AlertTriangle size={18} />
            <span>{error}</span>
          </div>
        )}
        
        {success && (
          <div className="alert-success">
            <CheckCircle size={18} />
            <span>Results uploaded successfully for {formData.courseName} - {formData.section}!</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="metadata-grid">
            <div className="form-group">
              <label className="form-label">Academic Year</label>
              <select 
                name="academicYear" 
                className="input-field select-field"
                value={formData.academicYear}
                onChange={handleDropdownChange}
              >
                <option value="">Select Year</option>
                <option value="2023-2024">2023-2024</option>
                <option value="2024-2025">2024-2025</option>
                <option value="2025-2026">2025-2026</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Semester</label>
              <select 
                name="semester" 
                className="input-field select-field"
                value={formData.semester}
                onChange={handleDropdownChange}
              >
                <option value="">Select Semester</option>
                <option value="Odd">Odd Semester (1,3,5,7)</option>
                <option value="Even">Even Semester (2,4,6,8)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Course Name</label>
              <select 
                name="courseName" 
                className="input-field select-field"
                value={formData.courseName}
                onChange={handleDropdownChange}
              >
                <option value="">Select Course</option>
                <option value="CS101">Computer Science 101</option>
                <option value="MA201">Engineering Mathematics II</option>
                <option value="PH102">Applied Physics</option>
                <option value="DB301">Database Systems</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Section</label>
              <select 
                name="section" 
                className="input-field select-field"
                value={formData.section}
                onChange={handleDropdownChange}
              >
                <option value="">Select Section</option>
                <option value="A">Section A</option>
                <option value="B">Section B</option>
                <option value="C">Section C</option>
              </select>
            </div>
          </div>

          <div 
            className={`file-drop-zone ${file ? 'has-file' : ''}`}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current.click()}
          >
            <input 
              type="file" 
              accept=".csv" 
              className="hidden-input" 
              ref={fileInputRef}
              onChange={handleFileChange}
            />
            
            {!file ? (
              <div className="drop-zone-content">
                <div className="upload-icon-circle">
                  <UploadCloud size={32} color="var(--primary-color)" />
                </div>
                <h3>Click or drag file to this area to upload</h3>
                <p>Support for a single CSV file upload.</p>
              </div>
            ) : (
              <div className="file-selected-content">
                <FileText size={48} color="var(--primary-color)" />
                <div className="file-info">
                  <h4>{file.name}</h4>
                  <p>{(file.size / 1024).toFixed(2)} KB • {csvData.length} rows</p>
                </div>
                <button type="button" className="btn-change-file">Change File</button>
              </div>
            )}
          </div>

          {csvData.length > 0 && (
            <div className="preview-container">
              <h3 className="preview-title">Data Preview (First 5 Rows)</h3>
              <div className="table-responsive">
                <table className="preview-table">
                  <thead>
                    <tr>
                      {headers.map((header, index) => (
                        <th key={index}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {csvData.slice(0, 5).map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        {headers.map((header, colIndex) => (
                          <td key={colIndex}>{row[header]}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {csvData.length > 5 && (
                <div className="preview-footer">
                  ...and {csvData.length - 5} more rows.
                </div>
              )}
            </div>
          )}

          <div className="upload-actions">
            <button 
              type="submit" 
              className="btn-primary btn-submit"
              disabled={!file || csvData.length === 0}
            >
              <UploadCloud size={18} />
              <span>Upload Results</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BulkUpload;
