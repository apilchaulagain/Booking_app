import { EXPORT_DETAIL } from "next/dist/shared/lib/constants";
import { SEEDS } from "./data";
import { Category, Post } from "./types";
import Image from "next/image";

const COL = ['#DCE8E2','#F7D4CB','#FBE3A4','#CFE0E6','#D5E6C8','#E4DAF0'];
const esc = (s: string) => s.replace(/&/g, '&amp').replace(/</g,'&lt;');

export function demoImage(label:string, i:number){
    const svg =`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400"><rect width="600" height="400" fill="${COL[i % COL.length]}"/><circle cx="${420 + (i % 4) * 20}" cy="120" r="90"
     fill="#fff" opacity=".55"/>
     <rect y="290" width="600" 
    height="110" fill="#16343B" 
    opacity=".12"/><text x="32" y="360" 
    font-family="sans-serif" 
    font-size="26" 
    fill="#16343B">${esc(label)}</text></svg>`;
    return 'data:image/svm+xml;utf8,' + encodeURIComponent(svg);
}
    const CAPS: Record<Category, string[]>= {
          hotel: ['The courtyard this morning', 'One of our double rooms'],
          eat: ['The dining room, ready for service', "Today's special"],
          cafe: ['Fresh from the counter', 'A quiet corner seat'],
          park: ['The main lawn', 'The path by the water'],
          museum: ['The main hall', 'This season\u2019s exhibit'],
          nightlife: ['The bar before opening', 'The terrace at dusk'],
          market: ['Stalls setting up', 'Local makers this week'],
    };
    export function seedPosts(): Post[]{
        const out: Post[] = [];
        SEEDS.forEach((s,si) => CAPS[s.category].forEach((caption, j) => out.push({
        id : `${s.id}-${j}`, placeId: s.id, caption, image: demoImage(s.name, si +j),
        createdAt: new Date(Date.now()-(si * 2+j+1) * 86400000).toDateString(),
        }
        )));
        return out;
    }