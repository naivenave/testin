import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';

export type FDData = {
    id: string;
    bankName: string;
    accountNumber: string; // Naya addition!
    createdDate: string;
    maturityDate: string;
    principalAmount: string;
    maturityAmount: string;
}

type FDContextType = {
    fds: FDData[];
    addFD: (newFD: FDData) => Promise<void>;
    deleteFD: (id: string) => Promise<void>;
    updateFD: (id: string, updatedFields: Omit<FDData, 'id'>) => Promise<void>;
}

const FDContext = createContext<FDContextType | undefined>(undefined);

const DB_NAME = 'MummyFDDatabase';
const STORE_NAME = 'fds';
const DB_VERSION = 1;

const initDB = (): Promise<IDBDatabase> => {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        request.onupgradeneeded = () => {
            const db = request.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME, { keyPath: 'id' });
            }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
};

const getAllFDsFromDB = async (): Promise<FDData[]> => {
    const db = await initDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, 'readonly');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.getAll();
        request.onsuccess = () => resolve(request.result as FDData[]);
        request.onerror = () => reject(request.error);
    });
};

const saveFDToDB = async (fd: FDData): Promise<void> => {
    const db = await initDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, 'readwrite');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.put(fd);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
};

const deleteFDFromDB = async (id: string): Promise<void> => {
    const db = await initDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, 'readwrite');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.delete(id);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
};
// ==========================================

export const FDProvider = ({ children }: { children: React.ReactNode }) => {
    const [fds, setFds] = useState<FDData[]>([]);

    useEffect(() => {
        const loadInitialData = async () => {
            try {
                const dbData = await getAllFDsFromDB();
                dbData.sort((a, b) => new Date(a.maturityDate).getTime() - new Date(b.maturityDate).getTime());
                setFds(dbData);
            } catch (error) {
                console.error("Data load error:", error);
            }
        };
        loadInitialData();
    }, []);

    // 2. addFD me useCallback lagaya (taaki iska reference change na ho)
    const addFD = useCallback(async (newFD: Omit<FDData, 'id'>) => {
        const uniqueFD: FDData = {
            ...newFD,
            id: Date.now().toString(),
        };
        try {
            await saveFDToDB(uniqueFD);

            // Functional update use kiya taaki dependency array me 'fds' na daalna pade
            setFds((prevFds) => {
                const updated = [...prevFds, uniqueFD];
                return updated.sort((a, b) => new Date(a.maturityDate).getTime() - new Date(b.maturityDate).getTime());
            });
        } catch (error) {
            console.error("Save error:", error);
            alert("Oops! Data save nahi hua.");
        }
    }, []);

    const deleteFD = useCallback(async (id: string) => {
        try {
            await deleteFDFromDB(id);
            setFds((prevFds) => prevFds.filter(fd => fd.id !== id));
        } catch (error) {
            console.error("Delete karne me error:", error);
        }
    }, []);

    const updateFD = useCallback(async (id: string, updatedFields: Omit<FDData, 'id'>) => {
        const updatedFD: FDData = { ...updatedFields, id };
        try {
            await saveFDToDB(updatedFD); // put function automatic update kar deta hai id match hone par
            setFds((prevFds) => {
                const index = prevFds.findIndex(fd => fd.id === id);
                if (index === -1) return prevFds;
                const nextFds = [...prevFds];
                nextFds[index] = updatedFD;
                return nextFds.sort((a, b) => new Date(a.maturityDate).getTime() - new Date(b.maturityDate).getTime());
            });
        } catch (error) {
            console.error("Update karne me error:", error);
        }
    }, []);

    // 3. Provider ki value ko useMemo me daal diya
    const contextValue = useMemo(() => ({ fds, addFD, deleteFD, updateFD }), [fds, addFD, deleteFD, updateFD]);

    return (
        <FDContext.Provider value={contextValue}>
            {children}
        </FDContext.Provider>
    );
};

export const useFDs = () => {
    const context = useContext(FDContext);
    if (!context) throw new Error('useFDs must be used within FDProvider');
    return context;
};