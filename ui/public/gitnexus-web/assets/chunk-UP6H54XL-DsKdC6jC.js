/**
 * 版权所有 (c) 2023-2026 北京慧测信息技术有限公司(但问智能) 保留所有权利。
 * 
 * 本代码版权归北京慧测信息技术有限公司(但问智能)所有，仅用于学习交流目的，未经公司商业授权，
 * 不得用于任何商业用途，包括但不限于商业环境部署、售卖或以任何形式进行商业获利。违者必究。
 * 
 * 授权商业应用请联系微信：huice666
 */
// NOTE  MC8yOmFIVnBZMlhtbjdQcGs2MDZOMGhOVVE9PTpiYzM3ZjhmNg==

import{t as e}from"./chunk-AQ6EADP3-CCFje6lL.js";import{_ as t,f as n,h as r,m as i,n as a,p as o,s,t as c}from"./chunk-4R4BOZG6-mKhL59ul.js";var l=class extends c{static{e(this,`WardleyValueConverter`)}static{t(this,`WardleyValueConverter`)}runCustomConverter(e,t,n){switch(e.name.toUpperCase()){case`LINK_LABEL`:return t.substring(1).trim();default:return}}},u={parser:{ValueConverter:t(()=>new l,`ValueConverter`)}};function d(e=i){let t=r(o(e),n),c=r(a({shared:t}),s,u);return t.ServiceRegistry.register(c),{shared:t,Wardley:c}}e(d,`createWardleyServices`),t(d,`createWardleyServices`);export{d as n,u as t};