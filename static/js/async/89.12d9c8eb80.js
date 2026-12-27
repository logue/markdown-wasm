"use strict";(self.rspackChunk_logue_markdown_wasm=self.rspackChunk_logue_markdown_wasm||[]).push([[89],{s6(e,t,r){r.d(t,{},{A:{elem:"svg",attrs:{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",fill:"currentColor",width:16,height:16},content:[{elem:"path",attrs:{d:"M8 11 3 6 3.7 5.3 8 9.6 12.3 5.3 13 6z"}}],name:"chevron--down",size:16}})},WL(e,t,r){r.N(t);var s=r.r("Tv"),a=r.r("Cx"),i=r.r("ab"),o=r.r("DG"),n=r.r("pb"),l=r.r("l1"),d=r.r("U6"),c=r.r("ak"),h=r.r("rd"),u=r.r("TN"),p=r.r("kd"),g=r.r("IX"),_=r.r("s6");let m=class extends i.A(a.A(h.W)){constructor(...e){super(...e),this._hasActiveChildren=!1,this.expanded=!1,this.isActive=!1,this.triggerContent=""}_handleClick(){this._handleUserInitiatedToggle()}_handleKeydownTrigger({key:e}){("Esc"===e||"Escape"===e)&&this._handleUserInitiatedToggle(!1)}_handleUserInitiatedToggle(e=!this.expanded){this.expanded=e,e||this._topMenuItem.focus()}_handleBlur({relatedTarget:e}){this.contains(e)||(this.expanded=!1)}connectedCallback(){this.hasAttribute("role")||this.setAttribute("role","listitem");let{selectorItem:e}=this.constructor;n.j(this.querySelectorAll(e),e=>{!0===e.isActive&&(this._hasActiveChildren=!0)}),super.connectedCallback()}updated(e){if(e.has("expanded")){let{selectorItem:e}=this.constructor,{expanded:t}=this;n.j(this.querySelectorAll(e),e=>{e.tabIndex=t?0:-1})}}render(){let{expanded:e,isActive:t,triggerContent:r,menuLabel:a,_hasActiveChildren:i,_handleClick:o}=this,n=(0,p.H)({"cds--header__menu-item":!0,"cds--header__menu-title":!0,"cds--header__menu-item--current":t||i&&!e});return(0,h.q)`
      <a
        part="trigger"
        role="button"
        tabindex="0"
        class="${n}"
        href="javascript:void 0"
        aria-haspopup="menu"
        aria-expanded="${String(e)}"
        @click=${o}>
        ${r}${s.A(_.A,{part:"trigger-icon",class:"cds--header__menu-arrow"})}
      </a>
      <ul
        part="menu-body"
        class="${"cds"}--header__menu"
        aria-label="${g.J(a)}">
        <slot></slot>
      </ul>
    `}static get selectorItem(){return"cds-header-menu-item"}static{this.shadowRootOptions={...h.W.shadowRootOptions,delegatesFocus:!0}}static{this.styles=l.A}};c.A([u.P('[part="trigger"]')],m.prototype,"_topMenuItem",void 0),c.A([o.A("keydown")],m.prototype,"_handleKeydownTrigger",null),c.A([o.A("focusout")],m.prototype,"_handleBlur",null),c.A([u.M({type:Boolean,reflect:!0})],m.prototype,"expanded",void 0),c.A([u.M({type:Boolean,attribute:"is-active",reflect:!0})],m.prototype,"isActive",void 0),c.A([u.M({attribute:"trigger-content"})],m.prototype,"triggerContent",void 0),c.A([u.M({attribute:"menu-label"})],m.prototype,"menuLabel",void 0);var A=m=c.A([d.Q("cds-header-menu")],m);r.d(t,{},{default:A})}}]);