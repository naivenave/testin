import React from 'react'
import { useNavigate } from 'react-router-dom'

const LandingPage = () => {
    const navigate = useNavigate()

    const handleNavigate = (e: React.MouseEvent<HTMLButtonElement>) => {
        // Safe check agar click target par data-id na mile (child elements ki wajah se)
        const target = e.currentTarget as HTMLButtonElement;
        const attr = target.getAttribute('data-id');
        if (attr) {
            navigate(attr);
        }
    }

    return (
        <div style={styles.container}>
            {/* Top Welcome Banner */}
            <div style={styles.heroSection}>
                <div style={styles.avatarCircle}>👵🏽</div>
                <h1 style={styles.welcomeText}>Pranam, Mummy! 🙏🏽</h1>
                <p style={styles.subText}>Apni Fixed Deposits (FD) ko manage karna ab ekdum aasan hai.</p>
            </div>

            {/* Quick Stats / Summary Card (Chota sa visually pleasing element) */}
            <div style={styles.summaryCard}>
                <div style={styles.summaryItem}>
                    <span style={styles.summaryEmoji}>💰</span>
                    <span style={styles.summaryTitle}>Safe & Secure</span>
                </div>
                <div style={styles.verticalLine}></div>
                <div style={styles.summaryItem}>
                    <span style={styles.summaryEmoji}>⏳</span>
                    <span style={styles.summaryTitle}>On-Time Reminders</span>
                </div>
            </div>

            {/* Navigation Buttons Container */}
            <div style={styles.buttonContainer}>
                <button
                    onClick={handleNavigate}
                    data-id="/addForm"
                    style={{ ...styles.navButton, ...styles.addButton }}
                >
                    <span style={styles.btnIcon}>➕</span>
                    <div style={styles.btnTextWrapper}>
                        <span style={styles.btnMainText}>Nayi FD Dalein</span>
                        <span style={styles.btnSubText}>Bank name, amount aur date add karein</span>
                    </div>
                </button>

                <button
                    onClick={handleNavigate}
                    data-id="/dashboard"
                    style={{ ...styles.navButton, ...styles.viewButton }}
                >
                    <span style={styles.btnIcon}>📋</span>
                    <div style={styles.btnTextWrapper}>
                        <span style={styles.btnMainText}>FD Dashboard Dekhein</span>
                        <span style={styles.btnSubText}>Saari FDs aur maturity dates check karein</span>
                    </div>
                </button>
            </div>
        </div>
    )
}

// Custom Pure CSS for Premium Look
const styles: { [key: string]: React.CSSProperties } = {
    container: {
        width: '100%',
        minHeight: '100vh',
        backgroundColor: '#f8fafc', // Light elegant background
        padding: '24px 16px',
        boxSizing: 'border-box',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    heroSection: {
        textAlign: 'center',
        marginTop: '20px',
        marginBottom: '24px',
        width: '100%',
    },
    avatarCircle: {
        fontSize: '40px',
        backgroundColor: '#e0f2fe',
        width: '70px',
        height: '70px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 16px auto',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
    },
    welcomeText: {
        fontSize: '24px',
        fontWeight: '800',
        color: '#0f172a',
        margin: '0 0 8px 0',
    },
    subText: {
        fontSize: '14px',
        color: '#64748b',
        margin: '0',
        lineHeight: '1.5',
        padding: '0 20px',
    },
    summaryCard: {
        backgroundColor: '#ffffff',
        width: '100%',
        maxWidth: '400px',
        borderRadius: '16px',
        padding: '14px',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.02)',
        marginBottom: '32px',
        border: '1px solid #f1f5f9',
    },
    summaryItem: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '4px',
    },
    summaryEmoji: {
        fontSize: '20px',
    },
    summaryTitle: {
        fontSize: '12px',
        fontWeight: '600',
        color: '#475569',
    },
    verticalLine: {
        width: '1px',
        height: '30px',
        backgroundColor: '#e2e8f0',
    },
    buttonContainer: {
        width: '100%',
        maxWidth: '400px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px', // Buttons ke beech ka gap
    },
    navButton: {
        width: '100%',
        padding: '18px',
        borderRadius: '20px',
        border: 'none',
        display: 'flex',
        alignItems: 'center',
        textAlign: 'left',
        cursor: 'pointer',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        transition: 'transform 0.1s ease, cubic-bezier(0.4, 0, 0.2, 1) 0.2s',
        WebkitTapHighlightColor: 'transparent', // Mobile touch blue highlight hatane ke liye
    },
    addButton: {
        backgroundColor: '#059669', // Rich Green
        color: '#ffffff',
    },
    viewButton: {
        backgroundColor: '#2563eb', // Trustworthy Blue
        color: '#ffffff',
    },
    btnIcon: {
        fontSize: '28px',
        marginRight: '16px',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        padding: '10px',
        borderRadius: '14px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    btnTextWrapper: {
        display: 'flex',
        flexDirection: 'column',
    },
    btnMainText: {
        fontSize: '18px',
        fontWeight: '700',
        marginBottom: '4px',
    },
    btnSubText: {
        fontSize: '12px',
        color: 'rgba(255, 255, 255, 0.8)',
    },
    footerTip: {
        marginTop: 'auto', // Push to bottom if space permits
        paddingTop: '40px',
        maxWidth: '350px',
        textAlign: 'center',
    },
    footerTipText: {
        fontSize: '13px',
        color: '#64748b',
        lineHeight: '1.4',
    }
}

export default LandingPage