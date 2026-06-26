/**
 * 版权所有 (c) 2023-2026 北京慧测信息技术有限公司(但问智能) 保留所有权利。
 * 
 * 本代码版权归北京慧测信息技术有限公司(但问智能)所有，仅用于学习交流目的，未经公司商业授权，
 * 不得用于任何商业用途，包括但不限于商业环境部署、售卖或以任何形式进行商业获利。违者必究。
 * 
 * 授权商业应用请联系微信：huice666
 */
// FIXME  MC8yOmFIVnBZMlhtbjdQcGs2MDZhVnBrVWc9PTo2NGNlOWQwYw==

import{t as e}from"./chunk-AQ6EADP3-CCFje6lL.js";import{_ as t,f as n,h as r,i,m as a,n as o,p as s,r as c,t as l}from"./chunk-4R4BOZG6-mKhL59ul.js";var u=class extends l{static{e(this,`TreeViewValueConverter`)}static{t(this,`TreeViewValueConverter`)}runCustomConverter(e,t,n){if(e.name===`INDENTATION`)return t?.length||0;if(e.name===`STRING2`)return t.substring(1,t.length-1)}},d=class extends i{static{e(this,`TreeViewTokenBuilder`)}static{t(this,`TreeViewTokenBuilder`)}constructor(){super([`treeView-beta`])}},f={parser:{TokenBuilder:t(()=>new d,`TokenBuilder`),ValueConverter:t(()=>new u,`ValueConverter`)}};function p(e=a){let t=r(s(e),n),i=r(o({shared:t}),c,f);return t.ServiceRegistry.register(i),{shared:t,TreeView:i}}e(p,`createTreeViewServices`),t(p,`createTreeViewServices`);export{p as n,f as t};