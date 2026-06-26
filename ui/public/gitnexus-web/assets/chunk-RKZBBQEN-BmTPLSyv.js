/**
 * 版权所有 (c) 2023-2026 北京慧测信息技术有限公司(但问智能) 保留所有权利。
 * 
 * 本代码版权归北京慧测信息技术有限公司(但问智能)所有，仅用于学习交流目的，未经公司商业授权，
 * 不得用于任何商业用途，包括但不限于商业环境部署、售卖或以任何形式进行商业获利。违者必究。
 * 
 * 授权商业应用请联系微信：huice666
 */
// TODO  MC8yOmFIVnBZMlhtbjdQcGs2MDZSSEZQY2c9PTpiMWY4ZWM2ZA==

import{t as e}from"./chunk-AQ6EADP3-CCFje6lL.js";import{_ as t,f as n,h as r,i,m as a,n as o,o as s,p as c,t as l}from"./chunk-4R4BOZG6-mKhL59ul.js";var u=class extends i{static{e(this,`TreemapTokenBuilder`)}static{t(this,`TreemapTokenBuilder`)}constructor(){super([`treemap`])}},d=/classDef\s+([A-Z_a-z]\w+)(?:\s+([^\n\r;]*))?;?/,f=class extends l{static{e(this,`TreemapValueConverter`)}static{t(this,`TreemapValueConverter`)}runCustomConverter(e,t,n){if(e.name===`NUMBER2`)return parseFloat(t.replace(/,/g,``));if(e.name===`SEPARATOR`||e.name===`STRING2`)return t.substring(1,t.length-1);if(e.name===`INDENTATION`)return t.length;if(e.name===`ClassDef`){if(typeof t!=`string`)return t;let e=d.exec(t);if(e)return{$type:`ClassDefStatement`,className:e[1],styleText:e[2]||void 0}}}};function p(e){let t=e.validation.TreemapValidator,n=e.validation.ValidationRegistry;if(n){let e={Treemap:t.checkSingleRoot.bind(t)};n.register(e,t)}}e(p,`registerValidationChecks`),t(p,`registerValidationChecks`);var m=class{static{e(this,`TreemapValidator`)}static{t(this,`TreemapValidator`)}checkSingleRoot(e,t){let n;for(let r of e.TreemapRows)r.item&&(n===void 0&&r.indent===void 0?n=0:(r.indent===void 0||n!==void 0&&n>=parseInt(r.indent,10))&&t(`error`,`Multiple root nodes are not allowed in a treemap.`,{node:r,property:`item`}))}},h={parser:{TokenBuilder:t(()=>new u,`TokenBuilder`),ValueConverter:t(()=>new f,`ValueConverter`)},validation:{TreemapValidator:t(()=>new m,`TreemapValidator`)}};function g(e=a){let t=r(c(e),n),i=r(o({shared:t}),s,h);return t.ServiceRegistry.register(i),p(i),{shared:t,Treemap:i}}e(g,`createTreemapServices`),t(g,`createTreemapServices`);export{g as n,h as t};