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
const ordinary = zones.filter(z => /^Зона \d+$/.test(z.title));
const buildings = ordinary.filter(z => z.place.kind === 'object' && z.place.shape?.type === 'area');
const points = ordinary.filter(z => z.place.kind === 'circle');
const caches = buildings.concat(points);
if (buildings.length < 3 || points.length < 2 || zones.length + 4 > 100) throw Error('Недостаточно мест или превышен лимит зон.');
// Геометрия маяка задаётся до импорта: API движка не умеет менять place зоны.
// Для каждого из двух исходных ориентиров выбираем ближайший угол отдельного здания.
const cornerZones = [], parent = {}, used = new Set();
const metres = (a,b) => Math.hypot((a.lat-b.lat)*111195,(a.lon-b.lon)*111195*Math.cos(b.lat*Math.PI/180));
for (const [i,anchor] of points.slice(0,2).entries()) {
    let best = null;
    for (const b of buildings) {
        if (used.has(b.id)) continue;
        const ring = b.place.shape.rings[0];
        for (const [lat,lon] of ring) {
            const d = metres({lat,lon},anchor.place);
            if (!best || d < best.d) best = {building:b.id,lat,lon,d};
        }
    }
    if (!best) throw Error('Нет подходящего угла здания.');
    const id = 'fz-corner-'+(i+1);
    const z = {id,title:'Кандидат маяка',visible:false,place:{kind:'circle',lat:best.lat,lon:best.lon,radiusM:1,playerRadiusM:10,exitBufferPct:15}};
    used.add(best.building); parent[id]=best.building; cornerZones.push(z); zones.push(z);
}
for (const z of caches) {
    z.commands = [{id:'unlock',title:'Взломать замок'},{id:'collect',title:'Забрать содержимое'}];
    z.states = {
        new: {label:'Заперт',text:'Тайник защищён электронным замком.',cmds:{unlock:'on',collect:'hidden'}},
        active: {label:'Открыт',text:'Внутри находится приёмник.',cmds:{unlock:{off:'Замок уже открыт'},collect:'on'}},
        done: {cmds:{unlock:'hidden',collect:'hidden'}}
    };
}
for (const z of cornerZones) {
    z.sense = 'fz-radio'; z.commands = [{id:'pick',title:'Забрать маяк'}];
    z.states = {new:{cmds:{pick:'hidden'}},done:{label:'Маяк найден',text:'Забери виртуальный радиомаяк у угла здания.',cmds:{pick:{hand:'fz-receiver',off:'Возьми приёмник в руку'}}}};
}
const hints = {}, hintText = {}, dirs = ['север','северо-восток','восток','юго-восток','юг','юго-запад','запад','северо-запад'];
// Район подсказки — круг 180 м, центр намеренно смещён от маяка на 80 м.
for (const [i,z] of cornerZones.entries()) {
    const id = 'fz-hint-'+(i+1), angle = (i+1)*Math.PI*2/cornerZones.length + Math.PI/4;
    const lat = z.place.lat + 80*Math.cos(angle)/111195;
    const lon = z.place.lon + 80*Math.sin(angle)/(111195*Math.cos(z.place.lat*Math.PI/180));
    hints[z.id] = id;
    zones.push({id,title:'Уточнённый район поиска',visible:false,alert:false,place:{kind:'circle',lat,lon,radiusM:180,playerRadiusM:0,exitBufferPct:15}});
}
for (const b of buildings) {
    hintText[b.id] = {};
    for (const z of cornerZones) {
        const n=(z.place.lat-b.place.lat)*111195, e=(z.place.lon-b.place.lon)*111195*Math.cos(b.place.lat*Math.PI/180), d=Math.hypot(n,e);
        const direction=dirs[(Math.round(Math.atan2(e,n)/(Math.PI/4))+8)%8];
        const lo=Math.max(0,Math.floor((d-100)/100)*100), hi=Math.ceil((d+100)/100)*100;
        hintText[b.id][z.id] = 'От моей стоянки ориентир — '+direction+', примерно '+lo+'–'+hi+' м по прямой.';
    }
}
const pools={buildings:buildings.map(z=>z.id),caches:caches.map(z=>z.id),beacons:cornerZones.map(z=>z.id),parent,hints,all:zones.map(z=>z.id)};
const nicknames=['Жмот','Счётчик','Мелочь','Завсклад','Пломба'];
const callSigns=['Эхо','Рубеж','Просвет','Кромка','Перевал','Ветер','Иней','Сумрак','Волна','Тень','Кварц','Север'];
const prefix=Object.entries({pools,hintText,nicknames,callSigns}).map(([k,v])=>'var '+k+' = '+JSON.stringify(v)+';').join('\n')+'\n';
const script=readFileSync(fileURLToPath(new URL('./forst-zinna-v0.4.1-script.js',import.meta.url)),'utf8');
const instance=id=>({id:id+'-1',of:id,start:{where:'nowhere'}});
const q={format:'quest-game/scenario',formatVersion:2,id:'forst-zinna-tutorial',title:'Эхо периметра: четыре урока',status:'draft',settings:{...source.settings,mode:'self',scoring:'fixed',random:'run'},vars:[],participants:[],nodes:[],edges:[],zones,characters:[{id:'NPC1',title:'Куратор',place:buildings[0].place,visible:false,commands:[{id:'talk',title:'Поговорить'}]}],items:[{id:'fz-receiver',title:'Приёмник',icon:'📟',wear:'hand',sensor:{tag:'fz-radio',range:2000,label:'сигнал'},text:'Возьми в руку: сигнал включается автоматически. Чем больше процент и чаще щелчки, тем ближе радиомаяк.'},{id:'fz-beacon',title:'Радиомаяк',icon:'📡',text:'Найденный радиомаяк. Отнести куратору.'},instance('fz-receiver'),instance('fz-beacon')],minigames:[{id:'fz-lock-net',kind:'net',title:'Контур учебного замка',rules:'Поворачивай плитки, пока все провода не соединятся с центром.'}],script:{mode:'code',code:prefix+script}};
writeFileSync(output,JSON.stringify(q,null,2)+'\n',{flag:'wx'});
console.log('Готово: '+zones.length+' зон, '+buildings.length+' стоянок, '+caches.length+' кандидатов тайника, '+cornerZones.length+' углов маяка.');
