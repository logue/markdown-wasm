"use strict";(self.rspackChunk_logue_markdown_wasm=self.rspackChunk_logue_markdown_wasm||[]).push([["x"],{L3(t,e,s){s.N(e);var i=s.r("qd"),n=s.r("U6"),l=s.r("ak"),c=s.r("rd"),a=s.r("TN"),o=s.r("kd");let d=class extends c.W{constructor(...t){super(...t),this.clickable=!1,this.disabled=!1,this._hasIcon=!1,this._hasAction=!1}_handleIconSlotChange({target:t}){let e=t.assignedElements().length>0;this._hasIcon=e,this.requestUpdate()}_handleActionSlotChange({target:t}){t instanceof HTMLSlotElement&&(this._hasAction=t.assignedElements().length>0,this.requestUpdate())}_handleClick(t){if(this.disabled)return void t.preventDefault();let{eventClick:e}=this.constructor;this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0,detail:{item:this}}))}connectedCallback(){super.connectedCallback(),this.hasAttribute("role")||this.setAttribute("role","listitem")}render(){let{disabled:t,clickable:e,_hasIcon:s,_hasAction:i}=this,n=(0,o.H)({"cds--contained-list-item":!0,"cds--contained-list-item--clickable":e,"cds--contained-list-item--with-icon":s,"cds--contained-list-item--with-action":i}),l="cds--contained-list-item__content",a=(0,c.q)`
      <slot name="icon" @slotchange="${this._handleIconSlotChange}"></slot>
      <slot></slot>
    `;return(0,c.q)`
      <div class="${n}">
        ${e?(0,c.q)`
              <button
                class="${l}"
                type="button"
                ?disabled="${t}"
                @click="${this._handleClick}">
                ${a}
              </button>
            `:(0,c.q)`<div class="${l}">${a}</div>`}
        <div class="${"cds"}--contained-list-item__action">
          <slot
            name="action"
            @slotchange="${this._handleActionSlotChange}"></slot>
        </div>
      </div>
    `}static get eventClick(){return"cds-contained-list-item-click"}static{this.styles=i.A}};l.A([a.M({type:Boolean,reflect:!0})],d.prototype,"clickable",void 0),l.A([a.M({type:Boolean,reflect:!0})],d.prototype,"disabled",void 0);var h=d=l.A([n.Q("cds-contained-list-item")],d);s.d(e,{},{default:h})}}]);