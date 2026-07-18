import React, { useState, useMemo } from 'react'
import { FDData, useFDs } from '../../context/DataContext';
import { useNavigate } from 'react-router-dom';
import BackHeader from '../BackHeader/BackHeader';

// Function jo check karega ki FD agle 7 din me mature ho rhi hai ya nahi
const isMaturityNear = (dateStr: string): boolean => {
    if (!dateStr) return false;
    const today = new Date();
    const maturityDate = new Date(dateStr);

    // Dono dates ke beech ka difference milliseconds me
    const diffTime = maturityDate.getTime() - today.getTime();
    // Milliseconds ko days me convert kiya
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // Agar FD mature ho chuki hai ya agle 7 din me hone wali hai
    return diffDays <= 7;
}

// Indian Currency Format me dikhane ke liye (e.g., 50,000)
const formatCurrency = (amount: string) => {
    const num = parseFloat(amount);
    if (isNaN(num)) return amount;
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(num);
}

// Date ko padhne laayak banane ke liye (e.g., 15 Aug 2026)
const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

const FDDashboard = () => {
    const { fds } = useFDs()
    const { deleteFD } = useFDs();
    const navigate = useNavigate();
    const [selectedBank, setSelectedBank] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All'); // 'All' | 'Urgent' | 'Active'
    const handleDelete = async (id: string, bank: string) => {
        if (window.confirm(`Kya aap sach me ${bank} ki yeh FD delete karna chahte hain? 🗑️`)) {
            await deleteFD(id);
        }
    };

    const handleEdit = (fd: any) => {
        // Edit waale data ko hum router ki state me bhej rahe hain
        navigate('/addForm', { state: { editData: fd } });
    };


    // 1. Unique Banks ki list nikal lo dropdown me dikhane ke liye
    const bankOptions = useMemo(() => {
        const banks = fds.map(fd => fd.bankName?.trim());
        // Set use kiya taaki duplicate banks hat jayein
        return ['All', ...Array.from(new Set(banks))];
    }, [fds]);
    // 2. Data ko state ke hisab se filter karo
    const filteredFDs = useMemo(() => {
        return fds.filter((fd) => {
            // A. Bank Filter Logic
            const matchesBank = selectedBank === 'All' || fd.bankName?.trim() === selectedBank;
            // B. Status/Urgency Filter Logic
            const aaj = new Date();
            const maturityDate = new Date(fd.maturityDate);
            const timeDiff = maturityDate.getTime() - aaj.getTime();
            const daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

            const isUrgent = daysLeft <= 7 && daysLeft >= 0;

            let matchesStatus = true;
            if (statusFilter === 'Urgent') {
                matchesStatus = isUrgent;
            } else if (statusFilter === 'Active') {
                matchesStatus = !isUrgent; // Jo abhi mature nahi ho rahi
            }

            return matchesBank && matchesStatus;
        });
    }, [fds, selectedBank, statusFilter]);
    return (
        <div style={styles.dashboardContainer}>
            <h2 style={styles.title}>Aapki Saari FDs 📋</h2>

            <div style={styles.filterSection}>
                <p style={styles.filterTitle}>🔍 Dhoondhein ya Filter Karein:</p>

                <div style={styles.filterRow}>
                    {/* Bank Dropdown */}
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Bank Chunnein:</label>
                        <select
                            value={selectedBank}
                            onChange={(e) => setSelectedBank(e.target.value)}
                            style={styles.select}
                        >
                            {bankOptions.map(bank => (
                                <option key={bank} value={bank}>{bank}</option>
                            ))}
                        </select>
                    </div>

                    {/* Status Tabs/Buttons */}
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Status:</label>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            style={styles.select}
                        >
                            <option value="All">Sabhi FDs (All)</option>
                            <option value="Urgent">⚠️ Mature Hone Wali</option>
                            <option value="Active">🟢 Chal Rahi Hain</option>
                        </select>
                    </div>
                </div>
            </div>

            {filteredFDs.length === 0 ? (
                <p style={styles.noData}>Abhi koi FD nahi dali gayi hai.</p>
            ) : (
                <div style={styles.listContainer}>
                    {filteredFDs.map((fd) => {
                        const isUrgent = isMaturityNear(fd.maturityDate);

                        return (
                            <div
                                key={fd.id}
                                style={{
                                    ...styles.card,
                                    borderColor: isUrgent ? '#ef4444' : '#e5e7eb',
                                    backgroundColor: isUrgent ? '#fef2f2' : '#ffffff'
                                }}
                            >
                                <div style={styles.actionRow}>
                                    <button onClick={() => handleEdit(fd)} style={styles.editBtn}>✏️ Edit</button>
                                    <button onClick={() => handleDelete(fd.id, fd.bankName)} style={styles.deleteBtn}>🗑️ Delete</button>
                                </div>
                                {/* Card Header */}
                                <div style={styles.cardHeader}>
                                    <div style={styles.headerTextGroup}>
                                        <span style={styles.bankName}>{fd.bankName}</span>
                                        {/* Account Number yahan dikhega */}
                                        <span style={styles.accountNumberText}>A/C: {fd.accountNumber || 'N/A'}</span>
                                    </div>
                                    {isUrgent && (
                                        <span style={styles.urgentBadge}>Maturity Near ⚠️</span>
                                    )}
                                </div>

                                {/* Card Body */}
                                <div style={styles.cardBody}>
                                    {/* 1. Principal Amount (Khaata Khulte Waqt) */}
                                    <div style={styles.dataGroup}>
                                        <span style={styles.label}>Principal (Lagaye):</span>
                                        <span style={styles.principalText}>{formatCurrency(fd.principalAmount)}</span>
                                    </div>

                                    {/* 2. Maturity Amount (Milne Wale Paise) */}
                                    <div style={styles.dataGroup}>
                                        <span style={styles.label}>Maturity (Milenge):</span>
                                        <span style={styles.maturityText}>{formatCurrency(fd.maturityAmount)}</span>
                                    </div>

                                    <div style={styles.horizontalDivider}></div>

                                    {/* 3. Created Date */}
                                    <div style={styles.dataGroup}>
                                        <span style={styles.subLabel}>Shuruat Ki Tarikh:</span>
                                        <span style={styles.dateText}>{formatDate(fd.createdDate)}</span>
                                    </div>

                                    {/* 4. Maturity Date */}
                                    <div style={styles.dataGroup}>
                                        <span style={styles.subLabel}>Poori Hone Ki Tarikh:</span>
                                        <span style={{
                                            ...styles.dateText,
                                            color: isUrgent ? '#dc2626' : '#4b5563',
                                            fontWeight: isUrgent ? '700' : '500'
                                        }}>
                                            {formatDate(fd.maturityDate)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    )
}

// Mobile-Friendly Styles (CSS-in-JS)
const styles: { [key: string]: React.CSSProperties } = {
    dashboardContainer: {
        width: '100%',
        marginTop: '36px',
        padding: '16px',
        boxSizing: 'border-box',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    title: {
        fontSize: '20px',
        fontWeight: '700',
        color: '#1f2937',
        marginBottom: '16px',
        textAlign: 'left',
    },
    noData: {
        textAlign: 'center',
        color: '#6b7280',
        fontSize: '15px',
        marginTop: '20px',
    },
    listContainer: {
        display: 'flex',
        flexDirection: 'column',
        gap: '14px', // Cards ke beech ka gap
    },
    card: {
        border: '1.5px solid #e5e7eb',
        borderRadius: '16px',
        padding: '16px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.04)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.2s ease',
    },
    cardHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid #f3f4f6',
        paddingBottom: '10px',
        marginBottom: '10px',
    },
    bankName: {
        fontSize: '17px',
        fontWeight: '700',
        color: '#111827',
    },
    urgentBadge: {
        backgroundColor: '#fee2e2',
        color: '#dc2626',
        fontSize: '11px',
        fontWeight: '700',
        padding: '4px 8px',
        borderRadius: '20px',
        textTransform: 'uppercase',
        border: '1px solid #fca5a5',
    },
    cardBody: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    dataGroup: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    label: {
        fontSize: '14px',
        color: '#6b7280',
    },
    amountText: {
        fontSize: '16px',
        fontWeight: '600',
        color: '#059669', // Green color paise ke liye
    },
    dateText: {
        fontSize: '15px',
    },
    principalText: {
        fontSize: '15px',
        fontWeight: '500',
        color: '#4b5563',
    },
    maturityText: {
        fontSize: '17px',
        fontWeight: '700',
        color: '#059669', // Rich Green for target money
    },
    horizontalDivider: {
        height: '1px',
        backgroundColor: '#f3f4f6',
        margin: '6px 0',
    },
    subLabel: {
        fontSize: '13px',
        color: '#9ca3af',
    },
    actionRow: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '12px',
        margin: '12px 0',
        borderTop: '1px solid #f3f4f6',
        paddingTop: '10px',
    },
    editBtn: {
        backgroundColor: '#eff6ff',
        color: '#2563eb',
        border: 'none',
        padding: '6px 14px',
        borderRadius: '8px',
        fontSize: '13px',
        fontWeight: '600',
        cursor: 'pointer',
    },
    deleteBtn: {
        backgroundColor: '#fef2f2',
        color: '#dc2626',
        border: 'none',
        padding: '6px 14px',
        borderRadius: '8px',
        fontSize: '13px',
        fontWeight: '600',
        cursor: 'pointer',
    },
    filterSection: {
        backgroundColor: '#ffffff',
        padding: '14px',
        borderRadius: '16px',
        marginBottom: '16px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
        border: '1px solid #e2e8f0',
    },
    filterTitle: {
        margin: '0 0 10px 0',
        fontSize: '14px',
        fontWeight: '700',
        color: '#334155',
    },
    filterRow: {
        display: 'flex',
        gap: '12px',
    },
    inputGroup: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
    },
    select: {
        padding: '10px',
        borderRadius: '10px',
        border: '1px solid #cbd5e1',
        backgroundColor: '#f8fafc',
        fontSize: '14px',
        fontWeight: '600',
        color: '#334155',
        outline: 'none',
        WebkitTapHighlightColor: 'transparent',
    }
}

export default FDDashboard;