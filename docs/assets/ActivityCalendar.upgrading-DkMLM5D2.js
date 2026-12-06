import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,d as n,k as r,o as i,s as a,u as o,w as s}from"./iframe-iP7KJCd4.js";import{i as c,n as l,r as u,t as d}from"./Source-CZ7SMmL0.js";function f(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(i,{title:`React Activity Calendar/Upgrading to v3`}),`
`,(0,m.jsx)(r.h1,{id:`upgrading-to-v3`,children:`Upgrading to v3`}),`
`,(0,m.jsx)(r.p,{children:`Version 3 of React Activity Calendar introduces several breaking changes and a introduces a new
approach to tooltips. Follow the guide below to upgrade your project from v2 to v3.`}),`
`,(0,m.jsx)(r.h2,{id:`breaking-changes`,children:`Breaking changes`}),`
`,(0,m.jsxs)(r.ul,{children:[`
`,(0,m.jsxs)(r.li,{children:[`React Activity Calendar is now a
`,(0,m.jsx)(r.a,{href:`https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c`,rel:`nofollow`,children:`pure ESM package`}),`.`]}),`
`,(0,m.jsxs)(r.li,{children:[`The default export has been `,(0,m.jsx)(r.strong,{children:`removed`}),`. Use the named export instead:`,`
`,(0,m.jsx)(d,{code:`import { ActivityCalendar } from 'react-activity-calendar'`,isDarkMode:t()}),`
`]}),`
`,(0,m.jsxs)(r.li,{children:[`The `,(0,m.jsx)(r.code,{children:`eventHandlers`}),` prop has been `,(0,m.jsx)(r.strong,{children:`removed`}),`. Use the `,(0,m.jsx)(r.code,{children:`renderBlock`}),` prop with
`,(0,m.jsx)(r.code,{children:`React.cloneElement()`}),` to `,(0,m.jsx)(c,{kind:`react-activity-calendar`,name:`event-handlers`,children:`attach
event handlers`}),`.`]}),`
`,(0,m.jsxs)(r.li,{children:[`The `,(0,m.jsx)(r.code,{children:`totalCount`}),` prop has been `,(0,m.jsx)(r.strong,{children:`removed`}),`, overriding the total count is no longer supported.`]}),`
`,(0,m.jsxs)(r.li,{children:[`The `,(0,m.jsx)(r.code,{children:`hideColorLegend`}),` prop has been `,(0,m.jsx)(r.strong,{children:`renamed`}),` to `,(0,m.jsx)(r.code,{children:`showColorLegend`}),`.`]}),`
`,(0,m.jsxs)(r.li,{children:[`The `,(0,m.jsx)(r.code,{children:`hideMonthLabels`}),` prop has been `,(0,m.jsx)(r.strong,{children:`renamed`}),` to `,(0,m.jsx)(r.code,{children:`showMonthLabels`}),`.`]}),`
`,(0,m.jsxs)(r.li,{children:[`The `,(0,m.jsx)(r.code,{children:`hideTotalCount`}),` prop has been `,(0,m.jsx)(r.strong,{children:`renamed`}),` to `,(0,m.jsx)(r.code,{children:`showTotalCount`}),`.`]}),`
`,(0,m.jsxs)(r.li,{children:[`The `,(0,m.jsx)(r.code,{children:`<Skeleton />`}),` component has been `,(0,m.jsx)(r.strong,{children:`removed`}),`.`,(0,m.jsx)(`br`,{}),` Render the calendar with empty data in
its loading state instead:`,`
`,(0,m.jsx)(d,{code:`<ActivityCalendar data={[]} loading />`,isDarkMode:t()}),`
`]}),`
`]}),`
`,(0,m.jsx)(r.h2,{id:`tooltips`,children:`Tooltips`}),`
`,(0,m.jsxs)(r.p,{children:[`Tooltips no longer depend on external libraries and are now integrated directly into this package.
Thanks to code-splitting, tooltips only affect your bundle size when you use them. They are
implemented using the `,(0,m.jsx)(r.a,{href:`https://floating-ui.com/`,rel:`nofollow`,children:`Floating UI`}),` library as a “headless” component,
meaning they come without predefined styles. This gives you full control over the appearance:`]}),`
`,(0,m.jsxs)(r.ul,{children:[`
`,(0,m.jsxs)(r.li,{children:[`Import the default styles provided by this package, `,(0,m.jsx)(r.strong,{children:`or`})]}),`
`,(0,m.jsx)(r.li,{children:`Add your own custom CSS.`}),`
`]}),`
`,(0,m.jsxs)(r.p,{children:[`See the `,(0,m.jsx)(c,{kind:`react-activity-calendar`,name:`tooltips`,children:`tooltips`}),` page for details
and examples.`]})]})}function p(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,m.jsx)(t,{...e,children:(0,m.jsx)(f,{...e})}):f(e)}var m;function h(){return(h=e((()=>{m=s(),o(),a(),r(),u(),l()})))()}h();export{p as default};