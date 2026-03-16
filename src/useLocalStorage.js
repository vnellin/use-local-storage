import { useState, useEffect } from 'react';

const safeParse = (data) => {
    try {
        return JSON.parse(data);
    } catch (e) {
        return null;
    }
}

export const ls = (k, v) => {
    if (typeof v == 'undefined') {
        try {
            let r = safeParse(localStorage.getItem(k))
            return r;
        } catch (e) {
            return false;
        }
    } else {
        localStorage.setItem(k, JSON.stringify(v));
        return v;
    }
}

export const useLocalStorage = (key, initialValue) => {
    const [value, setValue] = useState(() => {
        if (typeof window == 'undefined') return ;
        const item = safeParse(window.localStorage.getItem(key));
        if (typeof initialValue == 'function') {
            return initialValue(item);
        }
        return item ? item : initialValue;
    });

    useEffect(() => {
        const onStorageChange = (event) => {
            if (event.key === key) {
                const newValue = JSON.parse(event.newValue)
                if (newValue != value) setValue(newValue);
            }
        }
        window.addEventListener('storage', onStorageChange);
        return () => window.removeEventListener('storage', onStorageChange);
    }, []);

    useEffect(() => {
        window.localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue];
}