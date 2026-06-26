/**
 * 版权所有 (c) 2023-2026 北京慧测信息技术有限公司(但问智能) 保留所有权利。
 * 
 * 本代码版权归北京慧测信息技术有限公司(但问智能)所有，仅用于学习交流目的，未经公司商业授权，
 * 不得用于任何商业用途，包括但不限于商业环境部署、售卖或以任何形式进行商业获利。违者必究。
 * 
 * 授权商业应用请联系微信：huice666
 */
// @ts-expect-error  MC8yOmFIVnBZMlhtbjdQcGs2MDZVM05tVEE9PTowZGFjZmUzMA==

import{t as e}from"./chunk-AQ6EADP3-CCFje6lL.js";import{_ as t,d as n,f as r,h as i,i as a,m as o,n as s,p as c,t as l}from"./chunk-4R4BOZG6-mKhL59ul.js";var u=class extends a{static{e(this,`ArchitectureTokenBuilder`)}static{t(this,`ArchitectureTokenBuilder`)}constructor(){super([`architecture`])}},d=class extends l{static{e(this,`ArchitectureValueConverter`)}static{t(this,`ArchitectureValueConverter`)}runCustomConverter(e,t,n){if(e.name===`ARCH_ICON`)return t.replace(/[()]/g,``).trim();if(e.name===`ARCH_TEXT_ICON`)return t.replace(/["()]/g,``);if(e.name===`ARCH_TITLE`){let e=t.replace(/^\[|]$/g,``).trim();return(e.startsWith(`"`)&&e.endsWith(`"`)||e.startsWith(`'`)&&e.endsWith(`'`))&&(e=e.slice(1,-1),e=e.replace(/\\"/g,`"`).replace(/\\'/g,`'`)),e.trim()}}},f={parser:{TokenBuilder:t(()=>new u,`TokenBuilder`),ValueConverter:t(()=>new d,`ValueConverter`)}};function p(e=o){let t=i(c(e),r),a=i(s({shared:t}),n,f);return t.ServiceRegistry.register(a),{shared:t,Architecture:a}}e(p,`createArchitectureServices`),t(p,`createArchitectureServices`);export{f as n,p as t};