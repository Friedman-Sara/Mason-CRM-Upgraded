import React, { useRef, useState } from "react";
import axios from "axios";
import "./FileUpload.css";

interface FileUploadProps {
    customerId?: number;
    getCustomerData: () => void;
}

export function FileUpload({ customerId, getCustomerData }: FileUploadProps): JSX.Element {
    const [file, setFile] = useState<File | null>();
    const [isDragActive, setIsDragActive] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files.length > 0) {
            setFile(event.target.files[0]);
        }
    };

    const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        setIsDragActive(false);
        if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
            setFile(event.dataTransfer.files[0]);
        }
    };

    const handleFileUpload = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        try {
            setIsUploading(true);
            await axios.post(`http://localhost:3002/api/customer/${customerId}/upload`, formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            getCustomerData();
            setFile(null);
            if (inputRef.current) inputRef.current.value = "";
        } catch (error: any) {
            console.log(`Error uploading file: ${error.message}`);
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="FileUpload">
            <form onSubmit={handleFileUpload}>
                <label
                    className={`drag-drop-zone ${isDragActive ? "active" : ""} ${file ? "has-file" : ""}`}
                    onDragOver={(event) => { event.preventDefault(); setIsDragActive(true); }}
                    onDragLeave={() => setIsDragActive(false)}
                    onDrop={handleDrop}
                >
                    <input
                        ref={inputRef}
                        type="file"
                        onChange={handleFileChange}
                        className="file-input"
                    />
                    <div className="drop-icon" aria-hidden="true">⇪</div>
                    <p className="drop-title">{file ? file.name : "גררו קובץ לכאן או לחצו לבחירה"}</p>
                    <p className="drop-hint">מסמכים, תמונות או קבצי PDF</p>
                </label>

                <button type="submit" className="btn-primary upload-btn" disabled={!file || isUploading}>
                    {isUploading ? "מעלה..." : "העלאה"}
                </button>
            </form>
        </div>
    );
}
