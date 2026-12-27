/*! LICENSE: n.4b2c2bb522.js.LICENSE.txt */
"use strict";(self.rspackChunk_logue_markdown_wasm=self.rspackChunk_logue_markdown_wasm||[]).push([["n"],{r4(t,e,i){i.d(e,{},{A:{elem:"svg",attrs:{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",fill:"currentColor",width:16,height:16},content:[{elem:"path",attrs:{d:"M17.4141 16 24 9.4141 22.5859 8 16 14.5859 9.4143 8 8 9.4141 14.5859 16 8 22.5859 9.4143 24 16 17.4141 22.5859 24 24 22.5859 17.4141 16z"}}],name:"close",size:16}})},J3(t,e,i){i.N(e);var r=i.r("EM"),s=i.r("th"),n=i.r("U6"),a=i.r("ab"),o=i.r("DG");i.r("ko");var l=i.r("Tv"),c=i.r("ak"),d=i.r("rd"),u=i.r("TN"),h=i.r("kd"),b=i.r("IX"),p=i.r("r4");let v=class extends a.A(r.A){constructor(...t){super(...t),this.highlighted=!1,this.type="",this.vertical=!1,this.iconOnly=!1,this.badgeIndicator=!1,this.truncated=!1,this._dismissable=!1,this._index=-1}isTextTruncated(){return!!this.vertical&&!!this._labelElement&&this._labelElement.scrollHeight>this._labelElement.clientHeight}updated(t){if(super.updated(t),this.vertical&&this._labelElement){let t=this.isTextTruncated();this.truncated!==t&&(this.truncated=t)}}_handleSlotChange({target:t}){let e=t.assignedNodes()[0]?.textContent;this.tabTitle=e?.trim().replace(/\s+/g," ")||void 0}_handleKeydown(t){let{key:e}=t;this._dismissable&&!this.disabled&&("Delete"===e||"Backspace"===e)&&(t.preventDefault(),this._handleClose(t))}connectedCallback(){this.hasAttribute("role")||this.setAttribute("role","presentation"),super.connectedCallback()}render(){let t=(0,h.H)({"cds--tabs__nav-link":!0,"cds--tabs__nav-link--dismissable":this._dismissable}),e=(0,h.H)({"cds--tabs__nav-item--close":this._dismissable,"cds--tabs__nav-item--close--hidden":!this._dismissable}),{badgeIndicator:i,disabled:r,secondaryLabel:s,selected:n,tabTitle:a,vertical:o,truncated:c,_handleSlotChange:u,_handleClick:v}=this,f=(0,d.q)`
      <cds-button
        title="${this.textContent?.trim()?`Remove ${this.textContent.trim()} tab`:"Remove tab"}"
        class="${e}"
        kind="ghost"
        size="xs"
        @click="${v}"
        tab-index="${-1}"
        aria-hidden="${this.selected&&this._dismissable?"false":"true"}"
        ?disabled="${r}">
        ${l.A(p.A,{"aria-label":"close",slot:"icon"})}
      </cds-button>
    `,y=a||this.getAttribute("aria-label"),m=this.iconOnly||this.classList.contains("cds--tabs__nav-item--icon-only"),g=(0,d.q)`
      <a
        class="${t}"
        role="tab"
        aria-label="${b.J(y||void 0)}"
        tabindex="${n?0:-1}"
        ?disabled="${r}"
        aria-selected="${n}">
        ${o?(0,d.q)`<span
              class="${"cds"}--tabs__nav-item-label"
              title="${c?a.trim():""}">
              <slot @slotchange="${u}"></slot>
            </span>`:(0,d.q)`
              <span class="${"cds"}--tabs__nav-item-label-wrapper">
                <slot @slotchange="${u}"></slot>
              </span>
            `}
        ${s?(0,d.q)`<span
              class="${"cds"}--tabs__nav-item-secondary-label"
              title="${s}"
              >${s}</span
            >`:""}
        ${!r&&i?(0,d.q)`<cds-badge-indicator></cds-badge-indicator>`:""}
      </a>
      ${f}
    `;return m&&y&&!r?(0,d.q)`
        <cds-tooltip
          align="bottom"
          class="${"cds"}--icon-tooltip"
          leave-delay-ms="0">
          ${g}
          <cds-tooltip-content>${y}</cds-tooltip-content>
        </cds-tooltip>
      `:g}_handleClose(t){t.stopPropagation();let e={bubbles:!0,cancelable:!0,composed:!0,detail:{index:this._index}};this.dispatchEvent(new CustomEvent(this.constructor.eventBeforeClose,e))&&this.dispatchEvent(new CustomEvent(this.constructor.eventClose,e))}_handleClick(t){this._handleClose(t)}static get eventBeforeClose(){return"cds-tab-beingclosed"}static get eventClose(){return"cds-tab-closed"}static{this.styles=s.A}};c.A([u.M({type:Boolean,reflect:!0})],v.prototype,"highlighted",void 0),c.A([u.M({reflect:!0})],v.prototype,"type",void 0),c.A([u.M({type:Boolean,reflect:!0})],v.prototype,"vertical",void 0),c.A([u.M({type:Boolean,reflect:!0,attribute:"icon-only"})],v.prototype,"iconOnly",void 0),c.A([u.M({attribute:"icon-size",reflect:!0})],v.prototype,"iconSize",void 0),c.A([u.M()],v.prototype,"tabTitle",void 0),c.A([u.M({attribute:"secondary-label",reflect:!0})],v.prototype,"secondaryLabel",void 0),c.A([u.M({type:Boolean,reflect:!0,attribute:"badge-indicator"})],v.prototype,"badgeIndicator",void 0),c.A([u.w()],v.prototype,"truncated",void 0),c.A([u.w()],v.prototype,"_dismissable",void 0),c.A([u.w()],v.prototype,"_index",void 0),c.A([u.P(".cds--tabs__nav-item-label")],v.prototype,"_labelElement",void 0),c.A([o.A("keydown")],v.prototype,"_handleKeydown",null);var f=v=c.A([n.Q("cds-tab")],v);i.d(e,{},{default:f})},Tv(t,e,i){i.d(e,{A:()=>v});var r=i.r("S3"),s=i.r("sO");class n extends r.W{constructor(t){if(super(t),this.it=s.s,t.type!==r.O.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===s.s||null==t)return this._t=void 0,this.it=t;if(t===s.c)return t;if("string"!=typeof t)throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let e=[t];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}}n.directiveName="unsafeHTML",n.resultType=1,r.u(n);class a extends n{}a.directiveName="unsafeSVG",a.resultType=2;let o=r.u(a);function l(t,e){var i=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);e&&(r=r.filter(function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable})),i.push.apply(i,r)}return i}function c(t){for(var e=1;e<arguments.length;e++){var i=null!=arguments[e]?arguments[e]:{};e%2?l(Object(i),!0).forEach(function(e){var r,s,n;r=t,s=e,n=i[e],(s=function(t){var e=function(t,e){if("object"!=typeof t||null===t)return t;var i=t[Symbol.toPrimitive];if(void 0!==i){var r=i.call(t,e||"default");if("object"!=typeof r)return r;throw TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"==typeof e?e:String(e)}(s))in r?Object.defineProperty(r,s,{value:n,enumerable:!0,configurable:!0,writable:!0}):r[s]=n}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(i)):l(Object(i)).forEach(function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(i,e))})}return t}function d(t,e){if(null==t)return{};var i,r,s=function(t,e){if(null==t)return{};var i,r,s={},n=Object.keys(t);for(r=0;r<n.length;r++)i=n[r],e.indexOf(i)>=0||(s[i]=t[i]);return s}(t,e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);for(r=0;r<n.length;r++)i=n[r],!(e.indexOf(i)>=0)&&Object.prototype.propertyIsEnumerable.call(t,i)&&(s[i]=t[i])}return s}var u=["width","height","viewBox"],h=["tabindex"],b={focusable:"false",preserveAspectRatio:"xMidYMid meet"};function p(t){return Object.keys(t).reduce(function(e,i,r){var s="".concat(i,'="').concat(t[i],'"');return 0===r?s:e+" "+s},"")}function v(t,e={},i){if(i)return o(i);if(t){if("default"in t||"attrs"in t&&"content"in t)return((e={})=>o(function(t,e={}){let i="default"in t&&t.default?t.default:t;i.attrs||(i.attrs={});let r=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.width,i=t.height,r=t.viewBox,s=void 0===r?"0 0 ".concat(e," ").concat(i):r,n=d(t,u),a=n.tabindex,o=d(n,h),l=c(c(c({},b),o),{},{width:e,height:i,viewBox:s});return l["aria-label"]||l["aria-labelledby"]||l.title?(l.role="img",null!=a&&(l.focusable="true",l.tabindex=a)):l["aria-hidden"]=!0,l}({...i.attrs,...e});return`<svg ${p(r)}>${(i.content||[]).map(t=>"string"==typeof t?t:function t(e){if("string"==typeof e)return e;let{elem:i="svg",attrs:r={},content:s=[]}=e,n=s.map(t).join("");return`<${i} ${p(r)}>${n}</${i}>`}(t)).join("")}</svg>`}(t,e)))(e);return t}return null}}}]);