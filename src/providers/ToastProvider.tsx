'use client'

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'

interface ToastData {
    msg: string
    type: 'ok' | 'err'
}

interface ToastContextType {
    fire: (msg: string, type?: 'ok' | 'err') => void
}

const ToastContext = createContext<ToastContextType>({ fire: () => { } })

export function useToast() {
    return useContext(ToastContext)
}

function ToastMessage({ msg, type, onDone }: ToastData & { onDone: () => void }) {
    // Auto-dismiss after 2.6s
    useState(() => {
        const t = setTimeout(onDone, 2600)
        return () => clearTimeout(t)
    })

    return <div className={`toast ${type}`}>{msg}</div>
}

export default function ToastProvider({ children }: { children: ReactNode }) {
    const [toast, setToast] = useState<ToastData | null>(null)

    const fire = useCallback((msg: string, type: 'ok' | 'err' = 'ok') => {
        setToast({ msg, type })
    }, [])

    return (
        <ToastContext.Provider value={{ fire }}>
            {children}
            {toast && (
                <ToastMessage
                    msg={toast.msg}
                    type={toast.type}
                    onDone={() => setToast(null)}
                />
            )}
        </ToastContext.Provider>
    )
}
