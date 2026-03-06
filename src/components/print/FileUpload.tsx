'use client'

import { useRef, useState } from 'react'

interface FileUploadProps {
    file: File | null
    onFileSelect: (file: File | null) => void
    pages: number
}

export default function FileUpload({ file, onFileSelect, pages }: FileUploadProps) {
    const fileRef = useRef<HTMLInputElement>(null)
    const [drag, setDrag] = useState(false)

    function handleFile(f: File | undefined) {
        if (!f) return
        onFileSelect(f)
    }

    return (
        <div
            className={`upload-zone ${drag ? 'drag' : ''} ${file ? 'filled' : ''}`}
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => {
                e.preventDefault()
                setDrag(true)
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
                e.preventDefault()
                setDrag(false)
                handleFile(e.dataTransfer.files[0])
            }}
        >
            <div className="upload-icn">{file ? '📄' : '☁️'}</div>
            <div className="upload-title">
                {file ? file.name : 'Upload Your Document'}
            </div>
            <div className="upload-sub">
                {file
                    ? `~${pages} pages detected · Tap to change`
                    : 'PDF, DOCX, JPG, PNG · Tap or drag & drop'}
            </div>
            {file && (
                <button
                    className="btn-plain"
                    style={{ marginTop: 8, display: 'inline-block' }}
                    onClick={(e) => {
                        e.stopPropagation()
                        onFileSelect(null)
                    }}
                >
                    Remove ×
                </button>
            )}
            <input
                ref={fileRef}
                type="file"
                style={{ display: 'none' }}
                accept=".pdf,.docx,.jpg,.png"
                onChange={(e) => handleFile(e.target.files?.[0])}
            />
        </div>
    )
}
