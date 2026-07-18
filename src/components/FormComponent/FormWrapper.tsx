import React, { useState } from 'react'
import { formConfig } from './config'
import TextField from '../TextField/TextField'
import { useLocation, useNavigate } from 'react-router-dom'
import { FDData, useFDs } from '../../context/DataContext'
import BackHeader from '../BackHeader/BackHeader'

const FormWrapper = () => {
    const { addFD, updateFD } = useFDs()
    const navigate = useNavigate() // Redirect karne ke liye
    const location = useLocation()
    const editData = location.state?.editData;
    const [formState, setFormState] = useState(() => {
        let state: { [key: string]: string } = {}
        formConfig.forEach((config) => {
            // Agar editData hai toh purani value rkho, nahi toh khali
            state[config.id] = editData ? editData[config.id] : ''
        })
        return state
    })

    const onChange = (id: string, value: string) => {
        setFormState((prev) => ({
            ...prev,
            [id]: value
        }))
    }

    const onSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault()

        // Thoda validation check ki saari required fields bhari hain ya nahi
        const emptyRequiredFields = formConfig.filter(
            config => config.required && !formState[config.id]?.trim()
        )

        if (emptyRequiredFields.length > 0) {
            alert("Kripya saari zaroori (*) fields ko bharein! ⚠️")
            return
        }

        try {
            if (editData) {
                // Agar edit mode hai toh update karo
                await updateFD(editData.id, formState as FDData)
                alert("FD Detail Update Ho Gayi! 🔄")
            } else {
                // Nahi toh nayi save karo
                await addFD(formState as FDData)
                alert("FD Detail Save Ho Gayi! 🎉")
            }
            navigate('/dashboard')
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <div style={styles.container}>
            {/* Header section */}
            <div style={styles.header}>
                <h2 style={styles.title}>Nayi FD Ki Details Dalein 💰</h2>
                <p style={styles.subtitle}>Sahi details bharein taaki sahi samay par reminder mil sake.</p>
            </div>

            {/* Form wrapping inputs */}
            <form onSubmit={onSubmit} style={styles.form}>
                {formConfig.map((formField) => (
                    <TextField
                        key={formField.id}
                        {...formField}
                        handleChange={onChange}
                        defaultValue={formState[formField.id]}
                    />
                ))}

                {/* Submit button form KE ANDAR rakh diya */}
                <button type="submit" style={styles.submitButton}>
                    💾 FD Save Karein
                </button>
            </form>
        </div>
    )
}

// Mobile-First Premium Layout Styles
const styles: { [key: string]: React.CSSProperties } = {
    container: {
        width: '100%',
        maxWidth: '450px', // Mobile screen ke liye perfect constraint
        margin: '36px auto 0',
        padding: '20px 16px',
        boxSizing: 'border-box',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        backgroundColor: '#f8fafc',
        minHeight: '100vh',
    },
    header: {
        marginBottom: '24px',
        textAlign: 'center',
    },
    title: {
        fontSize: '22px',
        fontWeight: '800',
        color: '#0f172a',
        margin: '0 0 6px 0',
    },
    subtitle: {
        fontSize: '13px',
        color: '#64748b',
        margin: '0',
        lineHeight: '1.4',
    },
    form: {
        backgroundColor: '#ffffff',
        padding: '20px 16px',
        borderRadius: '20px',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)',
        border: '1px solid #f1f5f9',
        display: 'flex',
        flexDirection: 'column',
    },
    submitButton: {
        width: '100%',
        backgroundColor: '#059669', // Rich Safe Green Color
        color: '#ffffff',
        border: 'none',
        padding: '16px',
        borderRadius: '14px',
        fontSize: '17px',
        fontWeight: '700',
        cursor: 'pointer',
        marginTop: '12px',
        boxShadow: '0 4px 12px rgba(5, 150, 105, 0.2)',
        transition: 'all 0.1s ease',
        WebkitTapHighlightColor: 'transparent',
    }
}

export default FormWrapper