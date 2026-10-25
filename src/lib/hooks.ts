'use client';
import { useCallback, useEffect, useState } from "react";
import { Place } from "./types";

export function usePlaces(params: Record<string,string|number|undefined>){
    const [places, setPlaces] = useState<Place[]>([]);
    const [ loading, setLoading] = useState(true);
    const key= JSON.stringify(params);
    useEffect(()=>{
        const ac = new AbortController();
        setLoading(true);
        const sp= new URLSearchParams();
        Object.entries(params).forEach(([k,v]) => {if (v !== undefined && v !== '') sp.set(k, String(v));});
        fetch('/api/places?'+sp,{signal: ac.signal})
        .then((r) => r.json()). then ((d) => {setPlaces(d.places); setLoading(false);})
        .catch((e) => {if (e.name !== 'AboutError')setLoading(false);});
        return () => ac.abort();
    }, [key]);
    return {places, loading};
}

export function useSaved(){
    const [saved, setSaved] = useState<string[]>([]);
    useEffect(() => {
        try{setSaved(JSON.parse(localStorage.getItem('ugo_saved') || '[]' ));} catch{}
    }, []);
    const toggle = useCallback((id:string) => {
        setSaved((cur) => {
            const next =cur.includes(id) ? cur.filter((x)=> x !== id) : [...cur,id];
            try {localStorage.setItem ('ugo_saved',JSON.stringify(next));} catch {}
            return next;
        });
    }, []);
    return {saved, toggle};
}