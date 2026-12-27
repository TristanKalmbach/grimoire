(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var L,ug,dg,r_,i,a,o,s,c,l,u=Symbol.for(`pv`),d={},f=[],p=/^m(i|n|o|s|text|space)$/,m=Array.isArray,h=f.slice,g=Object.assign;function _(e){e&&e.parentNode&&e.remove()}function v(e,t,n,r,i){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:u,__v:i||++ug,__i:-1,__u:0};return!i&&L.vnode&&L.vnode(a),a}function y(e){return e.children}function b(e,t){this.props=e,this.context=t,this.__g=0}function x(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!=`function`||e.props.__P)return null}return e.__&&x(e.__,e.__i+1)}function S(e){(8&e.__g||(e.__g|=8,dg.push(e),i++))&&r_==L.debounceRendering||((r_=L.debounceRendering)||queueMicrotask)(C)}function C(){try{for(var e,t,n,r,o,s,c,l=1;dg.length;)if(L.__k&&L.__k(),dg.length>l&&dg.sort(a),e=dg.shift(),l=dg.length,e&&8&e.__g&&(o=e.__P)&&(r=(t=e.__v).__e,s=[],c=[],(n=g({constructor:u},t)).__v=t.__v+1,L.vnode&&L.vnode(n),re(o,n,t,e.__n,o.namespaceURI,32&t.__u?[r]:null,s,r||x(t),32&t.__u,c),n.__v=t.__v,n.__.__k[n.__i]=n,oe(s,n,c),t.__=t.__e=null,n.__e!=r))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(e){return e&&(n.__e=e.__e)})}finally{(i=dg.length)&&(r_||queueMicrotask)(C)}}function ee(e,t,n,r,i,a,o,s,c,l,u){var p,h,g,_,v,y,b,x=r.__k||f;for(m(t)||(t=[t]),c=w(n,t,x,c,y=t.length),p=0;p<y;p++)(g=n.__k[p])!=null&&(h=~g.__i&&x[g.__i]||d,g.__i=p,b=re(e,g,h,i,a,o,s,c,l,u),_=g.__e,(h.ref!=g.ref||8&h.__u)&&(h.ref&&se(h.ref,null,g,h),g.ref&&u.push(g.ref,g.__c||_,g)),v||=_,!(4&g.__u)||g.__v&&c&&c==h.__e&&typeof g.type==`function`?typeof g.type==`function`&&b!==void 0?c=b:_&&(c=_.nextSibling):c=T(g,c,e,!h.__v),h.__&&(h.__=h.__e=null),g.__u&=-21);return n.__e=v,c}function w(e,t,n,r,i){var a,o,s,c,l,d,f,p,h,g=n.length,_=g,b=0,S=0,C=e.__k=Array(i);for(a=0;a<i;a++)(o=t[a])!=null&&typeof o!=`boolean`&&typeof o!=`function`?(typeof o!=`object`||o.constructor===String?o=C[a]=v(null,o):m(o)?o=C[a]=v(y,{children:o}):o.constructor===u&&o.__b?o=C[a]=v(o.type,o.props,o.key,o.ref,o.__v):C[a]=o,c=a+b,o.__=e,o.__b=e.__b+1,s=null,~(l=o.__i=te(o,n,c,_))&&(_--,(s=n[l])&&(s.__u|=2)),s&&s.__v?(o.__u|=16,l==c-1?b--:l==c+1?b++:l!=c&&(l>c?b--:b++,S=1)):(~l||(i>g?b--:i<g&&b++),typeof o.type!=`function`&&(o.__u|=4))):C[a]=null;if(S){for(d=[],f=[],a=0;a<i;a++)if((o=C[a])&&16&o.__u){for(b=0,p=d.length;b<p;)d[h=b+p>>1]<o.__i?b=h+1:p=h;d[b]=o.__i,f[a]=b+1}for(b=d.length;a--;)f[a]&&(f[a]==b?b--:C[a].__u|=4)}if(_)for(a=0;a<g;a++)!(s=n[a])||2&s.__u||(s.__e==r&&(r=x(s)),ce(s,s));return r}function T(e,t,n,r){var i,a,o,s,c;if(typeof e.type==`function`){if(e.props.__P)return t;if(i=e.__k)for(a=0;a<i.length;a++)(o=i[a])&&(o.__=e,t=T(o,t,n,!1));return t}for(t&&!t.parentNode&&(t=x(e))&&!t.parentNode&&(t=null),s=e.__e,c=t;c&&c.nodeType==8;)c=c.nextSibling;for(s!=c&&(!r&&n.moveBefore&&s.parentNode?n.moveBefore(s,t):n.insertBefore(s,t||null)),t=s;(t&&=t.nextSibling)&&t.nodeType==8&&!t.data.startsWith(`$s`););return t}function te(e,t,n,r){var i,a=e.key,o=e.type,s=t[n],c=s&&!(2&s.__u);if(s===null&&a==null||c&&a==s.key&&o==s.type)return n;if(r>+!!c){for(i=n-1;i>=0;i--)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i;for(i=n+1;i<t.length;i++)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i}return-1}function E(e,t,n){n??=``,t[0]==`-`?e.setProperty(t,n):e[t]=n}function ne(e,t,n,r,i){var a,o;if(t==`style`){if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||E(e.style,t);if(n)for(t in n)r&&n[t]===r[t]||E(e.style,t,n[t])}}else if(t[0]==`o`&&t[1]==`n`)typeof n!=`function`&&(n=null),(e.__e||={})[t]=n,n&&typeof r==`function`||(o=l[t]||(l[t]=D(t)),(e.__a||={})[t]=c,a=t!=(t=t.replace(s,`$1`)),(t=t.slice(2))[0]<`a`&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(i==`http://www.w3.org/2000/svg`)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!=`width`&&t!=`height`&&t!=`href`&&t!=`list`&&t!=`form`&&t!=`tabIndex`&&t!=`download`&&t!=`rowSpan`&&t!=`colSpan`&&t!=`role`&&t!=`popover`&&t in e)try{e[t]=n??``;return}catch{}if(typeof n==`function`)return;n==null||!1===n&&t[4]!=`-`?e.removeAttribute(t):e.setAttribute(t,t==`popover`&&n==1?``:n)}}function D(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[o]==null)t[o]=c++;else if(t[o]<this.__a[e])return;return n(L.event?L.event(t):t)}}}function re(e,t,n,r,i,a,o,s,c,l){var m,v,S,C,w,T,te,E,D,re,oe,se,ue,O,de,et,tt,nt,k=t.type;if(t.constructor!==u)return null;128&n.__u&&(c=32&n.__u,m=n.__c.__z)&&(t.__u|=c,v=a=[],m.nodeType==8?s=ie(m,a):a.push(m),s=a[0]||s),(m=L.__b)&&m(t);e:if(typeof k==`function`){S=o.length;try{if(E=t.props,D=(m=k.prototype)&&m.render,re=(m=k.contextType)&&r[m.__c],oe=m?re?re.props.value:m.__:r,(C=n.__c)?(t.__c=C,2&C.__g&&(C.__g|=1)):(D?t.__c=C=new k(E,oe):(t.__c=C=new b(E,oe),C.constructor=k,C.render=le),re&&re.sub(C),C.state||(C.state={}),C.__n=r,C.__g|=8,C.__h=[],C.__k=[]),D&&(C.__s||(C.__s=C.state),k.getDerivedStateFromProps&&(C.__s==C.state&&(C.__s=g({},C.__s)),g(C.__s,k.getDerivedStateFromProps(E,C.__s)))),w=C.props,T=C.state,C.__v=t,n.__c){if(E!==w&&D&&!k.getDerivedStateFromProps&&C.componentWillReceiveProps&&C.componentWillReceiveProps(E,oe),t.__v==n.__v&&!(8&C.__g)||!(4&C.__g)&&C.shouldComponentUpdate&&!1===C.shouldComponentUpdate(E,C.__s,oe)){t.__v!=n.__v&&(C.props=E,C.state=C.__s,C.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(e){e&&(e.__=t)}),f.push.apply(C.__h,C.__k),C.__k=[],C.__h.length&&o.push(C),s=x(n);break e}C.componentWillUpdate&&C.componentWillUpdate(E,C.__s,oe),D&&C.componentDidUpdate&&C.__h.push(function(){C.componentDidUpdate(w,T,te)})}else D&&!k.getDerivedStateFromProps&&C.componentWillMount&&C.componentWillMount(),D&&C.componentDidMount&&C.__h.push(C.componentDidMount);C.context=oe,C.props=E,C.__P=e,C.__g&=-5,se=L.__r,ue=D?1:25;do C.__g&=-9,se&&se(t),m=C.render(C.props,C.state=C.__s,C.context);while(8&C.__g&&--ue);D&&(f.push.apply(C.__h,C.__k),C.__k=[]),C.state=C.__s,C.getChildContext&&(r=g({},r,C.getChildContext())),D&&n.__c&&C.getSnapshotBeforeUpdate&&(te=C.getSnapshotBeforeUpdate(w,T)),O=m&&m.type===y&&m.key==null?m.props.children:m,E.__P&&(m=s,i=(e=E.__P).namespaceURI,c=a=null,n.props&&n.props.__P!=e&&(n.__k.some(function(e){e&&ce(e,e)}),n.__k=null),s=n.__k&&x(n,0)),s=ee(e,O,t,n,r,i,a,o,s,c,l),E.__P&&(t.__e=null,s=m),t.__u&=-161,v&&v.some(_),C.__h.length&&o.push(C),1&C.__g&&(C.__g&=-4)}catch(e){if(o.length=S,t.__v=null,c||a){if(e&&e.then){if(t.__u|=128|c,a){for(~(tt=a.indexOf(s||void 0))||(tt=a.length);(nt=a[tt-1])&&nt.nodeType==8;)tt--;for(;tt<a.length;tt++)if(nt=a[tt]){if(a[tt]=null,de){if(nt==et)break}else{if(nt.nodeType!=8)break;nt.data.startsWith(`$s`)&&(et=ie(de=nt))}}}if(!de){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;de=s}(m=ie(de=t.__c.__z||(t.__c.__z=de)))?(t.__e=de,s=m):t.__e=s,s&&=s.nextSibling}else a&&a.some(_)}else t.__e=n.__e;t.__k||=n.__k||[],t.__k.some(function(e){e&&(e.__=t)}),e&&e.then||ae(t),(m=n.__c)&&m.__v!=t&&((t.__c=m).__v=t),L.__e(e,t,n)}}else s=t.__e=function(e,t,n,r,i,a,o,s,c,l){var u,f,m,g,v,y,b,S,C=n.props||d,w=t.props,T=t.type;if(T==`svg`?i=`http://www.w3.org/2000/svg`:T==`math`?i=`http://www.w3.org/1998/Math/MathML`:i||=`http://www.w3.org/1999/xhtml`,a){for(u=0;u<a.length;u++)if((v=a[u])&&(T?v.localName==T:v.nodeType==3)){e=v,a[u]=null;break}}if(!e){if(S=l.ownerDocument||document,!T)return S.createTextNode(w);e=S.createElementNS(i,T,w.is?w:l),s&&=(L.__m&&L.__m(t,a),!1),a=null}if(T){if(l=T==`template`&&e.content||e,a=T==`textarea`&&w.defaultValue!=null?null:a&&h.call(l.childNodes),!s&&a)for(C={},u=0;u<e.attributes.length;u++)C[(v=e.attributes[u]).name]=v.value;for(u in C)v=C[u],u==`dangerouslySetInnerHTML`?m=v:u==`children`||u in w||u==`value`&&`defaultValue`in w||u==`checked`&&`defaultChecked`in w||ne(e,u,null,v,i);for(u in w)v=w[u],u==`children`?g=v:u==`dangerouslySetInnerHTML`?f=v:u==`value`?y=v:u==`checked`?b=v:s&&typeof v!=`function`||C[u]===v||ne(e,u,v,C[u],i);f?(s||m&&(f.__html==m.__html||f.__html==e.innerHTML)||(e.innerHTML=f.__html),t.__k=[]):(m&&(e.textContent=``),(T==`foreignObject`||i==`http://www.w3.org/1998/Math/MathML`&&p.test(T))&&(i=`http://www.w3.org/1999/xhtml`),ee(l,g,t,n,r,i,a,o,a?a[0]:n.__k&&x(n,0),s,c),a&&a.some(_)),s&&T!=`textarea`||(u=`value`,T==`progress`&&y==null?e.removeAttribute(u):y==null||y===e[u]&&(T!=`progress`||y)||ne(e,u,y,C[u],i),u=`checked`,b!=null&&b!=e[u]&&ne(e,u,b,C[u],i))}else C===w||s&&e.data==w||(e.data=w);return e}(n.__e,t,n,r,i,a,o,c,l,e);return(m=L.diffed)&&m(t),s}function ie(e,t){if(e&&e.nodeType==8&&e.data.startsWith(`$s`))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith(`$s`))n++;else if(e.data.startsWith(`/$s`)&&!--n)return e}t&&t.push(e)}}function ae(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(ae))}function oe(e,t,n){for(var r=0;r<n.length;)se(n[r++],n[r++],n[r++]);L.__c&&L.__c(t,e),e.some(function(t){try{e=t.__h,t.__h=[],e.some(function(e){e.call(t)})}catch(e){L.__e(e,t.__v)}})}function se(e,t,n,r){try{typeof e==`function`?t?t.__x=e(t)||1:(r&&=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t==`function`?t():e(null)):e.current=t}catch(e){L.__e(e,n)}}function ce(e,t,n){var r,i,a,o;if(L.unmount&&L.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||se(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(e){L.__e(e,t)}r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&ce(r[o],t,typeof e.type!=`function`||n&&!e.props.__P);n||((r=e.__c)&&(r=r.__z)&&(i=ie(r,a=[]))&&(r==e.__e&&a.some(_),_(i),_(r)),_(e.__e)),e.__e=e.__c=e.__=null}function le(e,t,n){return this.constructor(e,n)}L={__e:function(e,t,n,r){for(var a,o,s;t=t.__;)if((a=t.__c)&&(t=a.__v)&&!(1&a.__g)){a.__g|=4;try{if((s=(o=a.constructor)&&o.getDerivedStateFromError)&&a.setState(o.getDerivedStateFromError(e)),a.componentDidCatch&&(a.componentDidCatch(e,r||{}),s=1),s&&8&a.__g)return void(a.__g|=2)}catch(t){e=t}}throw i=0,e}},ug=0,b.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=g({},this.state)),typeof e==`function`&&(e=e(g({},n),this.props)),e&&(g(n,e),this.__v&&(t&&this.__k.push(t),S(this)))},b.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),S(this))},b.prototype.render=y,dg=[],i=0,a=function(e,t){return e.__v.__b-t.__v.__b},o=Symbol(),s=/(PointerCapture)$|Capture$/i,c=0,l={};var ue,O,de,et=Object.is,tt=0,nt=[],k=[],A=L,rt=A.__r,it=A.diffed,at=A.__c,ot=A.unmount;function st(e){var t=ue++;A.__h&&A.__h(O,t,tt||e),tt=0;var n=O.__H||(O.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function j(e){return tt=1,ct(un,e)}function ct(e,t,n){var r,i=st(2);return i.t=e,i.__c||(i.__=[n?n(t):un(void 0,t),function(e){var t=(i.__N||i.__)[0],n=i.t(t,e);et(t,n)||(i.__N=[n,i.__[1]],i.__c.setState({}))}],i.__c=O,O.__f||(O.__f=!0,O.shouldComponentUpdate=(r=O.shouldComponentUpdate,function(e,t,n){var i=this.__H;if(!i)return!0;var a=!1,o=this.props!=e;if(i.__.some(function(e){e.__N&&(a=!0,et(e.__[0],e.__N[0])||(o=!0))}),r){var s=r.call(this,e,t,n);return a?s||o:s}return!a||o}))),i.__}function M(e,t){var n=st(3);!A.__s&&ln(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,O.__H.__h.push(n))}function lt(e,t){var n=st(4);!A.__s&&ln(n.__H,t)&&(n.__P=!1,n.__=e,n.u=t,O.__h.push(n))}function ut(e){return tt=5,dt(function(){return{current:e}},[])}function dt(e,t){var n=st(7);return ln(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function en(){for(var e=st(11),t=O.__v;!e.__;){var n=t.__c||t,r=n.__m||!t.__&&(n.__m=[`P0`,0]);r&&(e.__=r[0]+`-`+r[1]++),t=t.__}return e.__}function tn(e){for(var t,n=[],r=function(){try{sn(t)}catch(r){e?A.__e(r,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw r},n.push(t))}};t=k.shift();)r();k=n}function nn(){var e;do for(tn(1);e=nt.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(sn),t.__h.some(cn),t.__h=[]}catch(n){t.__h=[],A.__e(n,e.__v)}}while(k.length)}A.__k=tn,A.__r=function(e){rt&&rt(e);var t=e.__c,n=t.__H;n&&(O==t?t.__h=[]:(n.__h.some(sn),n.__h.some(cn)),n.__h=[],n.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),O=t,ue=0},A.diffed=function(e){it&&it(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&on(nt.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),O=null},A.__c=function(e,t){t.some(function(e){try{e.__h.some(sn),e.__h=e.__h.filter(function(e){return!e.__||cn(e)})}catch(t){e.__h=[function(){throw t}]}}),at&&at(e,t)},A.unmount=function(e){ot&&ot(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n&&=n.__c}r.__P=n,on(k.push(r))}else sn(r)}catch(e){t=e}}),r.__H=void 0,t&&A.__e(t,r.__v))};var rn=typeof requestAnimationFrame==`function`;function an(e){var t=function(){clearTimeout(n),rn&&cancelAnimationFrame(r),setTimeout(e)},n=setTimeout(t,35),r=rn&&requestAnimationFrame(t)}function on(e){e!=1&&de==A.requestAnimationFrame||((de=A.requestAnimationFrame)||an)(nn)}function sn(e){var t=e.__c;typeof t==`function`&&(e.__c=void 0,t())}function cn(e){e.__c=e.__()}function ln(e,t){return!e||e.length!=t.length||t.some(function(t,n){return!et(t,e[n])})}function un(e,t){return typeof t==`function`?t(e):t}var dn=new Worker(new URL(new URL(`worker-DMpOtE2Z.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:document.baseURI.split(`#`)[0]}),er=new Map,tr=0,nr=(e,t)=>new Promise((n,r)=>{er.set(++tr,{ok:n,no:r}),dn.postMessage([tr,e,t])}),N={phase:`loading`,failure:``,progress:0,revision:0,catalogDate:null,link:null,pair:null,unlinked:!1,prices:{busy:!1,at:null},toast:null},rr=new Set,ir=()=>rr.forEach(e=>e());function ar(){let[,e]=ct(e=>e+1,0);return M(()=>{let t=()=>e();return rr.add(t),()=>void rr.delete(t)},[]),N}dn.onmessage=({data:e})=>{if(Array.isArray(e)){let t=er.get(e[0]);er.delete(e[0]),e[1]?t?.ok(e[2]):t?.no(Error(e[2]))}else{switch(e.event){case`progress`:N.progress=e.fraction;break;case`ready`:N.phase=`ready`,N.revision=e.revision,N.catalogDate=e.catalogDate;break;case`failed`:N.phase=`failed`,N.failure=e.message;break;case`changed`:N.revision=e.revision;break;case`link`:N.link=e.link;break;case`pair`:N.pair=e.pair;break;case`unlinked`:N.unlinked=!0;break;case`prices`:N.prices={busy:e.busy,at:e.at}}ir()}},dn.onerror=e=>{N.phase=`failed`,N.failure=e.message||`This browser could not start the app.`,ir()};var or=(e,...t)=>nr(e,t),sr=(e,...t)=>nr(e,t),cr=new Map;function P(e,...t){let{revision:n,phase:r}=ar(),[,i]=ct(e=>e+1,0),a=e?e+JSON.stringify(t):``;return M(()=>{if(!e||r!==`ready`)return;let n=!0;return or(e,...t).then(e=>{n&&(cr.delete(a),cr.set(a,e),cr.size>80&&cr.delete(cr.keys().next().value),i())}).catch(e=>n&&F({text:`That did not load. ${e.message}`,icon:`triangle-alert`})),()=>{n=!1}},[a,n,r]),cr.get(a)}function lr(e,...t){let n=P(e,...t),r=ut(n);return n!==void 0&&(r.current=n),r.current}var ur=()=>lr(`insights`),dr;function F(e){N.toast=e,clearTimeout(dr),e&&ei(!1),ir()}function ei(e){clearTimeout(dr),!e&&N.toast&&(dr=setTimeout(()=>F(null),N.toast.actions?.length?7e3:3e3))}async function I(e,t,...n){try{let{value:r,undo:i}=await nr(t,n);return e&&F({text:typeof e.text==`string`?e.text:e.text(r),icon:e.icon??`circle-check`,actions:[...e.actions?.(r)??[],...i?[ti(i)]:[]]}),r}catch(e){F({text:`That did not save. ${e.message}`,icon:`triangle-alert`})}}var ti=([e,...t])=>({title:`Undo`,run:()=>{nr(e,t).then(()=>F({text:`Undone`,icon:`undo-2`}),e=>F({text:`That did not undo. ${e.message}`,icon:`triangle-alert`}))}}),ni=()=>void sr(`here`,document.visibilityState===`visible`);document.addEventListener(`visibilitychange`,ni),addEventListener(`online`,ni);var ri=0;for(let e of[`pointerdown`,`keydown`])addEventListener(e,()=>{Date.now()-ri>2e4&&(ri=Date.now(),ni())},{passive:!0});var e={lessons:[{blocks:[{k:`text`,t:`You and your opponents are rival spellcasters. Your deck is your collection of spells. You win when every opponent is out of the game.`},{k:`heading`,t:`How a player loses`},{items:[`Their life reaches 0. You start at 20 in most games and at 40 in Commander.`,`They have to draw a card and their library is empty.`,`They have 10 poison counters.`,`In Commander, one commander has dealt them 21 combat damage over the game.`],k:`bullets`},{k:`heading`,t:`How a turn feels`},{k:`text`,t:`You untap your cards, draw one, play one land, spend your mana on cards, and attack if it is a good idea. Then the next player does the same. You have a little more mana each turn, so the cards get bigger as the game goes on.`},{k:`heading`,t:`How a game begins`},{k:`steps`,rows:[[`Shuffle and draw seven`,`Everybody shuffles and draws seven cards. In Commander, your commander starts face up in the command zone.`],[`Keep or change your hand`,`If you have too few or too many lands, you may take a mulligan: shuffle and draw seven again. When you keep, put one card on the bottom for each mulligan you took. With three or more players the first one is free.`],[`Pick who goes first`,`In a two-player game the first player skips their first draw. With three or more players, everyone draws.`]]},{a:`Usually not. With one land you will probably be stuck for several turns. Two to four lands with something cheap to do is a good hand.`,k:`check`,q:`Your hand has seven cards and only one land. Keep it?`},{items:[`Life`,`Library`,`Mulligan`,`Commander damage`,`Poison counter`],k:`terms`}],icon:`flag.checkered`,id:`start`,summary:`What you are trying to do`,title:`The game in two minutes`},{blocks:[{k:`card`,name:`Serra Angel`,note:`A creature with every part you need to know.`},{k:`steps`,rows:[[`Name, top left`,`Cards with the same name are the same card, whatever the picture looks like.`],[`Mana cost, top right`,`What you pay to cast it. Serra Angel costs {3}{W}{W}: three mana of any kind and two white.`],[`Type line, in the middle`,`The word before the dash is the type, which decides when you can play it. The words after the dash are subtypes, such as Angel. Other cards may care about those.`],[`Set symbol, right of the type line`,`Which set it is from. Its color shows rarity: black is common, silver is uncommon, gold is rare and orange is mythic.`],[`Text box`,`What the card does. Words in italics inside brackets only explain a rule. Italic text at the bottom is just story.`],[`Two numbers, bottom right`,`Power and toughness, only on creatures and things that can become creatures. A 4/4 deals 4 damage and dies when it has taken 4 in one turn.`],[`Tiny print, bottom left`,`The collector number and set code. The scanner reads these to tell which exact printing you have.`]]},{k:`tip`,t:`If a card says something different from the rules, the card wins. That is what makes the game fun, and it is why reading the card carefully answers most questions.`},{a:`5 in the same turn. It deals 2 when it fights. Damage is wiped away at the end of each turn, so 3 now and 3 next turn does not kill it.`,k:`check`,q:`A creature is 2/5. How much damage kills it?`},{items:[`Mana value`,`Power and toughness`,`Legendary permanent`,`Subtype`,`Token`],k:`terms`}],icon:`doc.text.magnifyingglass`,id:`read`,summary:`What every part of it tells you`,title:`How to read a card`},{blocks:[{k:`text`,t:`Mana is what you spend to cast cards. Lands make mana. You get stronger every turn because you have one more land than before.`},{k:`heading`,t:`Playing a land`},{items:[`You may play one land on each of your turns, before or after combat.`,`It costs nothing. It goes straight onto the battlefield and nobody can counter it.`,`It can be tapped for mana right away, unless it says it enters tapped.`],k:`bullets`},{k:`heading`,t:`The five colors`},{k:`table`,rows:[[`{W}`,`White, from Plains. Small creatures working together, life gain, protection.`],[`{U}`,`Blue, from Islands. Drawing cards, countering spells, flying creatures.`],[`{B}`,`Black, from Swamps. Killing creatures, using the graveyard, power at a price.`],[`{R}`,`Red, from Mountains. Direct damage, speed and chaos.`],[`{G}`,`Green, from Forests. Big creatures and extra mana.`],[`{C}`,`Colorless. Pays for numbers in a cost, but not for colored symbols.`]]},{k:`heading`,t:`Tapping for mana`},{k:`steps`,rows:[[`Turn the land sideways`,`That is tapping. {T} on a card means tap this card. A Forest gives you one {G}.`],[`Spend the mana`,`Use it right away. Unspent mana is gone when the current step or phase of the turn ends.`],[`Untap next turn`,`All your cards turn upright at the start of your next turn, ready to use again.`]]},{k:`heading`,t:`Reading a cost`},{k:`table`,rows:[[`{2}`,`Two mana of any kind.`],[`{G}`,`One green mana. It has to be green.`],[`{2}{G}`,`Three in total: one green, and two of anything.`],[`{X}`,`You choose the number and pay that much.`],[`{W/U}`,`One white or one blue.`],[`{U/P}`,`One blue mana, or 2 life.`],[`{0}`,`Free.`]]},{k:`tip`,t:`A worked example. You have two Forests and a Mountain. You can cast something for {2}{G} with all three, or something for {R} and something for {1}{G}. You cannot cast something for {R}{R}, because only one of your lands makes red.`},{k:`heading`,t:`Lands that do more`},{items:[`Two-color lands let you choose which color to make each time you tap them. Many enter tapped, which is the price for being flexible.`,`Some lands ask you to sacrifice them to find another land. They thin your deck and find the color you need.`,`A land with a colon in its text has an ability you can pay for, so it is still useful late in the game.`],k:`bullets`},{k:`heading`,t:`Other sources of mana`},{k:`text`,t:`Artifacts such as Sol Ring and creatures such as Llanowar Elves also tap for mana. A creature has to wait a turn before it can tap, but an artifact can do it right away. Players call getting ahead on mana ramp.`},{a:`Yes. You tap three lands for the first card and the fourth for the second. You can cast as many cards in a turn as you can pay for. Only lands are limited to one.`,k:`check`,q:`You have four lands and cast a card for {3}. Can you still cast something for {1}?`},{a:`No. Mana disappears at the end of each phase. Leave the lands untapped instead, and use them on an opponent's turn if you have an instant.`,k:`check`,q:`Can you save two mana from this turn for the next?`},{items:[`Mana`,`Land`,`Basic land`,`Generic mana`,`Colorless mana`,`Hybrid mana`,`Enters tapped`,`Mana ability`,`Ramp`],k:`terms`}],icon:`drop.circle`,id:`mana`,summary:`How you pay for everything`,title:`Lands and mana`},{blocks:[{k:`text`,t:`The type is printed in the middle of the card, on the left. It tells you when you can play the card and whether it stays.`},{k:`heading`,t:`The short version`},{k:`table`,rows:[[`Land`,`Free, one each turn, in your main phase.`],[`Instant`,`At almost any moment. Used once.`],[`Sorcery`,`Your main phase. Used once.`],[`Everything else`,`Your main phase. Stays in play.`]]},{k:`tip`,t:`A card with flash can be cast whenever you could cast an instant, whatever its type.`},{k:`heading`,t:`Each type in detail`},{example:`Command Tower`,how:`Play one every turn for as long as you can. Tap it when you need mana, and it is ready again on your next turn. Match your lands to the colors in your hand.`,k:`type`,name:`Land`,purpose:`Makes the mana that pays for everything else.`,watch:`If a land enters tapped, play it on a turn when you do not need all your mana.`,when:`One each turn, in your main phase. It is free.`},{example:`Serra Angel`,how:`Attack when the other side has no good block. Keep some at home to defend. Many creatures are played for their abilities and never need to fight.`,k:`type`,name:`Creature`,purpose:`Attacks your opponents and protects you by blocking.`,watch:`It cannot attack or use {T} abilities on the turn it arrives. It can block right away.`,when:`In your main phase.`},{example:`Swords to Plowshares`,how:`Leave some lands untapped and wait. Answer a threat when it matters, save a creature, or use it at the end of the turn before yours.`,k:`type`,name:`Instant`,purpose:`A one-time effect that you can use as a surprise.`,watch:`It goes to the graveyard after one use, so do not spend it on something small.`,when:`At almost any moment, even on another player's turn or in the middle of combat.`},{example:`Cultivate`,how:`Use it before combat if it clears the way for your attack. Otherwise cast it afterwards.`,k:`type`,name:`Sorcery`,purpose:`A one-time effect, often stronger than an instant for the same cost.`,watch:`You cannot use it to respond to anything.`,when:`Only in your own main phase, with nothing waiting to happen.`},{example:`Sol Ring`,how:`Cast the ones that make mana as early as you can. They usually have no color, so they fit many decks.`,k:`type`,name:`Artifact`,purpose:`An object that helps you for the rest of the game.`,watch:`An artifact that is not a creature can tap on the turn it arrives. Many decks carry cards that destroy artifacts.`,when:`In your main phase.`},{example:`Swiftfoot Boots`,how:`Pay the equip cost to put it on a creature. If the creature dies, the Equipment stays and you can equip another.`,k:`type`,name:`Equipment`,purpose:`Makes one of your creatures better, again and again.`,watch:`You pay twice: once to cast it and once to equip it. Plan for both.`,when:`Cast it in your main phase. Equipping is also a main phase action.`},{example:`Rhystic Study`,how:`Play it when you can afford a turn with no effect on the board. The sooner it is there, the more it gives you.`,k:`type`,name:`Enchantment`,purpose:`A lasting rule in your favor.`,watch:`Few decks can remove enchantments, so a good one often stays all game.`,when:`In your main phase.`},{example:`Pacifism`,how:`Put a good one on your own creature, or one that locks something down on an opponent's best creature.`,k:`type`,name:`Aura`,purpose:`Changes one thing, for better or worse.`,watch:`If the creature leaves, you lose the Aura as well. In response, an opponent can remove the creature and you lose two cards.`,when:`In your main phase. You pick the target as you cast it.`},{example:`Elspeth, Sun's Champion`,how:`Use one ability a turn. Plus abilities build loyalty and minus abilities spend it. Protect it with blockers.`,k:`type`,name:`Planeswalker`,purpose:`An ally that gives you an effect on every one of your turns.`,watch:`Opponents can attack it, and every damage removes one loyalty. At 0 it is gone.`,when:`In your main phase. You can use an ability on the same turn.`},{example:`Smuggler's Copter`,how:`Tap creatures with enough total power, and it becomes a creature until end of turn. Creatures that arrived this turn can crew, which makes good use of them.`,k:`type`,name:`Vehicle`,purpose:`A tough fighter that needs a crew.`,watch:`Sorceries that destroy creatures miss it on other turns, because then it is not a creature.`,when:`In your main phase. You can crew it at almost any moment.`},{example:`The Eldest Reborn`,how:`The first chapter happens at once. Read all the chapters first and plan for the last one.`,k:`type`,name:`Saga`,purpose:`Tells a story with one effect on each of your turns.`,watch:`It goes to the graveyard after its last chapter.`,when:`In your main phase.`},{example:`Invasion of Zendikar`,how:`You get the first effect right away. Then attack it to bring its defense to 0, and cast the other side for free.`,k:`type`,name:`Battle`,purpose:`Something to attack, with a reward on the other side.`,watch:`Damage you deal to it is damage you are not dealing to a player.`,when:`In your main phase.`},{k:`heading`,t:`Words before the type`},{items:[`Basic: a land you may have any number of in your deck.`,`Legendary: you can only have one with that name in play. A legendary creature can be your commander.`,`Snow: does nothing by itself, but some cards look for it.`,`Kindred: a card that is not a creature but has a creature type.`,`Token: made by another card. It is not in your deck.`],k:`bullets`},{k:`text`,t:`A card can have two types. An artifact creature counts as both, so anything that destroys artifacts or creatures can hit it.`},{a:`No. Sorceries only work in your own main phase. You need an instant, a card with flash, or an ability on something you already have in play.`,k:`check`,q:`Your opponent attacks. Can you cast a sorcery to stop them?`},{a:`You can cast the creature now, or keep your lands untapped and use the instant when their creature attacks. If nothing worth it happens, some instants are still useful at the end of their turn.`,k:`check`,q:`You have three mana, an instant and a creature that each cost three. Your opponent has a scary creature. What can you do?`},{items:[`Permanent`,`Creature`,`Instant`,`Sorcery`,`Artifact`,`Equipment`,`Enchantment`,`Aura`,`Planeswalker`,`Vehicle`,`Saga`,`Battle`,`Kindred`,`Room`,`Class`,`Case`,`Spacecraft`],k:`terms`}],icon:`square.on.square`,id:`types`,summary:`What each one is for, when to play it and what to watch for`,title:`Card types and how to use them`},{blocks:[{k:`steps`,rows:[[`Untap`,`Turn all your tapped cards upright. Nobody can do anything during this step.`],[`Upkeep`,`Cards that say "at the beginning of your upkeep" do their thing.`],[`Draw`,`Draw one card.`],[`First main phase`,`Play a land and cast cards. This is the place for anything that helps you attack.`],[`Combat`,`Choose attackers, let the other players block, then deal damage. You may skip it.`],[`Second main phase`,`Play your land if you have not yet, and cast more cards. Best for creatures and anything your opponents do not need to know about before they block.`],[`End step`,`Cards that say "at the beginning of the end step" do their thing. The last chance to use instants this turn.`],[`Cleanup`,`Discard down to seven cards. Damage on creatures goes away and "until end of turn" effects stop.`]]},{k:`tip`,t:`A useful habit is to attack first and cast creatures afterwards. Your opponents then have to decide how to block without knowing what you will do with your mana.`},{a:`No. You have a main phase before and after combat. You may use both, but you still play only one land in total.`,k:`check`,q:`Do you have to cast your cards before you attack?`},{items:[`Untap`,`Upkeep`,`Draw step`,`Main phase`,`End step`,`Cleanup step`],k:`terms`}],icon:`arrow.triangle.2.circlepath`,id:`turn`,summary:`The order things happen in`,title:`Your turn, step by step`},{blocks:[{k:`steps`,rows:[[`Choose attackers`,`All at once. Each attacking creature taps. In a game with several opponents, each creature may attack a different one, or a planeswalker.`],[`Choose blockers`,`The player being attacked picks untapped creatures to block with. Several can block the same attacker. Blocking does not tap them.`],[`Time for tricks`,`Both sides may now cast instants and use abilities.`],[`Damage`,`All creatures deal damage at the same time, equal to their power. Unblocked attackers hit the player. Blocked ones and their blockers hit each other. If several creatures block, the attacker's player divides the damage among them in any way.`]]},{k:`heading`,t:`An example`},{k:`text`,t:`You attack with a 3/3 and a 2/2. Your opponent blocks the 3/3 with a 2/4. The 2/4 takes 3 and survives, because its toughness is 4. Your 3/3 takes 2 and survives as well. Your 2/2 was not blocked, so your opponent loses 2 life.`},{k:`heading`,t:`Abilities that change a fight`},{k:`table`,rows:[[`Flying`,`Only blocked by flying or reach.`],[`Trample`,`Damage left over after destroying the blockers hits the player.`],[`First strike`,`Hits first. If it kills the other creature, it takes no damage back.`],[`Double strike`,`Hits first and then hits again.`],[`Deathtouch`,`Any damage is enough to destroy a creature.`],[`Lifelink`,`You gain life equal to the damage it deals.`],[`Vigilance`,`Attacks without tapping, so it can still block.`],[`Menace`,`Needs two or more blockers.`],[`Haste`,`Can attack on the turn it arrives.`]]},{k:`tip`,t:`Before you attack, look at what happens afterwards. Tapped attackers cannot block on your opponents' turns. If you send everything, you have no defense.`},{a:`None. Once it is blocked, the whole 5 goes to the blocker. With trample, 1 would go to the blocker and 4 to the player.`,k:`check`,q:`A 5/5 without trample is blocked by a 1/1. How much damage does the player take?`},{a:`Yes. New creatures cannot attack or use {T} abilities, but they can always block.`,k:`check`,q:`A creature arrived this turn. Can it block on the next player's turn?`},{items:[`Attack`,`Block`,`Combat damage`,`Summoning sickness`,`Combat trick`,`Trade`,`Chump block`],k:`terms`}],icon:`shield.lefthalf.filled`,id:`combat`,summary:`How creatures fight`,title:`Attacking and blocking`},{blocks:[{k:`text`,t:`Almost everything in a text box is one of three things. Once you can tell them apart, you can read any card.`},{k:`heading`,t:`You choose: look for a colon`},{k:`text`,t:`Cost on the left, result on the right. Pay the cost and you get the result, at almost any moment, as many times as you can pay.`},{k:`table`,rows:[[`{2}: Draw a card.`,`Pay 2, get a card. Pay 4, get two.`],[`{T}: Add {G}.`,`Tap this for a green mana. Once per untap, because it has to be upright to tap.`],[`{1}, {T}, Sacrifice this: Draw two cards.`,`Do all three things to get the result. It works once, because the card is gone.`]]},{k:`heading`,t:`It happens by itself: when, whenever, at`},{k:`text`,t:`The first part is what sets it off, the second part is what happens. You do not pay and you do not get to decide the moment. "When this creature enters, draw a card" works as soon as it arrives.`},{k:`heading`,t:`It is always true: a plain statement`},{k:`text`,t:`"Creatures you control get +1/+1" is simply true while the card is in play. If the card leaves, the bonus is gone at once.`},{k:`heading`,t:`Keywords`},{k:`text`,t:`One word that stands for a longer rule, such as flying or ward {2}. A number or a cost after the word belongs to it. Tap a word in Grimoire to see what it means.`},{k:`heading`,t:`Words that change the meaning`},{items:[`May: it is up to you.`,`Target: you pick it as you cast the card, and it can be protected by hexproof or ward.`,`Each or all: no choosing and no targeting, so hexproof does not help.`,`Up to: zero is allowed.`,`Another: not this card itself.`,`Instead: it replaces what would have happened.`,`Until end of turn: it wears off tonight. Without those words it lasts.`],k:`bullets`},{a:`Yes. Only creatures have to wait a turn before they can use {T}.`,k:`check`,q:`A card says "{T}: Draw a card" and it is an artifact that arrived this turn. Can you use it now?`},{items:[`Activated ability`,`Triggered ability`,`Static ability`,`Target`,`Replacement effect`,`Modal`],k:`terms`}],icon:`list.bullet.rectangle`,id:`abilities`,summary:`Three kinds of ability and how to spot them`,title:`What a card can do`},{blocks:[{k:`text`,t:`When somebody casts a spell, it does not happen right away. It waits, and everyone gets the chance to respond. Whatever was added last happens first. The waiting line is called the stack.`},{k:`heading`,t:`An example`},{k:`steps`,rows:[[`You cast a creature`,`It waits on the stack.`],[`An opponent responds with a counterspell`,`It is now on top of your creature.`],[`You respond with a counterspell of your own`,`Yours is on top now, and it targets theirs.`],[`Everybody passes`,`The top one happens first. Yours stops theirs. Then your creature arrives safely.`]]},{k:`heading`,t:`What does not wait`},{items:[`Playing a land.`,`Tapping something for mana.`,`Paying costs, such as sacrificing a creature. Once it is paid, it is too late to respond to it.`,`Plain statements that are always true.`],k:`bullets`},{k:`tip`,t:`You can respond with an instant, a card with flash, or an ability that has a colon. If you hold any of those, wait until an opponent has committed to something. You will know more and they will have less time.`},{a:`Yes. Your instant happens first. When their spell gets its turn, your creature is no longer a legal target, so the spell does nothing.`,k:`check`,q:`An opponent wants to destroy your creature. You have an instant that gives it hexproof. Does it help if you cast it now?`},{a:`Usually yes. Once an ability is on the stack, it no longer needs the card it came from.`,k:`check`,q:`An opponent uses an ability on a creature, and you destroy that creature in response. Does the ability still happen?`},{items:[`Stack`,`Priority`,`Resolve`,`Target`,`Counter (a spell)`,`State-based actions`],k:`terms`}],icon:`square.3.layers.3d`,id:`stack`,summary:`The stack, in plain words`,title:`Responding to each other`},{blocks:[{k:`text`,t:`These words sound alike but they work differently. What matters is which of them gets past your protection, and where the card ends up.`},{k:`table`,rows:[[`Destroy`,`Goes to the graveyard. Indestructible stops it.`],[`Damage`,`Destroys a creature when it adds up to its toughness. Indestructible stops it.`],[`-X/-X`,`Shrinks it. At 0 toughness it dies, even if it is indestructible.`],[`Sacrifice`,`Its own player puts it in the graveyard. Hexproof and indestructible do not help.`],[`Exile`,`Removed from the game in most cases. Not the same as dying. Indestructible does not help.`],[`Return to hand`,`It can be cast again. Tokens are lost.`],[`Counter`,`Stops a spell before it arrives. Only works while it is on the stack.`]]},{k:`tip`,t:`Dies always means going from the battlefield to the graveyard. If your card says "when this dies", exile and return to hand do not set it off.`},{a:`No. The spell does not target anything, so hexproof does nothing. Indestructible would save it.`,k:`check`,q:`Your creature has hexproof. An opponent casts "Destroy all creatures". Does it survive?`},{items:[`Destroy`,`Exile`,`Sacrifice`,`Dies`,`Hexproof`,`Indestructible`,`Ward`,`Removal`,`Board wipe`],k:`terms`}],icon:`xmark.bin`,id:`leaving`,summary:`Destroy, exile, sacrifice and the rest`,title:`How things leave play`},{blocks:[{items:[`Usually four players, everyone for themselves, starting at 40 life.`,`100 cards: one commander and 99 others. Only basic lands may appear more than once.`,`Every card has to fit the colors of your commander, including symbols in its text.`],k:`bullets`},{k:`heading`,t:`Your commander`},{items:[`It starts face up in the command zone. You may cast it from there whenever you could cast it from your hand.`,`If it would go to your graveyard, exile, hand or library, you may put it back in the command zone.`,`Each time you cast it from there again, it costs {2} more than the time before.`,`If one commander deals a player 21 combat damage over the game, that player loses, whatever their life total.`],k:`bullets`},{k:`heading`,t:`Finding a fair game`},{k:`text`,t:`Players use brackets from 1 to 5 to describe how strong a deck is, from relaxed to anything goes. Since December 2026 they are called Exhibition, Battlecruiser, Clash, High-Power and Unlimited. The low ones do not allow cards from the Game Changer list. Tell the others what you brought before you start.`},{k:`heading`,t:`Playing with several opponents`},{items:[`You do not have to attack somebody just because you can. Attack the player who is furthest ahead, or who cannot hit back.`,`A quiet start is fine. The strongest board gets the most attention.`,`Ask what a card does. Everybody does, and nobody minds.`,`Removal is precious with three opponents. Save it for something that will win the game.`],k:`bullets`},{a:`{6}{G}. You have cast it from the command zone twice, so it costs {4} more.`,k:`check`,q:`Your commander costs {2}{G} and has died twice. What does it cost now?`},{items:[`Commander`,`Commander tax`,`Commander damage`,`Color identity`,`Command zone`,`Partner`,`Bracket`,`Game Changer`,`Goad`],k:`terms`}],icon:`crown`,id:`commander`,summary:`The format your premade decks use`,title:`How Commander works`},{blocks:[{k:`text`,t:`Three different questions decide what a card is worth: how often it was printed, which version you have, and how many people want it. Rarity answers only the first one.`},{k:`heading`,t:`How to tell the rarity`},{k:`text`,t:`Look at the set symbol, on the right in the middle of the card. On cards since 1998 its color is the rarity.`},{k:`table`,rows:[[`Common`,`Black symbol, or white on a dark card. Letter C.`],[`Uncommon`,`Silver symbol. Letter U.`],[`Rare`,`Gold symbol. Letter R.`],[`Mythic`,`Orange-red symbol. Letter M. Only since 2008.`],[`Special`,`Purple or another unusual color. A bonus card.`]]},{k:`text`,t:`Many newer cards also print the letter in the bottom left corner, next to the collector number. Before 1998 every symbol was black, and the first sets had none. For those, scan the card or look it up in Grimoire.`},{k:`tip`,t:`Rarity belongs to one printing. The same card can be rare in one set and uncommon in the next.`},{k:`heading`,t:`Does rare mean valuable?`},{k:`text`,t:`Not always. These figures come from the prices in your catalog. They count every printing that has a price.`},{k:`rarity`},{k:`heading`,t:`What makes a card valuable`},{k:`steps`,rows:[[`People want to play it`,`The biggest reason. A card that fits many Commander decks keeps its price, even when it is not rare.`],[`Few copies exist`,`Old cards, small print runs and cards that were never printed again.`],[`It cannot be reprinted`,`Cards on the Reserved List will not be printed again.`],[`It is a special version`,`Foils, special frames and numbered cards can cost many times the normal copy, or sometimes less.`],[`It is in good shape`,`White edges, scratches and bends lower the price. A bent card may be worth half or less.`]]},{k:`heading`,t:`What versions there can be`},{k:`text`,t:`One card can come in many versions. They all play the same. Only the look and the price change.`},{k:`table`,rows:[[`Regular`,`The normal frame, not shiny.`],[`Foil`,`Shiny. Tilt it under a light and look for a rainbow.`],[`Etched foil`,`Metallic and slightly rough, without the mirror shine.`],[`Special foils`,`Surge, galaxy, ripple, textured and others, each with its own pattern.`],[`Borderless`,`The art reaches every edge.`],[`Extended art`,`The art reaches the left and right edges.`],[`Showcase`,`A frame or art style made for that set.`],[`Retro frame`,`The old frame on a newer card.`],[`Full art`,`The picture fills the card. Common on special lands.`],[`Promo`,`From a store, an event or a product. Often stamped.`],[`Prerelease`,`The year is stamped on the art.`],[`Serialized`,`Has its own number, such as 123/500. Very scarce.`]]},{k:`text`,t:`To see every version of a card you have, open it in Grimoire and tap See all printings. Each one shows its own price.`},{k:`heading`,t:`Check a card in one minute`},{k:`steps`,rows:[[`Scan it`,`Grimoire finds the name and the printing.`],[`Compare the bottom left corner`,`The set code and number on the card should match what the app shows. This matters most, because versions of one card can differ by a lot.`],[`Tilt it`,`If it shines, choose Foil.`],[`Look at the edges and the surface`,`Set the condition honestly. Near mint looks like it just left the pack.`],[`Look at the price and the advice`,`Grimoire tells you whether to sleeve it.`],[`Over $20? Look at recent sales`,`The card's page links to them. A price is an average, not an offer.`]]},{k:`heading`,t:`Cards worth a second look`},{items:[`Any orange-red or gold symbol.`,`Anything with a number stamped on it.`,`Unusual frames, unusual shine or art to the edge.`,`Very old cards. Check the year at the bottom.`,`Commons and uncommons that make mana, draw cards or protect a creature. Many decks want those.`],k:`bullets`},{k:`heading`,t:`Is it real?`},{k:`text`,t:`Fakes are mostly a worry with expensive single cards from strangers. Compare the card with another one from the same set. Blurry text, wrong colors or a waxy feel are warning signs. A good local store can help you check.`},{a:`You cannot tell from the rarity alone. The mythic is more likely to be, but an uncommon that every deck wants can beat a mythic nobody plays. Scan both.`,k:`check`,q:`You open a mythic and an uncommon. Which one is worth more?`},{a:`They are different printings or versions. Check the set code and collector number in the bottom left corner, and whether it is foil.`,k:`check`,q:`Two copies of the same card show different prices. Why?`},{items:[`Rarity`,`Mythic rare`,`Foil`,`Special foils`,`Borderless`,`Showcase`,`Promo`,`Serialized`,`Reserved List`,`Market price`,`Condition`,`Staple`,`Bulk`,`Counterfeit`],k:`terms`}],icon:`sparkle.magnifyingglass`,id:`rarity`,summary:`How to tell what you have and whether it is worth something`,title:`Rarity, versions and value`},{blocks:[{k:`steps`,rows:[[`Play a land every turn`,`This matters more than anything else early on. If you have a land, play it.`],[`Play lands that enter tapped early`,`Do it on turns when you do not need all your mana.`],[`Use all your mana`,`A four-mana card on turn four is usually better than a two-mana card.`],[`Read everything once`,`Before the game, open your deck in Grimoire and read the guide. Look up the words you do not know.`],[`Attack when it is safe`,`If the other side has no good blocks, attack. Small damage adds up.`],[`Keep something at home`,`Leave enough blockers that you do not lose on the next turn.`],[`Say what you are doing`,`"I tap three and cast this." It helps everyone keep track, including you.`]]},{k:`heading`,t:`Things people often forget`},{items:[`You can only play one land a turn, but as many other cards as you can pay for.`,`Creatures cannot attack on the turn they arrive.`,`Blocking does not tap a creature.`,`Damage on creatures goes away at the end of the turn.`,`Abilities that say "may" are optional. All others have to happen.`,`You can look at any graveyard at any time.`],k:`bullets`},{items:[`Mana curve`,`Card advantage`,`Removal`,`Ramp`,`Politics`],k:`terms`}],icon:`figure.walk`,id:`first`,summary:`Simple habits that win games`,title:`Your first game`}],quick:{blocks:[{k:`heading`,t:`Turn order`},{k:`text`,t:`Untap, upkeep, draw, main phase, combat, main phase, end step, cleanup.`},{k:`heading`,t:`When can I do it?`},{k:`table`,rows:[[`Play a land`,`Once each turn, in your main phase.`],[`Cast an instant or a flash card`,`At almost any moment.`],[`Cast anything else`,`In your main phase, when nothing is waiting.`],[`Use an ability with a colon`,`At almost any moment, unless it says otherwise.`],[`Use a planeswalker`,`Once each turn, in your main phase.`],[`Equip`,`In your main phase, when nothing is waiting.`],[`Attack`,`Once each turn, with creatures you had when the turn began.`],[`Block`,`When you are attacked, with untapped creatures.`]]},{k:`heading`,t:`Symbols`},{k:`table`,rows:[[`{T}`,`Tap this card.`],[`{2}`,`Two mana of any kind.`],[`{W} {U} {B} {R} {G}`,`White, blue, black, red, green.`],[`{C}`,`Colorless.`],[`{X}`,`A number you choose.`],[`{W/U}`,`Either color.`],[`{U/P}`,`That color or 2 life.`],[`{S}`,`Mana from a snow permanent.`],[`{E}`,`One energy counter.`],[`{Q}`,`Untap this card.`]]},{k:`heading`,t:`Who loses`},{k:`text`,t:`A player at 0 life, a player who draws from an empty library, a player with 10 poison counters, and in Commander a player who has taken 21 combat damage from one commander.`},{k:`heading`,t:`Numbers to remember`},{k:`table`,rows:[[`7`,`Cards in your opening hand, and the most you keep at the end of your turn.`],[`1`,`Land you may play each turn.`],[`20 / 40`,`Starting life in most games, and in Commander.`],[`{2}`,`Extra cost each time you recast your commander.`]]}],icon:`bolt`,id:`quick`,summary:`One page to keep open while you play`,title:`Quick reference`},terms:[{category:`Core ideas`,detail:`Creatures, lands, artifacts, enchantments, planeswalkers and battles are permanents. Instants and sorceries are not: they do their thing once and go to the graveyard.`,name:`Permanent`,search:`permanent
permanents`,short:`A card or token that stays on the battlefield.`,spellings:[`permanents`,`permanent`]},{category:`Core ideas`,detail:`Every card you cast is a spell while it waits on the stack, including creatures. That is the window in which it can be countered. Once a creature spell resolves it becomes a creature on the battlefield and stops being a spell. Lands are never spells.`,name:`Spell`,search:`spell
spells`,short:`A card on its way into play, from the moment you cast it until it resolves.`,spellings:[`spells`,`spell`]},{category:`Core ideas`,detail:`There are three main kinds. Activated abilities have a colon: you pay what is on the left to get what is on the right. Triggered abilities start with when, whenever or at: they happen by themselves. Static abilities are plain statements that are true all the time.`,name:`Ability`,search:`ability
abilities`,short:`Something a card can do, written in its text box.`,spellings:[`abilities`,`ability`]},{category:`Core ideas`,detail:`Pay everything to the left of the colon and you get what is on the right. Unless the card says otherwise you may do it at any time you could cast an instant, even on another player's turn, and as many times as you can pay.`,name:`Activated ability`,search:`activated ability
activated abilities
colon`,short:`Written as "cost: effect". You choose when to use it.`,spellings:[`activated abilities`,`activated ability`]},{category:`Core ideas`,detail:`You do not choose when it happens and you do not pay to start it. When the event occurs, the ability goes on the stack and other players may respond. If it says "you may", you decide as it resolves.`,name:`Triggered ability`,search:`triggered ability
triggered abilities
trigger
whenever`,short:`Starts with when, whenever or at. It happens by itself.`,spellings:[`triggered abilities`,`triggered ability`]},{category:`Core ideas`,detail:`"Creatures you control get +1/+1" is static. It never uses the stack, so nobody can respond to it. It starts the moment the card arrives and stops the moment it leaves.`,name:`Static ability`,search:`static ability
static abilities`,short:`A statement that is simply true while the card is in play.`,spellings:[`static abilities`,`static ability`]},{category:`Core ideas`,detail:`When you cast a spell or use an ability it waits on the stack so other players can respond. The newest item always resolves first. That is why a response happens before the thing it answers.`,name:`Stack`,search:`stack
the stack`,short:`The waiting line for spells and abilities. Last in, first out.`,spellings:[`the stack`,`stack`]},{category:`Core ideas`,detail:`The player whose turn it is gets priority first. When you pass, it moves around the table. If everyone passes in a row, the top item of the stack resolves. If the stack is empty, the game moves to the next step.`,name:`Priority`,search:`priority
respond
response
pass`,short:`Permission to act. Only the player with priority can cast or activate.`,spellings:[`priority`]},{category:`Core ideas`,detail:`After everybody has passed, the top item of the stack does what it says. If every one of its targets has become illegal by then, it does nothing at all.`,name:`Resolve`,search:`resolve
resolves
resolved`,short:`A spell or ability takes effect.`,spellings:[`resolves`,`resolved`,`resolve`]},{category:`Core ideas`,detail:`A card only targets if it uses the word target. You choose as you cast it, not when it resolves. "Destroy target creature" can be stopped by hexproof. "Destroy all creatures" and "choose a creature" do not target, so hexproof does not help.`,name:`Target`,search:`target
targets
targeted`,short:`A specific thing chosen when the spell or ability is put on the stack.`,spellings:[`targeted`,`targets`,`target`]},{category:`Core ideas`,detail:`Usually you control your own cards, but some effects let you take control of another player's. "You control" on a card always means the person using that card right now.`,name:`Controller`,search:`controller
control
controls`,short:`The player who currently has the use of a permanent or spell.`,spellings:[`controller`,`controls`,`control`]},{category:`Core ideas`,detail:`Whoever controls a card, it always goes to its owner's hand, graveyard, library or exile when it leaves the battlefield.`,name:`Owner`,search:`owner
owner's
owners`,short:`The player who started the game with the card in their deck.`,spellings:[`owner's`,`owners`,`owner`]},{category:`Core ideas`,detail:`It has to be under your control since your turn began. It can still block, and it can still use abilities that do not have {T} in the cost. Only creatures are affected, so an artifact that is not a creature can tap right away. Haste ignores this rule.`,name:`Summoning sickness`,search:`summoning sickness
summoning sick`,short:`A creature cannot attack or use {T} abilities on the turn it arrives.`,spellings:[`summoning sickness`,`summoning sick`]},{category:`Core ideas`,detail:`The {T} symbol in a cost means tap this card. A tapped card cannot be tapped again to pay a cost, and a tapped creature cannot block. Your cards untap at the start of your turn.`,name:`Tap`,search:`tap
tapped
taps
{t}
turn sideways`,short:`Turn a card sideways to show it has been used.`,spellings:[`tapped`,`taps`,`tap`]},{category:`Core ideas`,detail:`All your permanents untap at the start of your turn, before you draw. The {Q} symbol, seen on a few cards, means untap this as a cost.`,name:`Untap`,search:`untap
untapped
untaps
{q}`,short:`Turn a card upright so it can be used again.`,spellings:[`untapped`,`untaps`,`untap`]},{category:`Core ideas`,detail:`{2}{U}{U} has a mana value of 4. Colors do not matter. X counts as 0 unless the spell is on the stack, where it is the number you chose. Lands have a mana value of 0. Older cards call this converted mana cost.`,name:`Mana value`,search:`mana value
converted mana cost
cmc`,short:`The total amount of mana in a card's cost.`,spellings:[`converted mana cost`,`mana value`]},{category:`Core ideas`,detail:`A 3/2 deals 3 damage in combat and dies when 2 damage has been dealt to it in one turn. Damage wears off at the end of the turn. If toughness ever drops to 0, the creature goes to the graveyard even if it is indestructible.`,name:`Power and toughness`,search:`power and toughness
power
toughness
p/t`,short:`The two numbers on a creature. Power is damage dealt, toughness is damage it can take.`,spellings:[`power and toughness`,`toughness`,`power`]},{category:`Core ideas`,detail:`Damage to a player lowers their life total. Damage to a creature stays marked until the turn ends. Damage to a planeswalker removes that much loyalty. "Lose life" is not damage, so effects that prevent damage do not stop it.`,name:`Damage`,search:`damage
damaged`,short:`What creatures and many spells deal. It reduces life or can destroy a creature.`,spellings:[`damaged`,`damage`]},{category:`Core ideas`,detail:`A creature that deals damage through an ability is not dealing combat damage, even while it is attacking. This matters for cards that say "whenever this deals combat damage to a player".`,name:`Combat damage`,search:`combat damage`,short:`Damage dealt by attacking and blocking creatures in the combat damage step.`,spellings:[`combat damage`]},{category:`Core ideas`,detail:`Shuffle your hand away and draw seven again. When you keep, put one card on the bottom of your library for each mulligan you took. In games with three or more players, including Commander, the first mulligan is free. Two or three lands plus something to do early is usually a hand worth keeping.`,name:`Mulligan`,search:`mulligan
mulligans`,short:`Swap a bad opening hand for a new one.`,spellings:[`mulligans`,`mulligan`]},{category:`Core ideas`,detail:`If you control two with the same name, you choose one to keep and the other goes to the graveyard. Other players may have their own copy.`,name:`Legend rule`,search:`legend rule
legendary
legend`,short:`You can only have one legendary permanent with the same name.`,spellings:[`legend rule`,`legendary`]},{category:`Core ideas`,detail:`The game keeps checking for a player at 0 life, a player who tried to draw from an empty library, a player with 10 poison counters, a creature with lethal damage or 0 toughness, a planeswalker at 0 loyalty, and duplicate legends. These happen at once and nobody can respond in between.`,name:`State-based actions`,search:`state-based actions
sba
lethal damage`,short:`The automatic clean-up the game does all the time.`,spellings:[`state-based actions`]},{category:`Core ideas`,detail:`A copy has everything printed on the original, but not its counters, damage, or temporary changes. Copying a spell on the stack does not count as casting it.`,name:`Copy`,search:`copy
copies
copied`,short:`A duplicate of a spell or permanent.`,spellings:[`copies`,`copied`,`copy`]},{category:`Core ideas`,detail:`Tokens act like the real thing: creature tokens attack, block and die. If a token leaves the battlefield it is gone for good, though it still counts as having died.`,name:`Token`,search:`token
tokens`,short:`A permanent made by an effect, with no card of its own.`,spellings:[`tokens`,`token`]},{category:`Core ideas`,detail:`A +1/+1 counter makes a creature permanently bigger while it stays in play. Counters vanish if the card leaves the battlefield. Not to be confused with countering a spell. A +1/+1 counter and a -1/-1 counter on the same creature cancel out.`,name:`Counter (marker)`,search:`counter (marker)
counters
+1/+1 counter
+1/+1 counters
-1/-1 counter
-1/-1 counters`,short:`A marker placed on a card or player.`,spellings:[`+1/+1 counters`,`-1/-1 counters`,`+1/+1 counter`,`-1/-1 counter`,`counters`,`counter`]},{category:`Core ideas`,detail:`It lasts through combat and the end step. Damage on creatures wears off at the same moment.`,name:`Until end of turn`,search:`until end of turn`,short:`The effect wears off in the cleanup step, at the very end of this turn.`,spellings:[`until end of turn`]},{category:`Core ideas`,detail:`"If you would draw a card, draw two instead" swaps one event for another. It does not use the stack and nobody can respond to the swap itself.`,name:`Replacement effect`,search:`replacement effect
instead
would`,short:`Changes what happens before it happens. Look for the word instead.`,spellings:[`replacement effect`,`instead`]},{category:`Core ideas`,detail:`You start at 20 life in most formats and at 40 in Commander. You may pay life as a cost only if you have that much.`,name:`Life`,search:`life
life total
gain life
lose life
life points`,short:`Your health. At 0 or less you lose.`,spellings:[`life total`,`gain life`,`lose life`,`life`]},{category:`Core ideas`,detail:`If one of your cards deals with two of theirs, or draws you two more, you are ahead on cards. Over a long game the player with more options usually wins.`,name:`Card advantage`,search:`card advantage
value`,short:`Getting more cards out of the game than your opponents do.`,spellings:[`card advantage`]},{category:`Mana and lands`,detail:`You mostly get it by tapping lands. It comes in five colors plus colorless. Unspent mana disappears at the end of each step and phase, so tap lands only when you are ready to spend.`,name:`Mana`,search:`mana`,short:`The energy you spend to cast spells and use abilities.`,spellings:[`mana`]},{category:`Mana and lands`,detail:`You play a land from your hand during your own main phase when nothing is waiting on the stack. It costs nothing, it is not a spell and it cannot be countered. An effect that puts a land onto the battlefield does not use up your one land for the turn.`,name:`Land`,search:`land
lands
play a land`,short:`Your main source of mana. You may play one each turn.`,spellings:[`lands`,`land`]},{category:`Mana and lands`,detail:`Plains makes white, Island blue, Swamp black, Mountain red and Forest green. Wastes makes colorless. You may put any number of basics in a deck, even in formats that otherwise allow one copy of each card.`,name:`Basic land`,search:`basic land
basic lands
plains
island
swamp
mountain
forest`,short:`Plains, Island, Swamp, Mountain and Forest, one for each color.`,spellings:[`basic lands`,`basic land`,`mountain`,`plains`,`island`,`forest`,`swamp`]},{category:`Mana and lands`,detail:`Sol Ring makes two of it. It can pay for generic costs like {2}, but never for a colored symbol. A cost that shows {C} must be paid with colorless mana specifically.`,name:`Colorless mana`,search:`colorless mana
{c}`,short:`Mana with no color, shown as {C}.`,spellings:[`colorless mana`]},{category:`Mana and lands`,detail:`{3} means three mana of any kind, colored or colorless. In {2}{G} you need one green, and the other two can be anything.`,name:`Generic mana`,search:`generic mana
{1}
{2}`,short:`A number in a cost. Pay it with any mana at all.`,spellings:[`generic mana`]},{category:`Mana and lands`,detail:`{W/U} can be paid with one white or one blue. In Commander the card still counts as both colors, so it only fits a deck whose commander has both.`,name:`Hybrid mana`,search:`hybrid mana
{w/u}`,short:`A two-color symbol. Pay it with either color.`,spellings:[`hybrid mana`]},{category:`Mana and lands`,detail:`It lets you cast a card early, or without its color, in return for life. It still counts toward the card's color identity.`,name:`Phyrexian mana`,search:`phyrexian mana
{w/p}`,short:`A symbol you can pay with that color of mana or with 2 life.`,spellings:[`phyrexian mana`]},{category:`Mana and lands`,detail:`Snow lands work like normal lands but also count as snow. Any color will do as long as a snow permanent made it.`,name:`Snow mana`,search:`snow mana
snow
{s}`,short:`Mana that came from a snow permanent, shown as {S}.`,spellings:[`snow mana`,`snow`]},{category:`Mana and lands`,detail:`Decide what X is, then pay that much. If you cast the card without paying its mana cost, X is 0.`,name:`X cost`,search:`x cost
{x}`,short:`You choose the number as you cast the spell.`,spellings:[`x cost`]},{category:`Mana and lands`,detail:`Tapping a land for mana is the usual one. It does not use the stack. An ability that targets is not a mana ability. Since August 2026, neither is one you activate that moves cards to or from a library, even if it makes mana.`,name:`Mana ability`,search:`mana ability
mana abilities`,short:`An ability that makes mana. It happens right away and nobody can respond.`,spellings:[`mana abilities`,`mana ability`]},{category:`Mana and lands`,detail:`Your deck may only contain cards whose color identity fits inside your commander's. A card with {G} anywhere in its text cannot go into a deck with a blue and white commander. Reminder text in brackets does not count.`,name:`Color identity`,search:`color identity`,short:`Every color that appears in a card's costs and rules text. Used in Commander.`,spellings:[`color identity`]},{category:`Mana and lands`,detail:`Cards with two or more colors are multicolored. Most artifacts and lands are colorless. Colorless is not a color.`,name:`Color`,search:`color
colors
monocolored
multicolored`,short:`White, blue, black, red and green. A card's color comes from its mana cost.`,spellings:[`multicolored`,`monocolored`,`colors`,`color`]},{category:`Mana and lands`,detail:`{1}{G}{G} adds two to your devotion to green. Only permanents on the battlefield count.`,name:`Devotion`,search:`devotion`,short:`How many mana symbols of one color are in the costs of your permanents.`,spellings:[`devotion`]},{category:`Mana and lands`,detail:`Common on lands that make more than one color. They are best played on a turn when you do not need all your mana.`,name:`Enters tapped`,search:`enters tapped
enters tapped`,short:`It arrives turned sideways, so you cannot use it this turn.`,spellings:[`enters tapped`,`enters tapped`]},{category:`Mana and lands`,detail:`Table talk rather than a rules word. Sol Ring, creatures that tap for mana and spells that fetch extra lands are all ramp.`,name:`Ramp`,search:`ramp
mana acceleration`,short:`Getting more mana than one land a turn would give.`,spellings:[`ramp`]},{category:`Mana and lands`,detail:`Sol Ring and Arcane Signet are the best known. A creature that does the same is often called a mana dork.`,name:`Mana rock`,search:`mana rock
rock`,short:`A player's word for an artifact that makes mana.`,spellings:[`mana rock`]},{category:`Card types`,detail:`It has power and toughness in the bottom corner. You may cast one in your own main phase. It cannot attack on the turn it arrives unless it has haste, but it can block right away.`,name:`Creature`,search:`creature
creatures`,short:`Fights for you. Attacks other players and blocks for you.`,spellings:[`creatures`,`creature`]},{category:`Card types`,detail:`Use it on your turn, on another player's turn, during combat, or in response to another spell. It goes to the graveyard afterwards.`,name:`Instant`,search:`instant
instants`,short:`A one-time effect you can cast at any time you have priority.`,spellings:[`instants`,`instant`]},{category:`Card types`,detail:`You can cast it only when it is your turn, you are in a main phase, and nothing is waiting on the stack. It goes to the graveyard afterwards.`,name:`Sorcery`,search:`sorcery
sorceries`,short:`A one-time effect for your own main phase only.`,spellings:[`sorceries`,`sorcery`]},{category:`Card types`,detail:`Many artifacts tap for mana or have an ability you pay for. An artifact that is not a creature can be tapped on the turn it arrives.`,name:`Artifact`,search:`artifact
artifacts`,short:`An object, often colorless, that stays in play.`,spellings:[`artifacts`,`artifact`]},{category:`Card types`,detail:`Most do something all the time or whenever a certain thing happens. Few cards can remove them, which makes them sturdy.`,name:`Enchantment`,search:`enchantment
enchantments`,short:`A lasting magical effect that stays in play.`,spellings:[`enchantments`,`enchantment`]},{category:`Card types`,detail:`It arrives with the loyalty printed in the corner. On your turn, in a main phase, you may use one of its abilities by adding or removing that much loyalty. Players can attack it, and it leaves play at 0 loyalty.`,name:`Planeswalker`,search:`planeswalker
planeswalkers`,short:`An ally with loyalty. Use one of its abilities each turn.`,spellings:[`planeswalkers`,`planeswalker`]},{category:`Card types`,detail:`It has a number called defense. For a Siege, you choose an opponent to protect it, and anyone but that player may attack it. When its last defense counter is gone, you exile it and may cast the back side for free.`,name:`Battle`,search:`battle
battles
siege
sieges`,short:`A permanent you attack to unlock its other side.`,spellings:[`battles`,`battle`,`sieges`,`siege`]},{category:`Card types`,detail:`A Kindred Instant with the type Goblin counts as a Goblin card for anything that cares about Goblins. Older cards say Tribal.`,name:`Kindred`,search:`kindred
tribal`,short:`A card that is not a creature but still has a creature type.`,spellings:[`kindred`,`tribal`]},{category:`Card types`,detail:`It targets the thing it will enchant as you cast it. If that thing leaves the battlefield, the Aura goes to the graveyard.`,name:`Aura`,search:`aura
auras`,short:`An enchantment you attach to something.`,spellings:[`auras`,`aura`]},{category:`Card types`,detail:`Pay the equip cost to attach it to a creature you control. If that creature dies, the Equipment stays in play and another creature can pick it up.`,name:`Equipment`,search:`equipment`,short:`An artifact your creatures can carry.`,spellings:[`equipment`]},{category:`Card types`,detail:`It cannot attack or block on its own. Tap creatures with enough total power to turn it into a creature until end of turn. A Vehicle that arrived this turn cannot attack yet, just like a creature.`,name:`Vehicle`,search:`vehicle
vehicles`,short:`An artifact that becomes a creature when your creatures crew it.`,spellings:[`vehicles`,`vehicle`]},{category:`Card types`,detail:`Tap your creatures to add charge counters. At the printed number of counters it gains its abilities, and most become creatures that can attack.`,name:`Spacecraft`,search:`spacecraft`,short:`An artifact that you charge up with your creatures using station.`,spellings:[`spacecraft`]},{category:`Card types`,detail:`It gets a lore counter when it arrives and one more after each of your draw steps. Each new number sets off that chapter. After the last chapter it goes to the graveyard.`,name:`Saga`,search:`saga
sagas
chapter
lore counter
lore counters`,short:`An enchantment that tells a story, one chapter a turn.`,spellings:[`lore counters`,`lore counter`,`chapter`,`sagas`,`saga`]},{category:`Card types`,detail:`Start at level 1. Pay the cost for the next level at sorcery speed to gain its ability. You keep the earlier ones.`,name:`Class`,search:`class`,short:`An enchantment you level up by paying mana.`,spellings:[`class`]},{category:`Card types`,detail:`You cast one half and that door is unlocked. Later you may pay the cost of the other door at sorcery speed to unlock it as well.`,name:`Room`,search:`room
rooms`,short:`An enchantment with two halves, each a door you can unlock.`,spellings:[`rooms`,`room`]},{category:`Card types`,detail:`You have the first ability right away. At your end step, if the condition is true, the Case is solved and the last ability turns on.`,name:`Case`,search:`case`,short:`An enchantment with a goal. Meet it and the Case is solved.`,spellings:[`case`]},{category:`Card types`,detail:`See the legend rule. Legendary creatures can be your commander.`,name:`Legendary permanent`,search:`legendary permanent
legendary creature`,short:`A unique character or object. You may only have one of each name.`,spellings:[`legendary permanent`]},{category:`Card types`,detail:`It has no rules of its own. Some cards count or need snow permanents.`,name:`Snow permanent`,search:`snow permanent
snow land`,short:`A permanent with the word snow in its type.`,spellings:[`snow permanent`]},{category:`Card types`,detail:`A shorthand used on cards that reward any of the three.`,name:`Historic`,search:`historic`,short:`Artifacts, legendary cards and Sagas.`,spellings:[`historic`]},{category:`Card types`,detail:`A subtype does nothing by itself, but many cards reward a certain type, like "other Elves you control get +1/+1".`,name:`Subtype`,search:`subtype
creature type
creature types
tribe`,short:`The words after the dash on the type line, such as Elf or Wizard.`,spellings:[`creature types`,`creature type`,`subtype`]},{category:`Places a card can be`,detail:`Creatures, lands, artifacts, enchantments, planeswalkers and battles stay here until something removes them.`,name:`Battlefield`,search:`battlefield
in play`,short:`Where your permanents are.`,spellings:[`battlefield`]},{category:`Places a card can be`,detail:`If you have to draw from an empty library, you lose the game. You may not look through it unless a card says so.`,name:`Library`,search:`library
libraries
deck`,short:`Your draw pile, face down.`,spellings:[`libraries`,`library`]},{category:`Places a card can be`,detail:`Destroyed creatures, used instants and sorceries, and discarded cards go here. Many cards can use or return cards from the graveyard, so it is worth reading.`,name:`Graveyard`,search:`graveyard
graveyards
discard pile`,short:`Your discard pile, face up.`,spellings:[`graveyards`,`graveyard`]},{category:`Places a card can be`,detail:`An exiled card is gone unless the card that exiled it says otherwise. Exile is not dying and it ignores indestructible.`,name:`Exile`,search:`exile
exiled
exiles
exiling`,short:`Set aside, outside of the graveyard. Hard to get back.`,spellings:[`exiling`,`exiled`,`exiles`,`exile`]},{category:`Places a card can be`,detail:`At the end of your own turn you discard down to seven. There is no limit during the rest of the game.`,name:`Hand`,search:`hand
maximum hand size`,short:`The cards only you can see.`,spellings:[`hand`]},{category:`Places a card can be`,detail:`You may cast your commander from here. If it would go to your graveyard, exile, hand or library, you may put it back here instead.`,name:`Command zone`,search:`command zone`,short:`Where your commander waits in a Commander game.`,spellings:[`command zone`]},{category:`Steps of a turn`,detail:`Abilities that say "at the beginning of your upkeep" happen here. Players may cast instants.`,name:`Upkeep`,search:`upkeep
upkeep step`,short:`The moment after you untap and before you draw.`,spellings:[`upkeep step`,`upkeep`]},{category:`Steps of a turn`,detail:`In a two-player game, whoever goes first skips their first draw. In a game with three or more players, everyone draws.`,name:`Draw step`,search:`draw step`,short:`You draw one card.`,spellings:[`draw step`]},{category:`Steps of a turn`,detail:`You get two, one before combat and one after. Cards that are not instants are normally cast here. Unless a card helps in the fight, casting it after combat keeps your opponents guessing.`,name:`Main phase`,search:`main phase
main phases
precombat main phase
postcombat main phase`,short:`When you play a land and cast most of your cards.`,spellings:[`postcombat main phase`,`precombat main phase`,`main phases`,`main phase`]},{category:`Steps of a turn`,detail:`Abilities that say "at the beginning of the end step" happen here. A favorite moment to use instants, right before your own turn starts.`,name:`End step`,search:`end step`,short:`The last chance to act before the turn finishes.`,spellings:[`end step`]},{category:`Steps of a turn`,detail:`Players normally cannot act here.`,name:`Cleanup step`,search:`cleanup step`,short:`Discard to seven cards, then damage and "this turn" effects wear off.`,spellings:[`cleanup step`]},{category:`Steps of a turn`,detail:`Attacking creatures tap, unless they have vigilance. All attackers are chosen at the same time. In a game with several opponents, each creature can attack a different one.`,name:`Attack`,search:`attack
attacks
attacking
attacker
attackers`,short:`Send creatures at a player, planeswalker or battle.`,spellings:[`attacking`,`attackers`,`attacker`,`attacks`,`attack`]},{category:`Steps of a turn`,detail:`Blocking does not tap your creature. Several creatures may block one attacker, but each creature normally blocks only one. A blocked attacker deals no damage to the player unless it has trample, even if the blocker is gone.`,name:`Block`,search:`block
blocks
blocking
blocked
blocker
blockers`,short:`Use an untapped creature to stop an attacker.`,spellings:[`blocking`,`blockers`,`blocked`,`blocker`,`blocks`,`block`]},{category:`Everyday abilities`,detail:`Even a 1/1 with deathtouch can trade with a giant. Together with trample, it only needs to assign 1 damage to each blocker and the rest goes through.`,name:`Deathtouch`,search:`deathtouch`,short:`Any damage this deals to a creature is enough to destroy it.`,spellings:[`deathtouch`]},{category:`Everyday abilities`,detail:`It is there to block. Some decks have ways to let defenders attack or to use their toughness.`,name:`Defender`,search:`defender`,short:`This creature cannot attack.`,spellings:[`defender`]},{category:`Everyday abilities`,detail:`It strikes with the first strikers and again in the regular round. Making it bigger is twice as good.`,name:`Double strike`,search:`double strike`,short:`Deals combat damage twice: once early and once at the normal time.`,spellings:[`double strike`]},{category:`Everyday abilities`,detail:`"Enchant creature" means you target a creature as you cast the Aura. The Aura falls off if its target stops being legal.`,name:`Enchant`,search:`enchant
enchanted`,short:`What an Aura may be attached to.`,spellings:[`enchanted`,`enchant`]},{category:`Everyday abilities`,detail:`Only at sorcery speed: your main phase with an empty stack. You can move it to another creature by paying again.`,name:`Equip`,search:`equip
equipped`,short:`Pay this cost to attach the Equipment to a creature you control.`,spellings:[`equipped`,`equip`]},{category:`Everyday abilities`,detail:`If it kills the other creature first, that creature never gets to hit back.`,name:`First strike`,search:`first strike`,short:`Deals combat damage before creatures without it.`,spellings:[`first strike`]},{category:`Everyday abilities`,detail:`Cast a creature after attackers are declared to block with it, or at the end of the turn before yours so it is ready to attack.`,name:`Flash`,search:`flash`,short:`You may cast this at any time you could cast an instant.`,spellings:[`flash`]},{category:`Everyday abilities`,detail:`One of the best ways to get damage through. A creature with flying can still block creatures on the ground.`,name:`Flying`,search:`flying`,short:`Can only be blocked by creatures with flying or reach.`,spellings:[`flying`]},{category:`Everyday abilities`,detail:`It ignores summoning sickness.`,name:`Haste`,search:`haste`,short:`Can attack and use {T} abilities on the turn it arrives.`,spellings:[`haste`]},{category:`Everyday abilities`,detail:`You can still target it yourself. It does not protect from effects that do not target, such as "destroy all creatures" or making you sacrifice it. "Hexproof from black" stops only that color.`,name:`Hexproof`,search:`hexproof`,short:`Your opponents cannot target it.`,spellings:[`hexproof`]},{category:`Everyday abilities`,detail:`It still goes away if it is exiled, sacrificed, returned to hand, or has 0 toughness.`,name:`Indestructible`,search:`indestructible`,short:`Cannot be destroyed by damage or by "destroy" effects.`,spellings:[`indestructible`]},{category:`Everyday abilities`,detail:`It works on any damage from that creature, in combat or not, whether you are attacking or blocking.`,name:`Lifelink`,search:`lifelink`,short:`Damage it deals also gains you that much life.`,spellings:[`lifelink`]},{category:`Everyday abilities`,detail:`Good against an opponent with few creatures, because one blocker is not enough.`,name:`Menace`,search:`menace`,short:`Can only be blocked by two or more creatures.`,spellings:[`menace`]},{category:`Everyday abilities`,detail:`Protection from red means it cannot be damaged, enchanted, equipped, blocked or targeted by anything red. Effects that do none of those, like "destroy all creatures", still work.`,name:`Protection`,search:`protection
protection from`,short:`A shield against one quality, such as a color.`,spellings:[`protection from`,`protection`]},{category:`Everyday abilities`,detail:`Cast instants during combat to surprise a blocker.`,name:`Prowess`,search:`prowess`,short:`Gets +1/+1 until end of turn whenever you cast a noncreature spell.`,spellings:[`prowess`]},{category:`Everyday abilities`,detail:`It can still be blocked as normal when it attacks.`,name:`Reach`,search:`reach`,short:`Can block creatures with flying.`,spellings:[`reach`]},{category:`Everyday abilities`,detail:`Give each blocker enough damage to destroy it, and the rest hits the player or planeswalker. A 6/6 with trample blocked by a 2/2 deals 4 to the player.`,name:`Trample`,search:`trample
tramples`,short:`Extra combat damage carries over to the player being attacked.`,spellings:[`tramples`,`trample`]},{category:`Everyday abilities`,detail:`It can attack on your turn and still block on the next player's turn.`,name:`Vigilance`,search:`vigilance`,short:`Attacking does not tap it.`,spellings:[`vigilance`]},{category:`Everyday abilities`,detail:`When an opponent targets it, the ward ability goes on the stack and they choose whether to pay. You can always target it for free.`,name:`Ward`,search:`ward`,short:`Opponents must pay extra to target it, or their spell is countered.`,spellings:[`ward`]},{category:`Everyday abilities`,detail:`It lasts until end of turn. You can crew at any time, for example to block. Creatures that arrived this turn may crew, because crew is not a {T} ability.`,name:`Crew`,search:`crew
crews
crewed`,short:`Tap creatures with this much total power to turn a Vehicle into a creature.`,spellings:[`crewed`,`crews`,`crew`]},{category:`Everyday abilities`,detail:`It means a card is never useless in your hand. You may do it at any time you could cast an instant. It is an ability, so spells that counter spells cannot stop it.`,name:`Cycling`,search:`cycling
cycle
cycles
cycled`,short:`Pay the cost and discard this card to draw a card.`,spellings:[`cycling`,`cycles`,`cycled`,`cycle`]},{category:`Everyday abilities`,detail:`It works like cycling, but instead of drawing you search your library for the named kind of card. A good card to keep with a hand that is short on lands.`,name:`Landcycling`,search:`landcycling
plainscycling
islandcycling
swampcycling
mountaincycling
forestcycling
basic landcycling
typecycling
wizardcycling
slivercycling`,short:`Pay and discard this card to find a land of that kind.`,spellings:[`basic landcycling`,`mountaincycling`,`plainscycling`,`islandcycling`,`forestcycling`,`wizardcycling`,`slivercycling`,`swampcycling`,`landcycling`,`typecycling`]},{category:`Everyday abilities`,detail:`It is optional. Cast it cheap early or pay more late in the game. Pay the kicker at the same time as the normal cost.`,name:`Kicker`,search:`kicker
kicked`,short:`Pay extra as you cast the spell for a bigger effect.`,spellings:[`kicker`,`kicked`]},{category:`Everyday abilities`,detail:`It is exiled afterwards. An instant with flashback can still be cast at any time; a sorcery still needs your main phase.`,name:`Flashback`,search:`flashback`,short:`Cast it a second time from your graveyard for this cost.`,spellings:[`flashback`]},{category:`Things cards tell you to do`,detail:`You can only sacrifice what you control. It is not destroying, so indestructible does not stop it. When it is a cost, nobody can respond by saving or removing the thing first.`,name:`Sacrifice`,search:`sacrifice
sacrifices
sacrificed
sacrificing`,short:`Put your own permanent into your graveyard.`,spellings:[`sacrificing`,`sacrifices`,`sacrificed`,`sacrifice`]},{category:`Things cards tell you to do`,detail:`Indestructible permanents ignore it. A creature with a regeneration shield or a shield counter can survive it.`,name:`Destroy`,search:`destroy
destroys
destroyed`,short:`Put a permanent into its owner's graveyard.`,spellings:[`destroyed`,`destroys`,`destroy`]},{category:`Things cards tell you to do`,detail:`You choose which card, unless the effect says at random or lets somebody else choose.`,name:`Discard`,search:`discard
discards
discarded`,short:`Put a card from your hand into your graveyard.`,spellings:[`discarded`,`discards`,`discard`]},{category:`Things cards tell you to do`,detail:`If you must draw and your library is empty, you lose. An effect that puts a card into your hand without the word draw does not count as drawing.`,name:`Draw`,search:`draw
draws
draw a card`,short:`Take the top card of your library into your hand.`,spellings:[`draws`,`draw`]},{category:`Things cards tell you to do`,detail:`The spell goes to the graveyard and has no effect. The caster still spent the mana. It must be done while the spell is on the stack.`,name:`Counter (a spell)`,search:`counter (a spell)
counter target
countered
counter it
counterspell`,short:`Stop a spell so that it never happens.`,spellings:[`counter target`,`counter it`,`countered`,`counter`]},{category:`Things cards tell you to do`,detail:`Shuffle afterwards. If you are told to find a card of a certain kind, you may say that you did not find one.`,name:`Search`,search:`search
search your library
searches
tutor`,short:`Look through your library for a card.`,spellings:[`search your library`,`searches`,`search`]},{category:`Things cards tell you to do`,detail:`Any knowledge of the top cards from scry or similar effects is lost.`,name:`Shuffle`,search:`shuffle
shuffles
shuffled`,short:`Mix your library into a random order.`,spellings:[`shuffles`,`shuffled`,`shuffle`]},{category:`Things cards tell you to do`,detail:`Scry 2 means look at two. Keep what you want on top in any order, and send the rest to the bottom. Need lands? Put spells on the bottom.`,name:`Scry`,search:`scry`,short:`Look at the top cards of your library and put any of them on the bottom.`,spellings:[`scry`]},{category:`Things cards tell you to do`,detail:`Like scry, but unwanted cards go to the graveyard, which some decks want to fill.`,name:`Surveil`,search:`surveil`,short:`Look at the top cards of your library and put any of them into your graveyard.`,spellings:[`surveil`]},{category:`Things cards tell you to do`,detail:`Milling yourself fills your graveyard for later use. A player loses only when they have to draw from an empty library.`,name:`Mill`,search:`mill
mills
milled`,short:`Put cards from the top of a library into the graveyard.`,spellings:[`milled`,`mills`,`mill`]},{category:`Things cards tell you to do`,detail:`It is not combat, so first strike and similar abilities do nothing. Deathtouch and lifelink still work.`,name:`Fight`,search:`fight
fights`,short:`Two creatures deal damage equal to their power to each other.`,spellings:[`fights`,`fight`]},{category:`Things cards tell you to do`,detail:`See token.`,name:`Create`,search:`create
creates`,short:`Put a token onto the battlefield.`,spellings:[`creates`,`create`]},{category:`Things cards tell you to do`,detail:`It does not matter whether it was destroyed, sacrificed, or ran out of toughness. Being exiled or returned to hand is not dying.`,name:`Dies`,search:`dies
die
died`,short:`A creature goes from the battlefield to the graveyard.`,spellings:[`dies`,`died`,`die`]},{category:`Things cards tell you to do`,detail:`It counts whether it was cast or put there by an effect. Older cards say "enters the battlefield".`,name:`Enters`,search:`enters
enters the battlefield
etb`,short:`A permanent arrives on the battlefield.`,spellings:[`enters the battlefield`,`enters`]},{category:`Things cards tell you to do`,detail:`An Equipment can only be attached to a creature.`,name:`Attach`,search:`attach
attached
unattach`,short:`Put an Aura or Equipment on something.`,spellings:[`attached`,`unattach`,`attach`]},{category:`Things cards tell you to do`,detail:``,name:`Reveal`,search:`reveal
reveals
revealed`,short:`Show the card to everyone.`,spellings:[`revealed`,`reveals`,`reveal`]},{category:`Things cards tell you to do`,detail:`It stays the same permanent, so counters, damage and attached cards stay on it. It is not summoning sick again.`,name:`Transform`,search:`transform
transforms
transformed
convert
converted`,short:`Turn a double-faced card over to its other side.`,spellings:[`transformed`,`transforms`,`transform`,`converted`,`convert`]},{category:`Things cards tell you to do`,detail:`Until your next turn it must attack each combat if it can, and it must attack a player other than you if it can.`,name:`Goad`,search:`goad
goaded
goads`,short:`Force a creature to attack somebody other than you.`,spellings:[`goaded`,`goads`,`goad`]},{category:`Things cards tell you to do`,detail:`Choose any number of permanents and players that have counters. It works with +1/+1 counters, loyalty, poison, charge counters and more.`,name:`Proliferate`,search:`proliferate`,short:`Add one more of each kind of counter already on things you choose.`,spellings:[`proliferate`]},{category:`Things cards tell you to do`,detail:`A Clue is an artifact you can sacrifice for {2} to draw a card.`,name:`Investigate`,search:`investigate`,short:`Create a Clue token.`,spellings:[`investigate`]},{category:`Things cards tell you to do`,detail:`Reveal the top card. If it is a land, put it into your hand. If not, put a +1/+1 counter on the creature, then leave the card on top or put it into your graveyard.`,name:`Explore`,search:`explore
explores
explored`,short:`Look at your top card: a land goes to your hand, otherwise the creature grows.`,spellings:[`explores`,`explored`,`explore`]},{category:`Things cards tell you to do`,detail:`If you discard a nonland card, put a +1/+1 counter on the conniving creature.`,name:`Connive`,search:`connive
connives`,short:`Draw a card, then discard a card. If it was not a land, the creature grows.`,spellings:[`connives`,`connive`]},{category:`Things cards tell you to do`,detail:`If you have no Army, create a 0/0 Army token first. Then put that many +1/+1 counters on an Army you control.`,name:`Amass`,search:`amass`,short:`Build one Army token, or make your Army bigger.`,spellings:[`amass`]},{category:`Things cards tell you to do`,detail:``,name:`Adapt`,search:`adapt`,short:`Pay to add +1/+1 counters, but only if the creature has none.`,spellings:[`adapt`]},{category:`Things cards tell you to do`,detail:`Once the creature is monstrous it stays that way, so it only works once.`,name:`Monstrosity`,search:`monstrosity
monstrous
becomes monstrous`,short:`A one-time upgrade that adds +1/+1 counters.`,spellings:[`becomes monstrous`,`monstrosity`,`monstrous`]},{category:`Things cards tell you to do`,detail:`Choose your best token to copy.`,name:`Populate`,search:`populate`,short:`Create a copy of a creature token you control.`,spellings:[`populate`]},{category:`Things cards tell you to do`,detail:`If it is really a creature card, you may turn it face up for its mana cost at any time. Manifest dread lets you choose from your top two cards. Cloak is the same but the 2/2 has ward {2}.`,name:`Manifest`,search:`manifest
manifest dread
cloak`,short:`Put a card onto the battlefield face down as a 2/2 creature.`,spellings:[`manifest dread`,`manifest`,`cloak`]},{category:`Things cards tell you to do`,detail:`Choose a dungeon card and start at the top. Each room has an effect. The initiative works the same way and passes to whoever damages you in combat.`,name:`Venture into the dungeon`,search:`venture into the dungeon
dungeon
dungeons
initiative`,short:`Move one room deeper into a dungeon.`,spellings:[`venture into the dungeon`,`initiative`,`dungeons`,`dungeon`]},{category:`Things cards tell you to do`,detail:`The first time, your Ring-bearer becomes legendary and cannot be blocked by creatures with greater power. The next three times add more abilities.`,name:`The Ring tempts you`,search:`the ring tempts you
ring-bearer
ring tempts you`,short:`Choose a creature to carry the Ring, which gets stronger each time.`,spellings:[`the ring tempts you`,`ring tempts you`,`ring-bearer`]},{category:`Things cards tell you to do`,detail:`In a casual game Lessons come from the cards you own outside the game.`,name:`Learn`,search:`learn`,short:`Fetch a Lesson card, or discard a card to draw a card.`,spellings:[`learn`]},{category:`Things cards tell you to do`,detail:`Exile cards from the top of your library until you hit a nonland card with mana value up to the number shown. Cast it free or put it into your hand. The rest go to the bottom.`,name:`Discover`,search:`discover`,short:`Dig for a spell and cast it for free or keep it.`,spellings:[`discover`]},{category:`Things cards tell you to do`,detail:`It holds +1/+1 counters, so the creature it becomes is that size.`,name:`Incubate`,search:`incubate`,short:`Create an Incubator token that you can pay {2} to turn into a creature.`,spellings:[`incubate`]},{category:`Things cards tell you to do`,detail:`It does not target.`,name:`Bolster`,search:`bolster`,short:`Put +1/+1 counters on your creature with the least toughness.`,spellings:[`bolster`]},{category:`Things cards tell you to do`,detail:``,name:`Support`,search:`support`,short:`Put a +1/+1 counter on each of up to that many target creatures.`,spellings:[`support`]},{category:`Things cards tell you to do`,detail:``,name:`Suspect`,search:`suspect
suspected`,short:`The creature has menace and cannot block.`,spellings:[`suspected`,`suspect`]},{category:`Things cards tell you to do`,detail:`You choose as it attacks, or as you use the ability.`,name:`Exert`,search:`exert
exerted`,short:`Push a creature harder. It does not untap on your next turn.`,spellings:[`exerted`,`exert`]},{category:`Things cards tell you to do`,detail:`Instead of being destroyed it becomes tapped, its damage is removed, and it leaves combat. Only until end of turn.`,name:`Regenerate`,search:`regenerate
regenerated
regeneration`,short:`Set up a shield that saves the creature the next time it would be destroyed.`,spellings:[`regeneration`,`regenerated`,`regenerate`]},{category:`Things cards tell you to do`,detail:`It keeps its counters and attachments. It has not left the battlefield, so nothing triggers.`,name:`Phase out`,search:`phase out
phases out
phased out
phasing
phases in`,short:`Treat it as though it is not there until its controller's next untap.`,spellings:[`phases out`,`phased out`,`phase out`,`phases in`,`phasing`]},{category:`Things cards tell you to do`,detail:``,name:`Roll a d20`,search:`roll a d20
dice
d20`,short:`Roll a twenty-sided die and look up the result on the card.`,spellings:[`roll a d20`]},{category:`Things cards tell you to do`,detail:``,name:`Vote`,search:`vote
votes
voting`,short:`Every player votes, starting with the one named on the card.`,spellings:[`voting`,`votes`,`vote`]},{category:`Things cards tell you to do`,detail:`Each of you then puts the card back on top or on the bottom.`,name:`Clash`,search:`clash`,short:`You and an opponent each reveal your top card. Higher mana value wins.`,spellings:[`clash`]},{category:`Things cards tell you to do`,detail:`You need both, on the battlefield, under your control and owned by you.`,name:`Meld`,search:`meld
melds`,short:`Two specific cards join into one big card.`,spellings:[`melds`,`meld`]},{category:`Things cards tell you to do`,detail:`Usually a cost, so pick a creature you can spare.`,name:`Blight`,search:`blight`,short:`Put that many -1/-1 counters on a creature you control.`,spellings:[`blight`]},{category:`Things cards tell you to do`,detail:`It is still a land and still taps for mana. If it dies or is exiled, it comes back tapped as a normal land.`,name:`Earthbend`,search:`earthbend`,short:`Turn one of your lands into a creature with haste and +1/+1 counters.`,spellings:[`earthbend`]},{category:`Things cards tell you to do`,detail:`Each one you tap pays for {1}.`,name:`Waterbend`,search:`waterbend`,short:`Tap your artifacts and creatures to help pay this cost.`,spellings:[`waterbend`]},{category:`Things cards tell you to do`,detail:``,name:`Airbend`,search:`airbend`,short:`Exile it. Its owner may cast it again for {2}.`,spellings:[`airbend`]},{category:`Things cards tell you to do`,detail:``,name:`Recruit`,search:`recruit`,short:`Draw a card, then discard a card. A nonland discard gives you a 1/1 Soldier.`,spellings:[`recruit`]},{category:`Things cards tell you to do`,detail:`If you have no Jace token, you create a blue Jace planeswalker token and then put the loyalty counters on it.`,name:`Empower Jace`,search:`empower jace`,short:`Add loyalty to your Jace token, or create one first.`,spellings:[`empower jace`]},{category:`Things cards tell you to do`,detail:`You choose each time.`,name:`Endure`,search:`endure
endures`,short:`Put that many +1/+1 counters on the creature, or create a Spirit of that size.`,spellings:[`endures`,`endure`]},{category:`Things cards tell you to do`,detail:`Pay once. After that the ability marked with the infinity sign is active.`,name:`Harness`,search:`harness
harnessed`,short:`Switch on an artifact's last ability for good.`,spellings:[`harnessed`,`harness`]},{category:`Things cards tell you to do`,detail:``,name:`Collect evidence`,search:`collect evidence`,short:`Exile cards from your graveyard with at least this much total mana value.`,spellings:[`collect evidence`]},{category:`Things cards tell you to do`,detail:``,name:`Forage`,search:`forage`,short:`Exile three cards from your graveyard or sacrifice a Food.`,spellings:[`forage`]},{category:`Things cards tell you to do`,detail:``,name:`Face a villainous choice`,search:`face a villainous choice
villainous choice`,short:`The player picks one of two bad things.`,spellings:[`face a villainous choice`,`villainous choice`]},{category:`Things cards tell you to do`,detail:`You choose for each one.`,name:`Time travel`,search:`time travel`,short:`Add or remove a time counter on each of your suspended cards and permanents that have them.`,spellings:[`time travel`]},{category:`Things cards tell you to do`,detail:`Casting the copy makes it unprepared until something prepares it again.`,name:`Prepared`,search:`prepared
prepare
unprepared`,short:`While a creature is prepared you may cast a copy of the spell printed on it.`,spellings:[`unprepared`,`prepared`,`prepare`]},{category:`Things cards tell you to do`,detail:``,name:`End the turn`,search:`end the turn`,short:`Everything on the stack is exiled and the turn skips to cleanup.`,spellings:[`end the turn`]},{category:`Other ways to cast or use a card`,detail:`Cast the small spell first, then the card waits in exile and you can cast the creature later. Or simply cast the creature.`,name:`Adventure`,search:`adventure
on an adventure`,short:`A creature card with a small spell attached.`,spellings:[`on an adventure`,`adventure`]},{category:`Other ways to cast or use a card`,detail:`It only reduces the generic part of the cost.`,name:`Affinity`,search:`affinity
affinity for artifacts
affinity for`,short:`Costs {1} less for each thing of that kind you control.`,spellings:[`affinity for artifacts`,`affinity for`,`affinity`]},{category:`Other ways to cast or use a card`,detail:`Cast the first half from your hand, then the second half later from the graveyard. It is then exiled.`,name:`Aftermath`,search:`aftermath`,short:`The second half can only be cast from your graveyard.`,spellings:[`aftermath`]},{category:`Other ways to cast or use a card`,detail:``,name:`Assist`,search:`assist`,short:`Another player may help pay the generic part of the cost.`,spellings:[`assist`]},{category:`Other ways to cast or use a card`,detail:`It stays a land, so be careful: if the creature dies you lose the land.`,name:`Awaken`,search:`awaken`,short:`Pay the awaken cost to also turn one of your lands into a creature.`,spellings:[`awaken`]},{category:`Other ways to cast or use a card`,detail:``,name:`Bargain`,search:`bargain
bargained`,short:`You may sacrifice an artifact, enchantment or token as you cast it for a bonus.`,spellings:[`bargained`,`bargain`]},{category:`Other ways to cast or use a card`,detail:`Pay the listed cost. The spell is exiled afterwards.`,name:`Beam me up`,search:`beam me up`,short:`Cast it from your graveyard if you also return one of your creatures to hand.`,spellings:[`beam me up`]},{category:`Other ways to cast or use a card`,detail:`If the creature it is on leaves, the bestow card stays and becomes a creature itself.`,name:`Bestow`,search:`bestow`,short:`Cast it as an Aura on a creature instead of as a creature.`,spellings:[`bestow`]},{category:`Other ways to cast or use a card`,detail:``,name:`Blitz`,search:`blitz`,short:`Cheaper, with haste, and it draws a card when it dies. Sacrificed at end of turn.`,spellings:[`blitz`]},{category:`Other ways to cast or use a card`,detail:``,name:`Buyback`,search:`buyback`,short:`Pay extra and the spell returns to your hand instead of the graveyard.`,spellings:[`buyback`]},{category:`Other ways to cast or use a card`,detail:`Exile cards from the top until you find a nonland card that costs less, and you may cast it free. The rest go to the bottom.`,name:`Cascade`,search:`cascade`,short:`When you cast it, you also get a cheaper spell from your deck for free.`,spellings:[`cascade`]},{category:`Other ways to cast or use a card`,detail:``,name:`Casualty`,search:`casualty`,short:`Sacrifice a creature of at least this power as you cast it to copy the spell.`,spellings:[`casualty`]},{category:`Other ways to cast or use a card`,detail:``,name:`Cleave`,search:`cleave`,short:`Pay the cleave cost to ignore the words in square brackets.`,spellings:[`cleave`]},{category:`Other ways to cast or use a card`,detail:``,name:`Conspire`,search:`conspire`,short:`Tap two creatures that share a color with the spell to copy it.`,spellings:[`conspire`]},{category:`Other ways to cast or use a card`,detail:`Each creature pays for {1} or for one mana of its own color. Creatures that arrived this turn can help.`,name:`Convoke`,search:`convoke`,short:`Tap your creatures to help pay for it.`,spellings:[`convoke`]},{category:`Other ways to cast or use a card`,detail:`Only at sorcery speed.`,name:`Craft`,search:`craft`,short:`Exile this and the listed materials to bring it back as its other side.`,spellings:[`craft`]},{category:`Other ways to cast or use a card`,detail:`It gets an age counter each upkeep and you pay the cost once per counter.`,name:`Cumulative upkeep`,search:`cumulative upkeep`,short:`Pay more and more each upkeep, or sacrifice it.`,spellings:[`cumulative upkeep`]},{category:`Other ways to cast or use a card`,detail:`It avoids sorcery-speed removal, because it is never there on your opponents' turns.`,name:`Dash`,search:`dash`,short:`Cast it cheaper with haste. It returns to your hand at end of turn.`,spellings:[`dash`]},{category:`Other ways to cast or use a card`,detail:``,name:`Delve`,search:`delve`,short:`Exile cards from your graveyard to help pay. Each one pays for {1}.`,spellings:[`delve`]},{category:`Other ways to cast or use a card`,detail:``,name:`Demonstrate`,search:`demonstrate`,short:`You may copy the spell. If you do, an opponent of your choice also gets a copy.`,spellings:[`demonstrate`]},{category:`Other ways to cast or use a card`,detail:`You may turn it face up at any time by paying its disguise cost. That does not use the stack.`,name:`Disguise`,search:`disguise`,short:`Cast it face down as a 2/2 with ward {2} for {3}. Turn it up later.`,spellings:[`disguise`]},{category:`Other ways to cast or use a card`,detail:``,name:`Disturb`,search:`disturb`,short:`Cast it from your graveyard as its other side.`,spellings:[`disturb`]},{category:`Other ways to cast or use a card`,detail:``,name:`Dredge`,search:`dredge`,short:`Instead of drawing, mill that many cards and return this from your graveyard to hand.`,spellings:[`dredge`]},{category:`Other ways to cast or use a card`,detail:``,name:`Echo`,search:`echo`,short:`Pay its cost again on your next upkeep or sacrifice it.`,spellings:[`echo`]},{category:`Other ways to cast or use a card`,detail:`The token is white and a Zombie as well. Sorcery speed only.`,name:`Embalm`,search:`embalm`,short:`Exile it from your graveyard to create a token copy.`,spellings:[`embalm`]},{category:`Other ways to cast or use a card`,detail:``,name:`Emerge`,search:`emerge`,short:`Sacrifice a creature to pay less, by that creature's mana value.`,spellings:[`emerge`]},{category:`Other ways to cast or use a card`,detail:`The copies have haste and are sacrificed at the end of the turn. Sorcery speed only.`,name:`Encore`,search:`encore`,short:`Exile it from your graveyard to attack each opponent with a copy.`,spellings:[`encore`]},{category:`Other ways to cast or use a card`,detail:``,name:`Entwine`,search:`entwine`,short:`Pay extra to get both choices instead of one.`,spellings:[`entwine`]},{category:`Other ways to cast or use a card`,detail:``,name:`Escalate`,search:`escalate`,short:`Pay extra for each choice after the first.`,spellings:[`escalate`]},{category:`Other ways to cast or use a card`,detail:``,name:`Escape`,search:`escape`,short:`Cast it from your graveyard by paying the cost and exiling other cards from there.`,spellings:[`escape`]},{category:`Other ways to cast or use a card`,detail:`Sorcery speed only.`,name:`Eternalize`,search:`eternalize`,short:`Exile it from your graveyard to create a 4/4 token copy.`,spellings:[`eternalize`]},{category:`Other ways to cast or use a card`,detail:`You still get anything it does when it enters or leaves, so it works like a spell.`,name:`Evoke`,search:`evoke
evoked`,short:`Cast it for a cheaper cost. It is sacrificed when it arrives.`,spellings:[`evoked`,`evoke`]},{category:`Other ways to cast or use a card`,detail:``,name:`Exhaust`,search:`exhaust`,short:`An ability you can use only once per game for that card.`,spellings:[`exhaust`]},{category:`Other ways to cast or use a card`,detail:`Foretell it on your turn and cast it on a later turn. It splits the cost over two turns and hides the card.`,name:`Foretell`,search:`foretell
foretold`,short:`Pay {2} to set it aside face down, then cast it later for its foretell cost.`,spellings:[`foretell`,`foretold`]},{category:`Other ways to cast or use a card`,detail:``,name:`Freerunning`,search:`freerunning`,short:`A cheaper cost if you hit a player this turn with an Assassin or your commander.`,spellings:[`freerunning`]},{category:`Other ways to cast or use a card`,detail:`Pay both costs.`,name:`Fuse`,search:`fuse`,short:`You may cast both halves together from your hand.`,spellings:[`fuse`]},{category:`Other ways to cast or use a card`,detail:`You choose as you cast it. They get the gift first.`,name:`Gift`,search:`gift
gift a card
gift a tapped fish
gift a treasure
promise a gift`,short:`Promise an opponent a small present for a better effect.`,spellings:[`gift a tapped fish`,`gift a treasure`,`promise a gift`,`gift a card`,`gift`]},{category:`Other ways to cast or use a card`,detail:`The cost drops by the creature's power. The card is exiled afterwards.`,name:`Harmonize`,search:`harmonize`,short:`Cast it from your graveyard, and tap a creature to reduce the cost.`,spellings:[`harmonize`]},{category:`Other ways to cast or use a card`,detail:`It has time counters and loses one each of your end steps. When the last is gone it is a creature.`,name:`Impending`,search:`impending`,short:`Cast it cheaply now as an enchantment that becomes a creature later.`,spellings:[`impending`]},{category:`Other ways to cast or use a card`,detail:``,name:`Improvise`,search:`improvise`,short:`Tap your artifacts to help pay. Each one pays for {1}.`,spellings:[`improvise`]},{category:`Other ways to cast or use a card`,detail:`It is exiled afterwards.`,name:`Jump-start`,search:`jump-start`,short:`Cast it from your graveyard by also discarding a card.`,spellings:[`jump-start`]},{category:`Other ways to cast or use a card`,detail:`Sorcery speed only. The boxes on the card show what it becomes.`,name:`Level up`,search:`level up
leveler
level counter
level counters`,short:`Pay to add level counters. The creature gets better at certain levels.`,spellings:[`level counters`,`level counter`,`level up`,`leveler`]},{category:`Other ways to cast or use a card`,detail:`Combine it with cards that make you discard as a cost.`,name:`Madness`,search:`madness`,short:`If you discard it, you may cast it for its madness cost.`,spellings:[`madness`]},{category:`Other ways to cast or use a card`,detail:`Normal timing rules still apply.`,name:`Mayhem`,search:`mayhem`,short:`You may cast it from your graveyard this turn if you discarded it.`,spellings:[`mayhem`]},{category:`Other ways to cast or use a card`,detail:``,name:`Megamorph`,search:`megamorph`,short:`Morph that adds a +1/+1 counter when it is turned up.`,spellings:[`megamorph`]},{category:`Other ways to cast or use a card`,detail:`You must show it as you draw it, before it joins your hand.`,name:`Miracle`,search:`miracle`,short:`Cast it for much less if it is the first card you draw in a turn.`,spellings:[`miracle`]},{category:`Other ways to cast or use a card`,detail:``,name:`More than meets the eye`,search:`more than meets the eye`,short:`Cast it with its other side up for this cost.`,spellings:[`more than meets the eye`]},{category:`Other ways to cast or use a card`,detail:`You can turn it face up at any time you have priority. Doing so does not use the stack, so nobody can respond.`,name:`Morph`,search:`morph
morphs`,short:`Cast it face down as a 2/2 for {3}. Turn it up later for its morph cost.`,spellings:[`morphs`,`morph`]},{category:`Other ways to cast or use a card`,detail:``,name:`Multikicker`,search:`multikicker`,short:`Pay the extra cost as many times as you like.`,spellings:[`multikicker`]},{category:`Other ways to cast or use a card`,detail:`Put it on top or underneath. The result is the creature on top with the abilities of all the cards in the pile.`,name:`Mutate`,search:`mutate
mutates`,short:`Merge it with a creature that is not a Human.`,spellings:[`mutates`,`mutate`]},{category:`Other ways to cast or use a card`,detail:`Pay the cost after blocks, return the unblocked attacker to your hand, and this enters attacking. It is not cast.`,name:`Ninjutsu`,search:`ninjutsu
commander ninjutsu`,short:`Swap an unblocked attacker for this card from your hand.`,spellings:[`commander ninjutsu`,`ninjutsu`]},{category:`Other ways to cast or use a card`,detail:``,name:`Offspring`,search:`offspring`,short:`Pay extra to also get a 1/1 copy when it enters.`,spellings:[`offspring`]},{category:`Other ways to cast or use a card`,detail:`The word target changes to each, so it no longer targets and ignores hexproof.`,name:`Overload`,search:`overload`,short:`Pay this cost to hit every possible target instead of one.`,spellings:[`overload`]},{category:`Other ways to cast or use a card`,detail:`The card is exiled. At the start of your first main phase each turn you may cast a copy of it without paying.`,name:`Paradigm`,search:`paradigm`,short:`After it resolves once, you may cast a free copy on each of your turns.`,spellings:[`paradigm`]},{category:`Other ways to cast or use a card`,detail:`Both parts happen in your main phase. It lets you spend spare mana early for a big turn later.`,name:`Plot`,search:`plot
plotted`,short:`Pay the plot cost and exile it now. Cast it free on a later turn.`,spellings:[`plotted`,`plot`]},{category:`Other ways to cast or use a card`,detail:`The cost is reduced by the creature's own mana cost on that turn.`,name:`Power-up`,search:`power-up`,short:`An ability you can use only once, and cheaper on the turn the creature arrives.`,spellings:[`power-up`]},{category:`Other ways to cast or use a card`,detail:`It keeps its abilities, but has the smaller size and the prototype's color.`,name:`Prototype`,search:`prototype`,short:`Cast it smaller for a cheaper cost.`,spellings:[`prototype`]},{category:`Other ways to cast or use a card`,detail:``,name:`Prowl`,search:`prowl`,short:`A cheaper cost if a creature of the right type hit a player this turn.`,spellings:[`prowl`]},{category:`Other ways to cast or use a card`,detail:`While it is attached it is not a creature.`,name:`Reconfigure`,search:`reconfigure`,short:`A creature that can turn into an Equipment and back.`,spellings:[`reconfigure`]},{category:`Other ways to cast or use a card`,detail:`Only if you cast it from your hand.`,name:`Rebound`,search:`rebound`,short:`It is exiled, then you cast it again free on your next upkeep.`,spellings:[`rebound`]},{category:`Other ways to cast or use a card`,detail:`You can do this at any time, for example during combat.`,name:`Reinforce`,search:`reinforce`,short:`Discard it to put +1/+1 counters on a creature.`,spellings:[`reinforce`]},{category:`Other ways to cast or use a card`,detail:``,name:`Replicate`,search:`replicate`,short:`Pay the replicate cost any number of times to make that many copies.`,spellings:[`replicate`]},{category:`Other ways to cast or use a card`,detail:``,name:`Retrace`,search:`retrace`,short:`Cast it from your graveyard by discarding a land card as well.`,spellings:[`retrace`]},{category:`Other ways to cast or use a card`,detail:`Sorcery speed only.`,name:`Scavenge`,search:`scavenge`,short:`Exile it from your graveyard to put counters equal to its power on a creature.`,spellings:[`scavenge`]},{category:`Other ways to cast or use a card`,detail:`You do it during the declare blockers step.`,name:`Sneak`,search:`sneak`,short:`Cast it for this cost if you also return an unblocked attacker to your hand.`,spellings:[`sneak`]},{category:`Other ways to cast or use a card`,detail:``,name:`Spectacle`,search:`spectacle`,short:`A different cost you may pay if an opponent lost life this turn.`,spellings:[`spectacle`]},{category:`Other ways to cast or use a card`,detail:`You keep the card in your hand and pay the splice cost.`,name:`Splice`,search:`splice
splice onto arcane
splice onto`,short:`Show this card to add its text to another spell.`,spellings:[`splice onto arcane`,`splice onto`,`splice`]},{category:`Other ways to cast or use a card`,detail:``,name:`Spree`,search:`spree`,short:`Choose one or more effects and pay for each one.`,spellings:[`spree`]},{category:`Other ways to cast or use a card`,detail:``,name:`Squad`,search:`squad`,short:`Pay extra any number of times for that many copies.`,spellings:[`squad`]},{category:`Other ways to cast or use a card`,detail:`It counts every player's spells. The copies cannot be stopped by countering the original.`,name:`Storm`,search:`storm`,short:`Copies itself for each spell cast before it this turn.`,spellings:[`storm`]},{category:`Other ways to cast or use a card`,detail:``,name:`Surge`,search:`surge`,short:`A cheaper cost if you or a teammate already cast a spell this turn.`,spellings:[`surge`]},{category:`Other ways to cast or use a card`,detail:`It is exiled with time counters and loses one each upkeep. A creature cast this way has haste.`,name:`Suspend`,search:`suspend
suspended`,short:`Pay a little now, wait some turns, then cast it free.`,spellings:[`suspended`,`suspend`]},{category:`Other ways to cast or use a card`,detail:``,name:`Teamwork`,search:`teamwork`,short:`Tap creatures with this much total power as you cast it for a bonus.`,spellings:[`teamwork`]},{category:`Other ways to cast or use a card`,detail:``,name:`Tiered`,search:`tiered`,short:`Choose one of the listed extra costs for a bigger effect.`,spellings:[`tiered`]},{category:`Other ways to cast or use a card`,detail:`Sorcery speed only.`,name:`Transmute`,search:`transmute`,short:`Discard it to find a card with the same mana value.`,spellings:[`transmute`]},{category:`Other ways to cast or use a card`,detail:``,name:`Undaunted`,search:`undaunted`,short:`Costs {1} less for each opponent.`,spellings:[`undaunted`]},{category:`Other ways to cast or use a card`,detail:`It has haste and is exiled at the end of the turn. Sorcery speed only.`,name:`Unearth`,search:`unearth`,short:`Bring it back from the graveyard for one turn.`,spellings:[`unearth`]},{category:`Other ways to cast or use a card`,detail:`It leaves at the end of the turn. On a later turn you can cast it for its normal cost.`,name:`Warp`,search:`warp
warped`,short:`Cast it cheaply for one turn, then cast it again later from exile.`,spellings:[`warped`,`warp`]},{category:`Other ways to cast or use a card`,detail:``,name:`Web-slinging`,search:`web-slinging`,short:`A cheaper cost if you also return a tapped creature you control to hand.`,spellings:[`web-slinging`]},{category:`Other ways to cast or use a card`,detail:`You choose as you cast it, not when it resolves. "Choose one or both" means either or both.`,name:`Modal`,search:`modal
choose one
choose two
choose one or both
choose up to
choose one or more
mode`,short:`The card gives you a list, and you pick from it.`,spellings:[`choose one or both`,`choose one or more`,`choose up to`,`choose one`,`choose two`,`modal`]},{category:`Other abilities`,detail:``,name:`Absorb`,search:`absorb`,short:`Prevent that much of any damage dealt to it.`,spellings:[`absorb`]},{category:`Other abilities`,detail:``,name:`Afflict`,search:`afflict`,short:`When it becomes blocked, the defending player loses this much life.`,spellings:[`afflict`]},{category:`Other abilities`,detail:``,name:`Afterlife`,search:`afterlife`,short:`When it dies, it leaves behind this many 1/1 flying Spirits.`,spellings:[`afterlife`]},{category:`Other abilities`,detail:``,name:`Amplify`,search:`amplify`,short:`Reveal cards of its creature type as it enters to make it bigger.`,spellings:[`amplify`]},{category:`Other abilities`,detail:`They choose which. It happens before blocks.`,name:`Annihilator`,search:`annihilator`,short:`Whenever it attacks, the defending player sacrifices this many permanents.`,spellings:[`annihilator`]},{category:`Other abilities`,detail:`You keep the blessing even if you later have fewer.`,name:`Ascend`,search:`ascend
city's blessing`,short:`With ten or more permanents you get the city's blessing for the rest of the game.`,spellings:[`city's blessing`,`ascend`]},{category:`Other abilities`,detail:`The borrowed abilities last until end of turn.`,name:`Backup`,search:`backup`,short:`Put +1/+1 counters on a creature as it enters. Another creature also borrows its abilities.`,spellings:[`backup`]},{category:`Other abilities`,detail:`Very old and complicated. The main benefit: if you have a creature with banding in the fight, you decide how the enemy creature's damage is divided.`,name:`Banding`,search:`banding
bands with other`,short:`Attack or block as a group.`,spellings:[`bands with other`,`banding`]},{category:`Other abilities`,detail:``,name:`Battle cry`,search:`battle cry`,short:`When it attacks, your other attackers get +1/+0.`,spellings:[`battle cry`]},{category:`Other abilities`,detail:`Cast it after combat.`,name:`Bloodthirst`,search:`bloodthirst`,short:`Enters with +1/+1 counters if an opponent was dealt damage this turn.`,spellings:[`bloodthirst`]},{category:`Other abilities`,detail:``,name:`Boast`,search:`boast`,short:`An ability you can use once a turn, only if the creature attacked.`,spellings:[`boast`]},{category:`Other abilities`,detail:``,name:`Bushido`,search:`bushido`,short:`Gets bigger until end of turn when it blocks or is blocked.`,spellings:[`bushido`]},{category:`Other abilities`,detail:`It counts as an Elf, a Dragon, a Goblin and everything else, wherever it is.`,name:`Changeling`,search:`changeling`,short:`It has every creature type.`,spellings:[`changeling`]},{category:`Other abilities`,detail:``,name:`Cipher`,search:`cipher`,short:`Attach the spell to a creature and cast a copy each time it hits a player.`,spellings:[`cipher`]},{category:`Other abilities`,detail:``,name:`Compleated`,search:`compleated`,short:`If you paid life for its Phyrexian mana, it enters with less loyalty.`,spellings:[`compleated`]},{category:`Other abilities`,detail:`If a player casts no spells in their own turn, it becomes night. If a player casts two or more in their own turn, it becomes day. All these cards turn over together.`,name:`Daybound`,search:`daybound
nightbound
day
night`,short:`Flips between day and night.`,spellings:[`nightbound`,`daybound`,`night`,`day`]},{category:`Other abilities`,detail:``,name:`Devoid`,search:`devoid`,short:`It is colorless even though its cost has colors.`,spellings:[`devoid`]},{category:`Other abilities`,detail:``,name:`Devour`,search:`devour`,short:`Sacrifice creatures as it enters to make it bigger.`,spellings:[`devour`]},{category:`Other abilities`,detail:``,name:`Dethrone`,search:`dethrone`,short:`Gets a +1/+1 counter when it attacks the player with the most life.`,spellings:[`dethrone`]},{category:`Other abilities`,detail:``,name:`Enlist`,search:`enlist`,short:`Tap a creature that is not attacking to add its power to this one.`,spellings:[`enlist`]},{category:`Other abilities`,detail:`It looks at power and toughness and needs only one of them to be greater.`,name:`Evolve`,search:`evolve`,short:`Gets a +1/+1 counter when a bigger creature joins you.`,spellings:[`evolve`]},{category:`Other abilities`,detail:`Each exalted card you have adds another +1/+1.`,name:`Exalted`,search:`exalted`,short:`When one of your creatures attacks alone, it gets +1/+1.`,spellings:[`exalted`]},{category:`Other abilities`,detail:`It can sacrifice itself.`,name:`Exploit`,search:`exploit
exploits`,short:`When it enters, you may sacrifice a creature for a bonus.`,spellings:[`exploits`,`exploit`]},{category:`Other abilities`,detail:``,name:`Extort`,search:`extort`,short:`Whenever you cast a spell, pay one more to drain each opponent for 1.`,spellings:[`extort`]},{category:`Other abilities`,detail:``,name:`Fabricate`,search:`fabricate`,short:`When it enters, choose +1/+1 counters or that many 1/1 Servos.`,spellings:[`fabricate`]},{category:`Other abilities`,detail:`It loses a fade counter each upkeep and is sacrificed when there is none to remove.`,name:`Fading`,search:`fading
fade counter
fade counters`,short:`It lasts only a few turns.`,spellings:[`fade counters`,`fade counter`,`fading`]},{category:`Other abilities`,detail:``,name:`Fear`,search:`fear`,short:`Can only be blocked by artifact or black creatures.`,spellings:[`fear`]},{category:`Other abilities`,detail:`The mana lasts until the end of combat, so have something to spend it on.`,name:`Firebending`,search:`firebending`,short:`When it attacks, you get this much red mana to use during combat.`,spellings:[`firebending`]},{category:`Other abilities`,detail:``,name:`Flanking`,search:`flanking`,short:`Creatures without flanking that block it get -1/-1.`,spellings:[`flanking`]},{category:`Other abilities`,detail:``,name:`Forecast`,search:`forecast`,short:`Reveal it from your hand in your upkeep to use the ability.`,spellings:[`forecast`]},{category:`Other abilities`,detail:``,name:`Graft`,search:`graft`,short:`It gives its +1/+1 counters to creatures that arrive later.`,spellings:[`graft`]},{category:`Other abilities`,detail:``,name:`Haunt`,search:`haunt
haunts
haunting`,short:`When it dies, it haunts a creature and repeats its effect when that one dies.`,spellings:[`haunting`,`haunts`,`haunt`]},{category:`Other abilities`,detail:`Only for conspiracy cards used in drafts.`,name:`Hidden agenda`,search:`hidden agenda`,short:`Secretly name a card before the game starts.`,spellings:[`hidden agenda`]},{category:`Other abilities`,detail:`The card tells you what you must do to play it.`,name:`Hideaway`,search:`hideaway`,short:`Set a card aside face down, to play later for free.`,spellings:[`hideaway`]},{category:`Other abilities`,detail:`Very few creatures have it, so it is close to unblockable.`,name:`Horsemanship`,search:`horsemanship`,short:`Can only be blocked by creatures with horsemanship.`,spellings:[`horsemanship`]},{category:`Other abilities`,detail:``,name:`Increment`,search:`increment`,short:`Gets a +1/+1 counter when you spend more mana on a spell than its power or toughness.`,spellings:[`increment`]},{category:`Other abilities`,detail:`Ten poison counters and a player loses, no matter how much life they have. That number stays ten in Commander.`,name:`Infect`,search:`infect`,short:`Damages creatures with -1/-1 counters and players with poison counters.`,spellings:[`infect`]},{category:`Other abilities`,detail:``,name:`Ingest`,search:`ingest`,short:`When it hits a player, they exile the top card of their library.`,spellings:[`ingest`]},{category:`Other abilities`,detail:``,name:`Intimidate`,search:`intimidate`,short:`Can only be blocked by artifact creatures or creatures that share a color with it.`,spellings:[`intimidate`]},{category:`Other abilities`,detail:``,name:`Job select`,search:`job select`,short:`The Equipment arrives already carried by a 1/1 Hero.`,spellings:[`job select`]},{category:`Other abilities`,detail:``,name:`Landwalk`,search:`landwalk
plainswalk
islandwalk
swampwalk
mountainwalk
forestwalk
nonbasic landwalk
legendary landwalk`,short:`Cannot be blocked if the defending player has that kind of land.`,spellings:[`legendary landwalk`,`nonbasic landwalk`,`mountainwalk`,`plainswalk`,`islandwalk`,`forestwalk`,`swampwalk`,`landwalk`]},{category:`Other abilities`,detail:``,name:`Living metal`,search:`living metal`,short:`It is a creature during your turn.`,spellings:[`living metal`]},{category:`Other abilities`,detail:``,name:`Living weapon`,search:`living weapon`,short:`The Equipment arrives already carried by a 0/0 Germ.`,spellings:[`living weapon`]},{category:`Other abilities`,detail:``,name:`Melee`,search:`melee`,short:`Gets +1/+1 for each opponent you attacked this combat.`,spellings:[`melee`]},{category:`Other abilities`,detail:``,name:`Mentor`,search:`mentor`,short:`When it attacks, a weaker attacker gets a +1/+1 counter.`,spellings:[`mentor`]},{category:`Other abilities`,detail:`They are sacrificed at the end of the turn.`,name:`Mobilize`,search:`mobilize`,short:`When it attacks, it brings along 1/1 Warriors for that combat.`,spellings:[`mobilize`]},{category:`Other abilities`,detail:``,name:`Modular`,search:`modular`,short:`Enters with +1/+1 counters and passes them to an artifact creature when it dies.`,spellings:[`modular`]},{category:`Other abilities`,detail:`The copies are exiled at the end of combat.`,name:`Myriad`,search:`myriad`,short:`When it attacks, copies of it attack each other opponent.`,spellings:[`myriad`]},{category:`Other abilities`,detail:`Sorcery speed only.`,name:`Outlast`,search:`outlast`,short:`Tap it and pay to add a +1/+1 counter.`,spellings:[`outlast`]},{category:`Other abilities`,detail:`It returns only if it had no -1/-1 counter.`,name:`Persist`,search:`persist`,short:`The first time it dies, it comes back with a -1/-1 counter.`,spellings:[`persist`]},{category:`Other abilities`,detail:``,name:`Provoke`,search:`provoke`,short:`When it attacks, you may force a creature to block it.`,spellings:[`provoke`]},{category:`Other abilities`,detail:``,name:`Rampage`,search:`rampage`,short:`Gets bigger for each creature blocking it after the first.`,spellings:[`rampage`]},{category:`Other abilities`,detail:``,name:`Ravenous`,search:`ravenous`,short:`Enters with X counters, and draws a card if X was 5 or more.`,spellings:[`ravenous`]},{category:`Other abilities`,detail:``,name:`Read ahead`,search:`read ahead`,short:`You choose which chapter the Saga starts on.`,spellings:[`read ahead`]},{category:`Other abilities`,detail:``,name:`Recover`,search:`recover`,short:`When a creature of yours dies, pay to return this from your graveyard. If you do not, it is exiled.`,spellings:[`recover`]},{category:`Other abilities`,detail:`It happens only once.`,name:`Renown`,search:`renown
renowned`,short:`The first time it hits a player, it gets +1/+1 counters.`,spellings:[`renowned`,`renown`]},{category:`Other abilities`,detail:``,name:`Riot`,search:`riot`,short:`Choose haste or a +1/+1 counter as it enters.`,spellings:[`riot`]},{category:`Other abilities`,detail:``,name:`Ripple`,search:`ripple`,short:`Look at your top cards and cast copies of the same card free.`,spellings:[`ripple`]},{category:`Other abilities`,detail:`Sorcery speed only. Many Mounts do more when they attack while saddled.`,name:`Saddle`,search:`saddle
saddled
mount
mounts`,short:`Tap other creatures with this much total power to ride a Mount.`,spellings:[`saddled`,`saddle`,`mounts`,`mount`]},{category:`Other abilities`,detail:``,name:`Shadow`,search:`shadow`,short:`Can only block or be blocked by creatures with shadow.`,spellings:[`shadow`]},{category:`Other abilities`,detail:`Unlike hexproof, you cannot put your own Auras or Equipment on it.`,name:`Shroud`,search:`shroud`,short:`Nobody can target it, not even you.`,spellings:[`shroud`]},{category:`Other abilities`,detail:``,name:`Skulk`,search:`skulk`,short:`Cannot be blocked by creatures with greater power.`,spellings:[`skulk`]},{category:`Other abilities`,detail:`They stay paired while you control both.`,name:`Soulbond`,search:`soulbond
paired`,short:`Pair it with another creature and both get a bonus.`,spellings:[`soulbond`,`paired`]},{category:`Other abilities`,detail:``,name:`Soulshift`,search:`soulshift`,short:`When it dies, return a cheaper Spirit card from your graveyard to your hand.`,spellings:[`soulshift`]},{category:`Other abilities`,detail:`Mana abilities and triggered abilities still work.`,name:`Split second`,search:`split second`,short:`While it waits on the stack, nobody can respond with spells or abilities.`,spellings:[`split second`]},{category:`Other abilities`,detail:`You start at speed 1. Once on each of your turns, when an opponent loses life, it goes up by 1. At 4 you have max speed and those abilities turn on.`,name:`Start your engines!`,search:`start your engines!
max speed
speed`,short:`Begin a race. Your speed goes up to 4.`,spellings:[`start your engines!`,`max speed`,`speed`]},{category:`Other abilities`,detail:`Sorcery speed only. When the card has the printed number of counters, that box turns on.`,name:`Station`,search:`station`,short:`Tap another creature to add charge counters equal to its power.`,spellings:[`station`]},{category:`Other abilities`,detail:`You keep it for the rest of the game. "Enduring story" abilities are then on.`,name:`Storied`,search:`storied
enduring story`,short:`With three or more artifacts, legendaries or Sagas you get an enduring story.`,spellings:[`enduring story`,`storied`]},{category:`Other abilities`,detail:``,name:`Sunburst`,search:`sunburst`,short:`Enters with a counter for each color of mana spent on it.`,spellings:[`sunburst`]},{category:`Other abilities`,detail:`Normal damage is dealt as well. Ten poison counters lose the game.`,name:`Toxic`,search:`toxic`,short:`Players it hits in combat also get this many poison counters.`,spellings:[`toxic`]},{category:`Other abilities`,detail:``,name:`Training`,search:`training`,short:`When it attacks with a stronger creature, it gets a +1/+1 counter.`,spellings:[`training`]},{category:`Other abilities`,detail:``,name:`Tribute`,search:`tribute`,short:`An opponent chooses: give it counters, or let its ability happen.`,spellings:[`tribute`]},{category:`Other abilities`,detail:``,name:`Umbra armor`,search:`umbra armor
totem armor`,short:`If the creature would be destroyed, the Aura is destroyed instead.`,spellings:[`umbra armor`,`totem armor`]},{category:`Other abilities`,detail:`It returns only if it had no +1/+1 counter.`,name:`Undying`,search:`undying`,short:`The first time it dies, it comes back with a +1/+1 counter.`,spellings:[`undying`]},{category:`Other abilities`,detail:``,name:`Unleash`,search:`unleash`,short:`May enter with a +1/+1 counter, but then it cannot block.`,spellings:[`unleash`]},{category:`Other abilities`,detail:`It has time counters, loses one each upkeep, and is sacrificed when the last is removed.`,name:`Vanishing`,search:`vanishing`,short:`It lasts only a set number of turns.`,spellings:[`vanishing`]},{category:`Other abilities`,detail:``,name:`Wither`,search:`wither`,short:`Deals damage to creatures as -1/-1 counters.`,spellings:[`wither`]},{category:`Other abilities`,detail:`Your deck then has 98 other cards and may use the colors of both commanders.`,name:`Ready to run`,search:`ready to run`,short:`You can have two commanders if both have this.`,spellings:[`ready to run`]},{category:`Tokens and special counters`,detail:`Tap and sacrifice it. It can be used on the turn it arrives. Save them for one big turn.`,name:`Treasure`,search:`treasure
treasures
treasure token
treasure tokens`,short:`An artifact token you sacrifice for one mana of any color.`,spellings:[`treasure tokens`,`treasure token`,`treasures`,`treasure`]},{category:`Tokens and special counters`,detail:``,name:`Food`,search:`food
foods
food token
food tokens`,short:`An artifact token: pay {2}, tap and sacrifice it to gain 3 life.`,spellings:[`food tokens`,`food token`,`foods`,`food`]},{category:`Tokens and special counters`,detail:``,name:`Clue`,search:`clue
clues
clue token
clue tokens`,short:`An artifact token: pay {2} and sacrifice it to draw a card.`,spellings:[`clue tokens`,`clue token`,`clues`,`clue`]},{category:`Tokens and special counters`,detail:`Pay {1}, tap it, discard a card and sacrifice it: draw a card.`,name:`Blood`,search:`blood
blood token
blood tokens`,short:`An artifact token that swaps a card in your hand for a new one.`,spellings:[`blood tokens`,`blood token`,`blood`]},{category:`Tokens and special counters`,detail:`Sorcery speed only.`,name:`Map`,search:`map
map token
map tokens`,short:`An artifact token: pay {1}, tap and sacrifice it, and one of your creatures explores.`,spellings:[`map tokens`,`map token`,`map`]},{category:`Tokens and special counters`,detail:``,name:`Powerstone`,search:`powerstone
powerstones
powerstone token`,short:`An artifact token that makes {C}, but not for casting nonartifact spells.`,spellings:[`powerstone token`,`powerstones`,`powerstone`]},{category:`Tokens and special counters`,detail:`Sorcery speed only.`,name:`Junk`,search:`junk
junk token
junk tokens`,short:`An artifact token: tap and sacrifice it to play your top card this turn.`,spellings:[`junk tokens`,`junk token`,`junk`]},{category:`Tokens and special counters`,detail:`The land arrives tapped.`,name:`Lander`,search:`lander
lander token
lander tokens`,short:`An artifact token: pay {2}, tap and sacrifice it to fetch a basic land.`,spellings:[`lander tokens`,`lander token`,`lander`]},{category:`Tokens and special counters`,detail:`Sorcery speed only.`,name:`Mutagen`,search:`mutagen
mutagen token
mutagen tokens`,short:`An artifact token: pay {1}, tap and sacrifice it to put a +1/+1 counter on a creature.`,spellings:[`mutagen tokens`,`mutagen token`,`mutagen`]},{category:`Tokens and special counters`,detail:`You do not sacrifice it, so it makes mana every turn.`,name:`Heartwood`,search:`heartwood
heartwood token
heartwood tokens`,short:`A red and green artifact token that taps for {R} or {G}.`,spellings:[`heartwood tokens`,`heartwood token`,`heartwood`]},{category:`Tokens and special counters`,detail:`You collect energy counters and spend them on cards that ask for them. They do not go away at the end of the turn.`,name:`Energy`,search:`energy
energy counter
energy counters
{e}`,short:`A resource you keep between turns, shown as {E}.`,spellings:[`energy counters`,`energy counter`,`energy`]},{category:`Tokens and special counters`,detail:`They come from toxic, infect and similar abilities, and few cards can remove them.`,name:`Poison counter`,search:`poison counter
poison counters
poison
poisoned`,short:`A player with ten of these loses the game.`,spellings:[`poison counters`,`poison counter`,`poisoned`,`poison`]},{category:`Tokens and special counters`,detail:`Using an ability adds or removes loyalty. Damage removes it too.`,name:`Loyalty`,search:`loyalty
loyalty counter
loyalty counters`,short:`A planeswalker's life and fuel.`,spellings:[`loyalty counters`,`loyalty counter`,`loyalty`]},{category:`Tokens and special counters`,detail:`It does nothing by itself. The card tells you what it is for.`,name:`Charge counter`,search:`charge counter
charge counters`,short:`A marker many artifacts use to count or store something.`,spellings:[`charge counters`,`charge counter`]},{category:`Tokens and special counters`,detail:`The next time it would untap, one stun counter is removed instead.`,name:`Stun counter`,search:`stun counter
stun counters`,short:`Keeps a permanent tapped.`,spellings:[`stun counters`,`stun counter`]},{category:`Tokens and special counters`,detail:`If it would be dealt damage or destroyed, remove a shield counter instead.`,name:`Shield counter`,search:`shield counter
shield counters`,short:`Saves a permanent once.`,spellings:[`shield counters`,`shield counter`]},{category:`Tokens and special counters`,detail:``,name:`Hone counter`,search:`hone counter
hone counters`,short:`On an Equipment, each one gives the creature carrying it +1/+0.`,spellings:[`hone counters`,`hone counter`]},{category:`Tokens and special counters`,detail:``,name:`Time counter`,search:`time counter
time counters`,short:`Counts down turns for suspend, vanishing and similar cards.`,spellings:[`time counters`,`time counter`]},{category:`Tokens and special counters`,detail:``,name:`Experience counter`,search:`experience counter
experience counters`,short:`A counter on you that stays all game. Some commanders grow with them.`,spellings:[`experience counters`,`experience counter`]},{category:`Tokens and special counters`,detail:`At the start of their main phase the player mills that many cards. For each nonland card, they lose 1 life and one rad counter.`,name:`Rad counter`,search:`rad counter
rad counters`,short:`A counter on a player that mills cards and costs life.`,spellings:[`rad counters`,`rad counter`]},{category:`Bonus labels`,detail:`Hold a land until the bonus matters. Lands fetched by other cards count as well.`,name:`Landfall`,search:`landfall`,short:`Something happens whenever a land enters under your control.`,spellings:[`landfall`]},{category:`Bonus labels`,detail:``,name:`Constellation`,search:`constellation`,short:`Something happens whenever an enchantment enters under your control.`,spellings:[`constellation`]},{category:`Bonus labels`,detail:``,name:`Magecraft`,search:`magecraft`,short:`Something happens whenever you cast or copy an instant or sorcery.`,spellings:[`magecraft`]},{category:`Bonus labels`,detail:`Attack first, then cast it in your second main phase.`,name:`Raid`,search:`raid`,short:`Better if you attacked this turn.`,spellings:[`raid`]},{category:`Bonus labels`,detail:``,name:`Morbid`,search:`morbid`,short:`Better if a creature died this turn.`,spellings:[`morbid`]},{category:`Bonus labels`,detail:``,name:`Revolt`,search:`revolt`,short:`Better if a permanent you controlled left the battlefield this turn.`,spellings:[`revolt`]},{category:`Bonus labels`,detail:``,name:`Metalcraft`,search:`metalcraft`,short:`Turns on when you control three or more artifacts.`,spellings:[`metalcraft`]},{category:`Bonus labels`,detail:``,name:`Threshold`,search:`threshold`,short:`Turns on with seven or more cards in your graveyard.`,spellings:[`threshold`]},{category:`Bonus labels`,detail:``,name:`Delirium`,search:`delirium`,short:`Turns on with four or more card types among cards in your graveyard.`,spellings:[`delirium`]},{category:`Bonus labels`,detail:``,name:`Hellbent`,search:`hellbent`,short:`Better when your hand is empty.`,spellings:[`hellbent`]},{category:`Bonus labels`,detail:`A land with two types, like Plains Island, counts for both. The most is five.`,name:`Domain`,search:`domain`,short:`Counts the basic land types among your lands.`,spellings:[`domain`]},{category:`Bonus labels`,detail:``,name:`Converge`,search:`converge`,short:`Counts the colors of mana spent to cast it.`,spellings:[`converge`]},{category:`Bonus labels`,detail:``,name:`Ferocious`,search:`ferocious`,short:`Better if you control a creature with power 4 or more.`,spellings:[`ferocious`]},{category:`Bonus labels`,detail:``,name:`Formidable`,search:`formidable`,short:`Better if your creatures have total power 8 or more.`,spellings:[`formidable`]},{category:`Bonus labels`,detail:``,name:`Heroic`,search:`heroic`,short:`Happens whenever you target this creature with a spell.`,spellings:[`heroic`]},{category:`Bonus labels`,detail:``,name:`Inspired`,search:`inspired`,short:`Happens whenever this creature untaps.`,spellings:[`inspired`]},{category:`Bonus labels`,detail:``,name:`Enrage`,search:`enrage`,short:`Happens whenever this creature is dealt damage.`,spellings:[`enrage`]},{category:`Bonus labels`,detail:``,name:`Battalion`,search:`battalion`,short:`Happens when it attacks with at least two other creatures.`,spellings:[`battalion`]},{category:`Bonus labels`,detail:``,name:`Pack tactics`,search:`pack tactics`,short:`Happens when your attackers have total power 6 or more.`,spellings:[`pack tactics`]},{category:`Bonus labels`,detail:``,name:`Coven`,search:`coven`,short:`Needs three or more creatures with different powers.`,spellings:[`coven`]},{category:`Bonus labels`,detail:``,name:`Corrupted`,search:`corrupted`,short:`Better if an opponent has three or more poison counters.`,spellings:[`corrupted`]},{category:`Bonus labels`,detail:``,name:`Celebration`,search:`celebration`,short:`Better if two or more nonland permanents entered under your control this turn.`,spellings:[`celebration`]},{category:`Bonus labels`,detail:``,name:`Descend`,search:`descend
descended
fathomless descent`,short:`Cares about permanent cards in, or put into, your graveyard.`,spellings:[`fathomless descent`,`descended`,`descend`]},{category:`Bonus labels`,detail:``,name:`Survival`,search:`survival`,short:`Happens in your second main phase if this creature is tapped.`,spellings:[`survival`]},{category:`Bonus labels`,detail:``,name:`Eerie`,search:`eerie`,short:`Happens when an enchantment enters or you finish unlocking a Room.`,spellings:[`eerie`]},{category:`Bonus labels`,detail:``,name:`Valiant`,search:`valiant`,short:`Happens the first time each turn that you target this creature.`,spellings:[`valiant`]},{category:`Bonus labels`,detail:``,name:`Void`,search:`void`,short:`Better if a nonland permanent left play or a spell was warped this turn.`,spellings:[`void`]},{category:`Bonus labels`,detail:``,name:`Alliance`,search:`alliance`,short:`Happens whenever another creature enters under your control.`,spellings:[`alliance`]},{category:`Bonus labels`,detail:``,name:`Lieutenant`,search:`lieutenant`,short:`Better while you control your commander.`,spellings:[`lieutenant`]},{category:`Bonus labels`,detail:``,name:`Eminence`,search:`eminence`,short:`Works even while the card is in the command zone.`,spellings:[`eminence`]},{category:`Bonus labels`,detail:``,name:`Kinship`,search:`kinship`,short:`Check your top card for a shared creature type at your upkeep.`,spellings:[`kinship`]},{category:`Bonus labels`,detail:`It is an ability, not a spell, so it is hard to counter.`,name:`Channel`,search:`channel`,short:`Discard this card and pay to use the effect.`,spellings:[`channel`]},{category:`Bonus labels`,detail:`It is an ability, not a spell, so it is hard to counter.`,name:`Bloodrush`,search:`bloodrush`,short:`Discard this card and pay to make an attacking creature stronger.`,spellings:[`bloodrush`]},{category:`Bonus labels`,detail:``,name:`Party`,search:`party`,short:`One each of Cleric, Rogue, Warrior and Wizard, up to four creatures.`,spellings:[`party`]},{category:`Bonus labels`,detail:``,name:`Outlaw`,search:`outlaw
outlaws`,short:`Assassins, Mercenaries, Pirates, Rogues and Warlocks.`,spellings:[`outlaws`,`outlaw`]},{category:`Bonus labels`,detail:``,name:`Modified`,search:`modified`,short:`A creature with a counter, an Equipment, or an Aura you control on it.`,spellings:[`modified`]},{category:`Bonus labels`,detail:`Only mana spent to cast spells counts. It adds up over the whole turn.`,name:`Expend`,search:`expend`,short:`Happens when you have spent this much mana this turn.`,spellings:[`expend`]},{category:`Bonus labels`,detail:``,name:`Commit a crime`,search:`commit a crime
crime
crimes`,short:`Target an opponent, or anything they control or own in the graveyard.`,spellings:[`commit a crime`,`crimes`,`crime`]},{category:`Bonus labels`,detail:``,name:`Flurry`,search:`flurry`,short:`Happens when you cast your second spell each turn.`,spellings:[`flurry`]},{category:`Bonus labels`,detail:``,name:`Opus`,search:`opus`,short:`Happens when you cast an instant or sorcery, and more if you spent five mana.`,spellings:[`opus`]},{category:`Bonus labels`,detail:``,name:`Infusion`,search:`infusion`,short:`Better if you gained life this turn.`,spellings:[`infusion`]},{category:`Bonus labels`,detail:``,name:`Vivid`,search:`vivid`,short:`Counts the colors among your permanents.`,spellings:[`vivid`]},{category:`Bonus labels`,detail:``,name:`Will of the council`,search:`will of the council
council's dilemma
secret council
will of the planeswalkers`,short:`The players vote on what happens.`,spellings:[`will of the planeswalkers`,`will of the council`,`council's dilemma`,`secret council`]},{category:`Bonus labels`,detail:``,name:`Tempting offer`,search:`tempting offer`,short:`You get the effect. Each opponent may take it too, and you get it again for each who does.`,spellings:[`tempting offer`]},{category:`Bonus labels`,detail:``,name:`Join forces`,search:`join forces`,short:`Every player may pay mana to make the effect bigger.`,spellings:[`join forces`]},{category:`Commander`,detail:`A legendary Vehicle or Spacecraft with power and toughness can do the job too, and so can cards that say so. It starts in the command zone and you may cast it from there whenever you could normally cast it. Your deck is 100 cards including the commander, with only one copy of each card except basic lands.`,name:`Commander`,search:`commander
commanders`,short:`The legendary creature that leads your deck.`,spellings:[`commanders`,`commander`]},{category:`Commander`,detail:`The first time costs the normal amount, the second {2} more, the third {4} more, and so on.`,name:`Commander tax`,search:`commander tax`,short:`Each time you recast your commander from the command zone it costs {2} more.`,spellings:[`commander tax`]},{category:`Commander`,detail:`It is counted separately for each commander and for the whole game, whatever your life total is.`,name:`Commander damage`,search:`commander damage`,short:`21 combat damage from the same commander and you lose.`,spellings:[`commander damage`]},{category:`Commander`,detail:`Your deck then has 98 other cards and may use the colors of both. "Partner with" a name means only that pair, and one fetches the other.`,name:`Partner`,search:`partner
partner with
two commanders`,short:`You can have two commanders if both have partner.`,spellings:[`partner with`,`partner`]},{category:`Commander`,detail:``,name:`Choose a Background`,search:`choose a background
background
backgrounds`,short:`Your second commander can be a Background enchantment.`,spellings:[`choose a background`,`backgrounds`,`background`]},{category:`Commander`,detail:``,name:`Doctor's companion`,search:`doctor's companion`,short:`Your second commander can be the Doctor.`,spellings:[`doctor's companion`]},{category:`Commander`,detail:``,name:`Friends forever`,search:`friends forever`,short:`You can have two commanders if both have this.`,spellings:[`friends forever`]},{category:`Commander`,detail:`The rule for building a Commander deck.`,name:`Singleton`,search:`singleton`,short:`Only one copy of each card, except basic lands.`,spellings:[`singleton`]},{category:`Commander`,detail:`The number you play helps decide which bracket your deck belongs in.`,name:`Game Changer`,search:`game changer
game changers`,short:`A card on the official list of cards that strongly warp a Commander game.`,spellings:[`game changers`,`game changer`]},{category:`Commander`,detail:`Since December 2026 they are called Exhibition, Battlecruiser, Clash, High-Power and Unlimited. Agree on one before you start. Most premade decks play well against each other.`,name:`Bracket`,search:`bracket
brackets`,short:`A rough 1 to 5 scale to find a fair Commander game.`,spellings:[`brackets`,`bracket`]},{category:`Commander`,detail:`You do not have to win every fight. Being a smaller threat than somebody else is often the best defense.`,name:`Politics`,search:`politics
deal`,short:`Making deals and choosing whom to attack in a game with several players.`,spellings:[`politics`]},{category:`Table talk`,detail:`It might destroy, exile, damage or return a creature. Save it for the card that really threatens you.`,name:`Removal`,search:`removal
remove`,short:`A player's word for a card that gets rid of something.`,spellings:[`removal`]},{category:`Table talk`,detail:`Best when you are behind. If you hold back a few creatures you recover first.`,name:`Board wipe`,search:`board wipe
wrath
sweeper`,short:`A card that destroys or removes all creatures, or nearly all.`,spellings:[`board wipe`]},{category:`Table talk`,detail:`Wait until blockers are chosen.`,name:`Combat trick`,search:`combat trick`,short:`An instant that makes a creature stronger during combat.`,spellings:[`combat trick`]},{category:`Table talk`,detail:``,name:`Combo`,search:`combo
infinite`,short:`Cards that together do something far stronger than each alone.`,spellings:[`combo`]},{category:`Table talk`,detail:``,name:`Aggro`,search:`aggro`,short:`A deck that wins quickly with cheap attackers.`,spellings:[`aggro`]},{category:`Table talk`,detail:``,name:`Control`,search:`control
control deck`,short:`A deck that stops what others do and wins late.`,spellings:[`control`]},{category:`Table talk`,detail:``,name:`Midrange`,search:`midrange`,short:`A deck in between: solid creatures and answers in the middle of the game.`,spellings:[`midrange`]},{category:`Table talk`,detail:`In Commander it usually aims for 21 commander damage.`,name:`Voltron`,search:`voltron`,short:`A plan to make one creature huge with Auras and Equipment.`,spellings:[`voltron`]},{category:`Table talk`,detail:`A smooth curve means you can use your mana every turn.`,name:`Mana curve`,search:`mana curve
curve`,short:`How your cards are spread over cheap and expensive.`,spellings:[`mana curve`]},{category:`Table talk`,detail:`Good deck building and careful mulligans make both less common.`,name:`Mana screw`,search:`mana screw
mana flood`,short:`Too few lands to play your cards. Mana flood is the opposite.`,spellings:[`mana screw`]},{category:`Table talk`,detail:``,name:`Tempo`,search:`tempo`,short:`Being ahead on time: making others spend more mana than you do.`,spellings:[`tempo`]},{category:`Table talk`,detail:``,name:`Bounce`,search:`bounce`,short:`A player's word for returning a permanent to its owner's hand.`,spellings:[`bounce`]},{category:`Table talk`,detail:`It resets the creature, so abilities that happen when it enters happen again. It is also a way to dodge removal.`,name:`Blink`,search:`blink
flicker`,short:`Exile a creature and return it right away.`,spellings:[`blink`]},{category:`Table talk`,detail:``,name:`Lord`,search:`lord
anthem`,short:`A creature that makes others of its type stronger.`,spellings:[`lord`]},{category:`Table talk`,detail:`You trade a small creature for the damage you would have taken.`,name:`Chump block`,search:`chump block`,short:`Block with a creature that will die without killing the attacker.`,spellings:[`chump block`]},{category:`Table talk`,detail:``,name:`Trade`,search:`trade`,short:`Both creatures die in a fight.`,spellings:[`trade`]},{category:`Table talk`,detail:``,name:`Topdeck`,search:`topdeck`,short:`Drawing exactly what you need, or playing with an empty hand.`,spellings:[`topdeck`]},{category:`Table talk`,detail:`Players say instant speed for things you can do at any time you have priority.`,name:`Sorcery speed`,search:`sorcery speed
as a sorcery
instant speed`,short:`Only in your main phase with nothing on the stack.`,spellings:[`sorcery speed`,`as a sorcery`]},{category:`Collecting and value`,detail:`On cards since 1998 the color of the set symbol tells you: black, silver, gold or orange-red. Many newer cards also have a letter in the bottom left corner: C, U, R or M. Rarity belongs to a printing, so the same card can be rare in one set and uncommon in another.`,name:`Rarity`,search:`rarity
rare
how rare`,short:`How often a card turns up in packs: common, uncommon, rare or mythic.`,spellings:[`rarity`]},{category:`Collecting and value`,detail:`Most are worth a few cents. A few that every deck wants, or that were only printed long ago, are worth real money.`,name:`Common`,search:`common
black symbol
bulk common`,short:`The rarity you see most. Black set symbol, letter C.`,spellings:[`common`]},{category:`Collecting and value`,detail:`Usually cheap, but popular Commander cards at uncommon can cost several dollars.`,name:`Uncommon`,search:`uncommon
silver symbol`,short:`A step up from common. Silver set symbol, letter U.`,spellings:[`uncommon`]},{category:`Collecting and value`,detail:`A normal pack usually has at least one card that is rare or better. Being rare does not make it valuable: many rares are worth less than a dollar.`,name:`Rare`,search:`rare
gold symbol`,short:`Gold set symbol, letter R.`,spellings:[`rare`]},{category:`Collecting and value`,detail:`It exists since 2008. Even so, a mythic nobody plays can be cheap.`,name:`Mythic rare`,search:`mythic rare
mythic
orange symbol`,short:`The scarcest normal rarity. Orange-red set symbol, letter M.`,spellings:[`mythic rare`]},{category:`Collecting and value`,detail:`The best known are the purple symbols from the Time Spiral set in 2006. Look up the exact printing for its price.`,name:`Special rarity`,search:`special rarity
purple symbol
bonus`,short:`Bonus cards outside the normal four rarities.`,spellings:[`special rarity`]},{category:`Collecting and value`,detail:`Tilt it under a light: a foil shows a rainbow shine. It can be worth more or less than the regular copy, so check the price of the exact version.`,name:`Foil`,search:`foil
shiny
holo`,short:`A card with a shiny layer over the picture.`,spellings:[`foil`]},{category:`Collecting and value`,detail:`It is listed and priced as its own version.`,name:`Etched foil`,search:`etched foil
etched`,short:`A foil with a rough, metallic look instead of a mirror shine.`,spellings:[`etched foil`]},{category:`Collecting and value`,detail:`Surge has waves, galaxy has little stars, textured has a pattern you can feel. They are separate versions with separate prices and often their own collector number.`,name:`Special foils`,search:`special foils
surge foil
galaxy foil
ripple foil
textured foil
halo foil
raised foil
gilded
neon ink`,short:`Foils with their own pattern, mostly from Collector Boosters.`,spellings:[`special foils`]},{category:`Collecting and value`,detail:`It plays exactly the same. Often from special slots in packs.`,name:`Borderless`,search:`borderless`,short:`The art runs all the way to the edge of the card.`,spellings:[`borderless`]},{category:`Collecting and value`,detail:`The top and bottom of the frame stay as usual.`,name:`Extended art`,search:`extended art`,short:`The art stretches to the left and right edges.`,spellings:[`extended art`]},{category:`Collecting and value`,detail:`Each set has its own look, so there is no single way to recognize it. The collector number tells you for sure.`,name:`Showcase`,search:`showcase`,short:`A special frame or art style made for one set.`,spellings:[`showcase`]},{category:`Collecting and value`,detail:`Do not mistake it for an old card. Check the year in the copyright line at the bottom.`,name:`Retro frame`,search:`retro frame
old frame
old border`,short:`The frame Magic used in its early years, on a newer card.`,spellings:[`retro frame`]},{category:`Collecting and value`,detail:``,name:`Full art`,search:`full art`,short:`The art fills most or all of the card. Common on special basic lands.`,spellings:[`full art`]},{category:`Collecting and value`,detail:`Some have a stamp or a special symbol. Some are scarce and some are everywhere.`,name:`Promo`,search:`promo
promotional
stamped`,short:`A version given out at events, in stores or with a product.`,spellings:[`promo`]},{category:`Collecting and value`,detail:`Look for the year stamped on the art in foil.`,name:`Prerelease card`,search:`prerelease card
date stamp`,short:`A promo from the first weekend a set can be played.`,spellings:[`prerelease card`]},{category:`Collecting and value`,detail:`Among the rarest things in modern packs. Sleeve it at once and look up recent sales, because each number can sell for a different price.`,name:`Serialized`,search:`serialized
numbered
xxx/500`,short:`A version with its own number stamped on the card, such as 123/500.`,spellings:[`serialized`]},{category:`Collecting and value`,detail:`No more copies will be made for play, so popular ones are expensive. Grimoire marks them on the card's page.`,name:`Reserved List`,search:`reserved list
never reprinted`,short:`Old cards that Wizards of the Coast has promised never to print again.`,spellings:[`reserved list`]},{category:`Collecting and value`,detail:`Every printing plays the same but has its own price. A reprint usually makes the cheapest copies cheaper.`,name:`Reprint`,search:`reprint
printing
version`,short:`A new printing of a card that already exists.`,spellings:[`reprint`]},{category:`Collecting and value`,detail:`It is an average of sales, not a promise. A store that buys from you will pay less.`,name:`Market price`,search:`market price
price
value`,short:`What the card has been selling for recently.`,spellings:[`market price`]},{category:`Collecting and value`,detail:`Near mint looks new. White edges, scratches, bends and dirt lower the price, and damage lowers it a lot.`,name:`Condition`,search:`condition
near mint
played
damaged
wear`,short:`How worn the card is.`,spellings:[`condition`]},{category:`Collecting and value`,detail:`Most commons and uncommons are bulk. Go through them once, because a few are not.`,name:`Bulk`,search:`bulk
cheap cards`,short:`Cards worth so little that they are sold by the box.`,spellings:[`bulk`]},{category:`Collecting and value`,detail:`Steady demand keeps the price up, whatever the rarity.`,name:`Staple`,search:`staple`,short:`A card that many decks want.`,spellings:[`staple`]},{category:`Collecting and value`,detail:`Compare it with a real card from the same set: print sharpness, color, feel and the way light passes through. Be careful with expensive cards at a very low price. A proxy is an openly marked stand-in that some groups allow.`,name:`Counterfeit`,search:`counterfeit
fake
proxy`,short:`A fake card made to look real.`,spellings:[`counterfeit`]},{category:`Collecting and value`,detail:`It has commons, uncommons, a land and at least one card that is rare or better. Contents vary by set.`,name:`Play Booster`,search:`play booster
booster pack
pack`,short:`The normal pack for opening and drafting.`,spellings:[`play booster`]},{category:`Collecting and value`,detail:`Best for collecting, not for building a deck cheaply.`,name:`Collector Booster`,search:`collector booster`,short:`An expensive pack full of foils and special versions.`,spellings:[`collector booster`]},{category:`Collecting and value`,detail:`Put the card in a soft sleeve first.`,name:`Toploader`,search:`toploader
hard sleeve`,short:`A stiff plastic holder for one card.`,spellings:[`toploader`]}]},ii=e.terms,ai=e.lessons,oi=e.quick,si=ii.reduce((e,t)=>e.at(-1)===t.category?e:[...e,t.category],[]),ci=new Set([`Table talk`,`Collecting and value`]),li=new Map;for(let e of ii)if(!ci.has(e.category))for(let t of e.spellings)li.has(t)||li.set(t,e);var ui=Math.max(...[...li.keys()].map(e=>e.split(` `).filter(Boolean).length)),di=new Map(ii.map(e=>[e.name,e])),ea=e=>di.get(e)??li.get(e.toLowerCase()),ta=(...e)=>e.map(ea).filter(e=>!!e);function na(e){let t=e.toLowerCase().trim();if(!t)return ii;let n=e=>{let n=e.search.split(`
`);return n.includes(t)?0:e.name.toLowerCase().startsWith(t)?1:n.some(e=>e.startsWith(t))?2:e.search.includes(t)?3:t.length>2&&(e.short+` `+e.detail).toLowerCase().includes(t)?4:9};return ii.map(e=>[n(e),e]).filter(e=>e[0]<9).sort((e,t)=>e[0]-t[0]||(e[1].name<t[1].name?-1:1)).map(e=>e[1])}var ra=new Set(`Creature.Artifact.Enchantment.Land.Instant.Sorcery.Spell.Ability.Controller.Owner.Battlefield.Hand.Library.Life.Damage.Power and toughness.Color.Mana.Commander.Token.Permanent.Create.Subtype.Copy.Reveal.Draw.Legend rule.Attack.Block.Graveyard.Until end of turn.Basic land.Planeswalker.Trade.Control.Priority.Stack.Case.Class.Clash.Void.Outlaw.Combo.Party.Politics.Tempo.Lord.Prepared.Vote`.split(`.`)),ia=new Set([`a`,`one`,`another`,`each`,`that`,`charge`]);function aa(e,t=!1){let n=e.toLowerCase().replaceAll(`’`,`'`).split(/[^\p{L}\p{N}'+\-/!]+/u).filter(Boolean),r=[];for(let e=0;e<n.length;){let i=1;for(let a=Math.min(ui,n.length-e);a>=1;a--){let o=n.slice(e,e+a).join(` `),s=li.get(o)??li.get(o.replace(/^[!\-/]+|[!\-/]+$/g,``));if(!s)continue;let c=s.name.startsWith(`Counter (m`)&&o===`counter`&&!(e>0&&ia.has(n[e-1]))?ea(`counter target`)??s:s;!t&&ra.has(c.name)||r.includes(c)||r.push(c),i=a;break}e+=i}return r}var oa=[`Regular`,`Foil`,`Etched`],sa=[`Near mint`,`Lightly played`,`Moderately played`,`Heavily played`,`Damaged`],ca=[1,.85,.7,.5,.3],la=[`Common`,`Uncommon`,`Rare`,`Mythic`,`Special`],ua=[`W`,`U`,`B`,`R`,`G`],da=e=>ua.filter((t,n)=>e&1<<n),eo=e=>`${e.board}-${e.card.p.id}-${e.finish}`;function to(e){return e.frontType.includes(`Legendary`)&&(e.isCreature||e.power!=null&&(e.frontType.includes(`Vehicle`)||e.frontType.includes(`Spacecraft`)))||e.text.includes(`can be your commander`)}function no(e){let t=[0,1,2].filter(t=>e.finishMask&1<<t);return t.length?t:[0]}var ro=(e,t)=>t===0?e.usd??e.usdFoil:t===1?e.usdFoil??e.usd:e.usdEtched??e.usdFoil??e.usd,io=e=>ro(e.card.p,e.finish)??0,ao=(e,t,n=!1)=>`https://cards.scryfall.io/${t}/${n?`back`:`front`}/${e[0]}/${e[1]}/${e}.jpg`;function oo(e){if(Number.isInteger(e*4)&&!Number.isInteger(e*2)){let t=Math.floor(e*10);return((t%2?t+1:t)/10).toFixed(1)}return e.toFixed(1)}var so=`In a main phase of your own turn, with nothing waiting on the stack.`,co=`At almost any moment, even on another player's turn.`,lo=e=>e.slice(0,1).toLowerCase()+e.slice(1),uo=e=>e.length>1?e.slice(0,-1).join(`, `)+` and `+e.at(-1):e[0]??``,es=(e,t)=>{let n=0,r=e.length;for(;n<r&&t.includes(e[n]);)n++;for(;r>n&&t.includes(e[r-1]);)r--;return e.slice(n,r)},ts=(e=``)=>/^[+-]?\d+$/.test(e),ns=e=>e.split(`{`).slice(1).filter(e=>e.includes(`}`)).map(e=>e.split(`}`)[0]),rs={W:`white`,U:`blue`,B:`black`,R:`red`,G:`green`};function is(e){let t=0,n=[],r=new Map,i=e=>r.set(e,(r.get(e)??0)+1);for(let r of ns(e))if(ts(r))t+=Number(r);else if(rs[r])i(rs[r]);else if(r===`C`)i(`colorless`);else if(r===`S`)i(`snow`);else if(r&&`XYZ`.includes(r))n.push(r);else if(r.includes(`/`)){let e=r.split(`/`),t=e.flatMap(e=>rs[e]??(e===`C`?`colorless`:[]));e.includes(`P`)?i(`${t.join(` or `)} (or 2 life)`):ts(e[0])&&t.length?i(`${t[0]} (or ${Number(e[0])} of any kind)`):i(t.join(` or `))}let a=[...new Set(n)].sort(),o=[];n.length&&o.push(`${a.join(` and `)} mana${n.length>a.length?`, paid ${n.length} times`:``} (you pick the number)`),t>0&&o.push(`${t} mana of any kind`);for(let[e,t]of r)o.push(`${t} ${e}`);return o.length?t>0||n.length?uo(o):uo(o)+` mana`:ns(e).includes(`0`)?`nothing`:``}function as(e){let t=[];for(let n of e.split(`, `)){let e=n.trim();if(e===`{T}`)t.push(`tap this card`);else if(e===`{Q}`)t.push(`untap this card`);else if(e.startsWith(`{E}`))t.push(`pay ${ns(e).length} energy`);else if(e.startsWith(`{`)&&e.endsWith(`}`)){let n=is(e);t.push(n===`nothing`?`pay nothing`:`pay ${n}`)}else t.length&&e&&!/^\p{Lu}/u.test(e)?t[t.length-1]+=`, `+e:t.push(lo(e))}return uo(t)}function os(e){let t=``,n=0,r=``,i=[];for(let a of e)a===`(`&&++n===1?r=``:a===`)`&&--n===0?i.push(r):n>0?r+=a:t+=a;return{text:t.replaceAll(`  `,` `).trim(),reminder:i.length?i.join(` `):null}}var ss=`Tap .Untap .Sacrifice .Discard .Pay .Exile .Remove .Return .Put .Reveal .Mill .Exert .Forage.Collect .Blight .Waterbend.Say .Unattach .Behold .Crew .Choose .Flip .Turn .Ask .Give .Have .Shuffle .Double .Roll .Search .Skip .Gain .Create .Spend .Transform `.split(`.`),cs=new Set(`Cycling.Landcycling.Flashback.Kicker.Multikicker.Morph.Megamorph.Disguise.Foretell.Suspend.Unearth.Madness.Escape.Evoke.Bestow.Buyback.Dash.Blitz.Overload.Jump-start.Retrace.Embalm.Eternalize.Encore.Disturb.Plot.Warp.Ninjutsu.Mutate.Emerge.Spectacle.Surge.Prowl.Awaken.Cleave.Entwine.Escalate.Fuse.Aftermath.Miracle.Reinforce.Scavenge.Transmute.Replicate.Splice.Harmonize.Mayhem.Sneak.Web-slinging.Freerunning.Impending.Prototype.More than meets the eye.Beam me up.Offspring.Squad.Craft.Dredge.Channel.Bloodrush.Forecast.Gift.Bargain.Spree.Tiered.Casualty.Conspire.Teamwork.Adventure`.split(`.`)),ls=new Set([`Unearth`,`Embalm`,`Eternalize`,`Encore`,`Scavenge`,`Transmute`,`Craft`,`Plot`,`Equip`,`Level up`,`Outlast`,`Reconfigure`,`Saddle`,`Station`]),us=new Set([`Cycling`,`Landcycling`,`Reinforce`,`Channel`,`Bloodrush`,`Crew`]),ds=new Set([`Everyday abilities`,`Other ways to cast or use a card`,`Other abilities`,`Commander`,`Bonus labels`]);function ec(e){if([...e].length>=160||e.endsWith(`.`)&&!e.includes(`—`))return null;for(let t of[`Partner with`,`Enchant`,`Equip`,`Hexproof from`,`Protection from`,`Craft with`,`Devour`])if(e.startsWith(t+` `)&&!e.includes(`, equip`)){let n=ea(t)??ea(t.split(` `)[0]);if(n)return[{term:n,text:e}]}let t=[];for(let n of e.replaceAll(`;`,`,`).split(`, `)){let r=n.trim(),i=r.toLowerCase(),a=r.split(/[ —]/).filter(Boolean),o;for(;a.length&&!o;){let e=a.join(` `).toLowerCase(),t=i.startsWith(e)?ea(e):void 0;t&&ds.has(t.category)&&(o=t),a.pop()}if(o)t.push({term:o,text:r});else if(t.length&&(e.includes(`—`)||i.startsWith(`and from`)||i.startsWith(`from `)))t[t.length-1].text+=`, `+r;else return null}return t.length?t:null}var tc=[[`Plains`,`W`,`white`],[`Island`,`U`,`blue`],[`Swamp`,`B`,`black`],[`Mountain`,`R`,`red`],[`Forest`,`G`,`green`]];function nc(e,t,n,r,i,a,o,s){let c=e.indexOf(` — `),l=e.slice(0,c);if(c>=0&&!l.includes(`{`)){let u=e.slice(c+3),d=l.toLowerCase();if(/^[IVX]+(, [IVX]+)*$/.test(l))return s(`Chapter`,`Chapter ${l}`,u,l===`I`?`This happens as soon as it arrives.`:l.startsWith(`I,`)?`This happens as soon as it arrives, and again for each chapter listed.`:`The story moves on by one chapter after you draw on each of your turns.`,null,aa(u+` chapter`));let f=u&&[...l].length<40?ec(l+`—`+u):null;if(u&&[...l].length<40&&(!f||f[0].term.category===`Bonus labels`)&&!d.startsWith(`choose`)&&!d.includes(` choose `)){let e=ea(l.replace(/ \d+$/,``));return nc(u,t,n,r,i,a,o,(t,n,r,i,a,o=[])=>s(t,e?`${e.name}: ${lo(n)}`:n,r,i,a,e?[e,...o.filter(t=>t!==e)]:o))}}let u=r.includes(`Planeswalker`)?/^([+−\-–]?(?:\d+|X)): /.exec(e)??/^\[([+−\-–]?(?:\d+|X))\]: /.exec(e):null;if(u){let t=u[1],n=e.slice(u[0].length),r=es(t,`+−-–`);return s(`Loyalty ability`,`Loyalty ${t}`,n,t.startsWith(`+`)?`Add ${r} loyalty to use this.`:r===`0`?`This does not change its loyalty.`:`Remove ${r} loyalty to use this. You need at least that much.`,`Once each turn for the whole card, in a main phase of your own turn, with nothing waiting on the stack.`,aa(n))}let d=/^(\d+)\+ \| /.exec(e);if(d)return nc(e.slice(d[0].length),e,n,r,i,a,[],(e,t,...n)=>s(e,`With ${d[1]} charge counters: ${lo(t)}`,...n));if(/^(LEVEL )?\d+(-\d+|\+)$/.test(e))return s(`Always on`,e.startsWith(`LEVEL`)?`Level ${e.slice(6)}`:`Level ${e}`,``,`With this many level counters it has the size and abilities shown next.`,null,ta(`Level up`));if(/^[\d*]+\/[\d*]+$/.test(e))return;let f=o.length?null:ec(e);if(f){for(let e of f){let t=e.term.name,r=f.length===1&&n!=null?` On this card: ${n}`:``;s(cs.has(t)?`Another way to use it`:ls.has(t)||us.has(t)?`You choose when`:`Ability`,t,e.text,e.term.short+(!r&&e.term.detail?` `+e.term.detail:``)+r,ls.has(t)?so:us.has(t)?co:null,[e.term])}return}if(!o.length&&n!=null&&!e.endsWith(`.`)&&[...e].length<60)return s(`Ability`,e.split(/[{—0-9]/)[0].trim(),e,n,null,aa(n));let p=aa(t),m=o.length?` `+function(e,t){let n=e.toLowerCase(),r=n.startsWith(`spree`);return(n.includes(`one or both`)?`Pick one of the ${t}, or both`:n.includes(`one or more`)||r?`Pick as many of the ${t} as you like`:n.includes(`choose two`)?`Pick two of the ${t}`:n.includes(`choose three`)?`Pick three of the ${t}`:n.includes(`any number`)?`Pick any number of the ${t}`:n.includes(`up to`)?`Pick up to the number shown`:`Pick one of the ${t}`)+(r||n.startsWith(`tiered`)?` and pay the cost next to it as well.`:`. You decide as you cast it or as the ability goes on the stack.`)}(e,o.length):``,h=e.toLowerCase(),g=n==null?``:` ${n}`,_=!o.length||!h.startsWith(`choose`)?function(e){let t=e.indexOf(`: `),n=e.slice(0,t);return t<0||n.includes(`"`)||!(n.includes(`{`)||ss.some(e=>n.startsWith(e)))?null:{cost:n,effect:e.slice(t+2)}}(e):null;if(_){if(/^Level \d+$/.test(_.effect))return s(`You choose when`,`Reach ${_.effect.toLowerCase()}`,t,`To do this, ${as(_.cost)}. You gain the abilities written below it and keep the ones above.`,so,ta(`Class`));let e=function(e,t){let n=t.toLowerCase(),r=(e+` `+t).toLowerCase();return n.startsWith(`add `)||n.includes(`. add `)||n.includes(` add {`)||n.includes(`add one mana`)?!n.includes(`target`)&&![`draw`,`mill`,`library`,`scry`,`surveil`].some(e=>r.includes(e)):!1}(_.cost,_.effect),i=_.cost.toLowerCase(),a=`To use it, ${as(_.cost)}.`;return _.cost.includes(`{T}`)&&r.includes(`Creature`)?a+=` A creature cannot do this on the turn it arrives, unless it has haste.`:e||_.cost.includes(`{T}`)||i.includes(`sacrifice this`)||i.includes(`discard this`)||(_.effect+(n??``)).includes(`once`)||(a+=` You can do it as often as you can pay.`),s(e?`Makes mana`:`You choose when`,e?`Get mana from it`:`Use its ability`,t,a+g+m,e?`Whenever you need to pay for something. Nobody can respond.`:function(e,t){let n=(e+` `+(t??``)).toLowerCase(),r=n.includes(`only as a sorcery`)||n.includes(`any time you could cast a sorcery`)?so:n.includes(`only during your turn`)?`At almost any moment of your own turn.`:n.includes(`only during your upkeep`)?`During your upkeep.`:co;return n.includes(`once each turn`)&&(r+=` Once each turn.`),n.includes(`activate only if`)&&(r+=` Only while the condition on the card is true.`),r}(_.effect,n),p)}if(/^(When|Whenever|At) /.test(e)){let e=(h.startsWith(`at `)?`This happens every time that moment comes.`:h.startsWith(`whenever`)?`This happens every time, not just once.`:`This happens when the event occurs.`)+(h.includes(`you may`)?` The part that says "you may" is up to you.`:` You do not pay for it, and you do not have a choice unless it says so.`);return s(`Happens by itself`,function(e){let t=e.split(`,`)[0],n=t.includes(`this `);return e.startsWith(`at the beginning`)?t.includes(`upkeep`)?`At upkeep`:t.includes(`end step`)?`At the end of the turn`:t.includes(`combat`)?`At the start of combat`:`At a set moment`:t.includes(` enters`)?n||t.startsWith(`when `)?`When it arrives`:`When something arrives`:t.includes(` dies`)?n?`When it dies`:`When something dies`:t.includes(`deals combat damage`)||t.includes(`deals damage`)?`When it deals damage`:t.includes(`attack`)?n?`When it attacks`:`When attacking`:t.includes(`cast`)?`When a spell is cast`:t.includes(`draw`)?`When a card is drawn`:`When something happens`}(function(e,t){let n=t.toLowerCase(),r=n.split(`,`)[0],i=r.split(` `)[0],a=e;for(let e of[n,r,i])[...e].length>2&&e!==`the`&&(a=a.replaceAll(e+` `,`this card `));return a}(h,i)),t,e+g+m,null,p)}let v=e.startsWith(`This spell costs`)||e.startsWith(`As an additional cost`);if(a){let e=v||h.includes(`rather than pay this spell's mana cost`)?`This changes what you pay as you cast it.`:h.includes(`target`)?`Choose the target as you cast it. If the target is gone when the spell resolves, nothing happens to it.`:o.length?``:`Follow the words in order when the spell resolves.`;return s(`What it does`,v?`Its cost`:`What it does`,t,(e+g+m).trim(),null,p)}let y=`Always on`,b=`This is true for as long as the card is in play.`;(h.startsWith(`equipped `)||h.startsWith(`enchanted `))&&(y=`While it is attached`,b=`This is true for as long as it is attached. Move or lose it and the bonus goes with it.`),h.includes(`enters tapped`)&&!h.includes(`tokens`)?(y=`It enters tapped`,b=h.includes(`unless`)||h.includes(`if you don't`)||h.includes(`you may`)?`Check the condition as it arrives. If it is not met, the card is turned sideways and cannot be used this turn.`:`It arrives turned sideways, so you cannot use it this turn.`):h.startsWith(`as `)&&!h.startsWith(`as long as`)||h.includes(` enters with `)||h.includes(` as it enters`)?(y=`As it arrives`,b=`You do this while it enters the battlefield. Nobody can respond in between.`):h.startsWith(`this spell`)||h.startsWith(`you may cast this`)||h.startsWith(`you may pay`)||h.startsWith(`as an additional cost`)||h.includes(`less to cast`)&&h.startsWith(`this`)?(y=`Casting it`,b=`This changes how or when you can cast it.`):h.includes(` instead`)&&(y=`Changes what happens`,b=`It swaps one event for another as it happens. Nobody can respond to the swap.`),s(`Always on`,y,t,b+g+m,null,p)}var rc=Symbol.for(`pv`),ic=0;function R(e,t,n,r,i,a){t||={};var o,s,c=t;if(`ref`in c&&typeof e!=`function`)for(s in c={},t)s==`ref`?o=t[s]:c[s]=t[s];var l={type:e,props:c,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:rc,__v:--ic,__i:-1,__u:0};return(i||a)&&(l.__source=i,l.__self=a),L.vnode&&L.vnode(l),l}var ac=Object.fromEntries(Object.entries(Object.assign({"/node_modules/lucide-static/icons/a-large-small.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-a-large-small"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 16 2.536-7.328a1.02 1.02 1 0 1 1.928 0L22 16" />
  <path d="M15.697 14h5.606" />
  <path d="m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16" />
  <path d="M3.304 13h6.392" />
</svg>
`,"/node_modules/lucide-static/icons/archive.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-archive"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="20" height="5" x="2" y="3" rx="1" />
  <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
  <path d="M10 12h4" />
</svg>
`,"/node_modules/lucide-static/icons/arrow-down-to-line.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-arrow-down-to-line"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 17V3" />
  <path d="m6 11 6 6 6-6" />
  <path d="M19 21H5" />
</svg>
`,"/node_modules/lucide-static/icons/arrow-left-right.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-arrow-left-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 3 4 7l4 4" />
  <path d="M4 7h16" />
  <path d="m16 21 4-4-4-4" />
  <path d="M20 17H4" />
</svg>
`,"/node_modules/lucide-static/icons/arrow-left.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-arrow-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m12 19-7-7 7-7" />
  <path d="M19 12H5" />
</svg>
`,"/node_modules/lucide-static/icons/arrow-right.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-arrow-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="m12 5 7 7-7 7" />
</svg>
`,"/node_modules/lucide-static/icons/bell.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-bell"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.268 21a2 2 0 0 0 3.464 0" />
  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
</svg>
`,"/node_modules/lucide-static/icons/book-a.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-book-a"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
  <path d="m8 13 4-7 4 7" />
  <path d="M9.1 11h5.7" />
</svg>
`,"/node_modules/lucide-static/icons/book-open.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-book-open"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 5v16" />
  <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />
</svg>
`,"/node_modules/lucide-static/icons/check.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6 9 17l-5-5" />
</svg>
`,"/node_modules/lucide-static/icons/chevron-down.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-chevron-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m6 9 6 6 6-6" />
</svg>
`,"/node_modules/lucide-static/icons/chevron-right.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-chevron-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m9 18 6-6-6-6" />
</svg>
`,"/node_modules/lucide-static/icons/chevrons-up-down.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-chevrons-up-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m7 15 5 5 5-5" />
  <path d="m7 9 5-5 5 5" />
</svg>
`,"/node_modules/lucide-static/icons/circle-check.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-circle-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="m16 9-5.5 5.5L8 12" />
</svg>
`,"/node_modules/lucide-static/icons/circle-dollar-sign.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-circle-dollar-sign"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
  <path d="M12 18V6" />
</svg>
`,"/node_modules/lucide-static/icons/circle.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-circle"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
</svg>
`,"/node_modules/lucide-static/icons/clock.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-clock"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 6v6l4 2" />
</svg>
`,"/node_modules/lucide-static/icons/cloud-off.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-cloud-off"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057" />
  <path d="M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78" />
  <path d="m2 2 20 20" />
</svg>
`,"/node_modules/lucide-static/icons/copy.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-copy"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
</svg>
`,"/node_modules/lucide-static/icons/corner-left-up.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-corner-left-up"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14 9 9 4 4 9" />
  <path d="M20 20h-7a4 4 0 0 1-4-4V4" />
</svg>
`,"/node_modules/lucide-static/icons/corner-right-down.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-corner-right-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m10 15 5 5 5-5" />
  <path d="M4 4h7a4 4 0 0 1 4 4v12" />
</svg>
`,"/node_modules/lucide-static/icons/crown.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-crown"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
  <path d="M5 21h14" />
</svg>
`,"/node_modules/lucide-static/icons/download.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-download"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 15V3" />
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <path d="m7 10 5 5 5-5" />
</svg>
`,"/node_modules/lucide-static/icons/droplet.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-droplet"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7" />
</svg>
`,"/node_modules/lucide-static/icons/ellipsis.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-ellipsis"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="1" />
  <circle cx="19" cy="12" r="1" />
  <circle cx="5" cy="12" r="1" />
</svg>
`,"/node_modules/lucide-static/icons/external-link.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-external-link"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 3h6v6" />
  <path d="M10 14 21 3" />
  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
</svg>
`,"/node_modules/lucide-static/icons/file-search.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-file-search"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
  <circle cx="11.5" cy="14.5" r="2.5" />
  <path d="M13.3 16.3 15 18" />
</svg>
`,"/node_modules/lucide-static/icons/flag.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-flag"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />
</svg>
`,"/node_modules/lucide-static/icons/footprints.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-footprints"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0" />
  <path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0" />
  <path d="M16 17h4" />
  <path d="M4 13h4" />
</svg>
`,"/node_modules/lucide-static/icons/gallery-horizontal-end.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-gallery-horizontal-end"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 7v10" />
  <path d="M6 5v14" />
  <rect width="12" height="18" x="10" y="3" rx="2" />
</svg>
`,"/node_modules/lucide-static/icons/gallery-vertical-end.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-gallery-vertical-end"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M7 2h10" />
  <path d="M5 6h14" />
  <rect width="18" height="12" x="3" y="10" rx="2" />
</svg>
`,"/node_modules/lucide-static/icons/gem.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-gem"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.5 3 8 9l4 13 4-13-2.5-6" />
  <path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z" />
  <path d="M2 9h20" />
</svg>
`,"/node_modules/lucide-static/icons/gift.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-gift"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 7v14" />
  <path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
  <path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" />
  <rect x="3" y="7" width="18" height="4" rx="1" />
</svg>
`,"/node_modules/lucide-static/icons/hand.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-hand"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
  <path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2" />
  <path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8" />
  <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
</svg>
`,"/node_modules/lucide-static/icons/house.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-house"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
</svg>
`,"/node_modules/lucide-static/icons/inbox.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-inbox"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
  <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" />
</svg>
`,"/node_modules/lucide-static/icons/infinity.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-infinity"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8" />
</svg>
`,"/node_modules/lucide-static/icons/layers.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-layers"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
  <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
  <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
</svg>
`,"/node_modules/lucide-static/icons/layout-grid.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-layout-grid"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="7" height="7" x="3" y="3" rx="1" />
  <rect width="7" height="7" x="14" y="3" rx="1" />
  <rect width="7" height="7" x="14" y="14" rx="1" />
  <rect width="7" height="7" x="3" y="14" rx="1" />
</svg>
`,"/node_modules/lucide-static/icons/lightbulb.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-lightbulb"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
  <path d="M9 18h6" />
  <path d="M10 22h4" />
</svg>
`,"/node_modules/lucide-static/icons/link.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-link"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" />
  <path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />
  <path d="m9 15 6-6" />
</svg>
`,"/node_modules/lucide-static/icons/list.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-list"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 5h.01" />
  <path d="M3 12h.01" />
  <path d="M3 19h.01" />
  <path d="M8 5h13" />
  <path d="M8 12h13" />
  <path d="M8 19h13" />
</svg>
`,"/node_modules/lucide-static/icons/minus.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-minus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
</svg>
`,"/node_modules/lucide-static/icons/mouse-pointer-click.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-mouse-pointer-click"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14 4.1 12 6" />
  <path d="m5.1 8-2.9-.8" />
  <path d="m6 12-1.9 2" />
  <path d="M7.2 2.2 8 5.1" />
  <path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" />
</svg>
`,"/node_modules/lucide-static/icons/package-open.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-package-open"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 22v-9" />
  <path d="M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.66 1.66 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z" />
  <path d="M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13" />
  <path d="M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.64 1.64 0 0 0 1.63 0z" />
</svg>
`,"/node_modules/lucide-static/icons/package.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-package"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
  <path d="M12 22V12" />
  <polyline points="3.29 7 12 12 20.71 7" />
  <path d="m7.5 4.27 9 5.15" />
</svg>
`,"/node_modules/lucide-static/icons/palette.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-palette"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
  <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
  <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
  <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
  <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
</svg>
`,"/node_modules/lucide-static/icons/pencil.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-pencil"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  <path d="m15 5 4 4" />
</svg>
`,"/node_modules/lucide-static/icons/plus.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="M12 5v14" />
</svg>
`,"/node_modules/lucide-static/icons/refresh-cw.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-refresh-cw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
  <path d="M21 3v5h-5" />
  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
  <path d="M8 16H3v5" />
</svg>
`,"/node_modules/lucide-static/icons/repeat.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-repeat"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m17 2 4 4-4 4" />
  <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
  <path d="m7 22-4-4 4-4" />
  <path d="M21 13v1a4 4 0 0 1-4 4H3" />
</svg>
`,"/node_modules/lucide-static/icons/rotate-ccw.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-rotate-ccw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  <path d="M3 3v5h5" />
</svg>
`,"/node_modules/lucide-static/icons/rotate-cw.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-rotate-cw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
  <path d="M21 3v5h-5" />
</svg>
`,"/node_modules/lucide-static/icons/scale.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-scale"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3v18" />
  <path d="m19 8 3 8a5 5 0 0 1-6 0zV7" />
  <path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1" />
  <path d="m5 8 3 8a5 5 0 0 1-6 0zV7" />
  <path d="M7 21h10" />
</svg>
`,"/node_modules/lucide-static/icons/search.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-search"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21 21-4.34-4.34" />
  <circle cx="11" cy="11" r="8" />
</svg>
`,"/node_modules/lucide-static/icons/settings.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-settings"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
  <circle cx="12" cy="12" r="3" />
</svg>
`,"/node_modules/lucide-static/icons/shield-check.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-shield-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  <path d="m9 12 2 2 4-4" />
</svg>
`,"/node_modules/lucide-static/icons/shield-half.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-shield-half"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  <path d="M12 22V2" />
</svg>
`,"/node_modules/lucide-static/icons/shield.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-shield"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
</svg>
`,"/node_modules/lucide-static/icons/sliders-horizontal.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-sliders-horizontal"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 5H3" />
  <path d="M12 19H3" />
  <path d="M14 3v4" />
  <path d="M16 17v4" />
  <path d="M21 12h-9" />
  <path d="M21 19h-5" />
  <path d="M21 5h-7" />
  <path d="M8 10v4" />
  <path d="M8 12H3" />
</svg>
`,"/node_modules/lucide-static/icons/smartphone.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-smartphone"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="6" y="2" width="12" height="20" rx="2" ry="2" />
  <path d="M12 18h.01" />
</svg>
`,"/node_modules/lucide-static/icons/snowflake.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-snowflake"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m10 20-1.25-2.5L6 18" />
  <path d="M10 4 8.75 6.5 6 6" />
  <path d="m14 20 1.25-2.5L18 18" />
  <path d="m14 4 1.25 2.5L18 6" />
  <path d="m17 21-3-6h-4" />
  <path d="m17 3-3 6 1.5 3" />
  <path d="M2 12h6.5L10 9" />
  <path d="m20 10-1.5 2 1.5 2" />
  <path d="M22 12h-6.5L14 15" />
  <path d="m4 10 1.5 2L4 14" />
  <path d="m7 21 3-6-1.5-3" />
  <path d="m7 3 3 6h4" />
</svg>
`,"/node_modules/lucide-static/icons/sparkles.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-sparkles"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
  <path d="M20 2v4" />
  <path d="M22 4h-4" />
  <circle cx="4" cy="20" r="2" />
</svg>
`,"/node_modules/lucide-static/icons/split.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-split"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 3h5v5" />
  <path d="M8 3H3v5" />
  <path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" />
  <path d="m15 9 6-6" />
</svg>
`,"/node_modules/lucide-static/icons/star.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-star"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
</svg>
`,"/node_modules/lucide-static/icons/sun.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-sun"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="4" />
  <path d="M12 2v2" />
  <path d="M12 20v2" />
  <path d="m4.93 4.93 1.41 1.41" />
  <path d="m17.66 17.66 1.41 1.41" />
  <path d="M2 12h2" />
  <path d="M20 12h2" />
  <path d="m6.34 17.66-1.41 1.41" />
  <path d="m19.07 4.93-1.41 1.41" />
</svg>
`,"/node_modules/lucide-static/icons/sunrise.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-sunrise"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3v6" />
  <path d="M16 17a4 4 0 0 0-8 0" />
  <path d="m19.07 9.93-1.41 1.41" />
  <path d="M2 17h2" />
  <path d="M20 17h2" />
  <path d="M22 21H2" />
  <path d="m4.93 9.93 1.41 1.41" />
  <path d="m9 6 3-3 3 3" />
</svg>
`,"/node_modules/lucide-static/icons/sunset.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-sunset"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 9V3" />
  <path d="m15 6-3 3-3-3" />
  <path d="M16 17a4 4 0 0 0-8 0" />
  <path d="m19.07 9.93-1.41 1.41" />
  <path d="M2 17h2" />
  <path d="M20 17h2" />
  <path d="M22 21H2" />
  <path d="m4.93 9.93 1.41 1.41" />
</svg>
`,"/node_modules/lucide-static/icons/swords.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-swords"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m13 19 6-6" />
  <path d="M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5" />
  <path d="m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586" />
  <path d="m16 16 4 4" />
  <path d="m19 21 2-2" />
  <path d="m5 14 4 4" />
  <path d="m5 21-2-2" />
  <path d="M7.5 16.5 4 20" />
</svg>
`,"/node_modules/lucide-static/icons/thumbs-up.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-thumbs-up"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88" />
  <path d="M7 10v12" />
</svg>
`,"/node_modules/lucide-static/icons/trash-2.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-trash-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 11v6" />
  <path d="M14 11v6" />
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  <path d="M3 6h18" />
  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
</svg>
`,"/node_modules/lucide-static/icons/triangle-alert.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-triangle-alert"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
  <path d="M12 9v4" />
  <path d="M12 17h.01" />
</svg>
`,"/node_modules/lucide-static/icons/trophy.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-trophy"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2" />
  <path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2" />
  <path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3" />
  <path d="M4 22h16" />
  <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" />
  <path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" />
</svg>
`,"/node_modules/lucide-static/icons/undo-2.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-undo-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 14 4 9l5-5" />
  <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" />
</svg>
`,"/node_modules/lucide-static/icons/unlink.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-unlink"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" />
  <path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />
  <path d="M17 20v2" />
  <path d="M2 7h2" />
  <path d="M20 17h2" />
  <path d="M7 2v2" />
</svg>
`,"/node_modules/lucide-static/icons/wand-sparkles.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-wand-sparkles"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" />
  <path d="m14 7 3 3" />
  <path d="M5 6v4" />
  <path d="M19 14v4" />
  <path d="M10 2v2" />
  <path d="M7 8H3" />
  <path d="M21 16h-4" />
  <path d="M11 3H9" />
</svg>
`,"/node_modules/lucide-static/icons/x.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`,"/node_modules/lucide-static/icons/zap.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-zap"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />
</svg>
`})).map(([e,t])=>[e.split(`/`).at(-1).replace(`.svg`,``),t.replace(/^[\s\S]*?<svg[^>]*>/,``).replace(`</svg>`,``)]));function z({name:e,size:t=20,class:n=``,label:r}){return R(`svg`,{class:`icon ${n}`,width:t,height:t,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`,role:r?`img`:void 0,"aria-label":r,"aria-hidden":!r||void 0,dangerouslySetInnerHTML:{__html:ac[e]??ac.circle}})}var oc={"flag.checkered":`flag`,"doc.text.magnifyingglass":`file-search`,"drop.circle":`droplet`,"square.on.square":`copy`,"arrow.triangle.2.circlepath":`refresh-cw`,"shield.lefthalf.filled":`shield-half`,"list.bullet.rectangle":`list`,"square.3.layers.3d":`layers`,"xmark.bin":`trash-2`,crown:`crown`,"sparkle.magnifyingglass":`gem`,"figure.walk":`footprints`,bolt:`zap`},sc=()=>{let[e,t]=location.hash.replace(/^#\/?/,``).split(`?`),n=e.split(`/`).filter(Boolean).map(e=>{try{return decodeURIComponent(e)}catch{return e}});return{path:n,query:new URLSearchParams(t),key:n.join(`/`)}},cc=sc(),lc=0,uc=new Set;history.scrollRestoration=`manual`;var dc=new Map,el=history.state?.at??Date.now(),tl=0;history.replaceState({at:el},``),addEventListener(`scroll`,()=>{tl||dc.set(el,scrollY)},{passive:!0});for(let e of[`wheel`,`touchstart`,`keydown`])addEventListener(e,()=>{tl=0},{passive:!0});addEventListener(`popstate`,()=>{let e=cc.key,t=history.state?.at;t?lc--:(history.replaceState({at:Date.now()},``),lc++),el=history.state.at,cc=sc(),uc.forEach(e=>e()),requestAnimationFrame(()=>{(function(e){let t=++tl,n=performance.now()+1200,r=()=>{t===tl&&(scrollTo({top:e,behavior:`instant`}),Math.abs(scrollY-e)>2&&performance.now()<n?requestAnimationFrame(r):tl=0)};r()})(t?dc.get(t)??0:0),cc.key!==e&&document.querySelector(`main`)?.focus({preventScroll:!0})})});function nl(){let[,e]=ct(e=>e+1,0);return M(()=>{let t=()=>e();return uc.add(t),()=>void uc.delete(t)},[]),cc}var B=(...e)=>`#/`+e.map(e=>encodeURIComponent(e)).join(`/`);function rl(e){history.replaceState(history.state,``,e),cc=sc(),uc.forEach(e=>e())}function il(){lc>0?history.back():al(`#/cards`)}var al=e=>{location.hash=e};function V(e){let t=new URLSearchParams(cc.query);for(let[n,r]of Object.entries(e))r?t.set(n,r):t.delete(n);let n=t.toString();history.replaceState(history.state,``,B(...cc.path)+(n?`?`+n:``)),cc=sc(),uc.forEach(e=>e())}var ol=[2,0].map(e=>new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`,minimumFractionDigits:e,maximumFractionDigits:e})),H=e=>e==null?`No price`:ol[+(e>=1e3)].format(e),sl=e=>e.toLocaleString(`en-US`),U=e=>`${sl(e)} card${e===1?``:`s`}`,cl=e=>`${Math.round(e*100)}%`,ll=(e,t=!1)=>new Date(e+`T12:00`).toLocaleDateString(`en-US`,t?{month:`long`,day:`numeric`,year:`numeric`}:{month:`short`,day:`numeric`}),ul=(...e)=>e.filter(Boolean).join(`, `),dl=e=>e.slice(0,1).toUpperCase()+e.slice(1),eu={T:`corner-right-down`,Q:`corner-left-up`,E:`zap`,S:`snowflake`},tu=e=>`WUBRG`.includes(e)?`var(--mana-${e.toLowerCase()})`:`var(--mana-c)`;function nu({s:e,size:t=17}){let[n,r]=e.split(`/`);return R(`span`,{class:`mana`,style:{width:`${t}px`,height:`${t}px`,fontSize:`${t*(e.length>1?.44:.66)}px`,background:r?`linear-gradient(135deg, ${tu(n)} 50%, ${tu(r)} 50%)`:tu(e)},children:eu[e]?R(z,{name:eu[e],size:t*.62}):e.replaceAll(`/`,``)})}function ru({cost:e,size:t=17}){return e?R(`span`,{class:`cost`,role:`img`,"aria-label":`Costs ${is(e)}`,children:e.split(`{`).slice(1).map((e,n)=>R(nu,{s:e.split(`}`)[0],size:t},n))}):null}function iu({mask:e,size:t=15}){let n=da(e),r={W:`white`,U:`blue`,B:`black`,R:`red`,G:`green`};return R(`span`,{class:`cost`,role:`img`,"aria-label":`Colors: ${n.map(e=>r[e]).join(`, `)||`colorless`}`,children:(n.length?n:[`C`]).map(e=>R(nu,{s:e,size:t},e))})}var au={T:`tap`,Q:`untap`,E:`energy`,W:`white`,U:`blue`,B:`black`,R:`red`,G:`green`,C:`colorless`,S:`snow`};function W({t:e,size:t=16}){return R(y,{children:e.split(/(\{[^{}]+\})/).map((e,n)=>e[0]===`{`&&e.endsWith(`}`)?R(`span`,{class:`inline-mana`,children:[R(`span`,{class:`hidden`,children:` ${au[e.slice(1,-1)]??e.slice(1,-1)} `}),R(`span`,{"aria-hidden":!0,children:R(nu,{s:e.slice(1,-1),size:t})})]},n):e)})}function G({card:e,size:t=`normal`,back:n=!1,eager:r=!1,class:i=``}){let a=ao(e.p.id,t,n),[o,s]=j(),c=o?.url===a?o:void 0;return R(`span`,{class:`card-image ${c?.ok?`loaded`:``} ${i}`,children:[!c?.ok&&R(`span`,{class:`card-name`,"aria-hidden":!0,children:e.o.frontName}),R(`img`,{src:a,alt:e.o.name,loading:r?`eager`:`lazy`,decoding:`async`,draggable:!1,onLoad:()=>s({url:a,ok:!0}),onError:()=>s({url:a,ok:!1})})]})}function ou({id:e,class:t=``}){return R(`span`,{class:`art ${t}`,"aria-hidden":!0,children:e&&R(`img`,{src:ao(e,`art_crop`),alt:``,loading:`lazy`,decoding:`async`,draggable:!1,onError:e=>{e.currentTarget.style.visibility=`hidden`}})})}function su(){let[e,t]=j(null);return M(()=>{if(!matchMedia(`(hover: hover) and (pointer: fine)`).matches)return;let e,n=n=>{let r=n.target.closest?.(`[data-peek]`);if(clearTimeout(e),!r)return t(null);e=setTimeout(()=>{let e=r.getBoundingClientRect(),n=e.left+Math.min(e.width,300)+16;t({id:r.dataset.peek,x:n+244<innerWidth?n:Math.max(8,e.left-244-16),y:Math.max(12,Math.min(innerHeight-340-12,e.top+e.height/2-170))})},140)},r=()=>{clearTimeout(e),t(null)};return addEventListener(`mouseover`,n),addEventListener(`scroll`,r,{passive:!0}),addEventListener(`popstate`,r),addEventListener(`pointerdown`,r),()=>{removeEventListener(`mouseover`,n),removeEventListener(`scroll`,r),removeEventListener(`popstate`,r),removeEventListener(`pointerdown`,r)}},[]),e&&R(`div`,{class:`peek`,style:{left:`${e.x}px`,top:`${e.y}px`},"aria-hidden":!0,children:R(`img`,{src:ao(e.id,`normal`),alt:``})})}var cu=e=>B(`card`,e.p.id);function lu({card:e,price:t,note:n}){return R(`a`,{class:`tile`,href:cu(e),children:[R(G,{card:e}),t!==void 0&&R(`span`,{class:`tile-line`,children:[R(`b`,{children:H(t)}),n&&R(`span`,{children:n})]})]})}function uu({card:e,sub:t,children:n,href:r}){return R(`a`,{class:`row`,href:r??cu(e),"data-peek":e.p.id,children:[R(`span`,{class:`thumb`,children:R(G,{card:e,size:`small`})}),R(`span`,{class:`grow`,children:[R(`span`,{class:`row-title`,children:e.o.frontName}),R(`span`,{class:`sub`,children:t??`${e.p.setName} #${e.p.number}`})]}),n&&R(`span`,{class:`row-end`,children:n})]})}function K({title:e,kids:t,back:n,actions:r,wide:i,children:a}){return M(()=>{document.title=e===`Grimoire`?e:`${e} · Grimoire`},[e]),R(`div`,{class:`page ${i?`wide`:``}`,children:[R(`header`,{class:`page-head`,children:[R(`div`,{class:`grow`,children:[n&&R(`a`,{class:`back`,href:n.href,onClick:n.run&&(e=>{e.preventDefault(),n.run()}),children:[R(z,{name:`arrow-left`,size:16}),n.title]}),R(`h1`,{children:e}),t]}),r&&R(`div`,{class:`actions`,children:r})]}),a]})}function q({title:e,more:t,foot:n,children:r,class:i=``,bare:a}){return R(`section`,{class:`section ${i}`,children:[e&&R(`div`,{class:`section-head`,children:[R(`h2`,{children:e}),t]}),a?r:R(`div`,{class:`panel`,children:r}),n&&R(`p`,{class:`foot`,children:n})]})}function J({icon:e,title:t,sub:n,href:r,onClick:i,end:a}){let o=R(y,{children:[e&&R(z,{name:e,size:22,class:`tint`}),R(`span`,{class:`grow`,children:[R(`span`,{class:`row-title`,children:t}),n&&R(`span`,{class:`sub`,children:n})]}),a,(r||i)&&R(z,{name:`chevron-right`,size:16,class:`faint`})]});return r?R(`a`,{class:`row`,href:r,children:o}):i?R(`button`,{class:`row`,type:`button`,onClick:i,children:o}):R(`div`,{class:`row`,children:o})}var Y=({name:e,children:t})=>R(`div`,{class:`fact`,children:[R(`span`,{children:e}),R(`span`,{children:t})]}),X=({label:e=`Loading`})=>R(`div`,{class:`spinner`,role:`status`,children:R(`span`,{class:`hidden`,children:e})});function Z({icon:e,title:t,children:n,actions:r}){return R(`div`,{class:`empty`,children:[R(z,{name:e,size:40}),R(`h2`,{children:t}),n&&R(`p`,{children:n}),r&&R(`div`,{class:`actions`,children:r})]})}function Q({icon:e,kind:t=`plain`,small:n,iconOnly:r,children:i,...a}){let o=r&&typeof i==`string`?i:void 0;return R(`button`,{type:`button`,class:`button ${t} ${n?`small`:``} ${r?`only`:``}`,"aria-label":o,title:o,...a,children:[e&&R(z,{name:e,size:n?16:18}),!o&&i]})}var du=({icon:e,kind:t=`plain`,href:n,children:r})=>R(`a`,{class:`button ${t}`,href:n,children:[e&&R(z,{name:e,size:18}),r]}),ed=({on:e,onClick:t,children:n})=>R(`button`,{type:`button`,class:`chip`,"aria-pressed":!!e,onClick:t,children:n});function td({value:e,options:t,onChange:n,label:r}){return R(`div`,{class:`tabs`,role:`group`,"aria-label":r,children:t.map(([t,r])=>R(`button`,{type:`button`,"aria-pressed":t===e,onClick:()=>n(t),children:r},t))})}function nd({value:e,options:t,onChange:n,label:r}){return R(`span`,{class:`select`,children:[R(`select`,{"aria-label":r,title:r,value:e,onChange:e=>n(e.currentTarget.value),children:t.map(([e,t])=>R(`option`,{value:e,children:t},e))}),R(z,{name:`chevrons-up-down`,size:14})]})}function rd({value:e,onInput:t,placeholder:n,autofocus:r}){let i=ut(null);return M(()=>{r&&i.current?.focus()},[]),R(`label`,{class:`search`,children:[R(z,{name:`search`,size:18}),R(`input`,{ref:i,type:`search`,value:e,placeholder:n,"aria-label":n,autocomplete:`off`,autocorrect:`off`,spellcheck:!1,onInput:e=>t(e.currentTarget.value)}),e&&R(`button`,{type:`button`,"aria-label":`Clear`,onClick:()=>{t(``),i.current?.focus()},children:R(z,{name:`x`,size:16})})]})}function id(e=``){let[t,n]=j(e),[r,i]=j(e);return M(()=>{let e=setTimeout(()=>i(t),t?160:0);return()=>clearTimeout(e)},[t]),[t,r,n]}function ad({label:e,icon:t=`ellipsis`,items:n,small:r,children:i,kind:a=`plain`}){let o=en(),s=ut(null),[c,l]=j(!1),u=e=>{let t=s.current,n=e.getBoundingClientRect();t.showPopover();let r=t.offsetWidth,i=t.offsetHeight;t.style.left=`${Math.max(8,Math.min(innerWidth-r-8,n.right-r))}px`,t.style.top=`${n.bottom+6+i<innerHeight?n.bottom+6:Math.max(8,n.top-i-6)}px`,t.querySelector(`button`)?.focus()};return M(()=>{let e=()=>s.current?.matches(`:popover-open`)&&s.current.hidePopover();return addEventListener(`scroll`,e,{passive:!0}),()=>removeEventListener(`scroll`,e)},[]),R(y,{children:[R(`button`,{type:`button`,class:`button ${a} ${r?`small`:``} ${i?``:`only`}`,"aria-haspopup":`menu`,"aria-expanded":c,"aria-controls":o,"aria-label":i?void 0:e,title:i?void 0:e,onClick:e=>{e.preventDefault(),e.stopPropagation(),c?s.current.hidePopover():u(e.currentTarget)},children:[R(z,{name:t,size:r?16:18}),i]}),R(`div`,{ref:s,id:o,class:`menu`,role:`menu`,popover:`auto`,"aria-label":e,onKeyDown:e=>{let t=[...s.current.querySelectorAll(`button`)],n=t.indexOf(document.activeElement),r=e.key===`ArrowDown`?n+1:e.key===`ArrowUp`?n-1:e.key===`Home`?0:e.key===`End`?-1:null;r!=null&&(e.preventDefault(),t.at(r%t.length)?.focus())},onToggle:e=>l(e.newState===`open`),children:n.map(e=>R(`button`,{type:`button`,role:e.checked===void 0?`menuitem`:`menuitemradio`,"aria-checked":e.checked,class:e.danger?`danger`:``,onClick:()=>{s.current.hidePopover(),e.run()},children:[e.icon&&R(z,{name:e.icon,size:17}),R(`span`,{children:e.title}),e.checked&&R(z,{name:`check`,size:16})]},e.title))})]})}var od=0;function sd({title:e,onClose:t,children:n,size:r=`medium`,foot:i,plain:a}){let o=ut(null),s=en();lt(()=>{let e=document.activeElement;return o.current.showModal(),od++,document.documentElement.classList.add(`locked`),()=>{--od||document.documentElement.classList.remove(`locked`),e?.focus?.({preventScroll:!0})}},[]),M(()=>(addEventListener(`popstate`,t),()=>removeEventListener(`popstate`,t)));let c=ut(!1);return R(`dialog`,{ref:o,class:`${r} ${a?`plain`:``}`,"aria-labelledby":s,onCancel:e=>{e.preventDefault(),t()},onPointerDown:e=>{c.current=e.target===o.current},onClick:e=>{c.current&&e.target===o.current&&t()},children:[R(`div`,{class:`dialog`,children:[R(`header`,{children:[R(`h2`,{id:s,children:e}),R(Q,{icon:`x`,kind:`quiet`,iconOnly:!0,onClick:t,children:`Close`})]}),R(`div`,{class:`dialog-body`,children:n}),i&&R(`footer`,{children:i})]}),R(ud,{})]})}function cd({title:e,children:t,action:n,danger:r,onYes:i,onClose:a}){return R(sd,{title:e,size:`small`,onClose:a,foot:R(y,{children:[R(Q,{onClick:a,children:`Cancel`}),R(Q,{kind:r?`danger`:`main`,onClick:()=>{a(),i()},children:n})]}),children:R(`p`,{children:t})})}function ld({card:e,onClose:t,extra:n}){let[r,i]=j(!1);return R(sd,{title:e.o.frontName,size:`small`,plain:!0,onClose:t,foot:R(y,{children:[e.p.twoFaced&&R(Q,{icon:`refresh-cw`,onClick:()=>i(!r),children:`Turn over`}),n,R(du,{href:cu(e),children:`About this card`})]}),children:R(G,{card:e,size:`large`,back:r,eager:!0})})}function ud(){let{toast:e}=ar();return R(`div`,{class:`toasts`,"aria-live":`polite`,role:`status`,onMouseEnter:()=>ei(!0),onMouseLeave:()=>ei(!1),onFocusIn:()=>ei(!0),onFocusOut:()=>ei(!1),children:e&&R(`div`,{class:`toast`,children:[e.icon&&R(z,{name:e.icon,size:18,class:`tint`}),R(`span`,{children:e.text}),e.actions?.map(e=>R(`button`,{type:`button`,onClick:()=>{F(null),e.run()},children:e.title},e.title))]},e.text)})}var dd=({score:e,big:t})=>R(`span`,{class:`score ${t?`big`:``}`,role:`img`,"aria-label":`Strength ${e} of 100`,children:[R(`b`,{children:e}),R(`span`,{children:`of 100`})]}),ef=({level:e,gray:t})=>R(`span`,{class:`level ${t?`gray`:``}`,"aria-hidden":!0,children:R(`span`,{style:{width:`${Math.max(3,e*100)}%`}})}),tf=({rating:e})=>R(`span`,{class:`fit`,role:`img`,"aria-label":`Fit ${e} of 5`,children:[1,2,3,4,5].map(t=>R(`i`,{class:t<=e?`on`:``},t))});function nf(e,t,n){let[r,i]=j(t),a=ut(null);return M(()=>{i(t)},[n]),M(()=>{if(!a.current)return;let e=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&i(e=>e+t)},{rootMargin:`1200px`});return e.observe(a.current),()=>e.disconnect()},[r,e.length]),[e.slice(0,r),r<e.length?R(`div`,{ref:a,class:`more-below`,children:R(X,{})}):null]}var rf=e=>({title:`Open deck`,run:()=>{location.hash=`#/deck/${e}`}}),af=(e,t)=>I({text:`Added ${e.o.frontName}`},`addCard`,e.p.id,t);async function of(e){await I({text:e=>`Added ${U(e.count)}`,actions:e=>e.deckID==null?[]:[rf(e.deckID)]},`addPrecon`,e)}function sf({onPick:e,start:t=``}){let[n,r,i]=id(t),a=lr(`search`,r,60),[o,s]=j(null),[c,l]=j(0);M(()=>l(0),[r]);let u=r?a??[]:[];return R(`div`,{class:`card-search`,onKeyDown:t=>{if(u.length&&t.target.tagName===`INPUT`){if(t.key===`ArrowDown`||t.key===`ArrowUp`){t.preventDefault();let e=Math.max(0,Math.min(u.length-1,c+(t.key===`ArrowDown`?1:-1)));l(e),document.getElementById(`found-${e}`)?.scrollIntoView({block:`nearest`})}t.key===`Enter`&&n===r&&(t.preventDefault(),e(u[c]))}},children:[R(rd,{value:n,onInput:i,placeholder:`Card name`,autofocus:!0}),R(`div`,{class:`results`,children:r?a&&!a.length?R(Z,{icon:`search`,title:`No card named “${r}”`,children:`Check the spelling, or try part of the name.`}):a?u.map((t,n)=>R(`div`,{id:`found-${n}`,class:`row split ${n===c?`at`:``}`,children:[R(`button`,{type:`button`,class:`row-main`,onClick:()=>e(t),"data-peek":t.p.id,children:[R(`span`,{class:`thumb`,children:R(G,{card:t,size:`small`})}),R(`span`,{class:`grow`,children:[R(`span`,{class:`row-title`,children:t.o.frontName}),R(`span`,{class:`sub`,children:t.o.typeLine})]}),R(`span`,{class:`number soft`,children:H(ro(t.p,no(t.p)[0]))})]}),R(Q,{small:!0,kind:`quiet`,onClick:()=>s(t),children:`Version`})]},t.o.id)):R(X,{}):R(Z,{icon:`search`,title:`Search every card`,children:`Press Return or select a card to add its newest printing. Choose Version for a specific one.`})}),o&&R(uf,{oracle:o.o.id,onClose:()=>s(null),onPick:e})]})}function cf({onDone:e}){let[t,n]=j(``),[r,i]=j(null),[a,o]=j(!1);return M(()=>{if(!t.trim())return i(null);let e=setTimeout(()=>(e=>or(`readList`,e))(t).then(i),250);return()=>clearTimeout(e)},[t]),R(`div`,{class:`form`,children:[R(`label`,{class:`field`,children:[R(`span`,{children:`One card per line`}),R(`textarea`,{rows:11,value:t,spellcheck:!1,placeholder:`4 Lightning Bolt
Sol Ring
1 Command Tower (CMR) 350 *F*`,onInput:e=>n(e.currentTarget.value)})]}),R(`p`,{class:`foot`,children:`Put a number in front for several copies. A set code and number pick the exact version, and *F* means foil. Without them you get the newest regular printing.`}),r&&r.missing.length>0&&R(`div`,{class:`notice warn`,children:[R(z,{name:`triangle-alert`,size:18}),R(`div`,{children:[R(`b`,{children:`Not found: `}),r.missing.join(`, `)]})]}),R(Q,{kind:`main`,disabled:!r?.count||a,onClick:async()=>{o(!0);let n=await I({text:e=>`Added ${U(e)}`},`addList`,t,`Typed list`);o(!1),n!==void 0&&e()},children:r?.count?`Add ${U(r.count)}`:`Add cards`})]})}function lf({onClose:e,start:t}){let[n,r]=j(`one`);return R(sd,{title:`Add cards`,size:`large`,onClose:e,children:[R(td,{label:`Way to add`,value:n,onChange:r,options:[[`one`,`Search`],[`many`,`Type or paste a list`]]}),n===`one`?R(sf,{onPick:e=>void af(e),start:t}):R(cf,{onDone:e})]})}function uf({oracle:e,current:t,onPick:n,onClose:r}){let i=P(`printings`,e);return R(sd,{title:`Choose a version`,size:`large`,onClose:r,children:i?R(`div`,{class:`versions`,children:i.map(e=>R(`button`,{type:`button`,class:e.p.id===t?`current`:``,"aria-current":e.p.id===t,onClick:()=>{n(e),r()},children:[R(G,{card:e}),R(`b`,{children:[e.p.setName,` #`,e.p.number]}),R(`span`,{class:`soft`,children:ul(la[e.p.rarity],e.p.treatment,e.p.released.slice(0,4))}),R(`span`,{class:`number`,children:no(e.p).map(t=>t?`${H(ro(e.p,t))} ${oa[t].toLowerCase()}`:H(ro(e.p,t))).join(`, `)})]},e.p.id))}):R(X,{})})}var df=function(e,t){let n=e,r=ep[t],i=null,a=0,o=null,s=[],c={},l=function(e,t){a=n*4+17,i=function(e){let t=Array(e);for(let n=0;n<e;n+=1){t[n]=Array(e);for(let r=0;r<e;r+=1)t[n][r]=null}return t}(a),u(0,0),u(a-7,0),u(0,a-7),p(),f(),h(e,t),n>=7&&m(e),o??=v(n,r,s),g(o,t)},u=function(e,t){for(let n=-1;n<=7;n+=1)if(!(e+n<=-1||a<=e+n))for(let r=-1;r<=7;r+=1)t+r<=-1||a<=t+r||(0<=n&&n<=6&&(r==0||r==6)||0<=r&&r<=6&&(n==0||n==6)||2<=n&&n<=4&&2<=r&&r<=4?i[e+n][t+r]=!0:i[e+n][t+r]=!1)},d=function(){let e=0,t=0;for(let n=0;n<8;n+=1){l(!0,n);let r=np.getLostPoint(c);(n==0||e>r)&&(e=r,t=n)}return t},f=function(){for(let e=8;e<a-8;e+=1)i[e][6]??(i[e][6]=e%2==0);for(let e=8;e<a-8;e+=1)i[6][e]??(i[6][e]=e%2==0)},p=function(){let e=np.getPatternPosition(n);for(let t=0;t<e.length;t+=1)for(let n=0;n<e.length;n+=1){let r=e[t],a=e[n];if(i[r][a]==null)for(let e=-2;e<=2;e+=1)for(let t=-2;t<=2;t+=1)e==-2||e==2||t==-2||t==2||e==0&&t==0?i[r+e][a+t]=!0:i[r+e][a+t]=!1}},m=function(e){let t=np.getBCHTypeNumber(n);for(let n=0;n<18;n+=1){let r=!e&&(t>>n&1)==1;i[Math.floor(n/3)][n%3+a-8-3]=r}for(let n=0;n<18;n+=1){let r=!e&&(t>>n&1)==1;i[n%3+a-8-3][Math.floor(n/3)]=r}},h=function(e,t){let n=r<<3|t,o=np.getBCHTypeInfo(n);for(let t=0;t<15;t+=1){let n=!e&&(o>>t&1)==1;t<6?i[t][8]=n:t<8?i[t+1][8]=n:i[a-15+t][8]=n}for(let t=0;t<15;t+=1){let n=!e&&(o>>t&1)==1;t<8?i[8][a-t-1]=n:t<9?i[8][15-t-1+1]=n:i[8][15-t-1]=n}i[a-8][8]=!e},g=function(e,t){let n=-1,r=a-1,o=7,s=0,c=np.getMaskFunction(t);for(let t=a-1;t>0;t-=2)for(t==6&&--t;;){for(let n=0;n<2;n+=1)if(i[r][t-n]==null){let a=!1;s<e.length&&(a=(e[s]>>>o&1)==1),c(r,t-n)&&(a=!a),i[r][t-n]=a,--o==-1&&(s+=1,o=7)}if((r+=n)<0||a<=r){r-=n,n=-n;break}}},_=function(e,t){let n=0,r=0,i=0,a=Array(t.length),o=Array(t.length);for(let s=0;s<t.length;s+=1){let c=t[s].dataCount,l=t[s].totalCount-c;r=Math.max(r,c),i=Math.max(i,l),a[s]=Array(c);for(let t=0;t<a[s].length;t+=1)a[s][t]=255&e.getBuffer()[t+n];n+=c;let u=np.getErrorCorrectPolynomial(l),d=ip(a[s],u.getLength()-1).mod(u);o[s]=Array(u.getLength()-1);for(let e=0;e<o[s].length;e+=1){let t=e+d.getLength()-o[s].length;o[s][e]=t>=0?d.getAt(t):0}}let s=0;for(let e=0;e<t.length;e+=1)s+=t[e].totalCount;let c=Array(s),l=0;for(let e=0;e<r;e+=1)for(let n=0;n<t.length;n+=1)e<a[n].length&&(c[l]=a[n][e],l+=1);for(let e=0;e<i;e+=1)for(let n=0;n<t.length;n+=1)e<o[n].length&&(c[l]=o[n][e],l+=1);return c},v=function(e,t,n){let r=ap.getRSBlocks(e,t),i=op();for(let t=0;t<n.length;t+=1){let r=n[t];i.put(r.getMode(),4),i.put(r.getLength(),np.getLengthInBits(r.getMode(),e)),r.write(i)}let a=0;for(let e=0;e<r.length;e+=1)a+=r[e].dataCount;if(i.getLengthInBits()>a*8)throw`code length overflow. (`+i.getLengthInBits()+`>`+a*8+`)`;for(i.getLengthInBits()+4<=a*8&&i.put(0,4);i.getLengthInBits()%8!=0;)i.putBit(!1);for(;!(i.getLengthInBits()>=a*8||(i.put(236,8),i.getLengthInBits()>=a*8));)i.put(17,8);return _(i,r)};c.addData=function(e,t){t||=`Byte`;let n=null;switch(t){case`Numeric`:n=sp(e);break;case`Alphanumeric`:n=cp(e);break;case`Byte`:n=lp(e);break;case`Kanji`:n=up(e);break;default:throw`mode:`+t}s.push(n),o=null},c.isDark=function(e,t){if(e<0||a<=e||t<0||a<=t)throw e+`,`+t;return i[e][t]},c.getModuleCount=function(){return a},c.make=function(){if(n<1){let e=1;for(;e<40;e++){let t=ap.getRSBlocks(e,r),n=op();for(let t=0;t<s.length;t++){let r=s[t];n.put(r.getMode(),4),n.put(r.getLength(),np.getLengthInBits(r.getMode(),e)),r.write(n)}let i=0;for(let e=0;e<t.length;e++)i+=t[e].dataCount;if(n.getLengthInBits()<=i*8)break}n=e}l(!1,d())},c.createTableTag=function(e,t){e||=2,t=t===void 0?e*4:t;let n=``;n+=`<table style="`,n+=` border-width: 0px; border-style: none;`,n+=` border-collapse: collapse;`,n+=` padding: 0px; margin: `+t+`px;`,n+=`">`,n+=`<tbody>`;for(let t=0;t<c.getModuleCount();t+=1){n+=`<tr>`;for(let r=0;r<c.getModuleCount();r+=1)n+=`<td style="`,n+=` border-width: 0px; border-style: none;`,n+=` border-collapse: collapse;`,n+=` padding: 0px; margin: 0px;`,n+=` width: `+e+`px;`,n+=` height: `+e+`px;`,n+=` background-color: `,n+=c.isDark(t,r)?`#000000`:`#ffffff`,n+=`;`,n+=`"/>`;n+=`</tr>`}return n+=`</tbody>`,n+=`</table>`},c.createSvgTag=function(e,t,n,r){let i={};typeof arguments[0]==`object`&&(i=arguments[0],e=i.cellSize,t=i.margin,n=i.alt,r=i.title),e||=2,t=t===void 0?e*4:t,n=typeof n==`string`?{text:n}:n||{},n.text=n.text||null,n.id=n.text?n.id||`qrcode-description`:null,r=typeof r==`string`?{text:r}:r||{},r.text=r.text||null,r.id=r.text?r.id||`qrcode-title`:null;let a=c.getModuleCount()*e+t*2,o,s,l,u,d=``,f;for(f=`l`+e+`,0 0,`+e+` -`+e+`,0 0,-`+e+`z `,d+=`<svg version="1.1" xmlns="http://www.w3.org/2000/svg"`,d+=i.scalable?``:` width="`+a+`px" height="`+a+`px"`,d+=` viewBox="0 0 `+a+` `+a+`" `,d+=` preserveAspectRatio="xMinYMin meet"`,d+=r.text||n.text?` role="img" aria-labelledby="`+y([r.id,n.id].join(` `).trim())+`"`:``,d+=`>`,d+=r.text?`<title id="`+y(r.id)+`">`+y(r.text)+`</title>`:``,d+=n.text?`<description id="`+y(n.id)+`">`+y(n.text)+`</description>`:``,d+=`<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>`,d+=`<path d="`,l=0;l<c.getModuleCount();l+=1)for(u=l*e+t,o=0;o<c.getModuleCount();o+=1)c.isDark(l,o)&&(s=o*e+t,d+=`M`+s+`,`+u+f);return d+=`" stroke="transparent" fill="black"/>`,d+=`</svg>`},c.createDataURL=function(e,t){e||=2,t=t===void 0?e*4:t;let n=c.getModuleCount()*e+t*2,r=t,i=n-t;return rm(n,n,function(t,n){if(r<=t&&t<i&&r<=n&&n<i){let i=Math.floor((t-r)/e),a=Math.floor((n-r)/e);return+!c.isDark(a,i)}return 1})},c.createImgTag=function(e,t,n){e||=2,t=t===void 0?e*4:t;let r=c.getModuleCount()*e+t*2,i=``;return i+=`<img`,i+=` src="`,i+=c.createDataURL(e,t),i+=`"`,i+=` width="`,i+=r,i+=`"`,i+=` height="`,i+=r,i+=`"`,n&&(i+=` alt="`,i+=y(n),i+=`"`),i+=`/>`};let y=function(e){let t=``;for(let n=0;n<e.length;n+=1){let r=e.charAt(n);switch(r){case`<`:t+=`&lt;`;break;case`>`:t+=`&gt;`;break;case`&`:t+=`&amp;`;break;case`"`:t+=`&quot;`;break;default:t+=r}}return t},b=function(e){e=e===void 0?2:e;let t=+c.getModuleCount()+e*2,n=e,r=t-e,i,a,o,s,l,u={"██":`█`,"█ ":`▀`," █":`▄`,"  ":` `},d={"██":`▀`,"█ ":`▀`," █":` `,"  ":` `},f=``;for(i=0;i<t;i+=2){for(o=Math.floor((i-n)/1),s=Math.floor((i+1-n)/1),a=0;a<t;a+=1)l=`█`,n<=a&&a<r&&n<=i&&i<r&&c.isDark(o,Math.floor((a-n)/1))&&(l=` `),n<=a&&a<r&&n<=i+1&&i+1<r&&c.isDark(s,Math.floor((a-n)/1))?l+=` `:l+=`█`,f+=e<1&&i+1>=r?d[l]:u[l];f+=`
`}return t%2&&e>0?f.substring(0,f.length-t-1)+Array(t+1).join(`▀`):f.substring(0,f.length-1)};return c.createASCII=function(e,t){if((e||=1)<2)return b(t);--e,t=t===void 0?e*2:t;let n=c.getModuleCount()*e+t*2,r=t,i=n-t,a,o,s,l,u=Array(e+1).join(`██`),d=Array(e+1).join(`  `),f=``,p=``;for(a=0;a<n;a+=1){for(s=Math.floor((a-r)/e),p=``,o=0;o<n;o+=1)l=1,r<=o&&o<i&&r<=a&&a<i&&c.isDark(s,Math.floor((o-r)/e))&&(l=0),p+=l?u:d;for(s=0;s<e;s+=1)f+=p+`
`}return f.substring(0,f.length-1)},c.renderTo2dContext=function(e,t){t||=2;let n=c.getModuleCount();for(let r=0;r<n;r++)for(let i=0;i<n;i++)e.fillStyle=c.isDark(r,i)?`black`:`white`,e.fillRect(i*t,r*t,t,t)},c};df.stringToBytes=function(e){let t=[];for(let n=0;n<e.length;n+=1){let r=e.charCodeAt(n);t.push(r&255)}return t},df.createStringToBytes=function(e,t){let n=function(){let n=tm(e),r=function(){let e=n.read();if(e==-1)throw`eof`;return e},i=0,a={};for(;;){let e=n.read();if(e==-1)break;let t=r(),o=r(),s=r(),c=String.fromCharCode(e<<8|t);a[c]=o<<8|s,i+=1}if(i!=t)throw i+` != `+t;return a}();return function(e){let t=[];for(let r=0;r<e.length;r+=1){let i=e.charCodeAt(r);if(i<128)t.push(i);else{let i=n[e.charAt(r)];typeof i==`number`?(i&255)==i?t.push(i):(t.push(i>>>8),t.push(i&255)):t.push(63)}}return t}};var $={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},ep={L:1,M:0,Q:3,H:2},tp={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},np=function(){let e=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t={},n=function(e){let t=0;for(;e!=0;)t+=1,e>>>=1;return t};return t.getBCHTypeInfo=function(e){let t=e<<10;for(;n(t)-n(1335)>=0;)t^=1335<<n(t)-n(1335);return(e<<10|t)^21522},t.getBCHTypeNumber=function(e){let t=e<<12;for(;n(t)-n(7973)>=0;)t^=7973<<n(t)-n(7973);return e<<12|t},t.getPatternPosition=function(t){return e[t-1]},t.getMaskFunction=function(e){switch(e){case tp.PATTERN000:return function(e,t){return(e+t)%2==0};case tp.PATTERN001:return function(e,t){return e%2==0};case tp.PATTERN010:return function(e,t){return t%3==0};case tp.PATTERN011:return function(e,t){return(e+t)%3==0};case tp.PATTERN100:return function(e,t){return(Math.floor(e/2)+Math.floor(t/3))%2==0};case tp.PATTERN101:return function(e,t){return e*t%2+e*t%3==0};case tp.PATTERN110:return function(e,t){return(e*t%2+e*t%3)%2==0};case tp.PATTERN111:return function(e,t){return(e*t%3+(e+t)%2)%2==0};default:throw`bad maskPattern:`+e}},t.getErrorCorrectPolynomial=function(e){let t=ip([1],0);for(let n=0;n<e;n+=1)t=t.multiply(ip([1,rp.gexp(n)],0));return t},t.getLengthInBits=function(e,t){if(1<=t&&t<10)switch(e){case $.MODE_NUMBER:return 10;case $.MODE_ALPHA_NUM:return 9;case $.MODE_8BIT_BYTE:case $.MODE_KANJI:return 8;default:throw`mode:`+e}else if(t<27)switch(e){case $.MODE_NUMBER:return 12;case $.MODE_ALPHA_NUM:return 11;case $.MODE_8BIT_BYTE:return 16;case $.MODE_KANJI:return 10;default:throw`mode:`+e}else if(t<41)switch(e){case $.MODE_NUMBER:return 14;case $.MODE_ALPHA_NUM:return 13;case $.MODE_8BIT_BYTE:return 16;case $.MODE_KANJI:return 12;default:throw`mode:`+e}else throw`type:`+t},t.getLostPoint=function(e){let t=e.getModuleCount(),n=0;for(let r=0;r<t;r+=1)for(let i=0;i<t;i+=1){let a=0,o=e.isDark(r,i);for(let n=-1;n<=1;n+=1)if(!(r+n<0||t<=r+n))for(let s=-1;s<=1;s+=1)i+s<0||t<=i+s||(n!=0||s!=0)&&o==e.isDark(r+n,i+s)&&(a+=1);a>5&&(n+=3+a-5)}for(let r=0;r<t-1;r+=1)for(let i=0;i<t-1;i+=1){let t=0;e.isDark(r,i)&&(t+=1),e.isDark(r+1,i)&&(t+=1),e.isDark(r,i+1)&&(t+=1),e.isDark(r+1,i+1)&&(t+=1),(t==0||t==4)&&(n+=3)}for(let r=0;r<t;r+=1)for(let i=0;i<t-6;i+=1)e.isDark(r,i)&&!e.isDark(r,i+1)&&e.isDark(r,i+2)&&e.isDark(r,i+3)&&e.isDark(r,i+4)&&!e.isDark(r,i+5)&&e.isDark(r,i+6)&&(n+=40);for(let r=0;r<t;r+=1)for(let i=0;i<t-6;i+=1)e.isDark(i,r)&&!e.isDark(i+1,r)&&e.isDark(i+2,r)&&e.isDark(i+3,r)&&e.isDark(i+4,r)&&!e.isDark(i+5,r)&&e.isDark(i+6,r)&&(n+=40);let r=0;for(let n=0;n<t;n+=1)for(let i=0;i<t;i+=1)e.isDark(i,n)&&(r+=1);let i=Math.abs(100*r/t/t-50)/5;return n+=i*10},t}(),rp=function(){let e=Array(256),t=Array(256);for(let t=0;t<8;t+=1)e[t]=1<<t;for(let t=8;t<256;t+=1)e[t]=e[t-4]^e[t-5]^e[t-6]^e[t-8];for(let n=0;n<255;n+=1)t[e[n]]=n;let n={};return n.glog=function(e){if(e<1)throw`glog(`+e+`)`;return t[e]},n.gexp=function(t){for(;t<0;)t+=255;for(;t>=256;)t-=255;return e[t]},n}(),ip=function(e,t){if(e.length===void 0)throw e.length+`/`+t;let n=function(){let n=0;for(;n<e.length&&e[n]==0;)n+=1;let r=Array(e.length-n+t);for(let t=0;t<e.length-n;t+=1)r[t]=e[t+n];return r}(),r={};return r.getAt=function(e){return n[e]},r.getLength=function(){return n.length},r.multiply=function(e){let t=Array(r.getLength()+e.getLength()-1);for(let n=0;n<r.getLength();n+=1)for(let i=0;i<e.getLength();i+=1)t[n+i]^=rp.gexp(rp.glog(r.getAt(n))+rp.glog(e.getAt(i)));return ip(t,0)},r.mod=function(e){if(r.getLength()-e.getLength()<0)return r;let t=rp.glog(r.getAt(0))-rp.glog(e.getAt(0)),n=Array(r.getLength());for(let e=0;e<r.getLength();e+=1)n[e]=r.getAt(e);for(let r=0;r<e.getLength();r+=1)n[r]^=rp.gexp(rp.glog(e.getAt(r))+t);return ip(n,0).mod(e)},r},ap=function(){let e=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(e,t){let n={};return n.totalCount=e,n.dataCount=t,n},n={},r=function(t,n){switch(n){case ep.L:return e[(t-1)*4+0];case ep.M:return e[(t-1)*4+1];case ep.Q:return e[(t-1)*4+2];case ep.H:return e[(t-1)*4+3]}};return n.getRSBlocks=function(e,n){let i=r(e,n);if(i===void 0)throw`bad rs block @ typeNumber:`+e+`/errorCorrectionLevel:`+n;let a=i.length/3,o=[];for(let e=0;e<a;e+=1){let n=i[e*3+0],r=i[e*3+1],a=i[e*3+2];for(let e=0;e<n;e+=1)o.push(t(r,a))}return o},n}(),op=function(){let e=[],t=0,n={};return n.getBuffer=function(){return e},n.getAt=function(t){let n=Math.floor(t/8);return(e[n]>>>7-t%8&1)==1},n.put=function(e,t){for(let r=0;r<t;r+=1)n.putBit((e>>>t-r-1&1)==1)},n.getLengthInBits=function(){return t},n.putBit=function(n){let r=Math.floor(t/8);e.length<=r&&e.push(0),n&&(e[r]|=128>>>t%8),t+=1},n},sp=function(e){let t=$.MODE_NUMBER,n=e,r={};r.getMode=function(){return t},r.getLength=function(e){return n.length},r.write=function(e){let t=n,r=0;for(;r+2<t.length;)e.put(i(t.substring(r,r+3)),10),r+=3;r<t.length&&(t.length-r==1?e.put(i(t.substring(r,r+1)),4):t.length-r==2&&e.put(i(t.substring(r,r+2)),7))};let i=function(e){let t=0;for(let n=0;n<e.length;n+=1)t=t*10+a(e.charAt(n));return t},a=function(e){if(`0`<=e&&e<=`9`)return e.charCodeAt(0)-48;throw`illegal char :`+e};return r},cp=function(e){let t=$.MODE_ALPHA_NUM,n=e,r={};r.getMode=function(){return t},r.getLength=function(e){return n.length},r.write=function(e){let t=n,r=0;for(;r+1<t.length;)e.put(i(t.charAt(r))*45+i(t.charAt(r+1)),11),r+=2;r<t.length&&e.put(i(t.charAt(r)),6)};let i=function(e){if(`0`<=e&&e<=`9`)return e.charCodeAt(0)-48;if(`A`<=e&&e<=`Z`)return e.charCodeAt(0)-65+10;switch(e){case` `:return 36;case`$`:return 37;case`%`:return 38;case`*`:return 39;case`+`:return 40;case`-`:return 41;case`.`:return 42;case`/`:return 43;case`:`:return 44;default:throw`illegal char :`+e}};return r},lp=function(e){let t=$.MODE_8BIT_BYTE,n=df.stringToBytes(e),r={};return r.getMode=function(){return t},r.getLength=function(e){return n.length},r.write=function(e){for(let t=0;t<n.length;t+=1)e.put(n[t],8)},r},up=function(e){let t=$.MODE_KANJI,n=df.stringToBytes;{let e=n(`友`);if(e.length!=2||(e[0]<<8|e[1])!=38726)throw`sjis not supported.`}let r=n(e),i={};return i.getMode=function(){return t},i.getLength=function(e){return~~(r.length/2)},i.write=function(e){let t=r,n=0;for(;n+1<t.length;){let r=(255&t[n])<<8|255&t[n+1];if(33088<=r&&r<=40956)r-=33088;else if(57408<=r&&r<=60351)r-=49472;else throw`illegal char at `+(n+1)+`/`+r;r=(r>>>8&255)*192+(r&255),e.put(r,13),n+=2}if(n<t.length)throw`illegal char at `+(n+1)},i},dp=function(){let e=[],t={};return t.writeByte=function(t){e.push(t&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,r){n||=0,r||=e.length;for(let i=0;i<r;i+=1)t.writeByte(e[i+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return e},t.toString=function(){let t=``;t+=`[`;for(let n=0;n<e.length;n+=1)n>0&&(t+=`,`),t+=e[n];return t+=`]`},t},em=function(){let e=0,t=0,n=0,r=``,i={},a=function(e){r+=String.fromCharCode(o(e&63))},o=function(e){if(e<0)throw`n:`+e;if(e<26)return 65+e;if(e<52)return 97+(e-26);if(e<62)return 48+(e-52);if(e==62)return 43;if(e==63)return 47;throw`n:`+e};return i.writeByte=function(r){for(e=e<<8|r&255,t+=8,n+=1;t>=6;)a(e>>>t-6),t-=6},i.flush=function(){if(t>0&&(a(e<<6-t),e=0,t=0),n%3!=0){let e=3-n%3;for(let t=0;t<e;t+=1)r+=`=`}},i.toString=function(){return r},i},tm=function(e){let t=e,n=0,r=0,i=0,a={};a.read=function(){for(;i<8;){if(n>=t.length){if(i==0)return-1;throw`unexpected end of file./`+i}let e=t.charAt(n);if(n+=1,e==`=`)return i=0,-1;e.match(/^\s$/)||(r=r<<6|o(e.charCodeAt(0)),i+=6)}let e=r>>>i-8&255;return i-=8,e};let o=function(e){if(65<=e&&e<=90)return e-65;if(97<=e&&e<=122)return e-97+26;if(48<=e&&e<=57)return e-48+52;if(e==43)return 62;if(e==47)return 63;throw`c:`+e};return a},nm=function(e,t){let n=e,r=t,i=Array(e*t),a={};a.setPixel=function(e,t,r){i[t*n+e]=r},a.write=function(e){e.writeString(`GIF87a`),e.writeShort(n),e.writeShort(r),e.writeByte(128),e.writeByte(0),e.writeByte(0),e.writeByte(0),e.writeByte(0),e.writeByte(0),e.writeByte(255),e.writeByte(255),e.writeByte(255),e.writeString(`,`),e.writeShort(0),e.writeShort(0),e.writeShort(n),e.writeShort(r),e.writeByte(0);let t=s(2);e.writeByte(2);let i=0;for(;t.length-i>255;)e.writeByte(255),e.writeBytes(t,i,255),i+=255;e.writeByte(t.length-i),e.writeBytes(t,i,t.length-i),e.writeByte(0),e.writeString(`;`)};let o=function(e){let t=e,n=0,r=0,i={};return i.write=function(e,i){if(e>>>i)throw`length over`;for(;n+i>=8;)t.writeByte(255&(e<<n|r)),i-=8-n,e>>>=8-n,r=0,n=0;r=e<<n|r,n+=i},i.flush=function(){n>0&&t.writeByte(r)},i},s=function(e){let t=1<<e,n=(1<<e)+1,r=e+1,a=c();for(let e=0;e<t;e+=1)a.add(String.fromCharCode(e));a.add(String.fromCharCode(t)),a.add(String.fromCharCode(n));let s=dp(),l=o(s);l.write(t,r);let u=0,d=String.fromCharCode(i[u]);for(u+=1;u<i.length;){let e=String.fromCharCode(i[u]);u+=1,a.contains(d+e)?d+=e:(l.write(a.indexOf(d),r),a.size()<4095&&(a.size()==1<<r&&(r+=1),a.add(d+e)),d=e)}return l.write(a.indexOf(d),r),l.write(n,r),l.flush(),s.toByteArray()},c=function(){let e={},t=0,n={};return n.add=function(r){if(n.contains(r))throw`dup key:`+r;e[r]=t,t+=1},n.size=function(){return t},n.indexOf=function(t){return e[t]},n.contains=function(t){return e[t]!==void 0},n};return a},rm=function(e,t,n){let r=nm(e,t);for(let i=0;i<t;i+=1)for(let t=0;t<e;t+=1)r.setPixel(t,i,n(t,i));let i=dp();r.write(i);let a=em(),o=i.toByteArray();for(let e=0;e<o.length;e+=1)a.writeByte(o[e]);return a.flush(),`data:image/gif;base64,`+a};df.stringToBytes;function im({text:e}){let[t,n]=dt(()=>{let t=df(0,`M`);t.addData(e),t.make();let n=t.getModuleCount(),r=``;for(let e=0;e<n;e++)for(let i=0;i<n;i++)t.isDark(e,i)&&(r+=`M${i},${e}h1v1h-1z`);return[r,n]},[e]);return R(`svg`,{class:`qr`,viewBox:`-3 -3 ${n+6} ${n+6}`,role:`img`,"aria-label":`Code to scan with Grimoire on your iPhone`,"shape-rendering":`crispEdges`,children:[R(`rect`,{x:-3,y:-3,width:n+6,height:n+6,fill:`#fff`}),R(`path`,{d:t,fill:`#0c1716`})]})}function am(){let{pair:e}=ar(),[t,n]=j(0);M(()=>(N.pair=null,sr(`pair`,function(){let e=navigator.userAgent;return`${/Edg\//.test(e)?`Edge`:/OPR\//.test(e)?`Opera`:/Firefox\/|FxiOS/.test(e)?`Firefox`:/Chrome\/|CriOS/.test(e)?`Chrome`:/Safari\//.test(e)?`Safari`:`Browser`} on ${/iPhone/.test(e)?`iPhone`:/iPad/.test(e)||/Mac/.test(e)&&navigator.maxTouchPoints>1?`iPad`:/Android/.test(e)?`Android`:/Mac/.test(e)?`Mac`:/Windows/.test(e)?`Windows`:/CrOS/.test(e)?`Chromebook`:`Linux`}`}()),()=>{N.pair?.step===`show`&&sr(`pairStop`)}),[t]);let r=R(Q,{icon:`refresh-cw`,onClick:()=>n(t+1),children:`Get a new code`});if(!e)return R(`div`,{class:`link-code`,children:R(X,{})});switch(e.step){case`show`:return R(`div`,{class:`link-code`,children:[R(im,{text:e.link}),R(`p`,{class:`soft`,children:`Your phone will show this number too`}),R(`p`,{class:`match`,"aria-label":`Matching number ${e.code}`,children:[e.code.slice(0,3),` `,e.code.slice(3)]})]});case`choose`:return R(`div`,{class:`link-code`,children:[R(z,{name:`layers`,size:36,class:`tint`}),R(`h3`,{children:[`This browser already has `,e.cards?U(e.cards):`${e.decks} deck${e.decks===1?``:`s`}`]}),R(`p`,{children:`Add them to what is on your phone, or use only what is on your phone?`}),R(`div`,{class:`stack`,children:[R(Q,{kind:`main`,onClick:()=>void sr(`pairAnswer`,!1),children:`Use only my phone's`}),R(Q,{onClick:()=>void sr(`pairAnswer`,!0),children:`Add them together`})]})]});case`loading`:return R(`div`,{class:`link-code`,children:[R(X,{}),R(`p`,{children:`Getting your collection`})]});case`done`:return R(`div`,{class:`link-code`,children:[R(z,{name:`circle-check`,size:44,class:`tint`}),R(`h3`,{children:`Linked`}),R(`p`,{children:[U(e.cards),` from your phone. Changes on either one show up on the other.`]})]});case`expired`:return R(`div`,{class:`link-code`,children:[R(z,{name:`clock`,size:36,class:`tint`}),R(`p`,{children:`This code has run out.`}),r]});case`trouble`:return R(`div`,{class:`link-code`,children:[R(z,{name:`cloud-off`,size:36,class:`tint`}),R(`p`,{children:`Linking did not finish. Check your connection and try again.`}),r]})}}var om=()=>R(`ol`,{class:`steps`,children:[R(`li`,{children:[R(`span`,{children:`1`}),R(`div`,{children:[`Open `,R(`b`,{children:`Grimoire`}),` on your iPhone.`]})]}),R(`li`,{children:[R(`span`,{children:`2`}),R(`div`,{children:[`Open `,R(`b`,{children:`Settings`}),` from the Home tab, then `,R(`b`,{children:`Link a browser`}),`.`]})]}),R(`li`,{children:[R(`span`,{children:`3`}),R(`div`,{children:`Point the phone at this code and check that the numbers match.`})]})]}),sm=({onClose:e})=>R(sd,{title:`Link your iPhone`,onClose:e,foot:N.pair?.step===`done`?R(Q,{kind:`main`,onClick:e,children:`Done`}):void 0,children:R(`div`,{class:`link-both`,children:[R(om,{}),R(am,{})]})});function cm(){let{unlinked:e}=ar();return e?R(sd,{title:`This browser was unlinked`,size:`small`,onClose:()=>{N.unlinked=!1,ir()},foot:R(Q,{kind:`main`,onClick:()=>{N.unlinked=!1,ir()},children:`OK`}),children:R(`p`,{children:`It was taken off the list on your iPhone, so the collection was removed from here. Everything is still on the phone.`})}):null}var lm=[`Bulk box is fine`,`Sleeve it`,`Double sleeve it`,`Sleeve and toploader`,`Magnetic case`],um=[`Not worth a sleeve on its own. Sleeve it if it is in a deck you play.`,`A penny sleeve or any deck sleeve is enough.`,`Use a perfect fit inner sleeve and a good outer sleeve, or a side loading binder.`,`Use a sleeve inside a toploader or a side loading binder. Double sleeve it if you play it.`,`Use a sleeve inside a magnetic case, away from sun and humidity. Consider insuring it.`];function dm(e,t=!1,n=!1){let r=e<1?0:e<5?1:e<20?2:e<100?3:4;return r===0&&(t&&e>=.5||n)?1:r===1&&n?2:r}var eh={value:`Value`,name:`Name`,newest:`Recently added`,rarity:`Rarity`,cost:`Mana value`};function th(e=new Date){let t=e=>String(e).padStart(2,`0`);return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function nh(e,t,n=3){let r=(t-e)/n,i=10**Math.floor(Math.log10(r||1)),a=[1,2,2.5,5,10].map(e=>e*i).find(e=>e>=r)??i*10,o=[];for(let n=Math.ceil(e/a)*a;n<=t;n+=a)o.push(n);return o}var rh=(e,t)=>t.some(e=>!Number.isInteger(e))?`$${e.toFixed(2)}`:e>=1e4?`$${+(e/1e3).toFixed(1)}K`:`$${e.toLocaleString(`en-US`)}`;function ih({points:e}){let[t,n]=function(){let e=ut(null),[t,n]=j(0);return lt(()=>{let t=new ResizeObserver(e=>n(e[0].contentRect.width));return t.observe(e.current),()=>t.disconnect()},[]),[e,t]}(),[r,i]=j(null),a=e.map(e=>Date.parse(e.day+`T12:00`)),o=a[0],s=a.at(-1),c=e.map(e=>e.value),l=Math.min(...c),u=Math.max(...c),d=Math.max((u-l)*.15,u*.02,1),f=Math.max(0,l-d),p=u+d,m=e=>5+(a[e]-o)/Math.max(1,s-o)*Math.max(0,n-52-10),h=e=>12+(1-(e-f)/(p-f))*152,g=e.map((e,t)=>`${t?`L`:`M`}${m(t).toFixed(1)},${h(e.value).toFixed(1)}`).join(``),_=nh(f,p),v=(t,n)=>{let r=t-n.left,a=0;e.forEach((e,t)=>{Math.abs(m(t)-r)<Math.abs(m(a)-r)&&(a=t)}),i(a)},y=Math.max(1,Math.min(e.length-1,Math.floor((n-52)/90))),b=[...new Set(Array.from({length:y+1},(t,n)=>Math.round(n*(e.length-1)/y)))].filter((e,t,n)=>!t||m(e)-m(n[t-1])>56),x=e.length-1,S=r==null?null:e[r];return R(`figure`,{class:`chart`,children:[R(`div`,{ref:t,class:`plot`,children:[n>0&&R(`svg`,{width:n,height:190,role:`img`,tabIndex:0,"aria-label":`Collection value from ${ll(e[0].day)} to ${ll(e[x].day)}: ${H(c[0])} to ${H(c[x])}. Use the arrow keys to read each day.`,onPointerMove:e=>v(e.clientX,e.currentTarget.getBoundingClientRect()),onPointerLeave:()=>i(null),onBlur:()=>i(null),onKeyDown:e=>{let t=e.key===`ArrowLeft`?-1:+(e.key===`ArrowRight`);t&&(e.preventDefault(),i(Math.max(0,Math.min(x,(r??x+ +(t<0))+t))))},children:[_.map(e=>R(`g`,{children:[R(`line`,{class:`grid`,x1:0,x2:n-52,y1:h(e),y2:h(e)}),R(`text`,{x:n,y:h(e)+4,"text-anchor":`end`,children:rh(e,_)})]},e)),R(`path`,{class:`wash`,d:`${g}L${m(x)},164L${m(0)},164Z`}),S&&R(`line`,{class:`cross`,x1:m(r),x2:m(r),y1:12,y2:164}),R(`path`,{class:`line`,d:g}),R(`circle`,{class:`dot`,cx:m(r??x),cy:h(e[r??x].value),r:5}),b.map(t=>R(`text`,{x:Math.max(0,Math.min(n-52-4,m(t))),y:184,"text-anchor":t===0?`start`:t===x?`end`:`middle`,children:ll(e[t].day)},t))]}),S&&R(`div`,{class:`tip`,style:{left:`${Math.max(56,Math.min(n-56,m(r)))}px`,top:`0`},"aria-live":`polite`,children:[R(`b`,{children:H(S.value)}),R(`span`,{children:ll(S.day)})]})]}),R(`details`,{class:`as-table`,children:[R(`summary`,{children:`Show as a table`}),R(`div`,{class:`table-wrap`,children:R(`table`,{children:[R(`thead`,{children:R(`tr`,{children:[R(`th`,{children:`Day`}),R(`th`,{children:`Value`})]})}),R(`tbody`,{children:[...e].reverse().map(e=>R(`tr`,{children:[R(`td`,{children:ll(e.day,!0)}),R(`td`,{children:H(e.value)})]},e.day))})]})})]})]})}function ah({curve:e}){let t=Math.max(1,...e);return R(`div`,{class:`curve`,role:`img`,"aria-label":`Mana curve: ${e.map((e,t)=>`${e} at ${t===7?`7 or more`:t}`).join(`, `)}`,children:e.map((e,n)=>R(`div`,{title:`${e} card${e===1?``:`s`} at ${n===7?`7 or more`:n} mana`,children:[R(`span`,{class:`cap`,children:e}),R(`span`,{class:`bar`,style:{height:`${e/t*100}px`}}),R(`span`,{class:`base`,children:n===7?`7+`:n})]},n))})}function oh(){let e=P(`home`),t=ur(),[n,r]=j(!1);if(!e)return R(X,{});if(!e.totals.cards&&!e.packs&&!e.decks.length)return N.link?.state===`on`?R(K,{title:`Grimoire`,children:R(q,{children:[R(J,{icon:`smartphone`,title:`Your phone has no cards yet`,sub:`Scan some with Grimoire on your iPhone and they show up here.`}),R(J,{icon:`layout-grid`,title:`Add a premade deck`,sub:`Find it and add every card at once`,href:`#/browse`})]})}):R(lh,{});let i=th(new Date(Date.now()-6048e5)),a=e.history.length>1?e.history.findLast(e=>e.day<=i)??e.history[0]:null,o=a?e.totals.value-a.value:0,s=(t??[]).filter(e=>e.free).sort((e,t)=>t.free-e.free).slice(0,3),c=e.packs>0||e.toSleeve>0||s.length>0;return R(K,{title:`Home`,actions:R(y,{children:[R(Q,{icon:`plus`,kind:`main`,onClick:()=>r(!0),children:`Add cards`}),R(du,{icon:`layers`,href:`#/browse`,children:`Add a deck`})]}),children:[R(`div`,{class:c?`home-top`:``,children:[R(`section`,{class:`panel hero`,children:[R(`p`,{class:`soft`,children:`Your collection`}),R(`p`,{class:`huge`,children:H(e.totals.value)}),R(`p`,{class:`soft`,children:[U(e.totals.cards),`, `,sl(e.totals.unique),` different`,a&&R(y,{children:[` · `,R(`b`,{children:[o<0?`Down`:`Up`,` `,H(Math.abs(o))]}),` since `,ll(a.day)]})]}),e.history.length>1?R(ih,{points:e.history}):R(`p`,{class:`soft hint`,children:`A chart of its value appears here once there are two days to compare.`})]}),c&&R(q,{title:`Worth doing`,children:[e.toSleeve>0&&R(J,{icon:`shield`,title:`Sleeve ${U(e.toSleeve)}`,sub:`Worth enough to protect`,href:`#/sleeve`}),s.map(e=>R(J,{icon:`arrow-left-right`,title:`Improve ${e.deck.name}`,sub:`${U(e.free)} you own and are not using`,href:B(`deck`,e.deck.id,`upgrades`)},e.deck.id)),e.packs>0&&R(J,{icon:`package`,title:`Open and scan`,sub:`${e.packs} sealed product${e.packs===1?``:`s`} on your shelf`,href:`#/shelf`})]})]}),e.decks.length>0&&R(q,{title:`Your decks`,bare:!0,more:R(`a`,{href:`#/decks`,children:`See all`}),children:R(`div`,{class:`deck-grid`,children:e.decks.slice(0,6).map(e=>R(sh,{deck:e,insight:t?.find(t=>t.deck.id===e.id)},e.id))})}),e.top.length>0&&R(q,{title:`Most valuable`,bare:!0,more:R(`a`,{href:`#/cards`,children:`See all`}),children:R(`div`,{class:`strip`,children:e.top.map(e=>R(lu,{card:e.card,price:e.unit,note:e.finish?oa[e.finish]:null},e.id))})}),R(`div`,{class:`columns three`,children:[e.rarities.length>0&&R(q,{title:`By rarity`,children:e.rarities.map(e=>R(J,{title:la[e.rarity],sub:U(e.count),end:R(`span`,{class:`number`,children:H(e.value)})},e.rarity))}),e.recent.length>0&&R(q,{title:`Recently added`,more:R(`a`,{href:`#/history`,children:`See all`}),children:e.recent.map(e=>R(ch,{item:e},e.id))}),R(q,{title:`Learn the game`,more:R(`a`,{href:`#/learn`,children:`See all`}),children:[R(J,{icon:`zap`,title:`Quick reference`,sub:`Turn order, symbols and when you can act`,href:`#/learn/quick`}),R(J,{icon:`book-a`,title:`Look up a word`,sub:`${ii.length} terms in plain English`,href:`#/words`})]})]}),n&&R(lf,{onClose:()=>r(!1)})]})}function sh({deck:e,insight:t}){let n=t?.rating;return R(`a`,{class:`deck-tile panel`,href:B(`deck`,e.id),children:[R(ou,{id:e.cover}),R(`span`,{class:`deck-info`,children:[R(`span`,{class:`between`,children:[R(`b`,{class:`name`,children:e.name}),n&&R(`b`,{class:`tint round`,"aria-label":`Strength ${n.score} of 100`,children:n.score})]}),R(`span`,{class:`between`,children:[R(iu,{mask:e.identity}),R(`span`,{class:`number soft`,children:H(e.value)})]}),R(`span`,{class:`sub`,children:t?.themes.length?t.themes.join(`, `):U(e.cardCount)})]})]})}function ch({item:e}){let[t,n]=j(!1);return R(y,{children:[R(J,{title:e.name,sub:`${U(e.cardCount)}, ${e.date===th()?`today`:ll(e.date)}`,end:R(Q,{small:!0,onClick:()=>n(!0),"aria-label":`Remove ${e.name}`,children:`Remove`})}),t&&R(cd,{title:`Remove ${e.name}?`,action:`Remove ${U(e.cardCount)}`,danger:!0,onClose:()=>n(!1),onYes:()=>void I({text:`Removed ${e.name}`,icon:`trash-2`},`undoImport`,e.id),children:e.deckID==null?`This takes the cards from this import out of your collection.`:`This takes the cards out of your collection and deletes the deck, including changes you made to it.`})]})}function lh(){let[e,t]=j(!1);return R(`div`,{class:`page welcome`,children:[R(`div`,{class:`welcome-top panel`,children:[R(`div`,{children:[R(`h1`,{children:`Your collection, with room to spread out`}),R(`p`,{class:`lead`,children:`Link your iPhone and every card and deck shows up here. After that, a change on one shows up on the other.`}),R(om,{})]}),R(am,{})]}),R(q,{title:`Or look around first`,foot:`You can link your phone at any time from Settings.`,children:[R(J,{icon:`layout-grid`,title:`Browse premade decks`,sub:`See what is in each one, what it is worth and how it plays`,href:`#/browse`}),R(J,{icon:`book-open`,title:`New to Magic?`,sub:`Learn the rules, the words and what cards are worth`,href:`#/learn`}),R(J,{icon:`plus`,title:`Add cards by name`,sub:`Search for one, or type a whole list`,onClick:()=>t(!0)})]}),e&&R(lf,{onClose:()=>t(!1)})]})}var uh=[`Creature`,`Instant`,`Sorcery`,`Artifact`,`Enchantment`,`Planeswalker`,`Land`,`Legendary`],dh={W:`White`,U:`Blue`,B:`Black`,R:`Red`,G:`Green`,C:`Colorless`};function eg(){let{query:e}=nl(),[t,n,r]=id(e.get(`q`)??``),[i,a]=j(null),[o,s]=j(()=>localStorage.layout===`list`?`list`:`grid`);M(()=>V({q:n}),[n]);let c=(e.get(`colors`)??``).split(``).filter(Boolean),l=e.get(`rarity`),u=e.get(`type`),d=e.get(`min`),f=e.has(`unused`),p=e.get(`sort`)??`value`,m={text:n,colors:c,rarity:l?Number(l):null,kind:u,minValue:d?Number(d):null,unusedOnly:f},h=lr(`holdings`,m,p),g=!!(c.length||l||u||d||f),[_,v]=nf(h??[],90,JSON.stringify([m,p])),b=()=>V({colors:null,rarity:null,type:null,min:null,unused:null});return R(K,{title:`Cards`,wide:!0,actions:R(Q,{icon:`plus`,kind:`main`,onClick:()=>a(``),children:`Add cards`}),children:[R(`div`,{class:`filters`,children:[R(rd,{value:t,onInput:r,placeholder:`Name, type, rules text or set`}),R(`div`,{class:`filter-row`,children:[R(`span`,{class:`colors`,role:`group`,"aria-label":`Colors`,children:Object.entries(dh).map(([e,t])=>R(`button`,{type:`button`,"aria-label":t,title:t,"aria-pressed":c.includes(e),class:c.length&&!c.includes(e)?`off`:``,onClick:()=>V({colors:(c.includes(e)?c.filter(t=>t!==e):[...c,e]).join(``)}),children:R(nu,{s:e,size:26})},e))}),R(nd,{label:`Type`,value:u??``,onChange:e=>V({type:e}),options:[[``,`Any type`],...uh.map(e=>[e,e])]}),R(nd,{label:`Rarity`,value:l??``,onChange:e=>V({rarity:e}),options:[[``,`Any rarity`],...la.map((e,t)=>[String(t),e])]}),R(nd,{label:`Worth at least`,value:d??``,onChange:e=>V({min:e}),options:[[``,`Any value`],...[`1`,`5`,`20`,`100`].map(e=>[e,`$${e} and up`])]}),R(ed,{on:f,onClick:()=>V({unused:f?null:`1`}),children:`Not in a deck`}),g&&R(Q,{kind:`quiet`,small:!0,onClick:b,children:`Clear`}),R(`span`,{class:`push`,children:[R(nd,{label:`Sort by`,value:p,onChange:e=>V({sort:e===`value`?null:e}),options:Object.entries(eh)}),R(td,{label:`Layout`,value:o,onChange:e=>{localStorage.layout=e,s(e)},options:[[`grid`,`Pictures`],[`list`,`List`]]})]})]})]}),h?h.length?R(y,{children:[R(`p`,{class:`tally`,children:[R(`span`,{children:U(h.reduce((e,t)=>e+t.qty,0))}),R(`span`,{class:`number`,children:H(h.reduce((e,t)=>e+t.unit*t.qty,0))})]}),o===`grid`?R(`div`,{class:`card-grid`,children:_.map(e=>R(`a`,{class:`tile`,href:cu(e.card),children:[R(G,{card:e.card}),R(`span`,{class:`tile-line`,children:[e.finish>0&&R(z,{name:`sparkles`,size:14,label:oa[e.finish]}),R(`b`,{children:H(e.unit)}),e.qty>1&&R(`span`,{children:[`×`,e.qty]})]})]},e.id))}):R(`div`,{class:`panel`,children:_.map(e=>R(uu,{card:e.card,sub:ul(e.card.p.setName,la[e.card.p.rarity].toLowerCase(),e.finish>0&&oa[e.finish].toLowerCase()),children:[R(`span`,{class:`wide-only`,children:R(ru,{cost:e.card.o.manaCost,size:16})}),R(`span`,{class:`soft qty`,children:e.qty>1?`×${e.qty}`:``}),R(`span`,{class:`number price`,children:H(e.unit)})]},e.id))}),v]}):n||g?R(Z,{icon:`search`,title:`None of your cards match`,actions:R(y,{children:[g&&R(Q,{kind:`main`,onClick:b,children:`Clear filters`}),n&&R(Q,{onClick:()=>a(n),children:`Search every card`})]}),children:g?`Your filters may be hiding some.`:`You may not own it yet.`}):R(Z,{icon:`gallery-vertical-end`,title:`No cards yet`,actions:R(y,{children:[R(Q,{kind:`main`,onClick:()=>a(``),children:`Add cards`}),R(`a`,{class:`button plain`,href:`#/browse`,children:`Browse decks`})]}),children:`Scan them with your iPhone, type a list, or add a premade deck.`}):R(X,{}),i!=null&&R(lf,{start:i,onClose:()=>a(null)})]})}var tg=[`archive`,`shield`,`shield-half`,`shield-check`,`gem`];function ng({id:e}){let t=P(`card`,e),n=ur()??[],[r,i]=j(null),[a,o]=j(!1),[s,c]=j(null),[l,u]=j(null);if(M(()=>{i(null),o(!1)},[e]),t===void 0)return R(X,{});if(!t)return R(K,{title:`Card`,children:R(Z,{icon:`search`,title:`This card is not in the list`,children:`It may be newer than this site. It will show up after the next card update.`})});let{card:d,holdings:f}=t,{o:p,p:m}=d,h=no(m),g=r??f.find(e=>e.card.p.id===m.id)?.finish??h[0],_=f.find(e=>e.card.p.id===m.id&&e.finish===g),v=function(e,t,n,r){let i=e.p,a=ro(i,t),o=a==null?null:a*ca[n],s=[];return a??s.push(`No market price is available for this finish. Check recent sales before you sell or trade it.`),n!==0&&s.push(`Priced at about ${Math.trunc(ca[n]*100)}% of near mint for its condition. Buyers may offer more or less.`),e.o.reserved&&s.push(`On the Reserved List, so Wizards has said it will not be reprinted.`),i.treatment.includes(`Serialized`)&&s.push(`Listed as serialized. The number on your copy changes its value, so check recent sales.`),i.treatment.includes(`Not tournament legal`)&&s.push(`This printing is not tournament legal, which affects what people pay.`),r===1&&!e.o.isBasic?s.push(`This is its only printing so far.`):r>=10&&s.push(`Printed ${r} times, so copies are easy to find.`),t!==0&&s.push(`Foils can curl. Store them flat, sleeved, and away from humidity.`),i.usd!=null&&i.usdFoil!=null&&t===0&&i.usdFoil>i.usd*3&&i.usdFoil-i.usd>5&&s.push(`The foil is worth far more ($${i.usdFoil.toFixed(2)}), so check that yours is not foil.`),(o??0)>=100&&n===0&&s.push(`Professional grading can be worth looking into if the corners, edges and centering are clean.`),{unit:o,protection:dm(o??0,t!==0,e.o.reserved),notes:s}}(d,g,_?.condition??0,t.printings),y=n.flatMap(e=>{let t=e.suggestions.find(e=>e.card.o.id===p.id);return t?[{deck:e.deck,s:t}]:[]});return R(K,{title:p.frontName,back:{href:`#/cards`,title:`Back`,run:il},kids:R(`p`,{class:`soft type-line`,children:[R(ru,{cost:p.manaCost}),p.typeLine]}),children:[R(`div`,{class:`card-page`,children:[R(`div`,{class:`card-side`,children:[R(`button`,{type:`button`,class:`card-big`,onClick:()=>c(`peek`),"aria-label":`Show ${p.name} larger`,children:R(G,{card:d,size:`large`,back:a,eager:!0})}),m.twoFaced&&R(Q,{icon:`refresh-cw`,onClick:()=>o(!a),children:`Turn over`}),R(Q,{kind:_?`plain`:`main`,icon:`plus`,onClick:()=>void af(d,g),children:_?`Add another (you have ${_.qty})`:`Add to collection`}),n.length>0&&R(ad,{label:`Add to a deck`,icon:`layers`,items:n.map(e=>({title:e.deck.name,run:()=>void I({text:`Added to ${e.deck.name}`},`deckAdd`,e.deck.id,m.id,g)})),children:`Add to a deck`})]}),R(`div`,{class:`card-main`,children:[R(q,{title:`Appraisal`,children:[R(`div`,{class:`pad`,children:[R(`div`,{class:`between`,children:[R(`span`,{class:`big-money`,children:H(v.unit)}),R(`span`,{class:`soft strong`,children:la[m.rarity]})]}),_&&_.qty>1&&R(`p`,{class:`soft`,children:[H(_.unit*_.qty),` for your `,_.qty,` copies`]}),h.length>1&&R(td,{label:`Finish`,value:String(g),onChange:e=>i(Number(e)),options:h.map(e=>[String(e),oa[e]])})]}),R(J,{icon:tg[v.protection],title:lm[v.protection],sub:um[v.protection]}),v.notes.length>0&&R(`div`,{class:`pad notes`,children:v.notes.map(e=>R(`p`,{class:`soft`,children:e},e))}),t.range&&R(J,{title:`All ${t.printings} printings`,end:R(`span`,{class:`number soft`,children:[H(t.range[0]),` to `,H(t.range[1])]}),onClick:()=>c(`versions`)}),R(J,{title:`What makes a card rare or valuable`,href:`#/learn/rarity`})]}),R(ag,{card:p}),y.length>0&&R(q,{title:`Would improve`,children:y.map(({deck:e,s:t})=>R(J,{title:e.name,sub:t.reasons[0],href:B(`deck`,e.id,`upgrades`),end:R(tf,{rating:t.rating})},e.id))}),(f.length>0||t.decks.length>0)&&R(q,{title:`In your collection`,children:[f.map(e=>R(`div`,{class:`row`,children:[R(`span`,{class:`grow`,children:[R(`a`,{class:`row-title`,href:cu(e.card),children:[e.card.p.setName,` #`,e.card.p.number]}),R(`span`,{class:`sub`,children:[oa[e.finish],`, `,sa[e.condition].toLowerCase(),`, `,H(e.unit)]})]}),R(Q,{small:!0,onClick:()=>u(e),"aria-label":`Edit ${e.card.p.setName} copy`,children:`Edit`}),R(`span`,{class:`stepper`,children:[R(`button`,{type:`button`,"aria-label":`One fewer`,onClick:()=>void I(e.qty===1?{text:`Removed from your collection`,icon:`trash-2`}:null,`setQuantity`,e.id,e.qty-1),children:R(z,{name:`minus`,size:16})}),R(`b`,{"aria-label":`${e.qty} copies`,children:e.qty}),R(`button`,{type:`button`,"aria-label":`One more`,onClick:()=>void I(null,`setQuantity`,e.id,e.qty+1),children:R(z,{name:`plus`,size:16})})]})]},e.id)),t.decks.map(e=>R(J,{icon:`layers`,title:`In ${e.name}`,href:B(`deck`,e.id)},e.id))]}),R(`div`,{class:`columns two`,children:[R(q,{title:`Card`,children:[p.text&&R(`div`,{class:`pad rules`,children:p.text.split(`
`).map((e,t)=>R(`p`,{children:R(W,{t:e})},t))}),p.power!=null&&p.toughness!=null&&R(Y,{name:`Power and toughness`,children:[p.power,`/`,p.toughness]}),R(Y,{name:`Commander`,children:p.legal?p.changer?`Legal, Game Changer`:`Legal`:`Not legal`}),p.rank!=null&&R(Y,{name:`Commander popularity`,children:[`#`,sl(p.rank)]})]}),R(q,{title:`Printing`,children:[R(Y,{name:`Set`,children:[m.setName,` (`,m.setCode.toUpperCase(),`)`]}),R(Y,{name:`Number`,children:m.number}),R(Y,{name:`Released`,children:m.released}),m.treatment&&R(Y,{name:`Style`,children:m.treatment}),R(Y,{name:`Artist`,children:m.artist}),R(`a`,{class:`row out`,target:`_blank`,rel:`noreferrer`,href:`https://scryfall.com/card/${m.setCode}/${encodeURIComponent(m.number)}`,children:[R(`span`,{class:`grow`,children:`Rulings on Scryfall`}),R(z,{name:`external-link`,size:16,class:`faint`})]}),m.tcg&&R(`a`,{class:`row out`,target:`_blank`,rel:`noreferrer`,href:`https://www.tcgplayer.com/product/${m.tcg}`,children:[R(`span`,{class:`grow`,children:`Recent sales on TCGplayer`}),R(z,{name:`external-link`,size:16,class:`faint`})]})]})]})]})]}),s===`peek`&&R(ld,{card:d,onClose:()=>c(null)}),s===`versions`&&R(uf,{oracle:p.id,current:m.id,onClose:()=>c(null),onPick:e=>rl(cu(e))}),l&&R(rg,{holding:l,onClose:()=>u(null)})]})}function rg({holding:e,onClose:t}){let[n,r]=j(e.finish),[i,a]=j(e.condition),[o,s]=j(e.card),[c,l]=j(!1);return R(sd,{title:`Edit ${e.card.o.frontName}`,size:`small`,onClose:t,foot:R(y,{children:[R(Q,{onClick:t,children:`Cancel`}),R(Q,{kind:`main`,onClick:()=>{t(),I({text:`Saved`},`change`,e.id,{printing:o.p.id,finish:n,condition:i})},children:`Save`})]}),children:[R(`div`,{class:`form`,children:[R(`div`,{class:`field`,children:[R(`span`,{children:`Version`}),R(`button`,{type:`button`,class:`pick`,onClick:()=>l(!0),children:[R(`span`,{children:[o.p.setName,` #`,o.p.number]}),R(z,{name:`chevrons-up-down`,size:14})]})]}),R(`fieldset`,{children:[R(`legend`,{children:`Finish`}),no(o.p).map(e=>R(`label`,{class:`choice`,children:[R(`input`,{type:`radio`,name:`finish`,checked:n===e,onChange:()=>r(e)}),oa[e]]},e))]}),R(`fieldset`,{children:[R(`legend`,{children:`Condition`}),sa.map((e,t)=>R(`label`,{class:`choice`,children:[R(`input`,{type:`radio`,name:`condition`,checked:i===t,onChange:()=>a(t)}),e]},e))]})]}),c&&R(uf,{oracle:e.card.o.id,current:o.p.id,onClose:()=>l(!1),onPick:e=>{s(e),no(e.p).includes(n)||r(no(e.p)[0])}})]})}var ig={"Play it":`arrow-down-to-line`,"You choose when":`mouse-pointer-click`,"Happens by itself":`bell`,"Always on":`infinity`,"What it does":`wand-sparkles`,Ability:`a-large-small`,"Another way to use it":`split`,"Makes mana":`droplet`,Chapter:`book-open`,"Loyalty ability":`shield`};function ag({card:e}){let t=function(e){let t=e.name.split(` // `),n=e.typeLine.split(` // `),r=e.text.split(`
//
`),i=e.manaCost.split(` // `);n.length>1&&i.length===1&&i[0]&&n[0].includes(`Land`)&&(i=[``,i[0]]);let a=n.map((n,a)=>{let o=[],s=t[a]??e.name,c=r[a]??``,l=(e,t,n,r,i=null,a=[])=>o.push({kind:e,title:t||`Good to know`,quote:n,explanation:r,timing:i,terms:a});return function(e,t,n,r,i,a){let o=e.includes(`Creature`),s=/^(.*, )?[Ff]lash(?![\p{L}\p{M}\p{N}_])(?!back)/mu.test(n);if(e.includes(`Land`)){(!r||i.manaCost.includes(`{`)&&!n.includes(`Transforms from`))&&a(`Play it`,`Play it as your land for the turn`,``,`It costs nothing and it is not a spell, so nobody can counter it.`,`Once each turn, in a main phase of your own turn, with nothing waiting on the stack.`,ta(`Land`));let t=e.split(` — `).slice(1).join(``).split(` `),s=tc.filter(e=>t.includes(e[0]));if(s.length&&a(`Makes mana`,`Tap it for mana`,s.map(e=>`{T}: Add {${e[1]}}.`).join(` `),`Turn it sideways to get 1 ${s.map(e=>e[2]).join(` or `)} mana. It untaps at the start of your next turn.`,`Whenever you need to pay for something. Nobody can respond.`),!o)return}else if(r&&!t)a(`Play it`,`You do not cast this side`,``,`The card turns over to this side when the front tells you to.`,null,ta(`Transform`));else if(!t)a(`Play it`,`It has no mana cost`,``,`You cannot cast it in the normal way. Look for another way to use it below.`);else{let n=ns(t).reduce((e,t)=>e+(/^\d+(\.\d+)?$/.test(t)?Number(t):`XYZ`.includes(t)?0:t.startsWith(`2/`)?2:1),0),o=e.includes(`Instant`),c=r&&i.text.toLowerCase().includes(`prepared`)?`You can only cast it while the creature is prepared, and you cast a copy, so the creature stays in play.`:e.includes(`Adventure`)?`Afterwards the card waits in exile, and you may cast the main card from there later.`:e.includes(`Omen`)?`Afterwards you shuffle the card into your library.`:o||e.includes(`Sorcery`)?`It does its job once and then goes to your graveyard.`:`It stays on the battlefield afterwards.`;a(`Play it`,`Cast it for ${Math.trunc(n)} mana${t.includes(`X`)?` plus X`:``}`,t,`Pay ${is(t)}. ${c}`,o?co:s?`At almost any moment, even on another player's turn, because it has flash.`:so)}if(!o)return;let c=n.includes(`Defender`)||n.includes(`defender
`),l=/^(.*, )?[Hh]aste(?![\p{L}\p{M}\p{N}_])/mu.test(n);a(`You choose when`,c?`Block with it`:`Attack or block with it`,``,(c?`It cannot attack, because it has defender. It can block.`:l?`It can attack on the turn it arrives, because it has haste, and it can block.`:r?`It can attack if it has been yours since your turn began. It can block right away.`:`It can attack from your next turn on. It can block right away.`)+(n.includes(`n't a creature`)?` It only counts as a creature when the condition on the card allows it.`:``)+(!r&&i.power!=null?` It deals ${i.power} damage in a fight.`:``),c?`On your opponents' turns, while it is untapped.`:`Attack in your combat phase. Block in your opponents'.`,ta(c?`Block`:`Summoning sickness`))}(n,i[a]??``,c,a>0,e,l),a===0&&to(e)&&l(`Another way to use it`,`Lead a Commander deck with it`,``,`It can be your commander. It then waits in the command zone, and you can cast it from there again and again, for {2} more each time.`,null,ta(`Commander`,`Commander tax`,`Color identity`)),function(e,t,n,r){let i=t.includes(`Instant`)||t.includes(`Sorcery`),a=null,o=()=>{let e=a;a=null,e&&nc(e.head,e.text,null,t,n,i,e.items,r)};for(let s of e.split(`
`)){let{text:e,reminder:c}=os(s);a&&(e.startsWith(`•`)||e.startsWith(`+ {`))?(a.items.push(es(e,`• `)),a.text+=`
`+e):(o(),e?e.endsWith(`—`)||/^(spree|tiered)/i.test(e)?a={head:e,items:[],text:e}:nc(e,e,c,t,n,i,[],r):c!=null&&!c.startsWith(`{T}: Add`)&&!c.startsWith(`Transforms from`)&&r(`Always on`,`Good to know`,``,c.endsWith(`.`)?c:c+`.`,null,aa(c)))}o()}(c,n,s,l),{name:s,options:o}});return{summary:function(e){let t=e.frontType;if(t.includes(`Land`)&&!t.includes(`Creature`))return`A land. You play it for free, once per turn, and use it to pay for other cards.`;if(t.includes(`Creature`)&&e.power!=null&&e.toughness!=null)return`A creature that deals ${e.power} damage in a fight and can take ${e.toughness}.`;for(let[e,n]of[[`Creature`,`A creature. It can attack and block.`],[`Planeswalker`,`A planeswalker. Use one of its loyalty abilities on each of your turns.`],[`Instant`,`A one-time effect you can use at almost any moment.`],[`Sorcery`,`A one-time effect for your own turn.`],[`Aura`,`An enchantment you attach to something.`],[`Equipment`,`Gear for your creatures. It stays in play when they die.`],[`Vehicle`,`A Vehicle. It fights when your creatures crew it.`],[`Saga`,`A story that has a new effect on each of your turns.`],[`Battle`,`A battle. Attack it to unlock its other side.`],[`Artifact`,`An object that stays in play and keeps working for you.`],[`Enchantment`,`A lasting effect that stays in play.`]])if(t.includes(e))return n;return`A ${t.toLowerCase()}.`}(e),faces:a}}(e),n=t.faces.flatMap((e,t)=>e.options.map((e,n)=>`${t}-${n}`)),[r,i]=j(new Set),[a,o]=j(null);return M(()=>i(new Set),[e.id]),R(y,{children:[t.faces.map((e,a)=>R(q,{title:t.faces.length>1?e.name:`What it can do`,more:a===0&&n.length>0&&R(`button`,{type:`button`,class:`link`,onClick:()=>i(r.size?new Set:new Set(n)),children:r.size?`Close all`:`Explain all`}),children:[a===0&&R(`p`,{class:`pad`,children:t.summary}),e.options.map((e,t)=>{let n=`${a}-${t}`,s=r.has(n);return R(`div`,{class:`explain ${s?`open`:``}`,children:[R(`button`,{type:`button`,class:`row`,"aria-expanded":s,onClick:()=>{let e=new Set(r);s?e.delete(n):e.add(n),i(e)},children:[R(z,{name:ig[e.kind],size:20,class:`tint`}),R(`span`,{class:`grow`,children:[R(`span`,{class:`row-title`,children:e.title}),e.quote&&R(`span`,{class:`sub quote`,children:R(W,{t:e.quote,size:14})})]}),R(z,{name:`chevron-down`,size:16,class:`faint turn`})]}),s&&R(`div`,{class:`explained`,children:[R(`p`,{children:R(W,{t:e.explanation})}),e.timing&&R(`p`,{children:[R(`b`,{class:`tint`,children:`When`}),R(`br`,{}),e.timing]}),e.terms.length>0&&R(`div`,{class:`chips`,children:e.terms.map(e=>R(`button`,{type:`button`,class:`chip`,onClick:()=>o(e),children:e.name},e.name))})]})]},n)})]},a)),a&&R(sd,{title:a.name,size:`small`,onClose:()=>o(null),foot:R(`a`,{class:`button plain`,href:B(`word`,a.name),children:`More about this word`}),children:[R(`p`,{class:`lead`,children:R(W,{t:a.short})}),a.detail&&R(`p`,{children:R(W,{t:a.detail})})]})]})}function og(){let e=P(`decks`),t=ur(),[n,r]=j(()=>localStorage.deckOrder||`strongest`),[i,a]=j(!1),[o,s]=j(null);if(!e)return R(X,{});let c=e=>t?.find(t=>t.deck.id===e.id),l=e=>c(e)?.rating?.score??-1,u=[...e].sort((e,t)=>n===`strongest`?l(t)-l(e)||t.id-e.id:n===`name`?e.name.localeCompare(t.name,`en`,{numeric:!0}):n===`value`?t.value-e.value:t.id-e.id);return R(K,{title:`Decks`,actions:R(y,{children:[e.filter(e=>l(e)>=0).length>1&&R(du,{icon:`scale`,href:`#/compare`,children:`Compare two decks`}),R(Q,{icon:`plus`,kind:`main`,onClick:()=>a(!0),children:`New deck`})]}),children:[e.length?R(y,{children:[e.length>1&&R(`div`,{class:`tally`,children:[R(`span`,{children:[e.length,` decks`]}),R(nd,{label:`Sort decks`,value:n,onChange:e=>{localStorage.deckOrder=e,r(e)},options:[[`strongest`,`Strongest first`],[`newest`,`Newest first`],[`name`,`Name`],[`value`,`Value`]]})]}),R(`div`,{class:`deck-list`,children:u.map(e=>R(cg,{deck:e,insight:c(e),onDelete:()=>s(e)},e.id))})]}):R(Z,{icon:`layers`,title:`No decks yet`,actions:R(y,{children:[R(du,{kind:`main`,href:`#/browse`,children:`Browse premade decks`}),R(Q,{onClick:()=>a(!0),children:`Paste a decklist`})]}),children:`Add a premade deck, or paste a decklist from Moxfield, Archidekt or Arena.`}),i&&R(lg,{onClose:()=>a(!1)}),o&&R(sg,{deck:o,onClose:()=>s(null)})]})}var sg=({deck:e,onClose:t,done:n})=>R(cd,{title:`Delete ${e.name}?`,action:`Delete deck`,danger:!0,onClose:t,onYes:()=>{I({text:`Deleted ${e.name}`,icon:`trash-2`},`deleteDeck`,e.id),n?.()},children:`The cards stay in your collection.`});function cg({deck:e,insight:t,onDelete:n}){return R(`article`,{class:`deck-row panel`,children:[R(`a`,{class:`cover`,href:B(`deck`,e.id),children:[R(ou,{id:e.cover}),R(`span`,{class:`grow`,children:[R(`b`,{class:`name`,children:e.name}),R(`span`,{class:`line`,children:[R(iu,{mask:e.identity}),R(`span`,{class:`number soft`,children:H(e.value)})]}),t&&R(`span`,{class:`sub`,children:t.rating?t.rating.title:t.missing&&!t.rating?e.cardCount<95?`No score yet: ${e.cardCount} of 100 cards`:t.missing:``}),t&&t.free>0&&R(`span`,{class:`tint strong line small`,children:[R(z,{name:`arrow-left-right`,size:14}),t.free,` upgrade`,t.free===1?``:`s`,` you own`]}),!t&&R(`span`,{class:`sub`,children:U(e.cardCount)})]}),t?.rating&&R(dd,{score:t.rating.score})]}),R(ad,{label:`Options for ${e.name}`,small:!0,kind:`quiet`,items:[...t?.rating?[{title:`Why this score`,icon:`trophy`,run:()=>al(B(`deck`,e.id,`strength`))}]:[],{title:`Upgrades`,icon:`arrow-left-right`,run:()=>al(B(`deck`,e.id,`upgrades`))},{title:`Delete deck`,icon:`trash-2`,danger:!0,run:n}]})]})}function lg({onClose:e}){let[t,n]=j(``),[r,i,a]=id(),[o,s]=j(!1),c=P(i.trim()?`readList`:null,i),[l,u]=j(!1),d=async()=>{u(!0);let n=await I({text:e=>`Created ${e.name}`},`createDeck`,t,r,o);u(!1),n&&(e(),al(B(`deck`,n.id)))};return R(sd,{title:`New deck`,onClose:e,foot:R(y,{children:[R(Q,{onClick:e,children:`Cancel`}),R(Q,{kind:`main`,disabled:l||r!==i,onClick:()=>void d(),children:c?.missing.length?`Create without them`:`Create`})]}),children:R(`div`,{class:`form`,children:[R(`label`,{class:`field`,children:[R(`span`,{children:`Deck name`}),R(`input`,{value:t,placeholder:c?.commander??`My deck`,onInput:e=>n(e.currentTarget.value)})]}),R(`label`,{class:`field`,children:[R(`span`,{children:`Decklist`}),R(`textarea`,{rows:11,value:r,spellcheck:!1,placeholder:`Commander
1 Atraxa, Praetors’ Voice

Deck
1 Sol Ring
1 Arcane Signet`,onInput:e=>a(e.currentTarget.value)})]}),R(`p`,{class:`foot`,children:`One card per line, such as 1 Sol Ring. Put the commander under a line that says Commander. Leave this empty to start a blank deck.`}),c&&c.count>0&&R(`p`,{class:`soft`,children:[U(c.count),` found`,c.commander?`, led by ${c.commander}`:``,`.`]}),c&&c.missing.length>0&&R(`div`,{class:`notice warn`,children:[R(z,{name:`triangle-alert`,size:18}),R(`div`,{children:[R(`b`,{children:`Not found: `}),c.missing.join(`, `)]})]}),R(`label`,{class:`choice`,children:[R(`input`,{type:`checkbox`,checked:o,onChange:e=>s(e.currentTarget.checked)}),`I own these cards, so add them to my collection`]})]})})}var t={combos:[[`Thassa's Oracle`,`Demonic Consultation`],[`Thassa's Oracle`,`Tainted Pact`],[`Laboratory Maniac`,`Demonic Consultation`],[`Laboratory Maniac`,`Tainted Pact`],[`Jace, Wielder of Mysteries`,`Demonic Consultation`],[`Jace, Wielder of Mysteries`,`Tainted Pact`],[`Exquisite Blood`,`Sanguine Bond`],[`Exquisite Blood`,`Vito, Thorn of the Dusk Rose`],[`Exquisite Blood`,`Marauding Blight-Priest`],[`Exquisite Blood`,`Defiant Bloodlord`],[`Exquisite Blood`,`Enduring Tenacity`],[`Exquisite Blood`,`Cliffhaven Vampire`],[`Isochron Scepter`,`Dramatic Reversal`],[`Kiki-Jiki, Mirror Breaker`,`Zealous Conscripts`],[`Kiki-Jiki, Mirror Breaker`,`Felidar Guardian`],[`Kiki-Jiki, Mirror Breaker`,`Restoration Angel`],[`Kiki-Jiki, Mirror Breaker`,`Pestermite`],[`Kiki-Jiki, Mirror Breaker`,`Deceiver Exarch`],[`Kiki-Jiki, Mirror Breaker`,`Village Bell-Ringer`],[`Kiki-Jiki, Mirror Breaker`,`Combat Celebrant`],[`Splinter Twin`,`Pestermite`],[`Splinter Twin`,`Deceiver Exarch`],[`Splinter Twin`,`Zealous Conscripts`],[`Splinter Twin`,`Village Bell-Ringer`],[`Heliod, Sun-Crowned`,`Walking Ballista`],[`Mikaeus, the Unhallowed`,`Triskelion`],[`Mikaeus, the Unhallowed`,`Walking Ballista`],[`Niv-Mizzet, Parun`,`Curiosity`],[`Niv-Mizzet, Parun`,`Ophidian Eye`],[`Niv-Mizzet, Parun`,`Tandem Lookout`],[`Niv-Mizzet, the Firemind`,`Curiosity`],[`Niv-Mizzet, the Firemind`,`Ophidian Eye`],[`Niv-Mizzet, the Firemind`,`Tandem Lookout`],[`Devoted Druid`,`Vizier of Remedies`],[`Devoted Druid`,`Swift Reconfiguration`],[`Basalt Monolith`,`Rings of Brighthearth`],[`Basalt Monolith`,`Forsaken Monument`],[`Basalt Monolith`,`Power Artifact`],[`Grim Monolith`,`Power Artifact`],[`Basalt Monolith`,`Kinnan, Bonder Prodigy`],[`Grim Monolith`,`Kinnan, Bonder Prodigy`],[`Painter's Servant`,`Grindstone`],[`Helm of Obedience`,`Rest in Peace`],[`Helm of Obedience`,`Leyline of the Void`],[`Mindcrank`,`Bloodchief Ascension`],[`Deadeye Navigator`,`Peregrine Drake`],[`Deadeye Navigator`,`Palinchron`],[`Dualcaster Mage`,`Twinflame`],[`Dualcaster Mage`,`Heat Shimmer`],[`Dualcaster Mage`,`Molten Duplication`],[`Worldgorger Dragon`,`Animate Dead`],[`Worldgorger Dragon`,`Necromancy`],[`Worldgorger Dragon`,`Dance of the Dead`],[`Food Chain`,`Eternal Scourge`],[`Food Chain`,`Misthollow Griffin`],[`Food Chain`,`Squee, the Immortal`],[`Underworld Breach`,`Brain Freeze`],[`Sword of the Meek`,`Thopter Foundry`],[`Godo, Bandit Warlord`,`Helm of the Host`],[`Aggravated Assault`,`Sword of Feast and Famine`],[`Aggravated Assault`,`Bear Umbra`],[`Duskmantle Guildmage`,`Mindcrank`],[`Professor Onyx`,`Chain of Smog`],[`Witherbloom Apprentice`,`Chain of Smog`]],deciles:[26,35,41,45,48,50,53,56,60,63,73],fastMana:[`Ancient Tomb`,`Chrome Mox`,`Gaea's Cradle`,`Gemstone Caverns`,`Grim Monolith`,`Lion's Eye Diamond`,`Mana Vault`,`Mishra's Workshop`,`Mox Amber`,`Mox Diamond`,`Mox Opal`,`Serra's Sanctum`],landDenial:`Apocalypse.Armageddon.Back to Basics.Blood Moon.Boom // Bust.Burning of Xinye.Cataclysm.Catastrophe.Contamination.Death Cloud.Decree of Annihilation.Destructive Force.Fall of the Thran.Global Ruin.Hokori, Dust Drinker.Impending Disaster.Infernal Darkness.Jokulhaups.Magus of the Moon.Obliterate.Ravages of War.Rising Waters.Ritual of Subdual.Ruination.Stasis.Static Orb.Sunder.Tectonic Break.Thoughts of Ruin.Wildfire.Winter Moon.Winter Orb.Worldfire`.split(`.`),newCardQuality:.125,parts:[{mix:[.65,.35],norms:[[4.745,.287],[5.94,2.156]],points:20,question:`How soon can it cast its big cards?`,title:`Speed`,why:`You pay for cards with mana, and lands give you one more each turn. Ramp cards, such as Sol Ring, put you ahead of that. The deck with more mana gets its best cards out first.`},{mix:[1],norms:[[9.93,3.786]],points:20,question:`Can it finish a game?`,title:`Ways to win`,why:`Drawing cards and removing threats only buys time. A deck also needs cards that end the game, such as big creatures, effects that boost your whole team, and combos.`},{mix:[1],norms:[[.263,.044]],points:20,question:`How strong are the cards on their own?`,title:`Card quality`,why:`Some cards do far more for their cost than others. This looks at how often Commander players everywhere choose each card, which is a good sign of how strong it is.`},{mix:[1],norms:[[9.98,2.871]],points:15,question:`Can it stop what the other player does?`,title:`Answers`,why:`Your opponent will play things that beat you if they stay. Removal, counterspells and board wipes deal with them. Cheap answers count for more, because you can use one and still play something of your own.`},{mix:[1],norms:[[13.72,4.577]],points:10,question:`Does it keep finding more to play?`,title:`Card draw`,why:`You draw one card a turn. Without extra draw you run out of things to do after a few turns. Cards that draw again and again count for more than cards that draw once.`},{mix:[.35,.35,.3,.35],norms:[[.652,.037],[-.098,.078],[-7.58,3.552],[.242,1.5]],points:8,question:`Does it work every time you play it?`,title:`Reliability`,why:`A strong deck still loses if it cannot cast its cards. This checks opening hands, whether you find the right colors, how many lands arrive tapped, and cards that search for exactly what you need.`},{mix:[1],norms:[[.514,.249]],points:7,question:`Do the cards help each other?`,title:`Teamwork`,why:`Cards that feed each other are worth more together than alone. This checks how many of your cards support the commander or the deck's main themes.`}],roles:[{target:10,title:`Ramp`},{target:10,title:`Card draw`},{target:8,title:`Removal`},{target:3,title:`Board wipes`},{target:null,title:`Counterspells`},{target:null,title:`Protection`},{target:null,title:`Tutors`},{target:null,title:`Recursion`},{target:null,title:`Finishers`}],themes:[{adjective:`token-making`,generic:!1,plan:`Fill the board with creature tokens, then use cards that boost or count your creatures to turn a wide board into lethal damage.`,short:`make bodies to attack, block and sacrifice`,title:`Tokens`},{adjective:`+1/+1 counter`,generic:!1,plan:`Spread +1/+1 counters early and multiply them. Small creatures become real threats if they survive, so protect the board.`,short:`keep growing what you already have`,title:`+1/+1 counters`},{adjective:`artifact`,generic:!1,plan:`Play cheap artifacts to build up your count, then cash in with the cards that reward having many of them.`,short:`cheap artifacts add up`,title:`Artifacts`},{adjective:`enchantment`,generic:!1,plan:`Stack up enchantments, since each one triggers or powers up your payoffs. They are hard for most opponents to remove.`,short:`each one adds lasting value`,title:`Enchantments`},{adjective:`instant and sorcery`,generic:!0,plan:`Chain instants and sorceries while your payoff permanents are in play. Get a payoff down first, then start casting.`,short:`cast instants and sorceries with a payoff in play`,title:`Spellslinger`},{adjective:`graveyard`,generic:!0,plan:`Treat your graveyard as a second hand. Fill it early, then recast or return the best cards. Watch for graveyard removal.`,short:`cards that die are still resources`,title:`Graveyard`},{adjective:`sacrifice`,generic:!1,plan:`Set up a way to sacrifice creatures, a steady supply of them, and cards that trigger when they die. Together they grind the table down.`,short:`get value when your creatures die`,title:`Sacrifice`},{adjective:`land-fetching`,generic:!1,plan:`Play extra lands and trigger landfall as often as you can. Hold a land for your turn if a landfall card is about to arrive.`,short:`every extra land counts`,title:`Lands`},{adjective:`lifegain`,generic:!1,plan:`Gain life in small, repeated amounts, because your payoffs count each time you gain rather than how much.`,short:`small gains trigger payoffs`,title:`Lifegain`},{adjective:`blink`,generic:!0,plan:`Use creatures that do something when they enter, then reuse those effects by blinking or returning them.`,short:`reuse enter effects`,title:`Enter effects`},{adjective:`Equipment and Aura`,generic:!1,plan:`Load up one hard to block creature with Equipment or Auras and win through combat. Protect that creature above all.`,short:`suit up your best attacker`,title:`Equipment and Auras`},{adjective:`card draw`,generic:!0,plan:`Draw more than one card a turn, since your payoffs trigger on extra draws. Card advantage wins the long game.`,short:`extra draws trigger payoffs`,title:`Card draw`},{adjective:`aggressive`,generic:!0,plan:`Attack early and often. Your cards reward attacking, so pick the player with the weakest board and keep the pressure on.`,short:`attacking is rewarded`,title:`Attacking`},{adjective:`discard`,generic:!1,plan:`Empty hands with repeated discard and punish it, so opponents run out of answers before you run out of threats.`,short:`strip hands and punish it`,title:`Discard`},{adjective:`damage`,generic:!1,plan:`Chip every opponent at once. Stack effects that deal damage or drain life and the whole table falls together.`,short:`small damage to everyone adds up`,title:`Burn and drain`},{adjective:`mill`,generic:!1,plan:`Put opponents' libraries into their graveyards, then use what lands there or run them out of cards.`,short:`attack libraries`,title:`Mill`},{adjective:`planeswalker`,generic:!1,plan:`Land planeswalkers behind blockers and use them every turn. Each turn they survive puts you further ahead.`,short:`protect them and use them every turn`,title:`Planeswalkers`},{adjective:`Vehicle and Spacecraft`,generic:!1,plan:`Keep enough creatures to crew or station your vehicles, which dodge sorcery speed board wipes.`,short:`keep a crew ready`,title:`Vehicles and Spacecraft`},{adjective:`treasure`,generic:!1,plan:`Make Treasure to jump ahead on mana, then spend it on haymakers or on cards that reward sacrificing it.`,short:`burst mana for big turns`,title:`Treasure`},{adjective:`energy`,generic:!1,plan:`Bank energy with cheap cards and spend it where it swings the game. Do not spend it just because you can.`,short:`save it for the big moments`,title:`Energy`},{adjective:`poison`,generic:!1,plan:`Ten poison counters eliminate a player. Connect once with each opponent, then proliferate.`,short:`spread counters, then proliferate`,title:`Poison`},{adjective:`legendary`,generic:!0,plan:`Lean on legendary cards, and use the payoffs that reward casting or controlling them.`,short:`legendary cards earn bonuses`,title:`Legends`},{adjective:`play-from-exile`,generic:!1,plan:`Play cards from exile for extra value. Cast them the turn you get access, before the window closes.`,short:`cards in exile are extra cards`,title:`Cast from exile`},{adjective:`flying`,generic:!0,plan:`Win in the air. Most boards cannot block flyers, so hold the ground and attack above it.`,short:`evasion gets damage through`,title:`Flying`}]},n=[`tokens`,`counters`,`artifacts`,`enchantments`,`spells`,`graveyard`,`sacrifice`,`lands`,`lifegain`,`blink`,`equipment`,`cardDraw`,`combat`,`discard`,`drain`,`mill`,`planeswalkers`,`vehicles`,`treasure`,`energy`,`poison`,`legends`,`exileCast`,`flying`],e_=t.themes;Object.fromEntries(n.map((e,t)=>[e,t])),t.roles;var t_={ramp:0,draw:1,removal:2,wipe:3,counterspell:4,protection:5,tutor:6,recursion:7,finisher:8},n_=(e,t)=>!!(e.roles&1<<t),r=`[\\p{L}\\p{M}\\p{N}_]`;RegExp(`(?<!${r})([A-Z][a-z]+)s? (you control|spells?|cards?)(?!${r})`,`gu`);var i_=(e,t)=>Math.min(7,Math.max(0,t-Number(e===`multiplayer`))),a_=(e,t)=>t>1||t===1&&e!==`first`,o_=(e,t)=>`grimoire-practice://deck?name=${encodeURIComponent(e)}&list=${encodeURIComponent(t)}`,s_=[[`guide`,`Guide`],[`cards`,`Cards`],[`upgrades`,`Upgrades`],[`practice`,`Practice`]];function c_({id:e,tab:t}){let n=P(`deck`,e),r=ur()?.find(t=>t.deck.id===e),[i,a]=j(null),[o,s]=j(``),c=s_.some(e=>e[0]===t)?t:`guide`;if(n===void 0)return R(X,{});if(!n)return R(K,{title:`Deck`,back:{href:`#/decks`,title:`Decks`},children:R(Z,{icon:`layers`,title:`This deck is gone`,children:`It was deleted here or on your phone.`})});let{deck:l,entries:u,outline:d}=n,f=d.commanders[0]??[...u].sort((e,t)=>io(t)-io(e))[0]?.card;return R(K,{title:l.name,wide:!0,back:{href:`#/decks`,title:`Decks`},actions:R(y,{children:[R(Q,{icon:`plus`,onClick:()=>a(`add`),children:`Add a card`}),R(ad,{label:`Deck options`,items:[{title:`Copy decklist`,icon:`copy`,run:()=>navigator.clipboard.writeText(n.text).then(()=>F({text:`Decklist copied`,icon:`copy`}),()=>F({text:`This browser did not allow copying.`,icon:`triangle-alert`}))},{title:`Rename`,icon:`pencil`,run:()=>{s(l.name),a(`rename`)}},{title:`Delete deck`,icon:`trash-2`,danger:!0,run:()=>a(`delete`)}]})]}),children:[R(`div`,{class:`deck-page`,children:[R(`aside`,{class:`deck-side`,children:[f&&R(`a`,{class:`lead-card`,href:cu(f),children:R(G,{card:f,size:`large`,eager:!0})}),R(`div`,{class:`deck-facts`,children:[R(`div`,{class:`between`,children:[R(iu,{mask:d.identity,size:20}),R(`b`,{class:`number`,children:H(l.value)})]}),R(`p`,{class:`soft`,children:[U(d.size),`, `,d.lands,` lands`]}),r?.rating?R(`a`,{class:`strength`,href:B(`deck`,e,`strength`),children:[R(dd,{score:r.rating.score}),R(`span`,{class:`grow`,children:[R(`b`,{children:r.rating.title}),R(`span`,{class:`sub`,children:`See why, and what would raise it`})]}),R(z,{name:`chevron-right`,size:16,class:`faint`})]}):R(`p`,{class:`soft`,children:r?r.missing:`Working out its strength`})]})]}),R(`div`,{class:`deck-main`,children:[R(td,{label:`Section`,value:c,onChange:t=>rl(B(`deck`,e,t)),options:s_.map(([e,t])=>[e,e===`upgrades`&&r?.free?`${t} (${r.free})`:t])}),c===`guide`&&R(l_,{id:e,a:d}),c===`cards`&&R(t1,{id:e,entries:u,a:d}),c===`upgrades`&&R(n1,{id:e,list:r?.suggestions}),c===`practice`&&R(a1,{id:e,entries:u,link:o_(l.name,n.text)},e+`:`+u.map(e=>eo(e)+`:`+e.qty).join(`,`))]})]}),i===`add`&&R(sd,{title:`Add to ${l.name}`,size:`large`,onClose:()=>a(null),children:R(sf,{onPick:t=>void I({text:`Added ${t.o.frontName}`},`deckAdd`,e,t.p.id)})}),i===`delete`&&R(sg,{deck:l,onClose:()=>a(null),done:()=>al(`#/decks`)}),i===`rename`&&R(sd,{title:`Rename deck`,size:`small`,onClose:()=>a(null),children:R(`form`,{class:`form`,onSubmit:t=>{t.preventDefault(),a(null),o.trim()&&o.trim()!==l.name&&I({text:`Renamed`},`renameDeck`,e,o.trim())},children:[R(`label`,{class:`field`,children:[R(`span`,{children:`Name`}),R(`input`,{value:o,autofocus:!0,onInput:e=>s(e.currentTarget.value)})]}),R(`div`,{class:`actions end`,children:[R(Q,{onClick:()=>a(null),children:`Cancel`}),R(Q,{kind:`main`,type:`submit`,children:`Save`})]})]})})]})}function l_({id:e,a:t}){let n=t.guide,r=[[`hand`,`Opening hand`,n.opening],[`sunrise`,`Turns 1 to 3`,n.early],[`sun`,`Turns 4 to 6`,n.mid],[`sunset`,`Turn 7 and later`,n.late]].filter(e=>e[2]);return R(y,{children:[R(q,{title:`Game plan`,children:[R(`p`,{class:`pad read`,children:n.plan}),t.themes.length>0&&R(Y,{name:`Themes`,children:t.themes.slice(0,4).map(e=>e_[e.theme].title).join(`, `)})]}),n.commander.length>0&&R(q,{title:t.commanders.length===1?`Your commander`:`Your commanders`,children:t.commanders.map((e,t)=>R(`a`,{class:`row top`,href:cu(e),"data-peek":e.p.id,children:[R(`span`,{class:`grow read`,children:n.commander[t]}),R(z,{name:`chevron-right`,size:16,class:`faint`})]},e.p.id))}),R(q,{title:`How to play it`,children:r.map(([e,t,n])=>R(`div`,{class:`row top`,children:[R(z,{name:e,size:22,class:`tint`}),R(`span`,{class:`grow`,children:[R(`span`,{class:`row-title`,children:t}),R(`span`,{class:`read block`,children:n})]})]},t))}),R(q,{children:[R(J,{icon:`book-a`,title:`Words in this deck`,href:B(`deck`,e,`words`)}),R(J,{icon:`zap`,title:`Quick reference`,href:`#/learn/quick`})]}),n.key.length>0&&R(q,{title:`Key cards`,children:n.key.map(e=>R(uu,{card:e.card,sub:e.reason,children:R(ru,{cost:e.card.o.manaCost,size:16})},e.card.p.id))}),R(q,{title:`Deck check`,foot:`This guide is worked out from the rules text of your cards. Treat it as a starting point.`,children:t.health.map(e=>R(`div`,{class:`row`,children:[R(z,{name:e.good?`circle-check`:`triangle-alert`,size:20,class:e.good?`faint`:`warn-ink`,label:e.good?`Good`:`Needs attention`}),R(`span`,{class:`grow`,children:e.text})]},e.text))})]})}var u_=[[`Creature`,`Creatures`],[`Planeswalker`,`Planeswalkers`],[`Battle`,`Battles`],[`Artifact`,`Artifacts`],[`Enchantment`,`Enchantments`],[`Instant`,`Instants`],[`Sorcery`,`Sorceries`],[`Land`,`Lands`],[`Other`,`Other`]];function d_(e){let t=t=>e.filter(e=>e.board===t);return[[`Commander`,t(0)],...u_.map(([e,n])=>[n,t(1).filter(t=>t.card.o.kind===e)]),[`Sideboard`,t(2)]].filter(e=>e[1].length)}var e1=e=>e.reduce((e,t)=>e+t.qty,0);function t1({id:e,entries:t,a:n}){let[r,i]=j(()=>localStorage.deckView===`pictures`?`pictures`:`list`),a=t.filter(e=>e.owned<e.qty&&!e.card.o.isBasic),o=(t,n)=>void I({text:n<t.qty?`Removed ${t.card.o.frontName}`:`Added another ${t.card.o.frontName}`},`deckQuantity`,e,t.board,t.card.o.id,n),s=t=>[{title:`Add another`,icon:`plus`,run:()=>o(t,t.qty+1)},...t.board!==0&&to(t.card.o)?[{title:`Make commander`,icon:`crown`,run:()=>void I({text:`${t.card.o.frontName} is now a commander`},`deckMove`,e,t,0)}]:[],...t.board===1?[]:[{title:`Move to main deck`,icon:`layers`,run:()=>void I({text:`Moved to main deck`},`deckMove`,e,t,1)}],...t.board===2?[]:[{title:`Move to sideboard`,icon:`inbox`,run:()=>void I({text:`Moved to sideboard`},`deckMove`,e,t,2)}],{title:t.qty>1?`Remove one`:`Remove`,icon:`minus`,danger:!0,run:()=>o(t,t.qty-1)}];return t.length?R(y,{children:[R(q,{title:`Mana curve`,more:R(`span`,{class:`soft`,children:[`Average `,oo(n.averageCost)]}),children:[R(`div`,{class:`pad`,children:R(ah,{curve:n.curve})}),a.length>0&&R(Y,{name:`Cards you do not own`,children:[a.length,`, `,H(a.reduce((e,t)=>e+(t.qty-t.owned)*io(t),0))]})]}),R(`div`,{class:`between view-pick`,children:[R(`span`,{class:`soft wide-only`,children:`Rest the pointer on a name to see the card.`}),R(td,{label:`View`,value:r,onChange:e=>{localStorage.deckView=e,i(e)},options:[[`list`,`List`],[`pictures`,`Pictures`]]})]}),r===`list`?R(`div`,{class:`deck-columns`,children:d_(t).map(([e,t])=>R(`section`,{class:`deck-group panel`,children:[R(`h3`,{children:[e,` `,R(`span`,{class:`soft`,children:e1(t)})]}),t.map(e=>R(`div`,{class:`deck-line`,children:[R(`a`,{href:cu(e.card),"data-peek":e.card.p.id,children:[R(`span`,{class:`qty`,children:e.qty}),R(`span`,{class:`grow`,children:[R(`span`,{children:e.card.o.frontName}),e.owned<e.qty&&!e.card.o.isBasic&&R(`span`,{class:`sub`,children:[`Not owned, `,H(io(e))]})]}),R(ru,{cost:e.card.o.manaCost,size:15})]}),R(ad,{label:`Options for ${e.card.o.frontName}`,small:!0,kind:`quiet`,items:s(e)})]},eo(e)))]},e))}):d_(t).map(([e,t])=>R(q,{bare:!0,title:e,more:R(`span`,{class:`soft`,children:e1(t)}),children:R(`div`,{class:`card-grid small`,children:t.map(e=>R(`div`,{class:`tile`,children:[R(`a`,{href:cu(e.card),children:R(G,{card:e.card,class:e.owned<e.qty&&!e.card.o.isBasic?`unowned`:``})}),R(`span`,{class:`tile-line`,children:[e.qty>1&&R(`b`,{children:[`×`,e.qty]}),R(`span`,{class:`grow`,children:e.owned<e.qty&&!e.card.o.isBasic?`Not owned`:``}),R(ad,{label:`Options for ${e.card.o.frontName}`,small:!0,kind:`quiet`,items:s(e)})]})]},eo(e)))})},e))]}):R(Z,{icon:`layers`,title:`This deck is empty`,children:`Use Add a card to start building it.`})}function n1({id:e,list:t}){if(!t)return R(X,{label:`Checking your collection`});let n=t.filter(e=>e.candidate.free>0),r=t.filter(e=>!e.candidate.free);return t.length?R(y,{children:[n.length>0&&R(q,{bare:!0,title:`Not in any deck`,foot:n.some(e=>e.cut)?`Best fit first. Each one replaces the card doing the least for this deck. You can undo a swap.`:`Best fit first. This deck still has room, so nothing has to come out.`,children:R(`div`,{class:`swaps`,children:n.map(t=>R(r1,{id:e,s:t},t.card.o.id))})}),r.length>0&&R(q,{bare:!0,title:`Used in your other decks`,foot:`You would share or move these copies between decks.`,children:R(`div`,{class:`swaps`,children:r.map(t=>R(r1,{id:e,s:t},t.card.o.id))})})]}):R(Z,{icon:`circle-check`,title:`No upgrades right now`,children:`Nothing else you own clearly beats what is in the deck. This list updates as you add cards.`})}function r1({id:e,s:t}){let[n,r]=j(null),i=(e,t,n)=>R(`button`,{type:`button`,class:`swap-side ${n?`out`:``}`,onClick:()=>r(t),"aria-label":`${e} ${t.o.frontName}. Show it larger.`,children:[R(`span`,{class:`label`,children:e}),R(G,{card:t}),R(`span`,{class:`name`,children:t.o.frontName})]});return R(`article`,{class:`swap panel`,children:[R(`div`,{class:`swap-cards`,children:[t.cut&&R(y,{children:[i(`Take out`,t.cut.card,!0),R(z,{name:`arrow-right`,size:22,class:`faint`})]}),i(`Put in`,t.card)]}),R(`div`,{class:`swap-why`,children:[R(tf,{rating:t.rating}),t.reasons.map(e=>R(`p`,{children:e},e)),!t.candidate.free&&R(`p`,{class:`sub`,children:[`Used in `,t.candidate.usedIn.join(`, `)]})]}),R(Q,{icon:t.cut?`arrow-left-right`:`plus`,"aria-label":t.cut?`Swap ${t.cut.card.o.frontName} for ${t.card.o.frontName}`:`Add ${t.card.o.frontName}`,onClick:()=>void I({text:t.cut?`${t.card.o.frontName} is in`:`Added ${t.card.o.frontName}`,icon:`arrow-left-right`},`deckSwap`,e,t),children:t.cut?`Swap`:`Add to deck`}),n&&R(ld,{card:n,onClose:()=>r(null)})]})}var i1=/Mac/.test(navigator.platform)&&navigator.maxTouchPoints<2;function a1({id:e,entries:t,link:n}){let r=P(`odds`,e),i=ut([]),a=ut(0),[o,s]=j([]),[c,l]=j(0),[u,d]=j(0),[f,p]=j(null),[m,h]=j(`multiplayer`),[g,_]=j([]),[v,b]=j([]),x=c?0:i_(m,u),S=o.filter(e=>!g.includes(e)),C=c?Math.min(i.current.length,i_(m,u)):0,ee=i.current.length-C,w=i.current.slice(0,ee),T=c?i.current.slice(ee):g.map(e=>e.card),te=e=>cl(function(e,t,n){if(t.slice(0,Math.max(0,2-e.length)).some(n))return 1;let r=e.filter(n).length,i=1;for(let t=0;t<Math.min(2,e.length);t++)i*=(e.length-r-t)/(e.length-t);return 1-i}(w,T,e)),E=t.filter(e=>e.board===1).reduce((e,t)=>e+t.qty,0),ne=e=>({key:a.current++,card:e}),D=e=>{let n=t.filter(e=>e.board===1).flatMap(e=>Array(e.qty).fill(e.card)),r=crypto.getRandomValues(new Uint32Array(n.length));for(let e=n.length-1;e>0;e--){let t=r[e]%(e+1);[n[e],n[t]]=[n[t],n[e]]}_([]),b([]),s(n.splice(0,7).sort((e,t)=>Number(t.o.isLand)-Number(e.o.isLand)||e.o.cmc-t.o.cmc).map(ne)),i.current=n,l(0),d(e)},re=()=>{i.current.push(...g.map(e=>e.card)),_([]);let e=a_(m,c+1)&&i.current.shift();s(e?[...S,ne(e)]:S),l(c+1)},ie=!c&&!x&&o.length?function(e){let t=e.filter(e=>e.o.isLand).length,n=e.filter(e=>!e.o.isLand),r=n.some(e=>n_(e.o,t_.ramp)&&e.o.cmc<=2),i=n.filter(e=>e.o.cmc<=3).length,a=(e,t)=>`${e===0?`no`:e} ${t}${e===1?``:`s`}`;return{keep:t>=3&&t<=5||t===2&&r,text:t<2?`Mulligan. With ${a(t,`land`)} you may not get to cast anything.`:t===2?r?`Keep. Two lands is light, but your cheap ramp helps.`:`Mulligan. Two lands and no cheap ramp is a risk.`:t<=5?i?`Keep. You have ${t} lands and ${a(i,`card`)} with mana value 3 or less.`:`Keep, but expect a slow start. You have ${t} lands and nothing to cast by turn 3.`:`Mulligan. ${t} lands leave you with too little to do.`}}(o.map(e=>e.card)):null,ae=c>0||x>0||!!ie?.keep,oe=t.some(e=>e.board===0);return R(y,{children:[i1&&R(q,{title:`Play against a bot`,foot:oe?`Opens Grimoire Practice on this Mac with this deck ready to play. If nothing happens, the app is not installed on this Mac.`:`Choose a commander for this deck first.`,children:R(`div`,{class:`pad`,children:R(Q,{kind:`main`,icon:`swords`,disabled:!oe,onClick:()=>{location.href=n},children:`Practice against a bot`})})}),R(q,{title:`Practice hands`,foot:c?`Select a card to read, play or discard it.`:m===`multiplayer`?`First mulligan free. Draw on turn one.`:m===`first`?`Each mulligan costs one card. Skip the first draw.`:`Each mulligan costs one card. Draw on turn one.`,children:R(`div`,{class:`pad table-top`,children:[!c&&!u&&R(`div`,{class:`between game-mode`,children:[`Game`,R(nd,{label:`Game`,value:m,onChange:h,options:[[`multiplayer`,`Multiplayer`],[`first`,`Duel · play first`],[`second`,`Duel · draw first`]]})]}),!o.length&&!c?R(`div`,{class:`deal`,children:[R(`p`,{class:`soft`,children:E<7?`Add at least seven cards to the main deck.`:`Shuffle this deck and see what you would start with.`}),R(Q,{kind:`main`,icon:`gallery-horizontal-end`,disabled:E<7,onClick:()=>D(0),children:`Draw an opening hand`})]}):R(y,{children:[R(`div`,{class:`between`,children:[R(`div`,{children:[R(`h3`,{children:c?`Turn ${c}`:u?`Mulligan ${u}`:`Opening hand`}),ie&&R(`p`,{class:`line`,children:[R(z,{name:ie.keep?`thumbs-up`:`rotate-ccw`,size:16,class:`tint`}),ie.text]})]}),R(`div`,{class:`actions`,children:[R(Q,{kind:ae?`main`:`plain`,disabled:g.length!==x||!!c&&!i.current.length,onClick:re,children:c?`Next turn`:`Keep ${7-x}`}),!c&&x<7&&R(Q,{kind:ae?`plain`:`main`,onClick:()=>D(u+1),children:`Mulligan`}),R(Q,{onClick:()=>D(0),children:`New hand`})]})]}),R(`div`,{"aria-live":`polite`,children:[x>0&&R(`p`,{children:[`Select `,x,` to put on the bottom in order. `,g.length,` selected.`]}),R(`p`,{class:`soft`,children:[S.length,` in hand · `,S.filter(e=>e.card.o.isLand).length,` lands · `,w.length+T.length,` in library`]})]}),R(`div`,{class:`hand`,children:o.map(e=>R(`button`,{type:`button`,onClick:()=>{x?g.includes(e)?_(g.filter(t=>t!==e)):g.length<x&&_([...g,e]):p(e)},"aria-pressed":x?g.includes(e):void 0,"aria-label":e.card.o.name,children:[R(G,{card:e.card,eager:!0}),g.includes(e)&&R(`span`,{class:`bottom-order`,children:g.indexOf(e)+1})]},e.key))}),!!v.length&&R(Q,{onClick:()=>{s([...o,v.at(-1)]),b(v.slice(0,-1))},children:[`Undo · `,v.at(-1).card.o.frontName]})]})]})}),!!i.current.length&&R(q,{title:`Next two draws`,foot:`Chance of drawing at least one, excluding cards put on the bottom until you reach them.`,children:[R(Y,{name:`Land`,children:te(e=>e.o.isLand)}),R(Y,{name:`Ramp`,children:te(e=>n_(e.o,t_.ramp))}),R(Y,{name:`Removal`,children:te(e=>n_(e.o,t_.removal))})]}),R(q,{title:`Odds`,foot:r?`From ${r.hands.toLocaleString(`en-US`)} simulated games on the draw. A good hand has 3 to 5 lands, or 2 lands and cheap ramp. Commander odds count ramp you draw as already played.`:void 0,children:r===void 0?R(X,{}):r?R(y,{children:[R(Y,{name:`Good opening hand`,children:cl(r.keepable)}),R(Y,{name:`A land every turn through turn 4`,children:cl(r.landDrops)}),r.onCurve!=null&&R(Y,{name:`Commander castable on its first possible turn`,children:cl(r.onCurve)}),R(Y,{name:`Missing one of your colors on turn 3`,children:cl(r.colorScrew)}),R(Y,{name:`Lands in the first seven cards`,children:oo(r.openerLands)})]}):R(`p`,{class:`pad soft`,children:`Add at least 40 cards to see odds.`})}),f&&R(ld,{card:f.card,onClose:()=>p(null),extra:c>0&&R(Q,{onClick:()=>{b([...v,f]),s(o.filter(e=>e.key!==f.key)),p(null)},children:`Play or discard`})})]})}var o1=t.parts,s1=[`zap`,`trophy`,`star`,`shield`,`layers`,`circle-check`,`link`],c1=`[\\p{L}\\p{M}\\p{N}_]`;RegExp(`(creatures|${c1}+s|${c1}+ creatures) you control (get|gain|have) \\+[1-9x]|(?<!${c1})other (?:${c1}| )+ get \\+[1-9x]|gets? \\+[1-9x]/\\+[0-9x] (until end of turn )?for each|deals? (${c1}+ )?damage to each opponent|each opponent loses`,`u`),new Set(t.fastMana),new Set(t.landDenial);var l1=e=>e<=2?`Longer games that build up over several turns. If the deck is built for a theme more than for winning, it also fits bracket 1, Exhibition.`:e===3?`Stronger cards and more disruption, with up to three Game Changers.`:e===4?`Explosive decks with up to six Game Changers, combos and extra turns.`:`No limits. The strongest decks people can build.`;function u1({id:e}){let t=ur(),n=t?.find(t=>t.deck.id===e),r=P(n?.rating?`better`:null,e);if(!t)return R(X,{label:`Working out its strength`});let i={href:B(`deck`,e),title:n?.deck.name??`Deck`};if(!n?.rating)return R(K,{title:`Strength`,back:i,children:R(Z,{icon:`trophy`,title:`No score yet`,children:n?.missing})});let a=n.rating,o=[...a.parts].sort((e,t)=>o1[t.part].points*(1-t.level)-o1[e.part].points*(1-e.level)).slice(0,3);return R(K,{title:`Strength`,back:i,children:[R(`section`,{class:`panel hero strength-top`,children:[R(dd,{score:a.score,big:!0}),R(`div`,{class:`grow`,children:[R(ef,{level:a.score/100}),R(`p`,{class:`lead`,children:a.summary}),R(`p`,{class:`soft`,children:a.beats>=99?`It scores higher than every premade Commander deck, or very nearly.`:a.beats<1?`Nearly every premade Commander deck scores higher.`:`It scores higher than about ${a.beats}% of premade Commander decks.`})]})]}),R(`p`,{class:`foot`,children:`An average premade Commander deck scores 50, which is the line on every bar. The seven parts below add up to the score.`}),R(`div`,{class:`parts`,children:a.parts.map(e=>R(d1,{s:e},e.part))}),R(`div`,{class:`columns two`,children:[R(q,{title:`Raise the score`,children:[r&&R(J,{icon:`arrow-left-right`,title:`Reach about ${r.score} with cards you own`,sub:`Make the top ${r.swaps===1?`swap`:`${r.swaps} swaps`} on the Upgrades page`,href:B(`deck`,e,`upgrades`)}),o.map(e=>R(J,{icon:s1[e.part],title:o1[e.part].title,sub:e.tip},e.part)),t.filter(e=>e.rating).length>1&&R(J,{icon:`scale`,title:`Compare with another deck`,href:B(`compare`,e)})]}),R(q,{title:`Official bracket`,foot:`Brackets are Commander's own five levels, from 1, Exhibition, to 5, Unlimited. Players use them to agree on a fair game. This is the lowest one whose card limits the deck meets, under the rules of December 14, 2026. It checks a list of well-known combos, so it can miss unusual ones.`,children:[R(`div`,{class:`pad`,children:[R(`h3`,{children:[`Bracket `,a.bracket.number,`: `,a.bracket.name]}),R(`p`,{class:`soft`,children:l1(a.bracket.number)})]}),a.bracket.reasons.map(e=>R(`div`,{class:`row`,children:e},e))]})]}),R(q,{title:`How far to trust it`,children:R(`div`,{class:`pad read`,children:[R(`p`,{children:`The score reads your decklist, plays out the first turns 1,500 times, and compares the result with every premade Commander deck.`}),R(`p`,{children:`It cannot see how well you know the deck, clever card combinations it has not been told about, or luck. Treat a gap of 3 points or less as a tie.`}),R(`p`,{children:`When it was tested against about 43,000 recorded games with premade decks, higher scores did win more often, but only a little. The bigger the gap between two decks, the more it means.`})]})})]})}function d1({s:e}){let t=o1[e.part];return R(`section`,{class:`part panel`,children:[R(`div`,{class:`pad`,children:[R(`div`,{class:`between`,children:[R(`h2`,{children:[R(z,{name:s1[e.part],size:19,class:`tint`}),t.title]}),R(`span`,{class:`soft`,children:[e.word,`, `,R(`b`,{children:e.points}),` of `,t.points]})]}),R(ef,{level:e.level}),R(`p`,{class:`soft`,children:t.question}),R(`ul`,{children:e.facts.map(e=>R(`li`,{children:e},e))})]}),R(`details`,{children:[R(`summary`,{class:`row`,children:[R(`span`,{class:`grow`,children:`Why it matters`}),R(z,{name:`chevron-down`,size:16,class:`faint turn`})]}),R(`div`,{class:`pad read`,children:[R(`p`,{children:t.why}),R(`p`,{children:[R(`b`,{children:`To improve it`}),R(`br`,{}),e.tip]})]}),e.cards.map(e=>R(uu,{card:e,sub:e.o.typeLine,children:R(ru,{cost:e.o.manaCost,size:15})},e.p.id))]})]})}function e0({one:e,two:t}){let n=ur(),r=(n??[]).filter(e=>e.rating).sort((e,t)=>t.rating.score-e.rating.score),[i,a]=j(e),[o,s]=j(t),c=r.find(e=>e.deck.id===i)??r.find(e=>e.deck.id!==o),l=r.find(e=>e.deck.id===o&&e!==c)??r.find(e=>e!==c),u=P(c&&l?`matchup`:null,c?.deck.id??0,l?.deck.id??0),d={href:`#/decks`,title:`Decks`};if(!n)return R(X,{label:`Scoring your decks`});if(!c||!l)return R(K,{title:`Compare decks`,back:d,children:R(Z,{icon:`scale`,title:`Two scored decks needed`,children:`Add another complete Commander deck to compare.`})});let f=(e,t,n,i)=>R(`label`,{class:`contender panel`,children:[R(ou,{id:t.deck.cover}),R(`span`,{class:`grow`,children:[R(`b`,{class:`name`,children:t.deck.name}),R(`span`,{class:`sub`,children:[`Change `,R(z,{name:`chevrons-up-down`,size:12})]})]}),R(dd,{score:t.rating.score}),R(`select`,{"aria-label":e,value:t.deck.id,onChange:e=>i(Number(e.currentTarget.value)),children:r.filter(e=>e!==n).map(e=>R(`option`,{value:e.deck.id,children:[e.deck.name,`, `,e.rating.score]},e.deck.id))})]}),p=(e,t,n)=>R(`div`,{class:`versus ${n?`ahead`:``}`,children:[R(`span`,{class:`between`,children:[R(`span`,{class:`name`,children:e.deck.name}),R(`span`,{class:`number`,children:[t.points,` of `,o1[t.part].points]})]}),R(ef,{level:t.level,gray:!n})]});return R(K,{title:`Compare decks`,back:d,children:[R(`div`,{class:`contenders`,children:[f(`First deck`,c,l,e=>{a(e),s(l.deck.id)}),R(`span`,{class:`soft`,children:`and`}),f(`Second deck`,l,c,e=>{s(e),a(c.deck.id)})]}),u&&R(`section`,{class:`panel hero`,children:[R(`p`,{class:`verdict`,children:u.headline}),R(`p`,{children:u.detail})]}),R(q,{title:`Part by part`,foot:`The line on each bar is an average premade Commander deck.`,children:R(`div`,{class:`versus-grid`,children:o1.map((e,t)=>{let n=c.rating.parts[t],r=l.rating.parts[t];return R(`div`,{children:[R(`h3`,{children:[R(z,{name:s1[t],size:18,class:`tint`}),e.title]}),p(c,n,n.points>r.points),p(l,r,r.points>n.points)]},t)})})}),u&&u.notes.length>0&&R(q,{title:`When these two meet`,children:u.notes.map(e=>R(`div`,{class:`row read`,children:e},e))}),R(q,{foot:`This compares decks, not players. Knowing your deck well can easily make up for a few points.`,children:[c,l].map(e=>R(J,{title:`Why ${e.deck.name} scores ${e.rating.score}`,href:B(`deck`,e.deck.id,`strength`)},e.deck.id))})]})}var t0=[[`booster_pack`,`Booster packs`],[`booster_box`,`Booster boxes`],[`bundle`,`Bundles`],[`limited_aid_tool`,`Prerelease and draft kits`],[`box_set`,`Box sets`],[`multiple_decks`,`Multi-deck sets`],[`kit`,`Kits`]],n0=[[`W`,`White`],[`U`,`Blue`],[`B`,`Black`],[`R`,`Red`],[`G`,`Green`]];function r0(){let{query:e}=nl(),t=e.get(`show`)===`sealed`,[n,r,i]=id(e.get(`q`)??``);return M(()=>V({q:r}),[r]),R(K,{title:`Browse`,wide:!0,children:[R(`div`,{class:`filters`,children:R(`div`,{class:`filter-row`,children:[R(td,{label:`Browse`,value:t?`sealed`:`decks`,onChange:e=>V({show:e===`sealed`?e:null,type:null}),options:[[`decks`,`Premade decks`],[`sealed`,`Boosters and boxes`]]}),R(rd,{value:n,onInput:i,placeholder:t?`Product or set`:`Deck, set or commander`})]})}),R(t?s0:i0,{text:r})]})}function i0({text:e}){let{query:t}=nl(),n=t.get(`type`)??`Commander Deck`,r=t.get(`sort`)??`newest`,i=t.get(`colors`)??``,a=P(`preconTypes`)??[],o=P(`preconColors`),s=new Set(lr(`added`)??[]),c=lr(`precons`,e||n===`all`?null:n,e),l=[...i].reduce((e,t)=>e|1<<`WUBRG`.indexOf(t),0),u=c&&(i?c.filter(e=>o?.[e.id]===l):[...c]);u&&r===`value`&&u.sort((e,t)=>t.value-e.value),u&&r===`name`&&u.sort((e,t)=>e.name.localeCompare(t.name));let d=th(),f=r===`newest`?(u??[]).filter(e=>e.released>d).reverse():[];r===`newest`&&u&&(u=u.filter(e=>e.released<=d));let[p,m]=nf(u??[],60,[e,n,r,i].join());return R(y,{children:[R(`div`,{class:`filter-row below`,children:[!e&&R(nd,{label:`Deck type`,value:n,onChange:e=>V({type:e===`Commander Deck`?null:e}),options:[[`all`,`Every type`],...a.map(e=>[e,e===`Commander Deck`?`Commander`:e])]}),R(`span`,{class:`colors`,role:`group`,"aria-label":`Commander colors`,children:n0.map(([e,t])=>R(`button`,{type:`button`,title:t,"aria-label":t,"aria-pressed":i.includes(e),class:i&&!i.includes(e)?`off`:``,onClick:()=>V({colors:i.includes(e)?i.replace(e,``):i+e}),children:R(nu,{s:e,size:26})},e))}),i&&R(Q,{kind:`quiet`,small:!0,onClick:()=>V({colors:null}),children:`Clear`}),R(`span`,{class:`push`,children:R(nd,{label:`Sort by`,value:r,onChange:e=>V({sort:e===`newest`?null:e}),options:[[`newest`,`Newest`],[`value`,`Most valuable`],[`name`,`Name`]]})})]}),u?!u.length&&!f.length?i?R(Z,{icon:`palette`,title:`No decks in exactly those colors`,children:`Try other colors or another deck type.`}):R(Z,{icon:`search`,title:`Nothing named “${e}”`,children:`Try a set or a commander.`}):R(y,{children:[R(`div`,{class:`precon-grid`,children:p.map(e=>R(a0,{d:e,mask:o?.[e.id],added:s.has(e.id)},e.id))}),m,f.length>0&&!m&&R(q,{bare:!0,title:`Not out yet`,children:R(`div`,{class:`precon-grid`,children:f.map(e=>R(a0,{d:e,mask:o?.[e.id],added:s.has(e.id)},e.id))})})]}):R(X,{})]})}function a0({d:e,mask:t,added:n}){let[r,i]=j(!1);return R(`article`,{class:`precon-tile panel`,children:[R(`a`,{href:B(`premade`,e.id),children:[R(ou,{id:e.cover}),R(`span`,{class:`deck-info`,children:[R(`b`,{class:`name two`,children:e.name}),R(`span`,{class:`sub one`,children:e.setName}),t!==void 0&&R(iu,{mask:t})]})]}),R(`div`,{class:`between precon-foot`,children:[R(`span`,{children:[R(`b`,{class:`number`,children:H(e.value)}),R(`span`,{class:`sub`,children:e.released.slice(0,4)})]}),R(`button`,{type:`button`,class:`round-add ${n?`done`:``}`,"aria-label":n?`${e.name} is in your collection. Add another.`:`Add ${e.name}`,title:n?`In your collection`:`Add every card`,onClick:()=>n?i(!0):void of(e.id),children:R(z,{name:n?`check`:`plus`,size:20})})]}),r&&R(o0,{name:e.name,id:e.id,onClose:()=>i(!1)})]})}var o0=({name:e,id:t,onClose:n})=>R(cd,{title:`You already added ${e}`,action:`Add another copy`,onClose:n,onYes:()=>void of(t),children:`Add it again only if you bought a second one.`});function s0({text:e}){let{query:t}=nl(),n=t.get(`type`),r=lr(`sealed`,n,e),i=th(),[a,o]=nf([...Map.groupBy(r??[],e=>e.setName)].map(([e,t])=>({name:e,items:t,date:t.reduce((e,t)=>t.released>e?t.released:e,``)})).sort((e,t)=>Number(e.date>i)-Number(t.date>i)||(t.date<e.date?-1:+(t.date>e.date))||(e.name<t.name?-1:1)),14,`${n}${e}`);return R(y,{children:[R(`div`,{class:`chips scroll`,children:[R(ed,{on:!n,onClick:()=>V({type:null}),children:`All`}),t0.map(([e,t])=>R(ed,{on:n===e,onClick:()=>V({type:e}),children:t},e))]}),r?r.length?R(`div`,{class:`set-columns`,children:a.map(e=>R(q,{title:e.name,more:R(`span`,{class:`soft`,children:e.date>i?`Not out yet`:e.date.slice(0,4)}),children:e.items.map(e=>R(u0,{p:e},e.id))},e.name))}):R(Z,{icon:`search`,title:`Nothing named “${e}”`,children:`Try the name of a set.`}):R(X,{}),o]})}var c0={booster_pack:`gallery-vertical-end`,booster_box:`package`,bundle:`gift`,multiple_decks:`layers`};async function l0(e){await I({text:e=>e.random?`On your shelf. Scan it with your phone when you open it.`:e.shelved?`Added the known cards. Packs are on your shelf.`:`Added ${U(e.count)}`,icon:`package`},`addSealed`,e.id)}function u0({p:e}){let t=t=>{for(let n of[e.setName,e.setName.replace(`:`,``)])if(t.startsWith(n+` `)&&t.length>n.length+3)return t.slice(n.length+1);return t},n=e.contents.cards.reduce((e,t)=>e+t.count,0),r=e.contents.decks.reduce((e,t)=>e+t.count,0),i=ul(r>0&&(r===1?`a fixed card list`:`${r} fixed card lists`),n>0&&`${n} known card${n===1?``:`s`}`,...e.contents.packs.slice(0,3).map(n=>n.name===e.name?`random cards`:`${n.count} × ${t(n.name)}`));return R(`div`,{class:`row`,children:[R(z,{name:c0[e.category]??`archive`,size:22,class:`faint`}),R(`span`,{class:`grow`,children:[R(`span`,{class:`row-title`,children:t(e.name)}),R(`span`,{class:`sub`,children:dl(i)||`Contents not listed`}),e.link&&R(`a`,{class:`sub under`,href:e.link,target:`_blank`,rel:`noreferrer`,children:`Price on TCGplayer`})]}),R(Q,{small:!0,onClick:()=>void l0(e),"aria-label":`Add ${e.name}`,children:`Add`})]})}function d0({id:e}){let t=P(`precon`,e),[n,r]=j(!1),i={href:`#/browse`,title:`Browse`};if(t===void 0)return R(X,{});if(!t)return R(K,{title:`Premade deck`,back:i,children:R(Z,{icon:`layers`,title:`This deck is not in the list`})});let{precon:a,entries:o,outline:s,rating:c}=t,l=[...o].sort((e,t)=>io(t)-io(e)),u=s.commanders[0]??l[0]?.card,d=o.filter(e=>e.owned>0&&!e.card.o.isBasic).length;return R(K,{title:a.name,wide:!0,back:i,kids:R(`p`,{class:`soft`,children:[a.setName,`, `,a.released.slice(0,4)]}),actions:t.added?R(y,{children:[R(Q,{onClick:()=>r(!0),children:`Add another`}),t.deckID!=null&&R(du,{kind:`main`,href:B(`deck`,t.deckID),children:`Open deck`})]}):R(Q,{kind:`main`,icon:`plus`,onClick:()=>void of(e),children:[`Add all `,a.cardCount,` cards`]}),children:[R(`div`,{class:`deck-page`,children:[R(`aside`,{class:`deck-side`,children:[u&&R(`a`,{class:`lead-card`,href:cu(u),children:R(G,{card:u,size:`large`,eager:!0})}),R(`div`,{class:`deck-facts`,children:[R(`div`,{class:`between`,children:[R(iu,{mask:s.identity,size:20}),R(`b`,{class:`number`,children:H(a.value)})]}),R(`p`,{class:`soft`,children:[sl(a.cardCount),` cards, priced as singles`]}),!t.added&&R(`p`,{class:`soft`,children:[`You own `,d,` of them already`]}),c&&R(`div`,{class:`strength`,children:[R(dd,{score:c.score}),R(`span`,{class:`grow`,children:[R(`b`,{children:c.title}),R(`span`,{class:`sub`,children:`50 is an average premade deck`})]})]})]})]}),R(`div`,{class:`deck-main`,children:[t.playable&&R(q,{title:`How it plays`,children:[R(`p`,{class:`pad read`,children:s.guide.plan}),s.themes.length>0&&R(Y,{name:`Themes`,children:s.themes.slice(0,4).map(e=>e_[e.theme].title).join(`, `)})]}),R(q,{bare:!0,title:`Most valuable cards`,children:R(`div`,{class:`strip`,children:l.slice(0,10).map(e=>R(lu,{card:e.card,price:ro(e.card.p,e.finish),note:e.finish?oa[e.finish]:null},`${e.board}${e.card.p.id}`))})}),d_(o).map(([e,n])=>R(q,{title:e,more:R(`span`,{class:`soft`,children:e1(n)}),children:n.map(e=>R(uu,{card:e.card,sub:ul(e.qty>1&&`${e.qty} copies`,la[e.card.p.rarity],e.finish>0&&oa[e.finish],!t.added&&e.owned>0&&`you own ${e.owned}`),children:R(`span`,{class:`number soft`,children:H(ro(e.card.p,e.finish))})},`${e.card.p.id}${e.finish}`))},e)),a.source?.startsWith(`http`)&&R(`p`,{children:R(`a`,{href:a.source,target:`_blank`,rel:`noreferrer`,children:`Where this list comes from`})})]})]}),n&&R(o0,{name:a.name,id:e,onClose:()=>r(!1)})]})}var ev=()=>new Set((localStorage.lessonsRead??``).split(`,`).filter(Boolean)),tv=({t:e,note:t})=>R(J,{title:e.name,sub:R(W,{t:e.short,size:14}),href:B(`word`,e.name),end:t&&R(`span`,{class:`soft small`,children:t})}),nv=({text:e})=>R(Z,{icon:`search`,title:`No term called “${e}”`,children:`Try another word, or part of it.`});function rv(){let[e,t]=j(``),n=ev(),r=e?na(e):[],i=(e,t)=>R(J,{icon:oc[e.icon],title:e.title,sub:e.summary,href:B(`learn`,e.id),end:t&&R(z,{name:`check`,size:16,class:`tint`,label:`Read`})},e.id);return R(K,{title:`Learn to play`,children:[R(rd,{value:e,onInput:t,placeholder:`Look up a word or symbol`}),e?r.length?R(q,{children:r.slice(0,60).map(e=>R(tv,{t:e},e.name))}):R(nv,{text:e}):R(y,{children:[R(q,{children:[i(oi,!1),R(J,{icon:`book-a`,title:`Dictionary`,sub:`All ${ii.length} terms in plain English`,href:`#/words`})]}),R(q,{title:`Lessons`,foot:`Each lesson stands on its own. If you have never played, start at the top.`,children:ai.map(e=>i(e,n.has(e.id)))})]})]})}function iv({id:e}){let t=e===`quick`?oi:ai.find(t=>t.id===e),n=ut(null),r=ai.findIndex(t=>t.id===e),i=r>=0?ai[r+1]:void 0;return M(()=>{if(!n.current||r<0)return;let t=new IntersectionObserver(t=>{t[0].isIntersecting&&(localStorage.lessonsRead=[...ev().add(e)].sort().join())});return t.observe(n.current),()=>t.disconnect()},[e]),t?R(K,{title:t.title,back:{href:`#/learn`,title:`Learn to play`},children:R(`div`,{class:`lesson`,children:[t.blocks.map((e,t)=>R(av,{b:e},t)),R(`div`,{ref:n}),i&&R(q,{children:R(`a`,{class:`row next`,href:B(`learn`,i.id),children:[R(`span`,{class:`grow`,children:[R(`span`,{class:`sub`,children:`Next`}),R(`span`,{class:`row-title`,children:i.title})]}),R(z,{name:`arrow-right`,class:`tint`})]})})]},e)}):R(rv,{})}function av({b:e}){switch(e.k){case`heading`:return R(`h2`,{children:e.t});case`text`:return R(`p`,{children:R(W,{t:e.t})});case`tip`:return R(`div`,{class:`panel tip-box`,children:[R(z,{name:`lightbulb`,class:`tint`,label:`Tip`}),R(`p`,{children:R(W,{t:e.t})})]});case`bullets`:return R(`ul`,{children:e.items.map(e=>R(`li`,{children:R(W,{t:e})},e))});case`steps`:return R(`ol`,{class:`panel numbered`,children:e.rows.map(([e,t],n)=>R(`li`,{class:`row top`,children:[R(`span`,{class:`step`,children:n+1}),R(`span`,{class:`grow`,children:[R(`b`,{children:e}),R(`span`,{class:`block`,children:R(W,{t})})]})]},n))});case`table`:return R(`dl`,{class:`panel meanings`,children:e.rows.map(([e,t])=>R(`div`,{class:`row top`,children:[R(`dt`,{children:R(W,{t:e,size:20})}),R(`dd`,{class:`soft`,children:R(W,{t})})]},e))});case`card`:return R(ov,{name:e.name});case`check`:return R(sv,{q:e.q,a:e.a});case`terms`:return R(y,{children:[R(`h2`,{children:`Words in this lesson`}),R(lv,{list:e.items.map(ea).filter(e=>!!e)})]});case`type`:return R(`details`,{class:`panel type-guide`,children:[R(`summary`,{class:`row`,children:[R(`span`,{class:`grow`,children:[R(`b`,{children:e.name}),R(`span`,{class:`soft block`,children:e.purpose})]}),R(z,{name:`chevron-down`,size:16,class:`faint turn`})]}),R(`div`,{class:`pad`,children:[R(ov,{name:e.example}),R(`div`,{children:[[`When you play it`,e.when],[`How to use it`,e.how],[`Watch out`,e.watch]].map(([e,t])=>R(`p`,{children:[R(`b`,{class:`tint`,children:e}),R(`br`,{}),R(W,{t})]},e))})]})]});case`rarity`:return R(cv,{})}}function ov({name:e}){let t=P(`named`,e);return R(`div`,{class:`lesson-card`,children:t?R(`a`,{href:cu(t),children:R(G,{card:t,size:`large`})}):R(`span`,{class:`card-image`})})}function sv({q:e,a:t}){let[n,r]=j(!1);return R(`div`,{class:`panel check`,children:[R(`b`,{class:`tint`,children:`Check yourself`}),R(`p`,{class:`strong`,children:R(W,{t:e})}),R(`div`,{"aria-live":`polite`,children:n?R(`p`,{children:R(W,{t})}):R(Q,{onClick:()=>r(!0),children:`Show the answer`})})]})}function cv(){return R(`div`,{class:`panel`,children:(P(`rarityFigures`)??[]).map(e=>R(J,{title:la[e.rarity],sub:`${cl(e.fiveOrMore)} sell for $5 or more, ${cl(e.underOne)} for less than $1`,end:R(`span`,{class:`right`,children:[R(`b`,{class:`number`,children:H(e.typical)}),R(`span`,{class:`sub`,children:`typical`})]})},e.rarity))})}var lv=({list:e})=>R(`div`,{class:`chips`,children:e.map(e=>R(`a`,{class:`chip`,href:B(`word`,e.name),children:e.name},e.name))});function uv({deck:e}){let[t,n]=j(``),r=P(e==null?null:`deckWords`,e??0),i=P(e==null?null:`deck`,e??0),a=t?na(t):ii;if(e!=null){let a=(r??[]).flatMap(e=>{let n=ii.find(t=>t.name===e.name);return n&&n.name.toLowerCase().includes(t.toLowerCase())?[{t:n,n:e.count}]:[]});return R(K,{title:`Words in this deck`,back:{href:B(`deck`,e),title:i?.deck.name??`Deck`},children:[R(rd,{value:t,onInput:n,placeholder:`Word`}),r?a.length?R(q,{children:a.map(e=>R(tv,{t:e.t,note:U(e.n)},e.t.name))}):R(nv,{text:t}):R(X,{})]})}return R(K,{title:`Dictionary`,back:{href:`#/learn`,title:`Learn to play`},children:[R(rd,{value:t,onInput:n,placeholder:`Word or symbol`}),t?a.length?R(q,{children:a.map(e=>R(tv,{t:e},e.name))}):R(nv,{text:t}):si.map(e=>R(q,{title:e,children:ii.filter(t=>t.category===e).map(e=>R(tv,{t:e},e.name))},e))]})}function dv({name:e}){let t=ii.find(t=>t.name===e)??ea(e),n=t&&![`Table talk`,`Collecting and value`,`Steps of a turn`].includes(t.category),r=P(n?`examples`:null,e);if(!t)return R(uv,{});let i=aa(`${t.short} ${t.detail}`).filter(e=>e!==t);return R(K,{title:t.name,back:{href:`#/words`,title:`Dictionary`},children:[R(`div`,{class:`lesson`,children:[R(`p`,{class:`lead`,children:R(W,{t:t.short,size:20})}),t.detail&&R(`p`,{children:R(W,{t:t.detail})})]}),n&&r&&r.length>0&&R(q,{bare:!0,title:`Cards that use it`,children:R(`div`,{class:`strip`,children:r.map(e=>R(lu,{card:e},e.p.id))})}),i.length>0&&R(q,{bare:!0,title:`Related words`,children:R(lv,{list:i})})]})}var ey={href:`#/`,title:`Home`};function ty(){let e=P(`shelf`);return R(K,{title:`Sealed shelf`,back:ey,children:e?e.length?R(q,{foot:`When you open one, take it off the shelf here or on your phone, then scan the cards with your phone. Sealed products are not counted in your collection's value.`,children:e.map(e=>R(J,{icon:`package`,title:e.product.name,sub:e.qty>1?`${e.qty} on your shelf`:void 0,end:R(Q,{small:!0,icon:`package-open`,onClick:()=>void I({text:`Opened. Scan what you got with your phone.`,icon:`package-open`},`changeSealed`,e.product.id,-1),children:`I opened it`})},e.product.id))}):R(Z,{icon:`package`,title:`Your shelf is empty`,children:`Boosters and boxes you add from Browse wait here until you open them.`}):R(X,{})})}function ny(){let e=P(`sleeve`),t=e=>void I({text:`${U(e.reduce((e,t)=>e+t.qty,0))} done`},`markProtected`,e.map(e=>({id:e.holding.card.p.id,finish:e.holding.finish,level:e.level,qty:e.qty})));return R(K,{title:`To sleeve`,back:ey,children:e?e.length?[4,3,2,1].map(n=>{let r=e.filter(e=>e.level===n);return r.length>0&&R(q,{title:R(y,{children:[R(z,{name:tg[n],size:20,class:`tint`}),lm[n]]}),foot:um[n],more:r.length>1&&R(`button`,{type:`button`,class:`link`,onClick:()=>t(r),children:[`Mark all `,U(r.reduce((e,t)=>e+t.qty,0)),` as done`]}),children:r.map(e=>R(`div`,{class:`tick-row`,children:[R(`button`,{type:`button`,class:`tick`,onClick:()=>t([e]),"aria-label":`Mark ${e.holding.card.o.frontName} as done`,children:R(z,{name:`circle`,size:24})}),R(uu,{card:e.holding.card,sub:ul(e.qty>1&&`${e.qty} copies`,e.holding.finish>0&&oa[e.holding.finish],e.holding.card.p.setName),children:R(`span`,{class:`number`,children:H(e.holding.unit)})})]},e.holding.id))},n)}):R(Z,{icon:`circle-check`,title:`Everything is protected`,children:`New cards show up here when they are worth a sleeve, or when a price goes up enough to need better protection.`}):R(X,{})})}function ry(){let e=P(`history`);return R(K,{title:`Recently added`,back:ey,children:e?e.length?R(q,{children:e.map(e=>R(ch,{item:e},e.id))}):R(Z,{icon:`clock`,title:`Nothing added yet`}):R(X,{})})}var iy=e=>{let t=(Date.now()-e)/1e3;return t<90?`just now`:t<5400?`${Math.round(t/60)} minutes ago`:t<129600?`${Math.round(t/3600)} hours ago`:`${Math.round(t/86400)} days ago`};function ay(){let{link:e,prices:t,catalogDate:n}=ar(),[r,i]=j(null),[a,o]=j(!1),s=async()=>{let e=document.createElement(`a`);e.href=URL.createObjectURL(new Blob([await or(`csv`)],{type:`text/csv`})),e.download=`Grimoire collection ${th()}.csv`,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),1e4)},c=()=>{o(!0),sr(`unlink`).then(()=>F({text:`This browser is unlinked`,icon:`unlink`}),()=>i(`force`)).finally(()=>o(!1))},l=e?.state===`on`;return R(K,{title:`Settings`,children:[R(q,{title:`Your iPhone`,foot:l?`Everything is encrypted before it leaves either device. Only your phone and the browsers you link can read it.`:`Links with a code on this screen. There is no account or password.`,children:l?R(y,{children:[R(J,{icon:e.trouble?`cloud-off`:`smartphone`,title:e.trouble===`offline`?`You are offline`:e.trouble?`The sync service cannot be reached`:`Linked`,sub:e.trouble?`Your changes are saved here and will be sent when it is back.`:`This browser is “${e.name??`Browser`}” on your phone's list. ${e.last?`Checked ${iy(e.last)}.`:``}`,end:R(Q,{small:!0,icon:`refresh-cw`,disabled:e.busy,onClick:()=>void sr(`sync`).then(e=>{e&&F({text:`Up to date`,icon:`circle-check`})}),children:`Sync now`})}),R(J,{icon:`unlink`,title:`Unlink this browser`,sub:`Removes the collection from here. Your phone keeps everything.`,end:R(Q,{small:!0,disabled:a,onClick:()=>i(`unlink`),children:`Unlink`})})]}):R(J,{icon:`smartphone`,title:`Link your iPhone`,sub:`See your collection here, and keep both in step`,onClick:()=>i(`link`)})}),R(q,{title:`Card data`,foot:`Cards and products are from ${new Date(n??0).toLocaleDateString(`en-US`,{month:`long`,day:`numeric`,year:`numeric`})}. Prices for cards you own update daily.`,children:R(J,{icon:`circle-dollar-sign`,title:`Prices`,sub:t.busy?`Updating now`:t.at?`Updated ${iy(t.at)}`:`From the card list`,end:R(Q,{small:!0,disabled:t.busy,onClick:()=>void sr(`refreshPrices`).then(e=>F({text:e?`Updated prices for ${U(e)}`:`There are no cards to price yet`,icon:`circle-check`}),e=>F({text:`Prices did not update. ${e.message}`,icon:`triangle-alert`})),children:`Update`})})}),R(q,{title:`Your data`,children:R(J,{icon:`download`,title:`Export collection as CSV`,sub:`Opens in any spreadsheet`,end:R(Q,{small:!0,onClick:()=>void s(),children:`Download`})})}),R(q,{title:`Keyboard`,children:R(`div`,{class:`pad keys`,children:[R(`span`,{children:[R(`kbd`,{children:`/`}),` or `,R(`kbd`,{children:`⌘`}),` `,R(`kbd`,{children:`K`})]}),R(`span`,{children:`Search from any page`}),R(`span`,{children:R(`kbd`,{children:`A`})}),R(`span`,{children:`Add cards`})]})}),R(q,{title:`About`,children:R(`div`,{class:`pad small soft`,children:[R(`p`,{children:`Card data, images and price estimates come from Scryfall. Premade deck and product lists come from MTGJSON. Prices are daily market estimates in US dollars, not offers.`}),R(`p`,{children:`Grimoire is unofficial Fan Content permitted under the Fan Content Policy. Not approved or endorsed by Wizards. Portions of the materials used are property of Wizards of the Coast. ©Wizards of the Coast LLC.`})]})}),r===`link`&&R(sm,{onClose:()=>i(null)}),r===`unlink`&&R(cd,{title:`Unlink this browser?`,action:`Unlink`,danger:!0,onClose:()=>i(null),onYes:c,children:`Your collection is removed from this browser and stays on your phone. You can link it again later.`}),r===`force`&&R(cd,{title:`Your phone could not be told`,action:`Remove it anyway`,danger:!0,onClose:()=>i(null),onYes:()=>void sr(`erase`).then(()=>F({text:`Removed from this browser`,icon:`unlink`})),children:`The sync service cannot be reached. If you remove the collection now, changes made here that were not sent are lost, and this browser stays on your phone's list until you remove it there.`})]})}var oy=[[`#/`,`house`,`Home`,[``,`shelf`,`sleeve`,`history`]],[`#/cards`,`gallery-vertical-end`,`Cards`,[`cards`,`card`]],[`#/decks`,`layers`,`Decks`,[`decks`,`deck`,`compare`]],[`#/browse`,`layout-grid`,`Browse`,[`browse`,`premade`]],[`#/learn`,`book-open`,`Learn`,[`learn`,`words`,`word`]]];function sy(){let{path:[e=``,t=``,n=``]}=nl();switch(e){case``:return R(oh,{});case`cards`:return R(eg,{});case`card`:return R(ng,{id:t});case`decks`:return R(og,{});case`deck`:return n===`strength`?R(u1,{id:Number(t)}):n===`words`?R(uv,{deck:Number(t)}):R(c_,{id:Number(t),tab:n});case`compare`:return R(e0,{one:Number(t)||void 0,two:Number(n)||void 0});case`browse`:return R(r0,{});case`premade`:return R(d0,{id:t});case`shelf`:return R(ty,{});case`sleeve`:return R(ny,{});case`history`:return R(ry,{});case`learn`:return t?R(iv,{id:t}):R(rv,{});case`words`:return R(uv,{});case`word`:return R(dv,{name:t});case`settings`:return R(ay,{});default:return R(Z,{icon:`search`,title:`There is no page here`,actions:R(`a`,{class:`button main`,href:`#/`,children:`Go home`})})}}function cy(){let{link:e}=ar();return e?e.state===`off`?R(`a`,{class:`link-state`,href:`#/settings`,children:[R(z,{name:`smartphone`,size:18}),R(`span`,{class:`grow`,children:`Link your iPhone`})]}):R(`a`,{class:`link-state`,href:`#/settings`,title:e.last?`Checked ${iy(e.last)}`:void 0,children:[R(z,{name:e.trouble?`cloud-off`:`smartphone`,size:18,class:e.trouble?`warn-ink`:`tint`}),R(`span`,{class:`grow`,children:e.trouble===`offline`?`Offline. Changes are saved here`:e.trouble?`Sync service unreachable. Changes are saved here`:`In step with your iPhone`})]}):null}function ly({onClose:e}){let[t,n,r]=id(),[i,a]=j(0),o=P(n?`find`:null,n),s=n?na(n).slice(0,4):[],c=s.map(e=>({href:B(`word`,e.name),group:`Words`,node:R(y,{children:[R(z,{name:`book-a`,class:`tint`}),R(`span`,{class:`grow`,children:[R(`span`,{class:`row-title`,children:e.name}),R(`span`,{class:`sub one`,children:R(W,{t:e.short,size:14})})]})]})})),l=s[0]?.name.toLowerCase()===n.trim().toLowerCase(),u=n?[...l?c:[],...(o?.decks??[]).map(e=>({href:B(`deck`,e.id),group:`Your decks`,node:R(y,{children:[R(z,{name:`layers`,class:`tint`}),R(`span`,{class:`grow`,children:e.name}),R(iu,{mask:e.identity})]})})),...(o?.cards??[]).map(({card:e,owned:t})=>({href:cu(e),group:`Cards`,node:R(y,{children:[R(`span`,{class:`thumb`,children:R(G,{card:e,size:`small`})}),R(`span`,{class:`grow`,children:[R(`span`,{class:`row-title`,children:e.o.frontName}),R(`span`,{class:`sub`,children:e.o.typeLine})]}),t>0&&R(`span`,{class:`soft small`,children:[`You have `,t]})]})})),...l?[]:c,...(o?.precons??[]).map(e=>({href:B(`premade`,e.id),group:`Premade decks`,node:R(y,{children:[R(z,{name:`layout-grid`,class:`tint`}),R(`span`,{class:`grow`,children:[R(`span`,{class:`row-title`,children:e.name}),R(`span`,{class:`sub`,children:e.setName})]})]})}))]:oy.map(([e,t,n])=>({href:e,group:`Go to`,node:R(y,{children:[R(z,{name:t,class:`tint`}),R(`span`,{class:`grow`,children:n})]})}));M(()=>a(0),[n]);let d=t=>{e(),al(t)};return R(sd,{title:`Search`,onClose:e,children:R(`div`,{onKeyDown:e=>{if(e.key===`ArrowDown`||e.key===`ArrowUp`){e.preventDefault();let t=Math.max(0,Math.min(u.length-1,i+(e.key===`ArrowDown`?1:-1)));a(t),document.getElementById(`hit-${t}`)?.scrollIntoView({block:`nearest`})}e.key===`Enter`&&u[i]&&t===n&&(e.preventDefault(),d(u[i].href))},children:[R(rd,{value:t,onInput:r,placeholder:`Cards, decks and words`,autofocus:!0}),R(`div`,{class:`results`,children:u.length?u.map((e,t)=>R(`div`,{children:[u[t-1]?.group!==e.group&&R(`h3`,{class:`group`,children:e.group}),R(`a`,{id:`hit-${t}`,class:`row ${t===i?`at`:``}`,href:e.href,onClick:t=>{t.preventDefault(),d(e.href)},children:e.node})]},e.href)):o?R(Z,{icon:`search`,title:`Nothing found for “${n}”`}):R(X,{})})]})})}(function(e,t){var n,r,i,a;L.__&&L.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(n=e&&32&e.__u)?null:t.__k,t.__k=v(y,{children:[e]}),i=[],a=[],re(t,t.__k,r||d,d,t.namespaceURI,r?null:t.firstChild?h.call(t.childNodes):null,i,r?r.__e:t.firstChild,n,a),oe(i,t.__k,a),t.__k.props.children=null})(R(function(){let{phase:e,failure:t,progress:n}=ar(),{path:r}=nl(),[i,a]=j(null),o=r[0]??``;if(M(()=>{let e=e=>{(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()===`k`?(e.preventDefault(),document.querySelector(`dialog[open]`)||a(`find`)):e.metaKey||e.ctrlKey||e.altKey||e.target.closest(`input, textarea, select, dialog, [popover]`)||N.phase!==`ready`||(e.key===`/`?(e.preventDefault(),a(`find`)):e.key.toLowerCase()===`a`&&(e.preventDefault(),a(`add`)))};return addEventListener(`keydown`,e),()=>removeEventListener(`keydown`,e)},[]),e===`failed`)return R(`div`,{class:`boot`,children:[R(`img`,{src:`icon.svg`,width:`72`,height:`72`,alt:``}),R(`h1`,{children:`Grimoire could not open`}),R(`p`,{children:t}),R(Q,{kind:`main`,onClick:()=>location.reload(),children:`Try again`})]});if(e===`loading`)return R(`div`,{class:`boot`,children:[R(`img`,{src:`icon.svg`,width:`72`,height:`72`,alt:``}),R(`h1`,{children:`Grimoire`}),R(`p`,{class:`soft`,children:n&&n<1?`Getting every Magic card`:`Opening your collection`}),R(`div`,{class:`progress`,role:`progressbar`,"aria-label":`Loading`,"aria-valuenow":Math.round(n*100),"aria-valuemin":0,"aria-valuemax":100,children:R(`span`,{style:{width:`${n*100}%`}})})]});let s=oy.map(([e,t,n,r])=>R(`a`,{href:e,"aria-current":r.includes(o)?`page`:void 0,children:[R(z,{name:t,size:21}),R(`span`,{children:n})]},e));return R(y,{children:[R(`a`,{class:`skip`,href:`#main`,onClick:e=>{e.preventDefault(),document.querySelector(`main`)?.focus()},children:`Skip to the page`}),R(`nav`,{class:`side`,"aria-label":`Main`,children:[R(`a`,{class:`brand`,href:`#/`,children:[R(`img`,{src:`icon.svg`,width:`30`,height:`30`,alt:``}),`Grimoire`]}),R(`button`,{type:`button`,class:`find`,onClick:()=>a(`find`),children:[R(z,{name:`search`,size:17}),R(`span`,{class:`grow`,children:`Search`}),R(`kbd`,{children:`/`})]}),s,R(`span`,{class:`grow`}),R(cy,{}),R(`a`,{href:`#/settings`,"aria-current":o===`settings`?`page`:void 0,children:[R(z,{name:`settings`,size:21}),R(`span`,{children:`Settings`})]})]}),R(`header`,{class:`top`,children:[R(`a`,{class:`brand`,href:`#/`,children:[R(`img`,{src:`icon.svg`,width:`26`,height:`26`,alt:``}),`Grimoire`]}),R(`span`,{class:`grow`}),R(`button`,{type:`button`,"aria-label":`Search`,onClick:()=>a(`find`),children:R(z,{name:`search`,size:21})}),R(`a`,{href:`#/settings`,"aria-label":`Settings`,children:R(z,{name:`settings`,size:21})})]}),R(`main`,{id:`main`,tabIndex:-1,children:R(sy,{})}),R(`nav`,{class:`bottom`,"aria-label":`Main`,children:s}),i===`find`&&R(ly,{onClose:()=>a(null)}),i===`add`&&R(lf,{onClose:()=>a(null)}),R(cm,{}),R(su,{}),R(ud,{})]})},{}),document.getElementById(`app`)),`serviceWorker`in navigator&&addEventListener(`load`,()=>void navigator.serviceWorker.register(`sw.js?v=my56sdgx`));