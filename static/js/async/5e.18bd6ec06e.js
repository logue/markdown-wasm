"use strict";(self.rspackChunk_logue_markdown_wasm=self.rspackChunk_logue_markdown_wasm||[]).push([["5e"],{f6(s,t,e){e.N(t);var l=e.r("qd"),i=e.r("U6"),o=e.r("ak"),d=e.r("rd"),a=e.r("TN"),r=e.r("kd");let n=class extends d.W{constructor(...s){super(...s),this.isInset=!1,this.kind="on-page",this.label=""}render(){let{isInset:s,kind:t,label:e,size:l}=this,i=(0,r.H)({"cds--contained-list":!0,[`cds--contained-list--${t}`]:!0,"cds--contained-list--inset-rulers":s,[`cds--layout--size-${l}`]:!!l}),o=null!==this.querySelector('[slot="label"]');return(0,d.q)`
      <div class="${i}">
        ${e||o?(0,d.q)`
              <div class="${"cds"}--contained-list__header">
                <div class="${"cds"}--contained-list__label">
                  ${o?(0,d.q)`<slot name="label"></slot>`:e}
                </div>
                <div class="${"cds"}--contained-list__action">
                  <slot name="action"></slot>
                </div>
              </div>
            `:""}
        <ul role="list">
          <slot></slot>
        </ul>
      </div>
    `}static{this.styles=l.A}};o.A([a.M({type:Boolean,reflect:!0,attribute:"is-inset"})],n.prototype,"isInset",void 0),o.A([a.M({reflect:!0})],n.prototype,"kind",void 0),o.A([a.M({reflect:!0})],n.prototype,"label",void 0),o.A([a.M({reflect:!0})],n.prototype,"size",void 0);var c=n=o.A([i.Q("cds-contained-list")],n);e.d(t,{},{default:c})}}]);