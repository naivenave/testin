import React, { useState, useEffect } from 'react'

type ValidityRule = {
    regex: string;
    errorMessage: string;
}

type Props = {
    id: string;
    label: string;
    type?: string;
    defaultValue?: string;
    required?: boolean;
    validity?: ValidityRule[];
    handleChange: (id: string, value: string) => void;
    [key: string]: any;
}

const checkValidity = (value: string, elem: ValidityRule) => {
    return !new RegExp(elem.regex).test(value);
}

const TextField = (props: Props) => {
    const { id, handleChange, validity = [], defaultValue = "", type = "text", label, required, ...inputProps } = props
    const [value, setValue] = useState(defaultValue)
    const [error, setError] = useState<string>("")

    useEffect(() => {
        setValue(defaultValue);
    }, [defaultValue]);

    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setValue(val);
        setError("")

        if (required && !val.trim()) {
            setError("Yeh field bharna zaroori hai ⚠️");
            handleChange(id, "");
            return;
        }

        let validationError = "";
        for (let elem of validity) {
            if (checkValidity(val, elem)) {
                validationError = elem.errorMessage;
                break;
            }
        }

        setError(validationError);
        handleChange(id, val);
    }

    return (
        <div style={styles.container}>
            <label style={styles.label}>
                {label} {required && <span style={styles.asterisk}>*</span>}

                <input
                    type={type}
                    value={value}
                    onChange={onChange}
                    style={{
                        ...styles.input,
                        borderColor: error ? '#ef4444' : '#ccc', // Error par red border
                        boxShadow: error ? '0 0 0 3px rgba(239, 68, 68, 0.1)' : 'none'
                    }}
                    {...inputProps}
                />
            </label>

            {/* Error Message */}
            {error && <p style={styles.errorText}>{error}</p>}
        </div>
    )
}

// Mobile-First Custom CSS Styles
const styles: { [key: string]: React.CSSProperties } = {
    container: {
        width: '100%',
        marginBottom: '20px',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        boxSizing: 'border-box',
    },
    label: {
        display: 'block',
        color: '#333333',
        fontSize: '15px',
        fontWeight: '600',
        marginBottom: '8px',
        textAlign: 'left',
    },
    asterisk: {
        color: '#ef4444',
    },
    input: {
        marginTop: '6px',
        display: 'block',
        width: '100%',
        padding: '14px 16px', // Bada padding taaki mobile par touch karna aasan ho
        backgroundColor: '#ffffff',
        border: '1.5px solid #ccc',
        borderRadius: '12px', // Modern rounded app look
        fontSize: '16px', // 16px se kam text hone par iOS automatic zoom-in kar deta hai, isliye 16px rakhna zaroori hai
        color: '#111111',
        outline: 'none',
        boxSizing: 'border-box',
        transition: 'all 0.2s ease-in-out',
        WebkitAppearance: 'none', // Mobile browsers ka default behavior override karne ke liye
    },
    errorText: {
        marginTop: '6px',
        fontSize: '13px',
        color: '#dc2626',
        fontWeight: '500',
        textAlign: 'left',
        margin: '6px 0 0 0',
    }
}

export default React.memo(TextField)