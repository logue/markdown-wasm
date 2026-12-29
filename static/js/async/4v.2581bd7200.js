"use strict";(self.rspackChunk_logue_markdown_wasm=self.rspackChunk_logue_markdown_wasm||[]).push([["4v"],{Bs(t,e,s){var o=s.r("ko"),i=s.r("kK"),n=s.r("U6"),r=s.r("ak"),a=s.r("rd");let l=class extends a.W{render(){return(0,a.q)`<slot></slot>`}connectedCallback(){super.connectedCallback(),this.setAttribute("role","list")}static{this.styles=i.A}};var c=l=r.A([n.Q("cds-button-set-base")],l),d=s.r("TN"),p=s.r("kd");let u=class extends c{constructor(...t){super(...t),this.stacked=!1,this._hideSiblingMargin=()=>{if(!this._slotElement)return;let t=this._slotElement.assignedElements().filter(t=>"cds-button"===t.tagName.toLowerCase()),e=t.findIndex(t=>t.matches(":focus-within"));t.forEach((t,s)=>{t.toggleAttribute("hide-margin",e>=0&&(s===e||s===e+1))})}}_handleSlotChange(t){t.target.assignedNodes().filter(t=>void 0!==t.matches&&t.matches(this.constructor.selectorItem)).forEach((t,e)=>{t.setAttribute("kind",0===e?"secondary":"primary")});let e=new CustomEvent("cds-btn-set-update",{bubbles:!0,cancelable:!0,composed:!0});this.dispatchEvent(e)}connectedCallback(){super.connectedCallback?.(),this.addEventListener("focusin",this._hideSiblingMargin),this.addEventListener("focusout",this._hideSiblingMargin)}render(){let{stacked:t}=this,e=(0,p.H)({"cds--btn-set--stacked":t,"cds--btn-set":!0});return(0,a.q)`<slot
      class="${e}"
      part="button-set"
      @slotchange="${this._handleSlotChange}"></slot>`}static get selectorItem(){return"cds-button"}static{this.styles=i.A}};r.A([d.P("slot")],u.prototype,"_slotElement",void 0),r.A([d.M({type:Boolean,reflect:!0})],u.prototype,"stacked",void 0),u=r.A([n.Q("cds-button-set")],u);var h=s.r("IX");let m=class extends o.default{_handleClickLinkSkeleton(t){this.disabled&&(t.preventDefault(),t.stopPropagation())}render(){let{autofocus:t,disabled:e,download:s,href:o,hreflang:i,ping:n,rel:r,size:l,target:c,type:d}=this,u=(0,p.H)({"cds--btn":!0,"cds--skeleton":!0,[`cds--btn--${l}`]:!!l,[`cds--layout--size-${l}`]:!!l});return o?(0,a.q)`
          <a
            id="button"
            role="button"
            class="${u}"
            download="${h.J(s)}"
            href="${h.J(o)}"
            hreflang="${h.J(i)}"
            ping="${h.J(n)}"
            rel="${h.J(r)}"
            target="${h.J(c)}"
            type="${h.J(d)}"
            @click="${this._handleClickLinkSkeleton}"></a>
        `:(0,a.q)`
          <button
            id="button"
            class="${u}"
            ?autofocus="${t}"
            ?disabled="${e}"
            type="${h.J(d)}"></button>
        `}static{this.styles=i.A}};r.A([n.Q("cds-button-skeleton")],m)},O5(t,e,s){s.d(e,{A:()=>h});var o=s.r("U6");s.r("tH"),s.r("Bs");var i=s.r("ko"),n=s.r("Xw"),r=s.r("kK"),a=s.r("rd"),l=a.A(["@keyframes cds--hide-feedback{0%{opacity:1;visibility:inherit}to{opacity:0;visibility:hidden}}@keyframes cds--show-feedback{0%{opacity:0;visibility:hidden}to{opacity:1;visibility:inherit}}@keyframes cds--skeleton{0%{opacity:.3;transform:scaleX(0);transform-origin:left}20%{opacity:1;transform:scaleX(1);transform-origin:left}28%{transform:scaleX(1);transform-origin:right}51%{transform:scaleX(0);transform-origin:right}58%{transform:scaleX(0);transform-origin:right}82%{transform:scaleX(1);transform-origin:right}83%{transform:scaleX(1);transform-origin:left}96%{transform:scaleX(0);transform-origin:left}to{opacity:.3;transform:scaleX(0);transform-origin:left}}.cds--assistive-text,.cds--visually-hidden{position:absolute;overflow:hidden;padding:0;border:0;margin:-1px;block-size:1px;clip:rect(0,0,0,0);inline-size:1px;visibility:inherit;white-space:nowrap}:host(cds-icon-button){--cds-layout-size-height-xs:1.5rem;--cds-layout-size-height-sm:2rem;--cds-layout-size-height-md:2.5rem;--cds-layout-size-height-lg:3rem;--cds-layout-size-height-xl:4rem;--cds-layout-size-height-2xl:5rem;--cds-layout-size-height-min:0px;--cds-layout-size-height-max:999999999px;--cds-layout-size-icon-gap-xs:0.25rem;--cds-layout-size-icon-gap-sm:0.5rem;--cds-layout-size-icon-gap-md:0.5rem;--cds-layout-size-icon-gap-lg:0.75rem;--cds-layout-size-icon-gap-xl:0.75rem;--cds-layout-size-icon-gap-2xl:0.75rem;--cds-layout-size-icon-gap-min:0px;--cds-layout-size-icon-gap-max:999999999px;--cds-layout-density-padding-inline-condensed:0.5rem;--cds-layout-density-padding-inline-normal:1rem;--cds-layout-density-padding-inline-min:0px;--cds-layout-density-padding-inline-max:999999999px}:host(cds-icon-button[kind=ghost]:not([disabled])) ::slotted([slot=icon]){color:var(--cds-icon-primary,#161616)}:host(cds-icon-button[kind=ghost][disabled]) ::slotted([slot=icon]){color:var(--cds-icon-disabled,#16161640)}"]),c=s.r("Wr"),d=s.r("ak"),p=s.r("TN");let u=class extends c.A(i.default){constructor(...t){super(...t),this.align="top",this.closeOnActivation=!0,this.defaultOpen=!1,this.enterDelayMs=100,this.leaveDelayMs=100,this.size="lg"}connectedCallback(){super.connectedCallback(),a.R(this.renderRoot,[n.A,r.A,l])}updated(t){if(super.updated?.(t),t){this.shadowRoot?.querySelector("cds-tooltip")?.shadowRoot?.querySelector(".cds--tooltip")?.classList.add("cds--icon-tooltip");let t=this.querySelector("[slot=tooltip-content]")?.textContent;this.shadowRoot?.querySelector("cds-tooltip")?.querySelector("button")?.setAttribute("aria-label",String(t))}}_renderTooltipContent(){return(0,a.q)`
      <cds-tooltip-content ?hidden=${this.disabled}>
        <slot name="tooltip-content"></slot>
      </cds-tooltip-content>
    `}render(){let{align:t,autoalign:e,closeOnActivation:s,defaultOpen:o,enterDelayMs:i,leaveDelayMs:n}=this;return(0,a.q)`
      <cds-tooltip
        .autoalign=${e}
        align=${t}
        ?defaultOpen=${o}
        ?closeOnActivation=${s}
        enter-delay-ms=${i}
        leave-delay-ms=${n}
        .dropShadow=${!1}>
        ${super.render()} ${this._renderTooltipContent()}
      </cds-tooltip>
    `}};d.A([p.M({reflect:!0,type:String})],u.prototype,"align",void 0),d.A([p.M({type:Boolean,reflect:!0})],u.prototype,"autoalign",void 0),d.A([p.M({attribute:"close-on-activation",reflect:!0,type:Boolean})],u.prototype,"closeOnActivation",void 0),d.A([p.M({reflect:!0,type:Boolean})],u.prototype,"defaultOpen",void 0),d.A([p.M({attribute:"enter-delay-ms",type:Number})],u.prototype,"enterDelayMs",void 0),d.A([p.M({attribute:"leave-delay-ms",type:Number})],u.prototype,"leaveDelayMs",void 0),d.A([p.M({reflect:!0})],u.prototype,"size",void 0);var h=u=d.A([o.Q("cds-icon-button")],u)},LV(t,e,s){s.r("O5")},Gg(t,e,s){s.N(e),s.d(e,{default:()=>m});var o=s.r("Cx"),i=s.r("Tv"),n=s.r("U7"),r=s.r("U6"),a=s.r("zp");s.r("LV");var l=s.r("ak"),c=s.r("rd"),d=s.r("TN"),p=s.r("IX"),u={elem:"svg",attrs:{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",fill:"currentColor",width:20,height:20},content:[{elem:"path",attrs:{d:"M17.4141 16 24 9.4141 22.5859 8 16 14.5859 9.4143 8 8 9.4141 14.5859 16 8 22.5859 9.4143 24 16 17.4141 22.5859 24 24 22.5859 17.4141 16z"}}],name:"close",size:20};let h=class extends o.A(c.W){constructor(...t){super(...t),this.closeButtonLabel="Close"}updated(){this.parentElement?.setAttribute("close-button","")}render(){let{closeButtonLabel:t}=this,e=a.w("enable-v12-release",this);return(0,c.q)`
      <cds-icon-button
        part="button"
        align="left"
        enter-delay-ms=""
        aria-label="${p.J(t)}"
        kind="ghost"
        size="${e?"md":"lg"}"
        leave-delay-ms="">
        ${i.A(u,{slot:"icon",part:"close-icon",class:"cds--modal-close__icon"})}
        <span slot="tooltip-content">${t}</span>
      </cds-icon-button>
    `}static{this.shadowRootOptions={...c.W.shadowRootOptions,delegatesFocus:!0}}static{this.styles=n.A}};l.A([d.M({attribute:"close-button-label"})],h.prototype,"closeButtonLabel",void 0);var m=h=l.A([r.Q("cds-modal-close-button")],h)}}]);