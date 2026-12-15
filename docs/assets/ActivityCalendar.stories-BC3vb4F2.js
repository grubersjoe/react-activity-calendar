const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Tooltip-CvJrGsv9.js","./rolldown-runtime-Dxh6kD9_.js","./iframe-CdfZJB0q.js","./preload-helper-DT1md7C8.js","./iframe-Bo6zjVKx.css"])))=>i.map(i=>d[i]);
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,Z as r,k as i,w as a}from"./iframe-CdfZJB0q.js";import{n as o,t as s}from"./preload-helper-DT1md7C8.js";import{i as c,n as l,r as ee,t as u}from"./Source-BbbPfpMb.js";var te,d;function ne(){return(ne=e((()=>{te=a(),d=({children:e})=>(0,te.jsx)(`div`,{style:{margin:`1rem 0 2rem`},children:e})})))()}var re;function ie(){return(ie=e((()=>{re=`<ActivityCalendar
  data={data}
  minLevel={-6}
  maxLevel={3}
  labels={{
    legend: { less: '-6', more: '3' },
  }}
  theme={{
    // Red for negative levels, gray for zero, green for positive ones.
    light: ['red', 'hsl(0, 0%, 92%\`)', 'green'],
    dark: ['red', 'hsl(0, 0%, 92%\`)', 'green'],
  }}
  tooltips={{
    activity: {
      text: ({ count, level }) => \`Level \${level} (\${count} activities)\`,
      withArrow: true,
    },
  }}
  style={{ margin: '1.5rem 0' }}
/>`})))()}var ae;function oe(){return(oe=e((()=>{ae=`<ActivityCalendar
  data={data}
  blockSize={14}
  blockRadius={7}
  blockMargin={5}
  fontSize={16}
  theme={{
    light: ['#f0f0f0', '#c4edde', '#7ac7c4', '#f73859', '#384259'],
    dark: ['#383838', '#4D455D', '#7DB9B6', '#F5E9CF', '#E96479'],
  }}
/>
`})))()}var f;function p(){return(p=e((()=>{f=`import { cloneElement } from 'react'

<ActivityCalendar
  data={data}
  renderBlock: (block, activity) =>
    cloneElement(block, {
      onClick: () => {
        alert(JSON.stringify(activity))
      },
      onMouseEnter: () => {
        console.log('on mouse enter')
      },
    })
/>
`})))()}var se;function ce(){return(ce=e((()=>{se=`import {
  ActivityCalendar,
  Props as CalendarProps,
} from 'react-activity-calendar'

// Shape of \`labels\` property (default values).
// All properties are optional.
const labels = {
  months: [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ],
  weekdays: [
    'Sun', // Sunday first!
    'Mon',
    'Tue',
    'Wed',
    'Thu',
    'Fri',
    'Sat',
  ],
  totalCount: '{{count}} activities in {{year}}',
  legend: {
    less: 'Less',
    more: 'More',
  },
} satisfies CalendarProps['labels']

<ActivityCalendar data={data} labels={labels} showWeekdayLabels />`})))()}var m;function le(){return(le=e((()=>{m=`<ActivityCalendar
  data={data}
  labels={{
    months: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
    weekdays: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
    totalCount: '{{count}} Aktivitäten in {{year}}',
    legend: {
      less: 'Weniger',
      more: 'Mehr',
    },
  }}
/>
`})))()}var ue;function h(){return(h=e((()=>{ue=`import { useEffect, useRef } from 'react'

const calendarRef = useRef<HTMLElement>(null)

useEffect(() => {
  console.log(calendarRef.current)
}, [])

<ActivityCalendar data={data} ref={calendarRef} />
`})))()}var de;function g(){return(g=e((()=>{de=`<ActivityCalendar
  data={data}
  theme={{
    light: ['#f0f0f0', '#c4edde', '#7ac7c4', '#f73859', '#384259'],
    dark: ['#383838', '#4D455D', '#7DB9B6', '#F5E9CF', '#E96479'],
  }}
/>
`})))()}var _;function fe(){return(fe=e((()=>{_=`// For five activity levels
const explicitTheme: ThemeInput = {
  light: ['#f0f0f0', '#c4edde', '#7ac7c4', '#f73859', '#384259'],
  dark: ['#383838', '#4D455D', '#7DB9B6', '#F5E9CF', '#E96479'],
}

<ActivityCalendar data={data} theme={explicitTheme} />

// A scale for any number of activity levels going from light gray to purple.
const twoColorTheme: ThemeInput = {
  light: ['hsl(0, 0%, 92%)', 'rebeccapurple'],
  // for \`dark\` the default theme will be used
}

<ActivityCalendar data={data} theme={twoColorTheme} />

// A scale going from red (negative values) to light gray (zero) to green
// (positive values). Useful for negative activity levels.
const threeColorTheme: ThemeInput = {
  light: ['red', 'hsl(0, 0%, 92%)', 'green'],
}

<ActivityCalendar
  data={data}
  minLevel={-3}
  maxLevel={3}
  theme={threeColorTheme}
/>
`})))()}var pe;function me(){return(me=e((()=>{pe=`<ActivityCalendar
  data={data}
  tooltips={{
    activity: {
      text: ({level, date}) =>
        \`\${level} activities on \${new Date(date).toLocaleDateString('en-US')}\`,
      placement: 'right',
      offset: 6,
      hoverRestMs: 300,
      transitionStyles: {
        duration: 100,
        common: { fontFamily: 'monospace' },
      },
      withArrow: true,
    },
  }}
/>
`})))()}var v;function y(){return(y=e((()=>{v=`<ActivityCalendar
  data={data}
  tooltips={{
    activity: {
      text: ({level, date}) => \`\${level} activities on \${new Date(date).toLocaleDateString('en-US')}\`
    },
    colorLegend: {
      text: level => \`Activity level \${level + 1}\`
    },
  }}
/>
`})))()}var b;function he(){return(he=e((()=>{b=`<ActivityCalendar
  data={data}
  showWeekdayLabels={['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']}
/>`})))()}var ge;function _e(){return(_e=e((()=>{ge=`.react-activity-calendar__tooltip {
  width: max-content;
  max-width: calc(100vw - 20px);
  padding: 0.2em 0.5em;
  border-radius: 0.25em;
  background-color: hsl(0 0% 10%);
  color: hsl(0 0% 94%);
  font-size: 13px;

  /* See the \`withArrow\` setting. */
  .react-activity-calendar__tooltip-arrow {
    fill: hsl(0 0% 10%);
  }

  /* Use this instead of a media query - the component theme can be set */
  /* independent of the system color scheme. */
  &[data-color-scheme='dark'] {
    background-color: hsl(0 0% 94%);
    color: hsl(0 0% 6%);

    .react-activity-calendar__tooltip-arrow {
      fill: hsl(0 0% 94%);
    }
  }
}
`})))()}var ve,ye,be,xe,Se;function x(){return(x=e((()=>{ve=10**8*24*60*60*1e3,-ve,ye=864e5,be=6e4,xe=36e5,Se=Symbol.for(`constructDateFrom`)})))()}function Ce(e,t){return typeof e==`function`?e(t):e&&typeof e==`object`&&Se in e?e[Se](t):e instanceof Date?new e.constructor(t):new Date(t)}function S(){return(S=e((()=>{x()})))()}function C(e,t){return Ce(t||e,e)}function w(){return(w=e((()=>{S()})))()}function we(e,t,n){let r=C(e,n?.in);return isNaN(t)?Ce(n?.in||e,NaN):(t&&r.setDate(r.getDate()+t),r)}function Te(){return(Te=e((()=>{S(),w()})))()}function Ee(e){let t=C(e),n=new Date(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate(),t.getHours(),t.getMinutes(),t.getSeconds(),t.getMilliseconds()));return n.setUTCFullYear(t.getFullYear()),+e-n}function De(){return(De=e((()=>{w()})))()}function Oe(e,...t){let n=Ce.bind(null,e||t.find(e=>typeof e==`object`));return t.map(n)}function ke(){return(ke=e((()=>{S()})))()}function Ae(e,t){let n=C(e,t?.in);return n.setHours(0,0,0,0),n}function je(){return(je=e((()=>{w()})))()}function Me(e,t,n){let[r,i]=Oe(n?.in,e,t),a=Ae(r),o=Ae(i),s=+a-Ee(a),c=+o-Ee(o);return Math.round((s-c)/ye)}function Ne(){return(Ne=e((()=>{De(),ke(),x(),je()})))()}function Pe(e,t,n){return we(e,t*7,n)}function Fe(){return(Fe=e((()=>{Te()})))()}function Ie(e){return e instanceof Date||typeof e==`object`&&Object.prototype.toString.call(e)===`[object Date]`}function Le(){return(Le=e((()=>{})))()}function Re(e){return!(!Ie(e)&&typeof e!=`number`||isNaN(+C(e)))}function ze(){return(ze=e((()=>{Le(),w()})))()}function Be(e,t){let[n,r]=Oe(e,t.start,t.end);return{start:n,end:r}}function Ve(){return(Ve=e((()=>{ke()})))()}function He(e,t){let{start:n,end:r}=Be(t?.in,e),i=+n>+r,a=i?+n:+r,o=i?r:n;o.setHours(0,0,0,0);let s=t?.step??1;if(!s)return[];s<0&&(s=-s,i=!i);let c=[];for(;+o<=a;)c.push(Ce(n,o)),o.setDate(o.getDate()+s),o.setHours(0,0,0,0);return i?c.reverse():c}function Ue(){return(Ue=e((()=>{Ve(),S()})))()}function We(e,t){let n=C(e,t?.in),r=n.getFullYear();return n.setFullYear(r+1,0,0),n.setHours(23,59,59,999),n}function Ge(){return(Ge=e((()=>{w()})))()}function Ke(e,t){let n=C(e,t?.in);return n.setFullYear(n.getFullYear(),0,1),n.setHours(0,0,0,0),n}function qe(){return(qe=e((()=>{w()})))()}function T(e,t){return(e<0?`-`:``)+Math.abs(e).toString().padStart(t,`0`)}function Je(e,t){let n=C(e,t?.in);if(isNaN(+n))throw RangeError(`Invalid time value`);let r=t?.format??`extended`,i=t?.representation??`complete`,a=``,o=``,s=r===`extended`?`-`:``,c=r===`extended`?`:`:``;if(i!==`time`){let e=T(n.getDate(),2),t=T(n.getMonth()+1,2);a=`${T(n.getFullYear(),4)}${s}${t}${s}${e}`}if(i!==`date`){let e=n.getTimezoneOffset();if(e!==0){let t=Math.abs(e),n=T(Math.trunc(t/60),2),r=T(t%60,2);o=`${e<0?`+`:`-`}${n}:${r}`}else o=`Z`;let t=T(n.getHours(),2),r=T(n.getMinutes(),2),i=T(n.getSeconds(),2),s=a===``?``:`T`,l=[t,r,i].join(c);a=`${a}${s}${l}${o}`}return a}function Ye(){return(Ye=e((()=>{w()})))()}function Xe(e,t){return C(e,t?.in).getDay()}function Ze(){return(Ze=e((()=>{w()})))()}function Qe(e,t){return C(e,t?.in).getMonth()}function $e(){return($e=e((()=>{w()})))()}function et(e,t){return C(e,t?.in).getFullYear()}function tt(){return(tt=e((()=>{w()})))()}function nt(e,t,n){let r=t-Xe(e,n);return r<=0&&(r+=7),we(e,r,n)}function rt(){return(rt=e((()=>{Te(),Ze()})))()}function E(e,t){let n=()=>Ce(t?.in,NaN),r=t?.additionalDigits??2,i=it(e),a;if(i.date){let e=at(i.date,r);a=ot(e.restDateString,e.year)}if(!a||isNaN(+a))return n();let o=+a,s=0,c;if(i.time&&(s=st(i.time),isNaN(s)))return n();if(i.timezone){if(c=lt(i.timezone),isNaN(c))return n()}else{let e=new Date(o+s),n=C(0,t?.in);return n.setFullYear(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate()),n.setHours(e.getUTCHours(),e.getUTCMinutes(),e.getUTCSeconds(),e.getUTCMilliseconds()),n}return C(o+s+c,t?.in)}function it(e){let t={},n=e.split(O.dateTimeDelimiter),r;if(n.length>2)return t;if(/:/.test(n[0])?r=n[0]:(t.date=n[0],r=n[1],O.timeZoneDelimiter.test(t.date)&&(t.date=e.split(O.timeZoneDelimiter)[0],r=e.substr(t.date.length,e.length))),r){let e=O.timezone.exec(r);e?(t.time=r.replace(e[1],``),t.timezone=e[1]):t.time=r}return t}function at(e,t){let n=RegExp(`^(?:(\\d{4}|[+-]\\d{`+(4+t)+`})|(\\d{2}|[+-]\\d{`+(2+t)+`})$)`),r=e.match(n);if(!r)return{year:NaN,restDateString:``};let i=r[1]?parseInt(r[1]):null,a=r[2]?parseInt(r[2]):null;return{year:a===null?i:a*100,restDateString:e.slice((r[1]||r[2]).length)}}function ot(e,t){if(t===null)return new Date(NaN);let n=e.match(_t);if(!n)return new Date(NaN);let r=!!n[4],i=D(n[1]),a=D(n[2])-1,o=D(n[3]),s=D(n[4]),c=D(n[5])-1;if(r)return mt(t,s,c)?ut(t,s,c):new Date(NaN);{let e=new Date(0);return!ft(t,a,o)||!pt(t,i)?new Date(NaN):(e.setUTCFullYear(t,a,Math.max(i,o)),e)}}function D(e){return e?parseInt(e):1}function st(e){let t=e.match(vt);if(!t)return NaN;let n=ct(t[1]),r=ct(t[2]),i=ct(t[3]);return ht(n,r,i)?n*xe+r*be+i*1e3:NaN}function ct(e){return e&&parseFloat(e.replace(`,`,`.`))||0}function lt(e){if(e===`Z`)return 0;let t=e.match(yt);if(!t)return 0;let n=t[1]===`+`?-1:1,r=parseInt(t[2]),i=t[3]&&parseInt(t[3])||0;return gt(r,i)?n*(r*xe+i*be):NaN}function ut(e,t,n){let r=new Date(0);r.setUTCFullYear(e,0,4);let i=r.getUTCDay()||7,a=(t-1)*7+n+1-i;return r.setUTCDate(r.getUTCDate()+a),r}function dt(e){return e%400==0||e%4==0&&e%100!=0}function ft(e,t,n){return t>=0&&t<=11&&n>=1&&n<=(bt[t]||(dt(e)?29:28))}function pt(e,t){return t>=1&&t<=(dt(e)?366:365)}function mt(e,t,n){return t>=1&&t<=53&&n>=0&&n<=6}function ht(e,t,n){return e===24?t===0&&n===0:n>=0&&n<60&&t>=0&&t<60&&e>=0&&e<25}function gt(e,t){return t>=0&&t<=59}var O,_t,vt,yt,bt;function xt(){return(xt=e((()=>{x(),S(),w(),O={dateTimeDelimiter:/[T ]/,timeZoneDelimiter:/[Z ]/i,timezone:/([Z+-].*)$/},_t=/^-?(?:(\d{3})|(\d{2})(?:-?(\d{2}))?|W(\d{2})(?:-?(\d{1}))?|)$/,vt=/^(\d{2}(?:[.,]\d*)?)(?::?(\d{2}(?:[.,]\d*)?))?(?::?(\d{2}(?:[.,]\d*)?))?$/,yt=/^([+-])(\d{2})(?::?(\d{2}))?$/,bt=[31,null,31,30,31,30,31,31,30,31,30,31]})))()}function St(e,t,n){return Pe(e,-t,n)}function Ct(){return(Ct=e((()=>{Fe()})))()}function wt({minLevel:e,maxLevel:t}){if(!Number.isInteger(e))throw RangeError(`Minimum activity level ${e} must be an integer.`);if(!Number.isInteger(t))throw RangeError(`Maximum activity level ${t} must be an integer.`);if(e>=t)throw RangeError(`Minimum activity level must be less than maximum level. Got ${e} and ${t}.`)}function Tt(e,{minLevel:t,maxLevel:n}){if(e.length===0)throw Error(`Activity data must not be empty.`);for(let{date:r,level:i}of e){if(!Re(E(r)))throw Error(`Activity date '${r}' is not a valid ISO 8601 date string.`);if(!Number.isInteger(i))throw RangeError(`Activity level ${i} for ${r} must be a finite integer.`);if(i<t||i>n)throw RangeError(`Activity level ${i} for ${r} is out of range. It must be between ${t} and ${n}.`)}}function Et(e,t=0,n=0){let r=Dt(e,n),i=E(r[0].date),a=Xe(i)===t?i:St(nt(i,t),1),o=[...Array.from({length:Me(i,a)}),...r];return At(Math.ceil(o.length/7)).map(e=>o.slice(e*7,e*7+7))}function Dt(e,t){let n=new Map(e.map(e=>[e.date,e])),r=e[0],i=e.at(-1);return He({start:E(r.date),end:E(i.date)}).map(e=>{let r=Je(e,{representation:`date`});return n.get(r)??{date:r,count:0,level:t}})}function k(e){return`react-activity-calendar__${e}`}function Ot({minLevel:e,maxLevel:t}){return Math.max(e,Math.min(0,t))}function kt(e=0){let t=new Date().getFullYear();return He({start:new Date(t,0,1),end:new Date(t,11,31)}).map(t=>({date:Je(t,{representation:`date`}),count:0,level:e}))}function At(e,t){let n=t===void 0?0:e,r=t??e;if(r<=n)throw RangeError(`Invalid range: to must be greater than from`);return Array.from({length:r-n},(e,t)=>n+t)}function A(e){let t=e?.minLevel??0,n=e?.maxLevel??4,r=new Date,i=He(e?.interval??{start:Ke(r),end:We(r)}),a=t<0?e=>e:e=>.9*e**2,o=jt(i.length,t,n,a);return i.map((e,t)=>{let n=o[t];return{date:Je(e,{representation:`date`}),count:n*5,level:n}})}function jt(e,t,n,r=e=>e){let i=Mt(54321);return Array.from({length:e},()=>{let e=r(i());return Math.floor(e*(n-t+1))+t})}function Mt(e){let t=e>>>0;return()=>{t+=0x6d2b79f5;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function j(){return(j=e((()=>{Ne(),Ue(),Ge(),Ye(),Ze(),ze(),rt(),xt(),qe(),Ct()})))()}function Nt(e){let t=window.matchMedia(It);return t.addEventListener(`change`,e),()=>{t.removeEventListener(`change`,e)}}function Pt(){return(0,Ft.useSyncExternalStore)(Nt,()=>window.matchMedia(It).matches?`dark`:`light`,()=>`light`)}var Ft,It;function Lt(){return(Lt=e((()=>{Ft=r(),It=`(prefers-color-scheme: dark)`})))()}function Rt(){return()=>{}}function zt(){return(0,Bt.useSyncExternalStore)(Rt,()=>!0,()=>!1)}var Bt;function Vt(){return(Vt=e((()=>{Bt=r()})))()}function Ht(e){let t=window.matchMedia(Gt);return t.addEventListener(`change`,e),()=>{t.removeEventListener(`change`,e)}}function Ut(){return(0,Wt.useSyncExternalStore)(Ht,()=>window.matchMedia(Gt).matches,()=>!0)}var Wt,Gt;function Kt(){return(Kt=e((()=>{Wt=r(),Gt=`(prefers-reduced-motion: reduce)`})))()}function qt(e,t=Zt){return e.reduce((e,n,r)=>{let i=n.find(e=>e!==void 0);if(!i)throw Error(`Unexpected error: Week ${r+1} is empty.`);let a=t[Qe(E(i.date))];if(!a){let e=new Date(i.date).toLocaleString(`en-US`,{month:`short`});throw Error(`Unexpected error: undefined month label for ${e}.`)}let o=e.at(-1);return(r===0||o?.label!==a)&&e.push({weekIndex:r,label:a}),e},[]).filter(({weekIndex:t},n,r)=>n===0?r[1]&&r[1].weekIndex-t>=3:n!==r.length-1||e.slice(t).length>=3)}function Jt(e,t,n){if(e.length!==7)throw Error(`Exactly 7 labels, one for each weekday must be passed.`);return e.reduce((e,r,i)=>t.byDayIndex(i)?Math.max(e,Math.ceil(Yt(r,n).width)):e,0)}function Yt(e,t){if(typeof document>`u`||typeof window>`u`)return{width:0,height:0};if(t<1)throw RangeError(`fontSize must be positive`);if(e.length===0)return{width:0,height:0};let n=`http://www.w3.org/2000/svg`,r=document.createElementNS(n,`svg`);r.style.position=`absolute`,r.style.visibility=`hidden`,r.style.fontFamily=window.getComputedStyle(document.body).fontFamily,r.style.fontSize=`${t}px`;let i=document.createElementNS(n,`text`);i.textContent=e,r.append(i),document.body.append(r);let a=i.getBBox();return r.remove(),{width:a.width,height:a.height}}function Xt(e,t){if(!e)return{byDayIndex:()=>!1,shouldShow:!1};if(e===!0)return{byDayIndex:e=>(7+e-t)%7%2!=0,shouldShow:!0};let n=[];for(let t of e){let e=$t[t.toLowerCase()];n[e]=!0}return{byDayIndex:e=>n[e]??!1,shouldShow:e.length>0}}var Zt,Qt,$t;function en(){return(en=e((()=>{$e(),xt(),Zt=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],Qt={months:Zt,weekdays:[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`],totalCount:`{{count}} activities in {{year}}`,legend:{less:`Less`,more:`More`}},$t={sun:0,mon:1,tue:2,wed:3,thu:4,fri:5,sat:6}})))()}function tn(e,t={minLevel:0,maxLevel:4}){let n=nn(t);if(e){rn(e,t.maxLevel-t.minLevel+1);let r=e.light??n.light,i=e.dark??n.dark;return{light:an(r,t),dark:an(i,t)}}return n}function nn(e){return{light:on([`hsl(0, 0%, 26%)`,`hsl(0, 0%, 92%)`,`hsl(0, 0%, 26%)`],e),dark:on([`hsl(0, 0%, 92%)`,`hsl(0, 0%, 22%)`,`hsl(0, 0%, 92%)`],e)}}function rn(e,t){let n="The number of colors must match the number of activity levels controlled by the `minLevel` and `maxLevel` props.";if(typeof e!=`object`||e.light===void 0&&e.dark===void 0)throw Error(`The theme object must contain at least one of the fields "light" and "dark" with exactly 2 or ${t} colors respectively. ${n}`);if(e.light){let{length:r}=e.light;if(r!==2&&r!==3&&r!==t)throw Error(`theme.light must contain exactly 2 or 3 or ${t} colors, ${r} passed. ${n}`);for(let t of e.light)if(typeof window<`u`&&!CSS.supports(`color`,t))throw Error(`Invalid color "${t}" passed. All CSS color formats are accepted.`)}if(e.dark){let{length:r}=e.dark;if(r!==2&&r!==3&&r!==t)throw Error(`theme.dark must contain exactly 2 or 3 or ${t} colors, ${r} passed. ${n}`);for(let t of e.dark)if(typeof window<`u`&&!CSS.supports(`color`,t))throw Error(`Invalid color "${t}" passed. All CSS color formats are accepted.`)}}function an(e,t){return e.length===t.maxLevel-t.minLevel+1?e:sn(e)?on([e[1],e[0],e[1]],t):cn(e)?on(e,t):e}function on([e,t,n],{minLevel:r,maxLevel:i}){return At(r,i+1).map(a=>{if(a<0){if(a===r)return e;let n=(1-a/r)*100;return`color-mix(in oklab, ${t} ${Number(n.toFixed(2))}%, ${e})`}if(a===0)return t;if(a===i)return n;let o=a/i*100;return`color-mix(in oklab, ${n} ${Number(o.toFixed(2))}%, ${t})`})}function sn(e){return e.length===2}function cn(e){return e.length===3}function ln(){return(ln=e((()=>{j()})))()}var M;function un(){return(un=e((()=>{M={container:e=>({width:`max-content`,maxWidth:`100%`,display:`flex`,flexDirection:`column`,gap:`8px`,fontSize:`${e}px`}),scrollContainer:e=>({maxWidth:`100%`,overflowX:`auto`,overflowY:`hidden`,paddingTop:Math.ceil(.1*e)}),calendar:{display:`block`,overflow:`visible`},rect:e=>({stroke:e===`light`?`rgba(0, 0, 0, 0.08)`:`rgba(255, 255, 255, 0.04)`}),footer:{container:{display:`flex`,flexWrap:`wrap`,gap:`4px 16px`,whiteSpace:`nowrap`},legend:{marginLeft:`auto`,display:`flex`,alignItems:`center`,gap:`3px`}}}})))()}function dn({name:e,zeroColor:t,colorScheme:n}){let r=`oklab(from ${t} l a b)`,i=n===`light`?`oklab(from ${t} calc(l * 0.96) a b)`:`oklab(from ${t} calc(l * 1.08) a b)`;return(0,fn.jsx)(`style`,{children:`
        @keyframes "${e}" {
          0% {
            fill: ${r};
          }
          50% {
            fill: ${i};
          }
          100% {
            fill: ${r};
          }
        }
      `})}var fn;function pn(){return(pn=e((()=>{fn=a()})))()}var N,P,mn,F;function hn(){return(hn=e((()=>{N=r(),tt(),xt(),Lt(),Vt(),Kt(),j(),en(),ln(),un(),pn(),P=a(),o(),mn=(0,N.lazy)(()=>s(()=>import(`./Tooltip-CvJrGsv9.js`).then(e=>({default:e.Tooltip})),__vite__mapDeps([0,1,2,3,4]),import.meta.url)),F=(0,N.forwardRef)(({data:e,blockMargin:t=4,blockRadius:n=2,blockSize:r=12,className:i,colorScheme:a,fontSize:o=14,labels:s,loading:c=!1,minLevel:l=0,maxLevel:ee=4,renderBlock:u,renderColorLegend:te,showColorLegend:d=!0,showMonthLabels:ne=!0,showTotalCount:re=!0,showWeekdayLabels:ie=!1,style:ae,theme:oe,tooltips:f,weekStart:p=0},se)=>{let ce=zt(),m={minLevel:l,maxLevel:ee};wt(m);let le=tn(oe,m),ue=Pt(),h=a??ue,de=le[h],g=Ot(m),_=`react-activity-calendar--loading-${(0,N.useId)()}`,fe=!Ut();c&&(e=kt(g)),Tt(e,m);let pe=et(E(e[0].date)),me=Et(e,p,g),v=Object.assign({},Qt,s),y=ne?o+8:0,b=Xt(ie,p),he=ce&&b.shouldShow?Jt(v.weekdays,b,o)+8:void 0;function ge(){return{width:me.length*(r+t)-t,height:y+(r+t)*7-t}}function _e(){return me.map((e,i)=>e.map((e,a)=>{if(!e)return null;let o=c&&fe?{animation:`"${_}" 1.75s ease-in-out infinite`,animationDelay:`${i*20+a*20}ms`}:void 0,s=(0,P.jsx)(`rect`,{x:0,y:y+(r+t)*a,width:r,height:r,rx:n,ry:n,fill:xe(e.level),"data-date":e.date,"data-level":e.level,style:{...M.rect(h),...o}}),l=u?u(s,e):s;return(0,P.jsx)(N.Fragment,{children:f?.activity?(0,P.jsx)(N.Suspense,{fallback:l,children:(0,P.jsx)(mn,{text:f.activity.text(e),colorScheme:h,placement:f.activity.placement??`top`,hoverRestMs:f.activity.hoverRestMs,offset:f.activity.offset,transitionStyles:f.activity.transitionStyles,withArrow:f.activity.withArrow,children:l})}):l},e.date)})).map((e,n)=>(0,P.jsx)(`g`,{transform:`translate(${(r+t)*n}, 0)`,children:e},n))}function ve(){if(!re&&!d)return null;let t=e.reduce((e,t)=>e+t.count,0);return(0,P.jsxs)(`footer`,{className:k(`footer`),style:{...M.footer.container,marginLeft:he},children:[c&&(0,P.jsx)(`div`,{children:`\xA0`}),!c&&re&&(0,P.jsx)(`div`,{className:k(`count`),children:v.totalCount?v.totalCount.replace(`{{count}}`,String(t)).replace(`{{year}}`,String(pe)):`${t} activities in ${pe}`}),!c&&d&&(0,P.jsxs)(`div`,{className:k(`legend-colors`),style:M.footer.legend,children:[v.legend.less&&(0,P.jsx)(`span`,{style:{marginRight:`0.4em`},children:v.legend.less}),At(l,ee+1).map(e=>{let t=(0,P.jsx)(`svg`,{width:r,height:r,children:(0,P.jsx)(`rect`,{width:r,height:r,fill:xe(e),rx:n,ry:n,style:M.rect(h)})},e),i=te?te(t,e):t;return(0,P.jsx)(N.Fragment,{children:f?.colorLegend?(0,P.jsx)(N.Suspense,{fallback:i,children:(0,P.jsx)(mn,{text:f.colorLegend.text(e),colorScheme:h,placement:f.colorLegend.placement??`bottom`,hoverRestMs:f.colorLegend.hoverRestMs,offset:f.colorLegend.offset,transitionStyles:f.colorLegend.transitionStyles,withArrow:f.colorLegend.withArrow,children:i})}):i},e)}),v.legend.more&&(0,P.jsx)(`span`,{style:{marginLeft:`0.4em`},children:v.legend.more})]})]})}function ye(){return b.shouldShow?(0,P.jsx)(`g`,{className:k(`legend-weekday`),children:At(7).map(e=>{let n=(e+p)%7;return b.byDayIndex(n)?(0,P.jsx)(`text`,{x:-8,y:y+(r+t)*e+r/2,dominantBaseline:`central`,textAnchor:`end`,fill:`currentColor`,children:v.weekdays[n]},e):null})}):null}function be(){return ne?(0,P.jsx)(`g`,{className:k(`legend-month`),children:qt(me,v.months).map(({label:e,weekIndex:n})=>(0,P.jsx)(`text`,{x:(r+t)*n,y:0,dominantBaseline:`hanging`,fill:`currentColor`,children:e},n))}):null}function xe(e){return de[e-l]}let{width:Se,height:x}=ge();return(0,P.jsxs)(`article`,{ref:se,className:`react-activity-calendar ${i??``}`.trim(),style:{...ae,...M.container(o)},children:[c&&fe&&(0,P.jsx)(dn,{name:_,zeroColor:de[g-l],colorScheme:h}),(0,P.jsx)(`div`,{className:k(`scroll-container`),style:M.scrollContainer(o),children:(0,P.jsxs)(`svg`,{width:Se,height:x,viewBox:`0 0 ${Se} ${x}`,className:k(`calendar`),style:{...M.calendar,marginLeft:he},children:[!c&&ye(),!c&&be(),_e()]})}),ve()]})}),F.displayName=`ActivityCalendar`})))()}var gn=t({ActivityLevels:()=>V,ColorThemes:()=>U,ContainerRef:()=>$,Customization:()=>G,DateRanges:()=>H,Default:()=>z,EventHandlers:()=>K,ExplicitTheme:()=>W,Loading:()=>B,LocalizedLabels:()=>X,MondayAsWeekStart:()=>Z,NarrowScreens:()=>Q,Tooltips:()=>q,WeekdayLabels:()=>Y,WithoutLabels:()=>J,__namedExportsOrder:()=>bn,default:()=>_n}),I,L,_n,R,vn,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,yn,bn;function xn(){return(xn=e((()=>{I=r(),ee(),i(),ne(),ie(),oe(),p(),ce(),le(),h(),g(),fe(),me(),y(),he(),_e(),l(),j(),hn(),L=a(),_n={title:`React Activity Calendar`,component:F,argTypes:{data:{control:!1},blockMargin:{control:{type:`range`,min:0,max:20}},blockRadius:{control:{type:`range`,min:0,max:20}},blockSize:{control:{type:`range`,min:4,max:30}},colorScheme:{control:!1},fontSize:{control:{type:`range`,min:6,max:32,step:2}},minLevel:{control:{type:`range`,min:-10,max:5}},maxLevel:{control:{type:`range`,min:-5,max:10}},ref:{control:!1},showWeekdayLabels:{control:`boolean`},style:{control:!1},tooltips:{control:!1},weekStart:{options:[0,1,2,3,4,5,6],control:{type:`select`,labels:{0:`Sunday (0)`,1:`Monday (1)`,2:`Tuesday (2)`,3:`Wednesday (3)`,4:`Thursday (4)`,5:`Friday (5)`,6:`Saturday (6)`}}}},decorators:[(e,{args:t})=>(t.colorScheme=n()?`dark`:`light`,(0,L.jsx)(e,{}))],parameters:{controls:{sort:`requiredFirst`},layout:`centered`},tags:[`autodocs`]},R={blockMargin:4,blockRadius:2,blockSize:12,fontSize:14,loading:!1,minLevel:0,maxLevel:4,showColorLegend:!0,showMonthLabels:!0,showTotalCount:!0,showWeekdayLabels:!1,weekStart:0},vn={light:[`#f0f0f0`,`#c4edde`,`#7ac7c4`,`#f73859`,`#384259`],dark:[`hsl(0, 0%, 22%)`,`#4D455D`,`#7DB9B6`,`#F5E9CF`,`#E96479`]},z={args:R,render:e=>{let t=(0,I.useMemo)(()=>A({minLevel:e.minLevel,maxLevel:e.maxLevel}),[e.minLevel,e.maxLevel]);return(0,L.jsx)(F,{...e,data:t})},parameters:{docs:{source:{code:`<ActivityCalendar data={data} />`}}}},B={args:{...R,data:[],loading:!0},parameters:{docs:{source:{code:`<ActivityCalendar data={[]} loading />`}}}},V={args:{...R,minLevel:0,maxLevel:2},render:e=>{let t=(0,I.useMemo)(()=>A({minLevel:e.minLevel,maxLevel:e.maxLevel}),[e.minLevel,e.maxLevel]);return(0,L.jsxs)(d,{children:[(0,L.jsx)(`h1`,{children:`Activity levels`}),(0,L.jsxs)(`p`,{children:[`Use the `,(0,L.jsx)(`code`,{children:`minLevel`}),` and `,(0,L.jsx)(`code`,{children:`maxLevel`}),` props to control the range of activity levels. By default, the range is `,(0,L.jsx)(`code`,{children:`[0, 4]`}),`, resulting in 5 activity levels (0 through 4, inclusive). All activity data must fall within these bounds. The following example uses the range`,` `,(0,L.jsxs)(`code`,{children:[`[`,e.minLevel,`, `,e.maxLevel,`]`]}),`:`]}),(0,L.jsx)(F,{...e,data:t,labels:{legend:{less:String(e.minLevel),more:String(e.maxLevel)}},style:{margin:`1.5rem 0`}}),(0,L.jsxs)(`p`,{children:[`Activity levels support any range, including negative ones like `,(0,L.jsx)(`code`,{children:`[-6, 3]`}),` `,`below. To calculate a scale automatically pass exactly three colors representing the negative, zero and positive color (see `,(0,L.jsx)(c,{name:`color-themes`,children:`color themes`}),`):`]}),(0,L.jsx)(F,{...e,data:A({minLevel:-6,maxLevel:3}),minLevel:-6,maxLevel:3,labels:{legend:{less:`-6`,more:`3`}},theme:{light:[`red`,`hsl(0, 0%, 92%)`,`#4ac26b`],dark:[`red`,`hsl(0, 0%, 22%)`,`#4ac26b`]},tooltips:{activity:{text:({count:e,level:t})=>`Level ${t} (${e} activities)`,withArrow:!0}},style:{margin:`1.5rem 0`}}),(0,L.jsx)(u,{code:re,isDarkMode:n()})]})},parameters:{docs:{source:{code:`<ActivityCalendar data={data} minLevel={0} maxLevel={2} />`}}}},H={args:R,parameters:{docs:{source:{code:`<ActivityCalendar data={dateRange} />`}}},render:e=>{let t=(0,I.useMemo)(()=>A({minLevel:e.minLevel,maxLevel:e.maxLevel,interval:{start:new Date(2022,5,1),end:new Date(2023,4,31)}}),[e.minLevel,e.maxLevel]),n=(0,I.useMemo)(()=>A({minLevel:e.minLevel,maxLevel:e.maxLevel,interval:{start:new Date(2023,2,8),end:new Date(2023,7,1)}}),[e.minLevel,e.maxLevel]),r=(0,I.useMemo)(()=>A({minLevel:e.minLevel,maxLevel:e.maxLevel,interval:{start:new Date(2023,5,14),end:new Date(2023,6,17)}}),[e.minLevel,e.maxLevel]);return(0,L.jsxs)(yn,{children:[(0,L.jsx)(F,{...e,data:t,labels:{totalCount:`{{count}} activities in 2022 & 2023`}}),(0,L.jsx)(F,{...e,data:n}),(0,L.jsx)(F,{...e,data:r})]})}},U={args:{...R,theme:{light:[`hsl(0, 0%, 92%)`,`rebeccapurple`],dark:[`hsl(0, 0%, 22%)`,`hsl(225,92%,77%)`]}},parameters:{docs:{source:{code:_}}},render:e=>{let t=(0,I.useMemo)(()=>A({minLevel:e.minLevel,maxLevel:e.maxLevel}),[e.minLevel,e.maxLevel]);return(0,L.jsxs)(d,{children:[(0,L.jsx)(`h1`,{children:`Color themes`}),(0,L.jsx)(F,{...e,data:t,style:{margin:`2rem 0`}}),(0,L.jsxs)(`p`,{children:[`Use the `,(0,L.jsx)(`code`,{children:`theme`}),` prop to configure the calendar colors for the light and dark`,` `,(0,L.jsx)(`a`,{href:`https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme`,children:`color scheme`}),`. Provide the colors for all activity levels per scheme`,` `,(0,L.jsx)(c,{name:`explicit-themes`,children:`explicitly`}),` or specify two colors (the zero and maximum intensity) to calculate a scale automatically. The number of activity levels is controlled by the minLevel and maxLevel props, see`,` `,(0,L.jsx)(c,{name:`activity-levels`,children:`activity levels`}),`. If you have negative activity levels, you can also pass three colors, representing the negative, zero, and positive levels, to calculate a corresponding scale. For explicit themes the color count must match the number of activity levels. Colors can be specified in any valid CSS format.`]}),(0,L.jsxs)(`p`,{children:[`For undefined color schemes the default theme is used. By default, the current system color scheme is applied, but you can enforce a specific scheme with the`,` `,(0,L.jsx)(`a`,{href:`/?path=/docs/react-activity-calendar--docs`,children:(0,L.jsx)(`code`,{children:`colorScheme`})}),` `,`prop.`]}),(0,L.jsx)(u,{code:_,isDarkMode:n()})]})}},W={args:{...R,theme:vn},parameters:{controls:{exclude:[`minLevel`,`maxLevel`]},docs:{source:{code:de}}},render:e=>{let t=(0,I.useMemo)(()=>A(),[]);return(0,L.jsxs)(d,{children:[(0,L.jsx)(`h1`,{children:`Explicit theme`}),(0,L.jsx)(`p`,{}),(0,L.jsxs)(`p`,{children:[`See the `,(0,L.jsx)(c,{name:`color-themes`,children:`color themes`}),` page for details how to use the`,` `,(0,L.jsx)(`code`,{children:`theme`}),` prop.`]}),(0,L.jsx)(F,{...e,data:t,style:{marginBlock:`2rem`}}),(0,L.jsx)(u,{code:de,isDarkMode:n()})]})}},G={args:{...R,blockSize:14,blockRadius:7,blockMargin:5,fontSize:16,theme:vn},render:e=>{let t=(0,I.useMemo)(()=>A({minLevel:e.minLevel,maxLevel:e.maxLevel}),[e.minLevel,e.maxLevel]);return(0,L.jsx)(F,{...e,data:t})},parameters:{controls:{exclude:[`minLevel`,`maxLevel`]},docs:{source:{code:ae}}}},K={args:{...R,renderBlock:(e,t)=>(0,I.cloneElement)(e,{onClick:()=>{alert(JSON.stringify(t))},onMouseEnter:()=>{console.log(`on mouse enter`)}})},parameters:{docs:{source:{code:f}}},render:e=>{let t=(0,I.useMemo)(()=>A({minLevel:e.minLevel,maxLevel:e.maxLevel}),[e.minLevel,e.maxLevel]);return(0,L.jsxs)(d,{children:[(0,L.jsx)(`h1`,{children:`Event Handlers`}),(0,L.jsxs)(`p`,{children:[`Use the `,(0,L.jsx)(`code`,{children:`renderBlock`}),` prop to attach event handlers to the SVG`,` `,(0,L.jsx)(`code`,{children:`rect`}),` elements that represent calendar days. Click on any block below to see it in action.`]}),(0,L.jsx)(F,{...e,data:t,style:{margin:`2rem 0`}}),(0,L.jsxs)(`p`,{children:[`Use the `,(0,L.jsx)(`code`,{children:`React.cloneElement()`}),` function to assign the handlers:`]}),(0,L.jsx)(u,{code:f,isDarkMode:n()})]})}},q={args:{...R,tooltips:{activity:{text:({count:e,date:t})=>`${e} activities on ${new Date(t).toLocaleDateString(`en-US`)}`},colorLegend:{text:e=>`Activity level ${e}`}}},render:e=>{let t=(0,I.useMemo)(()=>A({minLevel:e.minLevel,maxLevel:e.maxLevel}),[e.minLevel,e.maxLevel]);return(0,L.jsxs)(d,{children:[(0,L.jsx)(`h1`,{children:`Tooltips`}),(0,L.jsxs)(`p`,{children:[`Use the `,(0,L.jsx)(`code`,{children:`tooltips`}),` prop to show tooltips when hovering the calendar days or the color legend. Each tooltip's content is generated by a callback function, which receives either the activity data or level value of the hovered element.`]}),(0,L.jsx)(F,{...e,data:t,style:{margin:`2rem 0`}}),(0,L.jsxs)(`p`,{children:[`Tooltips no longer depend on external libraries and are now integrated directly into this package. Thanks to code-splitting, tooltips only affect your bundle size when you use them. Tooltips are implemented using the`,` `,(0,L.jsx)(`a`,{href:`https://floating-ui.com/`,children:`Floating UI`}),` library as a “headless” component, meaning they come `,(0,L.jsx)(`b`,{children:`without predefined styles`}),`. This gives you full control over the appearance:`]}),(0,L.jsxs)(`ul`,{children:[(0,L.jsxs)(`li`,{children:[`Import the default styles provided by this package, `,(0,L.jsx)(`b`,{children:`or`})]}),(0,L.jsx)(`li`,{children:`Add your own custom CSS.`})]}),(0,L.jsx)(u,{code:`import 'react-activity-calendar/tooltips.css';`,isDarkMode:n()}),(0,L.jsx)(u,{code:`/* Adapt to your needs */\n${ge}`,isDarkMode:n()}),(0,L.jsx)(`h2`,{children:`Tooltip configuration`}),(0,L.jsx)(`p`,{children:`You can configure the tooltips with the following optional settings:`}),(0,L.jsxs)(`ul`,{children:[(0,L.jsxs)(`li`,{children:[(0,L.jsx)(`a`,{href:`https://floating-ui.com/docs/useFloating#placement`,children:`placement`}),` of the tooltip`]}),(0,L.jsxs)(`li`,{children:[(0,L.jsx)(`a`,{href:`https://floating-ui.com/docs/offset#options`,children:`offset`}),` to the element in pixels (4 by default)`]}),(0,L.jsxs)(`li`,{children:[`the cursor “`,(0,L.jsx)(`a`,{href:`https://floating-ui.com/docs/useHover#restms`,children:`rest time`}),`” in milliseconds before opening a tooltip (150ms by default)`]}),(0,L.jsxs)(`li`,{children:[(0,L.jsx)(`a`,{href:`https://floating-ui.com/docs/useTransition#usetransitionstyles-props`,children:`transition styles`}),` `,`to fine-tune CSS animations`]}),(0,L.jsx)(`li`,{children:`whether to draw an arrow (false by default)`})]}),(0,L.jsx)(u,{code:pe,isDarkMode:n()}),(0,L.jsx)(F,{...e,data:t,tooltips:{activity:{text:({level:e,date:t})=>`${e} activities on ${new Date(t).toLocaleDateString(`en-US`)}`,placement:`right`,offset:8,transitionStyles:{duration:100,common:{fontFamily:`monospace`}},hoverRestMs:300,withArrow:!0}},style:{margin:`2rem 0`}})]})},parameters:{docs:{source:{code:v}}}},J={args:{...R,showMonthLabels:!1,showColorLegend:!1,showTotalCount:!1},render:e=>{let t=(0,I.useMemo)(()=>A({minLevel:e.minLevel,maxLevel:e.maxLevel}),[e.minLevel,e.maxLevel]);return(0,L.jsx)(F,{...e,data:t})},parameters:{docs:{source:{code:`<ActivityCalendar data={data} showMonthLabels={false} showColorLegend={false} showTotalCount={false} />`}}}},Y={args:{...R,showWeekdayLabels:!0},render:e=>{let t=(0,I.useMemo)(()=>A({minLevel:e.minLevel,maxLevel:e.maxLevel}),[e.minLevel,e.maxLevel]);return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`h1`,{children:`Weekday labels`}),(0,L.jsx)(`h2`,{style:{fontSize:`inherit`,fontWeight:600},children:`Show label for every second weekday (default)`}),(0,L.jsx)(F,{...e,data:t,style:{marginBlock:`1rem`}}),(0,L.jsx)(u,{code:`<ActivityCalendar data={data} showWeekdayLabels />`,isDarkMode:n(),style:{marginBottom:`2rem`}}),(0,L.jsx)(`h2`,{style:{fontSize:`inherit`,fontWeight:600},children:`Show labels for Monday and Friday only`}),(0,L.jsx)(F,{...e,data:t,showWeekdayLabels:[`mon`,`fri`],style:{marginBlock:`1rem`}}),(0,L.jsx)(u,{code:`<ActivityCalendar data={data} showWeekdayLabels={['mon', 'fri']} />`,isDarkMode:n(),style:{marginBottom:`2rem`}}),(0,L.jsx)(`h2`,{style:{fontSize:`inherit`,fontWeight:600},children:`Show labels for all weekdays`}),(0,L.jsx)(F,{...e,data:t,showWeekdayLabels:[`sun`,`mon`,`tue`,`wed`,`thu`,`fri`,`sat`],style:{marginBlock:`1rem`}}),(0,L.jsx)(u,{code:b,isDarkMode:n(),style:{marginBottom:`2rem`}})]})},parameters:{docs:{source:{code:`<ActivityCalendar data={data} showWeekdayLabels />`}}}},X={args:{...R,showWeekdayLabels:!0,labels:{months:[`Jan`,`Feb`,`Mär`,`Apr`,`Mai`,`Jun`,`Jul`,`Aug`,`Sep`,`Okt`,`Nov`,`Dez`],weekdays:[`So`,`Mo`,`Di`,`Mi`,`Do`,`Fr`,`Sa`],totalCount:`{{count}} Aktivitäten in {{year}}`,legend:{less:`Weniger`,more:`Mehr`}}},parameters:{docs:{source:{code:m}}},render:e=>{let t=(0,I.useMemo)(()=>A({minLevel:e.minLevel,maxLevel:e.maxLevel}),[e.minLevel,e.maxLevel]);return(0,L.jsxs)(d,{children:[(0,L.jsx)(`h1`,{children:`Localization`}),(0,L.jsx)(`p`,{children:`Example in German:`}),(0,L.jsx)(F,{...e,data:t,style:{margin:`2rem 0`}}),(0,L.jsx)(u,{code:se,isDarkMode:n()})]})}},Z={args:{...R,weekStart:1},render:e=>{let t=(0,I.useMemo)(()=>A({minLevel:e.minLevel,maxLevel:e.maxLevel}),[e.minLevel,e.maxLevel]);return(0,L.jsx)(F,{...e,data:t})},parameters:{docs:{source:{code:`<ActivityCalendar data={data} weekStart={1} />`}}}},Q={args:R,parameters:{docs:{source:{code:`<ActivityCalendar data={data} />`}}},render:e=>{let t=(0,I.useMemo)(()=>A({minLevel:e.minLevel,maxLevel:e.maxLevel}),[e.minLevel,e.maxLevel]);return(0,L.jsx)(`div`,{style:{width:480,maxWidth:`100%`,border:`dashed 1px #929292`},children:(0,L.jsx)(F,{...e,data:t})})}},$={args:R,parameters:{docs:{source:{code:ue}}},render:e=>{let t=(0,I.useMemo)(()=>A({minLevel:e.minLevel,maxLevel:e.maxLevel}),[e.minLevel,e.maxLevel]),n=(0,I.useRef)(null);return(0,I.useEffect)(()=>{console.log(`calendar ref`,n.current)},[]),(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(F,{...e,data:t,ref:n}),(0,L.jsx)(`br`,{}),(0,L.jsx)(`p`,{children:`Check the JavaScript console to see the ref logged.`})]})}},yn=({children:e,gap:t=`3rem`})=>(0,L.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:t},children:e}),bn=[`Default`,`Loading`,`ActivityLevels`,`DateRanges`,`ColorThemes`,`ExplicitTheme`,`Customization`,`EventHandlers`,`Tooltips`,`WithoutLabels`,`WeekdayLabels`,`LocalizedLabels`,`MondayAsWeekStart`,`NarrowScreens`,`ContainerRef`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: defaultProps,
  render: args => {
    const data = useMemo(
      () =>
        generateTestData({
          minLevel: args.minLevel,
          maxLevel: args.maxLevel,
        }),
      [args.minLevel, args.maxLevel],
    )
    return <ActivityCalendar {...args} data={data} />
  },
  parameters: {
    docs: {
      source: {
        code: '<ActivityCalendar data={data} />',
      },
    },
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    data: [],
    loading: true,
  },
  parameters: {
    docs: {
      source: {
        code: '<ActivityCalendar data={[]} loading />',
      },
    },
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    minLevel: 0,
    maxLevel: 2,
  },
  render: args => {
    const data = useMemo(
      () =>
        generateTestData({
          minLevel: args.minLevel,
          maxLevel: args.maxLevel,
        }),
      [args.minLevel, args.maxLevel],
    )

    return (
      <Container>
        <h1>Activity levels</h1>
        <p>
          Use the <code>minLevel</code> and <code>maxLevel</code> props to control the range of
          activity levels. By default, the range is <code>[0, 4]</code>, resulting in 5 activity
          levels (0 through 4, inclusive). All activity data must fall within these bounds. The
          following example uses the range{' '}
          <code>
            [{args.minLevel}, {args.maxLevel}]
          </code>
          :
        </p>
        <ActivityCalendar
          {...args}
          data={data}
          labels={{
            legend: { less: String(args.minLevel), more: String(args.maxLevel) },
          }}
          style={{ margin: '1.5rem 0' }}
        />
        <p>
          Activity levels support any range, including negative ones like <code>[-6, 3]</code>{' '}
          below. To calculate a scale automatically pass exactly three colors representing the
          negative, zero and positive color (see <LinkTo name="color-themes">color themes</LinkTo>
          ):
        </p>
        <ActivityCalendar
          {...args}
          data={generateTestData({ minLevel: -6, maxLevel: 3 })}
          minLevel={-6}
          maxLevel={3}
          labels={{
            legend: { less: '-6', more: '3' },
          }}
          theme={{
            light: ['red', 'hsl(0, 0%, 92%)', '#4ac26b'],
            dark: ['red', 'hsl(0, 0%, 22%)', '#4ac26b'],
          }}
          tooltips={{
            activity: {
              text: ({ count, level }) => \`Level \${level} (\${count} activities)\`,
              withArrow: true,
            },
          }}
          style={{ margin: '1.5rem 0' }}
        />
        <Source code={exampleActivityLevels} isDarkMode={useDarkMode()} />
      </Container>
    )
  },
  parameters: {
    docs: {
      source: {
        code: '<ActivityCalendar data={data} minLevel={0} maxLevel={2} />',
      },
    },
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: defaultProps,
  parameters: {
    docs: {
      source: {
        code: '<ActivityCalendar data={dateRange} />',
      },
    },
  },
  render: args => {
    const dataLong = useMemo(
      () =>
        generateTestData({
          minLevel: args.minLevel,
          maxLevel: args.maxLevel,
          interval: {
            start: new Date(2022, 5, 1),
            end: new Date(2023, 4, 31),
          },
        }),
      [args.minLevel, args.maxLevel],
    )

    const dataMedium = useMemo(
      () =>
        generateTestData({
          minLevel: args.minLevel,
          maxLevel: args.maxLevel,
          interval: {
            start: new Date(2023, 2, 8),
            end: new Date(2023, 7, 1),
          },
        }),
      [args.minLevel, args.maxLevel],
    )

    const dataShort = useMemo(
      () =>
        generateTestData({
          minLevel: args.minLevel,
          maxLevel: args.maxLevel,
          interval: {
            start: new Date(2023, 5, 14),
            end: new Date(2023, 6, 17),
          },
        }),
      [args.minLevel, args.maxLevel],
    )

    return (
      <Stack>
        <ActivityCalendar
          {...args}
          data={dataLong}
          labels={{
            totalCount: '{{count}} activities in 2022 & 2023',
          }}
        />
        <ActivityCalendar {...args} data={dataMedium} />
        <ActivityCalendar {...args} data={dataShort} />
      </Stack>
    )
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    theme: {
      light: ['hsl(0, 0%, 92%)', 'rebeccapurple'],
      dark: ['hsl(0, 0%, 22%)', 'hsl(225,92%,77%)'],
    },
  },
  parameters: {
    docs: {
      source: {
        code: exampleTheme,
      },
    },
  },
  render: args => {
    const data = useMemo(
      () => generateTestData({ minLevel: args.minLevel, maxLevel: args.maxLevel }),
      [args.minLevel, args.maxLevel],
    )

    return (
      <Container>
        <h1>Color themes</h1>
        <ActivityCalendar {...args} data={data} style={{ margin: '2rem 0' }} />
        <p>
          Use the <code>theme</code> prop to configure the calendar colors for the light and dark{' '}
          <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme">color scheme</a>.
          Provide the colors for all activity levels per scheme{' '}
          <LinkTo name="explicit-themes">explicitly</LinkTo> or specify two colors (the zero and
          maximum intensity) to calculate a scale automatically. The number of activity levels is
          controlled by the minLevel and maxLevel props, see{' '}
          <LinkTo name="activity-levels">activity levels</LinkTo>. If you have negative activity
          levels, you can also pass three colors, representing the negative, zero, and positive
          levels, to calculate a corresponding scale. For explicit themes the color count must match
          the number of activity levels. Colors can be specified in any valid CSS format.
        </p>
        <p>
          For undefined color schemes the default theme is used. By default, the current system
          color scheme is applied, but you can enforce a specific scheme with the{' '}
          <a href="/?path=/docs/react-activity-calendar--docs">
            <code>colorScheme</code>
          </a>{' '}
          prop.
        </p>
        <Source code={exampleTheme} isDarkMode={useDarkMode()} />
      </Container>
    )
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    theme: explicitTheme,
  },
  parameters: {
    // Levels must not be set when using a static theme
    controls: { exclude: ['minLevel', 'maxLevel'] },
    docs: {
      source: {
        code: exampleThemeExplicit,
      },
    },
  },
  render: args => {
    const data = useMemo(() => generateTestData(), [])

    return (
      <Container>
        <h1>Explicit theme</h1>
        <p></p>
        <p>
          See the <LinkTo name="color-themes">color themes</LinkTo> page for details how to use the{' '}
          <code>theme</code> prop.
        </p>
        <ActivityCalendar {...args} data={data} style={{ marginBlock: '2rem' }} />
        <Source code={exampleThemeExplicit} isDarkMode={useDarkMode()} />
      </Container>
    )
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    blockSize: 14,
    blockRadius: 7,
    blockMargin: 5,
    fontSize: 16,
    theme: explicitTheme,
  },
  render: args => {
    const data = useMemo(
      () => generateTestData({ minLevel: args.minLevel, maxLevel: args.maxLevel }),
      [args.minLevel, args.maxLevel],
    )
    return <ActivityCalendar {...args} data={data} />
  },
  parameters: {
    // Levels must not be set when using a static theme
    controls: { exclude: ['minLevel', 'maxLevel'] },
    docs: {
      source: {
        code: exampleCustomization,
      },
    },
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    renderBlock: (block, activity) =>
      cloneElement(block, {
        onClick: () => {
          alert(JSON.stringify(activity))
        },
        onMouseEnter: () => {
          // oxlint-disable-next-line no-console
          console.log('on mouse enter')
        },
      }),
  },
  parameters: {
    docs: {
      source: {
        code: exampleEventHandlers,
      },
    },
  },
  render: args => {
    const data = useMemo(
      () => generateTestData({ minLevel: args.minLevel, maxLevel: args.maxLevel }),
      [args.minLevel, args.maxLevel],
    )

    return (
      <Container>
        <h1>Event Handlers</h1>
        <p>
          Use the <code>renderBlock</code> prop to attach event handlers to the SVG{' '}
          <code>rect</code> elements that represent calendar days. Click on any block below to see
          it in action.
        </p>
        <ActivityCalendar {...args} data={data} style={{ margin: '2rem 0' }} />
        <p>
          Use the <code>React.cloneElement()</code> function to assign the handlers:
        </p>
        <Source code={exampleEventHandlers} isDarkMode={useDarkMode()} />
      </Container>
    )
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    tooltips: {
      activity: {
        text: ({ count, date }) =>
          \`\${count} activities on \${new Date(date).toLocaleDateString('en-US')}\`,
      },
      colorLegend: {
        text: level => \`Activity level \${level}\`,
      },
    },
  },
  render: args => {
    const data = useMemo(
      () => generateTestData({ minLevel: args.minLevel, maxLevel: args.maxLevel }),
      [args.minLevel, args.maxLevel],
    )

    return (
      <Container>
        <h1>Tooltips</h1>
        <p>
          Use the <code>tooltips</code> prop to show tooltips when hovering the calendar days or the
          color legend. Each tooltip's content is generated by a callback function, which receives
          either the activity data or level value of the hovered element.
        </p>
        <ActivityCalendar {...args} data={data} style={{ margin: '2rem 0' }} />
        <p>
          Tooltips no longer depend on external libraries and are now integrated directly into this
          package. Thanks to code-splitting, tooltips only affect your bundle size when you use
          them. Tooltips are implemented using the{' '}
          <a href="https://floating-ui.com/">Floating UI</a> library as a “headless” component,
          meaning they come <b>without predefined styles</b>. This gives you full control over the
          appearance:
        </p>
        <ul>
          <li>
            Import the default styles provided by this package, <b>or</b>
          </li>
          <li>Add your own custom CSS.</li>
        </ul>
        <Source code="import 'react-activity-calendar/tooltips.css';" isDarkMode={useDarkMode()} />
        <Source
          code={\`/* Adapt to your needs */\\n\${exampleTooltipsCSS}\`}
          isDarkMode={useDarkMode()}
        />

        <h2>Tooltip configuration</h2>
        <p>You can configure the tooltips with the following optional settings:</p>
        <ul>
          <li>
            <a href="https://floating-ui.com/docs/useFloating#placement">placement</a> of the
            tooltip
          </li>
          <li>
            <a href="https://floating-ui.com/docs/offset#options">offset</a> to the element in
            pixels (4 by default)
          </li>
          <li>
            the cursor “<a href="https://floating-ui.com/docs/useHover#restms">rest time</a>” in
            milliseconds before opening a tooltip (150ms by default)
          </li>
          <li>
            <a href="https://floating-ui.com/docs/useTransition#usetransitionstyles-props">
              transition styles
            </a>{' '}
            to fine-tune CSS animations
          </li>
          <li>whether to draw an arrow (false by default)</li>
        </ul>
        <Source code={exampleTooltipsConfig} isDarkMode={useDarkMode()} />
        <ActivityCalendar
          {...args}
          data={data}
          tooltips={{
            activity: {
              text: ({ level, date }) =>
                \`\${level} activities on \${new Date(date).toLocaleDateString('en-US')}\`,
              placement: 'right',
              offset: 8,
              transitionStyles: {
                duration: 100,
                common: { fontFamily: 'monospace' },
              },
              hoverRestMs: 300,
              withArrow: true,
            },
          }}
          style={{ margin: '2rem 0' }}
        />
      </Container>
    )
  },
  parameters: {
    docs: {
      source: {
        code: exampleTooltips,
      },
    },
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    showMonthLabels: false,
    showColorLegend: false,
    showTotalCount: false,
  },
  render: args => {
    const data = useMemo(
      () => generateTestData({ minLevel: args.minLevel, maxLevel: args.maxLevel }),
      [args.minLevel, args.maxLevel],
    )
    return <ActivityCalendar {...args} data={data} />
  },
  parameters: {
    docs: {
      source: {
        code: '<ActivityCalendar data={data} showMonthLabels={false} showColorLegend={false} showTotalCount={false} />',
      },
    },
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    showWeekdayLabels: true,
  },
  render: args => {
    const data = useMemo(
      () => generateTestData({ minLevel: args.minLevel, maxLevel: args.maxLevel }),
      [args.minLevel, args.maxLevel],
    )
    return (
      <>
        <h1>Weekday labels</h1>
        <h2 style={{ fontSize: 'inherit', fontWeight: 600 }}>
          Show label for every second weekday (default)
        </h2>
        <ActivityCalendar {...args} data={data} style={{ marginBlock: '1rem' }} />
        <Source
          code={\`<ActivityCalendar data={data} showWeekdayLabels />\`}
          isDarkMode={useDarkMode()}
          style={{ marginBottom: '2rem' }}
        />

        <h2 style={{ fontSize: 'inherit', fontWeight: 600 }}>
          Show labels for Monday and Friday only
        </h2>
        <ActivityCalendar
          {...args}
          data={data}
          showWeekdayLabels={['mon', 'fri']}
          style={{ marginBlock: '1rem' }}
        />
        <Source
          code={\`<ActivityCalendar data={data} showWeekdayLabels={['mon', 'fri']} />\`}
          isDarkMode={useDarkMode()}
          style={{ marginBottom: '2rem' }}
        />

        <h2 style={{ fontSize: 'inherit', fontWeight: 600 }}>Show labels for all weekdays</h2>
        <ActivityCalendar
          {...args}
          data={data}
          showWeekdayLabels={['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']}
          style={{ marginBlock: '1rem' }}
        />
        <Source
          code={exampleWeekdaysAll}
          isDarkMode={useDarkMode()}
          style={{ marginBottom: '2rem' }}
        />
      </>
    )
  },
  parameters: {
    docs: {
      source: {
        code: '<ActivityCalendar data={data} showWeekdayLabels />',
      },
    },
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    showWeekdayLabels: true,
    labels: {
      months: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
      weekdays: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
      totalCount: '{{count}} Aktivitäten in {{year}}',
      legend: {
        less: 'Weniger',
        more: 'Mehr',
      },
    },
  },
  parameters: {
    docs: {
      source: {
        code: exampleLabels,
      },
    },
  },
  render: args => {
    const data = useMemo(
      () => generateTestData({ minLevel: args.minLevel, maxLevel: args.maxLevel }),
      [args.minLevel, args.maxLevel],
    )

    return (
      <Container>
        <h1>Localization</h1>
        <p>Example in German:</p>
        <ActivityCalendar {...args} data={data} style={{ margin: '2rem 0' }} />
        <Source code={exampleLabelsShape} isDarkMode={useDarkMode()} />
      </Container>
    )
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    weekStart: 1,
  },
  render: args => {
    const data = useMemo(
      () => generateTestData({ minLevel: args.minLevel, maxLevel: args.maxLevel }),
      [args.minLevel, args.maxLevel],
    )
    return <ActivityCalendar {...args} data={data} />
  },
  parameters: {
    docs: {
      source: {
        code: '<ActivityCalendar data={data} weekStart={1} />',
      },
    },
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: defaultProps,
  parameters: {
    docs: {
      source: {
        code: '<ActivityCalendar data={data} />',
      },
    },
  },
  render: args => {
    const data = useMemo(
      () => generateTestData({ minLevel: args.minLevel, maxLevel: args.maxLevel }),
      [args.minLevel, args.maxLevel],
    )

    return (
      <div style={{ width: 480, maxWidth: '100%', border: 'dashed 1px #929292' }}>
        <ActivityCalendar {...args} data={data} />
      </div>
    )
  },
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: defaultProps,
  parameters: {
    docs: {
      source: {
        code: exampleRef,
      },
    },
  },
  render: args => {
    const data = useMemo(
      () => generateTestData({ minLevel: args.minLevel, maxLevel: args.maxLevel }),
      [args.minLevel, args.maxLevel],
    )
    const calendarRef = useRef<HTMLElement>(null)

    useEffect(() => {
      // oxlint-disable-next-line no-console
      console.log('calendar ref', calendarRef.current)
    }, [])

    return (
      <>
        <ActivityCalendar {...args} data={data} ref={calendarRef} />
        <br />
        <p>Check the JavaScript console to see the ref logged.</p>
      </>
    )
  },
}`,...$.parameters?.docs?.source}}}})))()}export{j as i,xn as n,k as r,gn as t};