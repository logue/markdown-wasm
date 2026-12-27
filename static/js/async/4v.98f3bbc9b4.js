"use strict";(self.rspackChunk_logue_markdown_wasm=self.rspackChunk_logue_markdown_wasm||[]).push([["4v"],{LV(t,e,s){s.r("O5")},Gg(t,e,s){s.N(e),s.d(e,{default:()=>m});var o=s.r("Cx"),l=s.r("Tv"),a=s.r("U7"),r=s.r("U6"),n=s.r("zp");s.r("LV");var c=s.r("ak"),i=s.r("rd"),d=s.r("TN"),u=s.r("IX"),p={elem:"svg",attrs:{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",fill:"currentColor",width:20,height:20},content:[{elem:"path",attrs:{d:"M17.4141 16 24 9.4141 22.5859 8 16 14.5859 9.4143 8 8 9.4141 14.5859 16 8 22.5859 9.4143 24 16 17.4141 22.5859 24 24 22.5859 17.4141 16z"}}],name:"close",size:20};let h=class extends o.A(i.W){constructor(...t){super(...t),this.closeButtonLabel="Close"}updated(){this.parentElement?.setAttribute("close-button","")}render(){let{closeButtonLabel:t}=this,e=n.w("enable-v12-release",this);return(0,i.q)`
      <cds-icon-button
        part="button"
        align="left"
        enter-delay-ms=""
        aria-label="${u.J(t)}"
        kind="ghost"
        size="${e?"md":"lg"}"
        leave-delay-ms="">
        ${l.A(p,{slot:"icon",part:"close-icon",class:"cds--modal-close__icon"})}
        <span slot="tooltip-content">${t}</span>
      </cds-icon-button>
    `}static{this.shadowRootOptions={...i.W.shadowRootOptions,delegatesFocus:!0}}static{this.styles=a.A}};c.A([d.M({attribute:"close-button-label"})],h.prototype,"closeButtonLabel",void 0);var m=h=c.A([r.Q("cds-modal-close-button")],h)}}]);