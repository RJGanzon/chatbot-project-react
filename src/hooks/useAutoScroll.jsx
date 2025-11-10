import { useRef, useEffect } from 'react'
//AutoScroll Hook
export function useAutoScroll(dependencies) {
    const propRef = useRef(null);
    useEffect(() => {
        const containerElem = propRef.current;
        if (containerElem) {
        containerElem.scrollTop = containerElem.scrollHeight;
        }
    }, [dependencies]);
    return(propRef);
}