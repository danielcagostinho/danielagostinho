"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[6458],{56458:(e,t,l)=>{l.r(t),l.d(t,{default:()=>u,description:()=>o,order:()=>c,title:()=>a});var i=l(49470),n=l(37406),s=l(76565);let a="Multi-line with meta",o="meta sits right-aligned beside the copy button; long lines scroll horizontally unless wrap is set.",c=2,r=`
import { VaultClient } from "@vault/sdk";

const client = new VaultClient({ apiKey: process.env.VAULT_API_KEY });

const quote = await client.swap.quote({
  from: "USDC",
  to: "ETH",
  amount: "1250",
  chain: "base",
});
`;function u(){let e,t=(0,n.c)(1);return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,i.jsx)("div",{className:"mx-auto w-full max-w-lg",children:(0,i.jsx)(s.NG,{meta:"TypeScript",children:r})}),t[0]=e):e=t[0],e}}}]);