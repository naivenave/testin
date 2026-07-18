import React from 'react'
import { useNavigate } from 'react-router-dom'

const BackHeader = () => {
    const navigate = useNavigate()
    return (
        <header style={styles.backRow}>
            <button
                type="button"
                onClick={() => navigate('/')}
                style={styles.backButton}
            >
                ⬅️ Dashboard Par Wapas Chalein
            </button>
        </header>
    )
}
const styles: { [key: string]: React.CSSProperties } = {
    backRow: {
        display: 'flex',
        justifyContent: 'flex-start',
        marginBottom: '16px',
        width: '100%',
        position: 'fixed',
        zIndex: 2,
        background: '#fff',
        borderBottom: '0.5px solid #0f0f0f'
    },
    backButton: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        backgroundColor: 'transparent',
        border: 'none',
        color: '#4b5563', // Soft Charcoal color
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
        padding: '12px',
        WebkitTapHighlightColor: 'transparent',
    }
}

export default BackHeader