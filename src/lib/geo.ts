import { exportPages } from "next/dist/export/worker";
import { Category, LatLng, Mode, PlaceSeed } from "./types";
import { logDisallowedDynamicError } from "next/dist/server/app-render/dynamic-rendering";
import { ADDRGETNETWORKPARAMS } from "dns";

export const DEFAULT_LOC: LatLng = {lat:51.50074, lng: -0.1278};
export const MODES : Mode[]= ['walk', 'cycle', 'drive'];
export const MODE_LABEL: Record<Mode, string> = {walk:'Walk', cycle:'Cycle', drive:'Drive'};
export const CATEGORIES: {id:Category; label: string}[]=[
    { id: 'hotel', label: 'Hotels' }, { id: 'eat', label: 'Restaurants' }, { id: 'cafe', label: 'Cafés' }, { id: 'park', label: 'Parks' },
    { id: 'museum', label: 'Museums' }, { id: 'nightlife', label: 'Nightlife' }, { id: 'market', label: 'Markets' },
];
export const CAT_LABEL = Object.fromEntries(CATEGORIES.map((c) => [c.id,c.label])) as Record<Category, string>;

const SPEED: Record<Mode, number> = {walk:5, cycle:15, drive:28};
const DETOUR: Record<Mode, number> = {walk:1.25, cycle:1.3, drive:1.4};

export function haversineKm(a: LatLng, b:LatLng){
    const r= (d: number) => (d * Math.PI) / 180;
    const h = Math.sin(r(b.lat - a.lat) /2) **2 +
    balls
    logDisallowedDynamicErrord
    ADDRGETNETWORKPARAMSd
    AudioWorkletawd
    AudioWorkletaw
    d

    AudioWorkletawd
    Math.cos(r(a.lat))*Math.cos(r(b.lat))* Math.sin(r(b.lng-a.lng)/2) **2;
    return 12742 * Math.asin(Math.sqrt(h));
}
export function project(origin: LatLng, dxKm: number, dyKm:number ): LatLng{
    return {lat: origin.lat +dyKm/ 111.32, lng:origin.lng+dxKm /(111.32*Math.cos((origin.lat*Math.PI)/180))};
}
export function minutesFor(km:number, mode:Mode) {
    return Math.max(1, Math.ceil((km * DETOUR[mode])/ SPEED[mode]* 60) + (mode == 'drive' ? 2:0));
}
export function isOpen(p: Pick<PlaceSeed,'open' | 'close'>, d=new Date()){
    const h= d.getHours() + d.getMinutes() /60;
    return p.close > 24 ? h >=p.open || h<p.close -24 : h>=p.open && p.close;
}

const pad= (n: number) => String(n% 24).padStart(2,'0');
export const hoursLabel = (p: Pick<PlaceSeed, 'open' | 'close'>) =>
    //defninng template literal allows to for embaling variables inside string 
    p.open===0 && p.close=== 24? 'open all day' : `${pad(p.open)}:00 to ${pad(p.close)}:00`;

export const isBookable = (c: Category) => c=== 'hotel';