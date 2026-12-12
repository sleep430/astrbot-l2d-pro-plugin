import{c as p,d as h,o as k,b as d,e as m,g as e,h as a,x as i,y as f,X as b,t as s,z as _,K as g,j as z,r as c,_ as $,M}from"./windowApp-Bfn5pJQ8.js";import{S as W}from"./StarCompanion-WQnzUO-6.js";import"./starlight-DtZzzsHT.js";/**
 * @license lucide-vue-next v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=p("arrow-right",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-vue-next v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=p("orbit",[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85",key:"1enhxb"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152",key:"1crzgf"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["circle",{cx:"19",cy:"5",r:"2",key:"mhkx31"}],["circle",{cx:"5",cy:"19",r:"2",key:"v8kfzx"}]]);/**
 * @license lucide-vue-next v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=p("user-round",[["circle",{cx:"12",cy:"8",r:"5",key:"1hypcn"}],["path",{d:"M20 21a8 8 0 0 0-16 0",key:"rfgkzh"}]]),N={class:"welcome window-drag-region"},S=["aria-label"],V={class:"sky"},C={class:"intro"},D={for:"welcome-name-input"},I={class:"field"},R=["placeholder","readonly"],T=["disabled"],U={key:0,role:"alert"},K={key:1},L=h({__name:"Welcome",setup(j){const u=c(),n=c(!1),l=c(""),r=c(!1);k(()=>u.value?.focus());function v(){window.electron.window.closeWelcome()}async function y(){const o=l.value.trim();if(!(!o||n.value)){n.value=!0,r.value=!1;try{if((await window.electron.user.setUserName(o)).success)return}catch(t){console.error("[Welcome]",t)}n.value=!1,r.value=!0,u.value?.focus()}}return(o,t)=>(d(),m("main",N,[e("header",null,[a(i(A),{size:20}),t[2]||(t[2]=f(" AstrBot Live2D ",-1)),t[3]||(t[3]=e("b",null,"PRO",-1)),e("button",{class:"window-no-drag",type:"button","aria-label":o.$t("welcome.close"),onClick:v},[a(i(b),{size:18})],8,S)]),e("section",V,[a(W,{class:"portrait"}),e("div",C,[e("h1",null,s(o.$t("welcome.greeting")),1),e("p",null,s(o.$t("welcome.subtitle")),1)])]),e("form",{class:"window-no-drag",onSubmit:z(y,["prevent"])},[e("label",D,s(o.$t("welcome.formTitle")),1),e("div",I,[a(i(B),{size:18}),_(e("input",{id:"welcome-name-input",ref_key:"input",ref:u,"onUpdate:modelValue":t[0]||(t[0]=w=>l.value=w),placeholder:o.$t("welcome.placeholder"),maxlength:"20",autocomplete:"nickname",readonly:n.value,onInput:t[1]||(t[1]=w=>r.value=!1)},null,40,R),[[g,l.value]]),e("span",null,s(l.value.length)+" / 20",1)]),e("button",{type:"submit",disabled:n.value||!l.value.trim()},[f(s(n.value?o.$t("welcome.submitting"):o.$t("welcome.submit"))+" ",1),a(i(x),{size:18})],8,T),r.value?(d(),m("p",U,s(o.$t("welcome.error")),1)):(d(),m("p",K,s(o.$t("welcome.enterHint")),1))],32)]))}}),O=$(L,[["__scopeId","data-v-e158ccf5"]]);M({component:O,windowKind:"welcome"});
