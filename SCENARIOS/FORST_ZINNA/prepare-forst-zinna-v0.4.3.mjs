import {readFileSync, writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const [input, output] = process.argv.slice(2);
if (!input || !output) throw Error('Укажите исходный экспорт и новый JSON.');
const raw = readFileSync(input, 'utf8').replace(/^\uFEFF/, '');
let source;
if (raw.trimStart().startsWith('{')) source = JSON.parse(raw);
else {
    const section = raw.match(/^### Зоны: \d+\r?\n([\s\S]*?)(?=^### Персонажи:)/m);
    const settings = raw.match(/^Настройки: (\{.*\})\r?$/m);
    if (!section || !settings) throw Error('Нужен JSON или экспорт «Скопировать для сценариста».');
    source = {settings: JSON.parse(settings[1]), zones: section[1].split(/\r?\n/).filter(l => l.startsWith('- {')).map(l => JSON.parse(l.slice(2).split(/(?<=\})\s+·/)[0]))};
}
if (!source.settings?.areas?.includes('full-forst-zinna') || !Array.isArray(source.zones)) throw Error('Нужен экспорт full-forst-zinna.');
// Геометрия исходного района остаётся неизменной; прежняя сценарная логика не переносится.
const zones = source.zones.filter(z => !/^fz-(?:hint|corner)-/.test(z.id)).map(({id,title,place}) => ({id,title,place,visible:false}));
// Общий пул всех исходных мест, кроме аномалий и ранее исключённых опасных зон.
const candidates = zones.filter(z => !/^(?:Anomaly|Dangerous)/i.test(z.title));
if (candidates.length < 3 || zones.length + 4 > 100) throw Error('Недостаточно допустимых мест или превышен лимит зон.');
// Один общий пул допустимых мест. Роли назначаются при новом прохождении без повторений.
for (const z of candidates) {
    z.sense = 'fz-radio';
    z.commands = [{id:'unlock',title:'Взломать замок'},{id:'collect',title:'Забрать содержимое'},{id:'pick',title:'Забрать маяк'}];
    z.states = {
        new: {label:'Заперт',text:'Тайник защищён электронным замком.',cmds:{unlock:'on',collect:'hidden',pick:'hidden'}},
        active: {label:'Открыт',text:'Внутри находится приёмник.',cmds:{unlock:{off:'Замок уже открыт'},collect:'on',pick:'hidden'}},
        done: {label:'Маяк найден',text:'Забери виртуальный радиомаяк в зоне взаимодействия.',cmds:{unlock:'hidden',collect:'hidden',pick:{hand:'fz-receiver',off:'Возьми приёмник в руку'}}}
    };
}
// Четыре общих района вместо отдельного круга для каждого места: штатные зоны, без динамической геометрии.
const sorted = candidates.slice().sort((a,b)=>a.place.lon-b.place.lon);
const halves = [sorted.slice(0,Math.floor(sorted.length/2)),sorted.slice(Math.floor(sorted.length/2))];
const groups = halves.flatMap(half=>{const h=half.sort((a,b)=>a.place.lat-b.place.lat);const mid=Math.floor(h.length/2);return [h.slice(0,mid),h.slice(mid)];}).filter(g=>g.length);
const hints={}, coords={}, regions={};
const metres = (a,b) => Math.hypot((a.lat-b.lat)*111195,(a.lon-b.lon)*111195*Math.cos(b.lat*Math.PI/180));
for(const z of candidates) coords[z.id]=[z.place.lat,z.place.lon];
for(const [i,group] of groups.entries()) {
    const vertices=group.flatMap(z=>z.place.shape?.rings ? z.place.shape.rings.flat().map(([lat,lon])=>({lat,lon,extra:z.place.playerRadiusM||0})) : [{lat:z.place.lat,lon:z.place.lon,extra:(z.place.radiusM||0)+(z.place.playerRadiusM||0)}]);
    const lat=(Math.min(...vertices.map(v=>v.lat))+Math.max(...vertices.map(v=>v.lat)))/2;
    const lon=(Math.min(...vertices.map(v=>v.lon))+Math.max(...vertices.map(v=>v.lon)))/2;
    const radiusM=Math.max(100,Math.ceil((Math.max(...vertices.map(v=>metres(v,{lat,lon})+v.extra))+50)/10)*10);
    if(radiusM>1000) throw Error('Район подсказки превышает лимит радиуса.');
    const id='fz-hint-'+(i+1);
    for(const z of group) hints[z.id]=id;
    regions[id]=[lat,lon,radiusM];
    zones.push({id,title:'Уточнённый район поиска',visible:false,alert:false,place:{kind:'circle',lat,lon,radiusM,playerRadiusM:0,exitBufferPct:15}});
}
const pools={candidates:candidates.map(z=>z.id),hints,all:zones.map(z=>z.id)};
const nicknames=['Жмот','Счётчик','Мелочь','Завсклад','Пломба'];
const callSigns=['Эхо','Рубеж','Просвет','Кромка','Перевал','Ветер','Иней','Сумрак','Волна','Тень','Кварц','Север'];
const prefix=Object.entries({pools,coords,regions,nicknames,callSigns}).map(([k,v])=>'var '+k+' = '+JSON.stringify(v)+';').join('\n')+'\n';
const script=readFileSync(fileURLToPath(new URL('./forst-zinna-v0.4.3-script.js',import.meta.url)),'utf8');
const instance=id=>({id:id+'-1',of:id,start:{where:'nowhere'}});
const q={format:'quest-game/scenario',formatVersion:2,id:'forst-zinna-tutorial',title:'Эхо периметра: четыре урока',status:'draft',settings:{...source.settings,mode:'self',scoring:'fixed',random:'run'},vars:[],participants:[],nodes:[],edges:[],zones,characters:[{id:'NPC1',title:'Куратор',place:candidates[0].place,visible:false,commands:[{id:'talk',title:'Поговорить'}]}],items:[{id:'fz-receiver',title:'Приёмник',icon:'📟',wear:'hand',sensor:{tag:'fz-radio',range:2000,label:'сигнал'},text:'Возьми в руку: сигнал включается автоматически. Чем больше процент и чаще щелчки, тем ближе радиомаяк.'},{id:'fz-beacon',title:'Радиомаяк',icon:'📡',text:'Найденный радиомаяк. Отнести куратору.'},instance('fz-receiver'),instance('fz-beacon')],minigames:[{id:'fz-lock-net',kind:'net',title:'Контур учебного замка',rules:'Поворачивай плитки, пока все провода не соединятся с центром.'}],script:{mode:'code',code:prefix+script}};
writeFileSync(output,JSON.stringify(q,null,2)+'\n',{flag:'wx'});
console.log('Готово: '+zones.length+' зон, '+candidates.length+' допустимых зон для каждой роли, '+groups.length+' районов подсказки.');
