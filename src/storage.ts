export type StoredEntry={id:string;type:string;date:string;theme:string;ids:number[];nums?:number[];emotions?:number[];questionId?:number};
const bounds:Record<string,number>={tarot:22,connection:12,dream:12,coffee:8,omikuji:6};
const ints=(v:unknown,min:number,max:number)=>Array.isArray(v)&&v.every(n=>Number.isInteger(n)&&n>=min&&n<=max);
export function validEntry(v:unknown):v is StoredEntry{
 if(!v||typeof v!=='object')return false;const e=v as StoredEntry;
 if(typeof e.id!=='string'||typeof e.date!=='string'||typeof e.theme!=='string'||!Object.hasOwn(bounds,e.type)||!Array.isArray(e.ids)||!e.ids.length||!ints(e.ids,0,bounds[e.type]-1))return false;
 if(e.type==='connection'){if(e.ids.length!==2||!ints(e.nums,1,9)||e.nums!.length!==2||!['partner','crush','friend','special'].includes(e.theme))return false}
 else if(new Set(e.ids).size!==e.ids.length)return false;
 if(e.type==='tarot'&&(![1,3].includes(e.ids.length)||!['self','love','day'].includes(e.theme)))return false;
 if(e.type==='omikuji'&&e.ids.length!==1)return false;
 if(e.type==='dream'&&(!ints(e.emotions,0,5)||!e.emotions?.length||new Set(e.emotions).size!==e.emotions.length))return false;
 if(e.questionId!==undefined&&(!Number.isInteger(e.questionId)||e.questionId<0||e.questionId>(e.type==='tarot'&&e.theme==='day'?2:3)))return false;
 return true;
}
export function validStoredData(d:unknown){if(!d||typeof d!=='object')return false;const v=d as Record<string,unknown>;return Array.isArray(v.records)&&v.records.every(validEntry)&&Array.isArray(v.charms)&&v.charms.every(x=>typeof x==='string')&&Array.isArray(v.feedback)&&v.feedback.every(x=>x&&typeof x==='object'&&typeof x.description==='string')&&['en','ja','ko'].includes(v.lang as string)&&(!v.seenGuides||Array.isArray(v.seenGuides)&&v.seenGuides.every(k=>typeof k==='string'&&Object.hasOwn(bounds,k)))&&(!v.dailyFortune||typeof v.dailyFortune==='object'&&Object.values(v.dailyFortune).every(validEntry))}
