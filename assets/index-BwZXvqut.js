(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var o=Uint8Array,s=Uint16Array,c=Int32Array,ot=new o([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),i=new o([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),a=new o([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),e=function(e,t){for(var n=new s(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new c(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},t=e(ot,2),n=t.b,l=t.r;n[28]=258,l[258]=28;var u=e(i,0);u.b;for(var d=u.r,f=new s(32768),p=0;p<32768;++p){var m=(p&43690)>>1|(p&21845)<<1;m=(m&52428)>>2|(m&13107)<<2,m=(m&61680)>>4|(m&3855)<<4,f[p]=((m&65280)>>8|(m&255)<<8)>>1}for(var h=(function(e,t,n){for(var r=e.length,i=0,a=new s(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new s(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var c;if(n){c=new s(1<<t);var l=15-t;for(i=0;i<r;++i)if(e[i])for(var u=i<<4|e[i],d=t-e[i],p=o[e[i]-1]++<<d,m=p|(1<<d)-1;p<=m;++p)c[f[p]>>l]=u}else for(c=new s(r),i=0;i<r;++i)e[i]&&(c[i]=f[o[e[i]-1]++]>>15-e[i]);return c}),g=new o(288),p=0;p<144;++p)g[p]=8;for(var p=144;p<256;++p)g[p]=9;for(var p=256;p<280;++p)g[p]=7;for(var p=280;p<288;++p)g[p]=8;for(var _=new o(32),p=0;p<32;++p)_[p]=5;var v=h(g,9,0),y=h(_,5,0),b=function(e){return(e+7)/8|0},x=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new o(e.subarray(t,n))},S=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`invalid extra field`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`,`comment too long`],C=function(e,t,n){var r=Error(t||S[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,C),!n)throw r;return r},w=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},T=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},E=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(i<=1){var c=i&&n[0].s,l=new o(c+1);return l[c]=1,{t:l,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var u=n[0],d=n[1],f=0,p=1,m=2;for(n[0]={s:-1,f:u.f+d.f,l:u,r:d};p!=i-1;)u=n[n[f].f<n[m].f?f++:m++],d=n[f!=p&&n[f].f<n[m].f?f++:m++],n[p++]={s:-1,f:u.f+d.f,l:u,r:d};for(var h=a[0].s,r=1;r<i;++r)a[r].s>h&&(h=a[r].s);var g=new s(h+1),_=D(n[p-1],g,0);if(_>t){var r=0,v=0,y=_-t,b=1<<y;for(a.sort(function(e,t){return g[t.s]-g[e.s]||e.f-t.f});r<i;++r){var x=a[r].s;if(g[x]>t)v+=b-(1<<_-g[x]),g[x]=t;else break}for(v>>=y;v>0;){var S=a[r].s;g[S]<t?v-=1<<t-g[S]++-1:++r}for(;r>=0&&v;--r){var C=a[r].s;g[C]==t&&(--g[C],++v)}_=t}return{t:new o(g),l:_}},D=function(e,t,n){return e.s==-1?Math.max(D(e.l,t,n+1),D(e.r,t,n+1)):t[e.s]=n},O=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new s(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},c=1;c<=t;++c)if(e[c]==i&&c!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[c]}return{c:n.subarray(0,r),n:t}},k=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},A=function(e,t,n){var r=n.length,i=b(t+2);e[i]=r,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},j=function(e,t,n,r,o,c,l,u,d,f,p){w(t,p++,n),++o[256];for(var m=E(o,15),b=m.t,x=m.l,S=E(c,15),C=S.t,D=S.l,j=O(b),M=j.c,N=j.n,P=O(C),F=P.c,ee=P.n,I=new s(19),L=0;L<M.length;++L)++I[M[L]&31];for(var L=0;L<F.length;++L)++I[F[L]&31];for(var te=E(I,7),R=te.t,z=te.l,B=19;B>4&&!R[a[B-1]];--B);var ne=f+5<<3,re=k(o,g)+k(c,_)+l,ie=k(o,b)+k(c,C)+l+14+3*B+k(I,R)+2*I[16]+3*I[17]+7*I[18];if(d>=0&&ne<=re&&ne<=ie)return A(t,p,e.subarray(d,d+f));var ae,oe,se,ce;if(w(t,p,1+(ie<re)),p+=2,ie<re){ae=h(b,x,0),oe=b,se=h(C,D,0),ce=C;var le=h(R,z,0);w(t,p,N-257),w(t,p+5,ee-1),w(t,p+10,B-4),p+=14;for(var L=0;L<B;++L)w(t,p+3*L,R[a[L]]);p+=3*B;for(var ue=[M,F],de=0;de<2;++de)for(var fe=ue[de],L=0;L<fe.length;++L){var pe=fe[L]&31;w(t,p,le[pe]),p+=R[pe],pe>15&&(w(t,p,fe[L]>>5&127),p+=fe[L]>>12)}}else ae=v,oe=g,se=y,ce=_;for(var L=0;L<u;++L){var me=r[L];if(me>255){var pe=me>>18&31;T(t,p,ae[pe+257]),p+=oe[pe+257],pe>7&&(w(t,p,me>>23&31),p+=ot[pe]);var he=me&31;T(t,p,se[he]),p+=ce[he],he>3&&(T(t,p,me>>5&8191),p+=i[he])}else T(t,p,ae[me]),p+=oe[me]}return T(t,p,ae[256]),p+oe[256]},M=new c([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),N=new o(0),P=function(e,t,n,r,a,u){var f=u.z==null?e.length:u.z,p=new o(r+f+5*(1+Math.ceil(f/7e3))+a),m=p.subarray(r,p.length-a),h=u.l,g=(u.r||0)&7,_=u.w||0;if(t){g&&(m[0]=u.r>>3);for(var v=M[t-1],y=v>>13,S=v&8191,C=(1<<n)-1,w=u.p||new s(32768),T=u.h||new s(C+1),E=Math.ceil(n/3),D=2*E,O=function(t){return(e[t]^e[t+1]<<E^e[t+2]<<D)&C},k=new c(25e3),N=new s(288),P=new s(32),F=0,ee=0,I=u.i||0,L=0,te=_;I+2<f;++I){var R=O(I),z=I&32767,B=T[R];if(w[z]=B,T[R]=z,_<=I){var ne=f-I;if((F>7e3||L>24576)&&(ne>423||!h)){g=j(e,m,0,k,N,P,ee,L,te,I-te,g),L=F=ee=0,te=I;for(var re=0;re<286;++re)N[re]=0;for(var re=0;re<30;++re)P[re]=0}var ie=2,ae=0,oe=S,se=z-B&32767;if(ne>2&&R==O(I-se))for(var ce=Math.min(y,ne)-1,le=Math.min(32767,I),ue=Math.min(258,ne);se<=le&&--oe&&z!=B;){if(e[I+ie]==e[I+ie-se]){for(var de=0;de<ue&&e[I+de]==e[I+de-se];++de);if(de>ie){if(ie=de,ae=se,de>ce)break;for(var fe=Math.min(se,de-2),pe=0,re=0;re<fe;++re){var me=I-se+re&32767,he=me-w[me]&32767;he>pe&&(pe=he,B=me)}}}z=B,B=w[z],se+=z-B&32767}if(ae){k[L++]=268435456|l[ie]<<18|d[ae];var ge=l[ie]&31,_e=d[ae]&31;ee+=ot[ge]+i[_e],++N[257+ge],++P[_e],_=I+ie,++F}else k[L++]=e[I],++N[e[I]]}}for(I=Math.max(I,_);I<f;++I)k[L++]=e[I],++N[e[I]];g=j(e,m,h,k,N,P,ee,L,te,I-te,g),h||(u.r=g&7|m[g/8|0]<<3,g-=7,u.h=T,u.p=w,u.i=I)}else{for(var V=Math.max(f,_+h),I=_;I<V;I+=65535){var ve=I+65535;ve>=f&&(m[g/8|0]=h,ve=f),g=A(m,g+1,e.subarray(I,ve))}u.i=f}return x(p,0,r+b(g)+a)},F=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),ee=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=F[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},I=function(){var e=1,t=0;return{p:function(n){for(var r=e,i=t,a=n.length|0,o=0;o!=a;){for(var s=Math.min(o+2655,a);o<s;++o)i+=r+=n[o];r=(r&65535)+15*(r>>16),i=(i&65535)+15*(i>>16)}e=r,t=i},d:function(){return e%=65521,t%=65521,(e&255)<<24|(e&65280)<<8|(t&255)<<8|t>>8}}},L=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),s=new o(a.length+e.length);s.set(a),s.set(e,a.length),e=s,i.w=a.length}return P(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},te=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},R=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},z=function(e,t,n){for(;n;++t)n-=e[t]=n%256,n/=256},B=function(e,t){var n=t.level,r=n==0?0:n<6?1:n==9?3:2;if(e[0]=120,e[1]=r<<6|(t.dictionary&&32),e[1]|=31-(e[0]<<8|e[1])%31,t.dictionary){var i=I();i.p(t.dictionary),R(e,2,i.d())}};function ne(e,t){return L(e,t||{},0,0)}var re=function(e,t,n,r){for(var i in e){var a=e[i],s=t+i,c=r;Array.isArray(a)&&(c=te(r,a[1]),a=a[0]),ArrayBuffer.isView(a)?n[s]=[a,c]:(n[s+=`/`]=[new o(0),c],re(a,s,n,r))}},ie=typeof TextEncoder<`u`&&new TextEncoder,ae=typeof TextDecoder<`u`&&new TextDecoder;try{ae.decode(N,{stream:!0})}catch{}function oe(e,t){if(t){for(var n=new o(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(ie)return ie.encode(e);for(var i=e.length,a=new o(e.length+(e.length>>1)),s=0,c=function(e){a[s++]=e},r=0;r<i;++r){if(s+5>a.length){var l=new o(s+8+(i-r<<1));l.set(a),a=l}var u=e.charCodeAt(r);u<128||t?c(u):(u<2048?c(192|u>>6):(u>55295&&u<57344?(u=65536+((u&1023)<<10)|e.charCodeAt(++r)&1023,c(240|u>>18),c(128|u>>12&63)):c(224|u>>12),c(128|u>>6&63)),c(128|u&63))}return x(a,0,s)}var se=function(e){var t=0;if(e)for(var n in e){var r=e[n].length;t+=r+4}return t>65535&&C(9),t},ce=function(e,t,n){return Math.max(e,t,n)>0xffffffff?n<0?20:28:0},le=function(e,t,n,r,i,a,s,c){var l=r.length,u=c&&c.length,d=n.extra,f=n.size;d&&d[1]&&C(9),R(e,t,s>=0?33639248:67324752),t+=4,s>=0&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(a<0&&8),e[t++]=i&&8,e[t++]=n.compression,e[t++]=n.compression>>8;var p=new Date(n.mtime==null?Date.now():n.mtime),m=p.getFullYear()-1980;if((m<0||m>119)&&C(10),R(e,t,m<<25|p.getMonth()+1<<21|p.getDate()<<16|p.getHours()<<11|p.getMinutes()<<5|p.getSeconds()>>1),t+=4,a>=0){var h=ce(f,a,s);if(h){var g=new o(h-4);d=te(d||{},{1:g}),z(g,0,f),z(g,8,a),s>=0&&(z(g,16,s),s=0xffffffff),f=a=0xffffffff}R(e,t,n.crc),R(e,t+4,a),R(e,t+8,f)}for(var _ in R(e,t+12,l),R(e,t+14,se(d)),t+=16,s>=0&&(R(e,t,u),R(e,t+6,n.attrs),R(e,t+10,s),t+=14),e.set(r,t),t+=l,d){var v=d[_],y=v.length;R(e,t,+_),R(e,t+2,y),e.set(v,t+4),t+=4+y}return u&&(e.set(c,t),t+=u),t},ue=function(e,t){return e>65535||t>0xffffffff?98:22},de=function(e,t,n,r,i,a){(r>65535||a>0xffffffff)&&(R(e,t,0x6064b50),e[t+4]=44,e[t+12]=e[t+14]=45,z(e,t+24,r),z(e,t+32,r),z(e,t+40,i),z(e,t+48,a),R(e,t+56,0x7064b50),z(e,t+64,t+n),e[t+72]=1,r=65535,i=a=0xffffffff,t+=76),R(e,t,0x6054b50),R(e,t+8,r),R(e,t+10,r),R(e,t+12,i),R(e,t+16,a)},fe={bendAmt:[.1,1],long:[.4,3.5],fat:[.65,1.8],tall:[.6,2],head:[.6,2],front:[.5,2.6],rear:[.5,2.6],stuffSize:[.5,2],power:[1,10]},pe=[{id:`none`,name:`Straight`},{id:`banana`,name:`Banana`},{id:`camel`,name:`Camel`},{id:`snake`,name:`Snake`},{id:`bumpy`,name:`Bumpy`},{id:`balloon`,name:`Balloon`},{id:`wedge`,name:`Doorstop`}],me=[{id:`normal`,name:`Normal`},{id:`donut`,name:`Donuts`},{id:`pizza`,name:`Pizzas`},{id:`melon`,name:`Watermelons`},{id:`cookie`,name:`Cookies`},{id:`cheese`,name:`Cheese`},{id:`square`,name:`Square`}],he=[{id:`none`,name:`Normal paint`},{id:`rainbow`,name:`Rainbow`},{id:`dots`,name:`Polka dots`},{id:`cow`,name:`Cow`},{id:`zebra`,name:`Zebra`},{id:`tiger`,name:`Tiger`},{id:`lava`,name:`Lava`},{id:`candy`,name:`Candy cane`},{id:`galaxy`,name:`Galaxy`},{id:`camo`,name:`Pink camo`}],ge=[{id:`eyes`,name:`Googly eyes`},{id:`duck`,name:`Rubber duck`},{id:`stache`,name:`Mustache`},{id:`teeth`,name:`Monster teeth`},{id:`horn`,name:`Unicorn horn`},{id:`ears`,name:`Bunny ears`},{id:`hat`,name:`Top hat`},{id:`prop`,name:`Propeller hat`},{id:`fin`,name:`Shark fin`},{id:`wings`,name:`Angel wings`},{id:`rockets`,name:`Rockets`},{id:`key`,name:`Wind-up key`},{id:`pigtail`,name:`Pig tail`}],_e=[{id:`metal`,name:`Metal`},{id:`jelly`,name:`Jelly`},{id:`tough`,name:`Unbreakable`},{id:`cookie`,name:`Cookie`}],V=[{id:`normal`,name:`Normal`,k:1},{id:`ice`,name:`Ice skates`,k:.22},{id:`glue`,name:`Super glue`,k:2.6}],ve=[{id:`normal`,name:`Normal`,f:1,r:0},{id:`backwards`,name:`Backwards`,f:-1,r:0},{id:`forklift`,name:`Forklift`,f:0,r:-.8},{id:`crab`,name:`Crab`,f:1,r:.8},{id:`spin`,name:`Extra twisty`,f:1,r:-.8}],ye=[{id:`normal`,name:`Normal`,k:1},{id:`feather`,name:`Feather`,k:.55},{id:`elephant`,name:`Elephant`,k:3.5}],be=Object.freeze({on:!1,bend:`none`,bendAmt:.6,long:1,fat:1,tall:1,head:1,front:1,rear:1,wheel:`normal`,skin:`none`,stuff:[],stuffSize:1,made:`metal`,grip:`normal`,steer:`normal`,heft:`normal`,bouncy:!1,boost:!1,power:1}),H=()=>({...be,stuff:[]}),xe=e=>e.crazy.on?e.crazy:be;function U(e=Math.random){let t=t=>t[Math.floor(e()*t.length)],n=t=>e()<t,r=(t,n)=>t+e()*(n-t),i={...H(),on:!0},a=e=>t(e.slice(1)).id;n(.55)&&(i.bend=a(pe),i.bendAmt=r(.4,1)),n(.4)&&(i.long=n(.5)?r(.45,.7):r(1.6,2.8)),n(.3)&&(i.fat=n(.3)?r(.7,.85):r(1.2,1.7)),n(.3)&&(i.tall=n(.3)?r(.65,.8):r(1.3,1.9)),n(.35)&&(i.head=n(.3)?r(.6,.75):r(1.35,1.9)),n(.6)&&(i.front=r(.6,2),i.rear=n(.3)?i.front:r(.6,2.4)),n(.6)&&(i.wheel=a(me)),n(.7)&&(i.skin=a(he));let o=new Set(Array.from({length:1+Math.floor(e()*4)},()=>t(ge).id));return i.stuff=ge.map(e=>e.id).filter(e=>o.has(e)),i.stuffSize=r(.8,1.6),n(.4)&&(i.made=a(_e)),n(.25)&&(i.grip=a(V)),n(.3)&&(i.steer=a(ve)),n(.2)&&(i.heft=a(ye)),i.bouncy=n(.4),i.boost=!0,n(.5)&&(i.power=Math.round(r(1.5,8)*10)/10),i}var Se=[`Wobbly`,`Soggy`,`Sneezy`,`Bonkers`,`Cheesy`,`Grumpy`,`Wiggly`,`Turbo`,`Stinky`,`Dizzy`,`Jiggly`,`Zonked`],Ce=[`Pickle`,`Waffle`,`Noodle`,`Banana`,`Potato`,`Goblin`,`Burrito`,`Walrus`,`Muffin`,`Nugget`,`Yeti`,`Llama`],we=(e=Math.random)=>`${Se[Math.floor(e()*Se.length)]} ${Ce[Math.floor(e()*Ce.length)]}`,Te=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function Ee(e,t,n){let r=e*n,i=t*n,a=Math.floor(r),o=Math.floor(i),s=e=>e*e*(3-2*e),c=s(r-a),l=s(i-o),u=(e,t)=>Te((e+n)%n,(t+n)%n+n*17);return(u(a,o)*(1-c)+u(a+1,o)*c)*(1-l)+(u(a,o+1)*(1-c)+u(a+1,o+1)*c)*l}var et=(e,t,n)=>{let r=r=>{let i=(r+e*12)%12;return Math.round(255*(n-t*Math.min(n,1-n)*Math.max(-1,Math.min(i-3,9-i,1))))};return[r(0),r(8),r(4)]},tt=e=>e-Math.floor(e),nt={rainbow:e=>et(e,.95,.55),dots:(e,t)=>{let n=Math.floor(t*8),r=tt(e*8+n%2/2)-.5,i=tt(t*8)-.5;return Math.hypot(r,i)<.3?et(Te(Math.floor(e*8+n%2/2)%8,n),.9,.55):[250,248,240]},cow:(e,t)=>Ee(e,t,6)*.75+Ee(e,t,14)*.25>.55?[28,24,24]:[248,245,238],zebra:(e,t)=>Math.sin(Math.PI*2*(e*9+Ee(e,t,4)*1.6))>0?[22,22,24]:[246,246,244],tiger:(e,t)=>Math.sin(Math.PI*2*(e*8+Ee(e,t,5)*1.8))+Ee(e,t,9)>1.15?[26,18,14]:[244,130,20],lava:(e,t)=>{let n=Math.abs(Ee(e,t,7)*.7+Ee(e,t,15)*.3-.5)*9;return n<.45?[255,214,60]:n<1?[248,84,14]:[44,20,18]},candy:(e,t)=>tt(e*5+t*5)<.5?[222,18,42]:[252,250,248],galaxy:(e,t)=>{let n=Ee(e,t,4),r=Ee(e,t,10);return Te(Math.floor(e*128),Math.floor(t*128))>.992?[255,255,255]:[Math.round(24+150*n*r),Math.round(14+40*r),Math.round(60+150*n)]},camo:(e,t)=>{let n=Ee(e,t,5)*.7+Ee(e,t,12)*.3;return n>.6?[150,20,90]:n>.47?[255,120,190]:n>.36?[255,190,220]:[214,50,130]}};function rt(e){let t=new Uint8Array(262144),n=nt[e];for(let e=0;e<256;e++)for(let r=0;r<256;r++)t.set([...n?n(r/256,e/256):[255,255,255],255],(e*256+r)*4);return t}var it={fun_white:[`#fbfaf6`,0,.3],fun_black:[`#111114`,0,.2],fun_yellow:[`#ffd21e`,0,.3],fun_orange:[`#ff7a12`,0,.35],fun_pink:[`#ff8fc0`,0,.3],fun_red:[`#e0202c`,0,.3],fun_blue:[`#1f8bff`,0,.3],fun_green:[`#2f9e3c`,0,.45],fun_brown:[`#5a3216`,0,.6],fun_dough:[`#d9a05b`,0,.7],fun_gold:[`#f0b93a`,1,.2],fun_grey:[`#6f7f8c`,0,.45],fun_flame:[`#ff9a1f`,0,.5,6e3]},at=.46,r=[{id:`utility`,name:`Utility trailer`,blurb:`Carries nearly anything`,L:4.3,W:2,R:.3,rim:14,tw:.185,mass:420,def:{tongue:1.3,deck:.5,wall:.45,axles:1,out:!0,cargo:{name:`Moving boxes`,mass:180,h:.9,on:!1}}},{id:`flatbed`,name:`Flatbed trailer`,blurb:`Big, flat and ready`,L:7.6,W:2.4,R:.36,rim:16,tw:.235,mass:1350,def:{tongue:1.5,deck:.88,wall:.06,axles:2,out:!1,cargo:{name:`Hay bales`,mass:900,h:1.1,on:!1}}},{id:`carhauler`,name:`Car hauler`,blurb:`Drive a car up the back`,L:8.3,W:2.56,R:.33,rim:15,tw:.205,mass:1150,def:{tongue:1.4,deck:.58,wall:.05,axles:2,out:!0,ramp:{len:1.9,z:.16}}},{id:`enclosed`,name:`Cargo trailer`,blurb:`Locks up tight`,L:6.2,W:2.45,R:.33,rim:15,tw:.205,mass:1250,def:{tongue:1.3,deck:.5,wall:2,axles:2,out:!0,roofed:!0}},{id:`dumper`,name:`Dump trailer`,blurb:`Dirt, rocks, more dirt`,L:5.6,W:2.4,R:.36,rim:16,tw:.235,mass:1700,rimStyle:`six`,def:{tongue:1.45,deck:.68,wall:.85,axles:2,out:!0,cargo:{name:`A pile of dirt`,mass:1400,h:.95,on:!1}}},{id:`caravan`,name:`Travel trailer`,blurb:`Home, but it follows you`,L:7.4,W:2.35,R:.34,rim:15,tw:.215,mass:2100,def:{tongue:1.35,deck:.45,wall:2.25,axles:2,out:!1,roofed:!0}},{id:`teardrop`,name:`Teardrop camper`,blurb:`Tiny bed on wheels`,L:4.1,W:2.05,R:.32,rim:15,tw:.195,mass:620,rimStyle:`six`,def:{tongue:1.15,deck:.42,wall:1.35,axles:1,out:!0,roofed:!0}},{id:`tinyhouse`,name:`Tiny house`,blurb:`With a chimney and all`,L:7.6,W:2.45,R:.36,rim:16,tw:.235,mass:3600,def:{tongue:1.4,deck:.8,wall:2.55,axles:3,out:!1,roofed:!0}},{id:`foodtrailer`,name:`Food trailer`,blurb:`Tacos to go`,L:5.7,W:2.3,R:.33,rim:15,tw:.205,mass:1600,def:{tongue:1.3,deck:.46,wall:2.1,axles:1,out:!1,roofed:!0}},{id:`horsebox`,name:`Horse trailer`,blurb:`Two horse power`,L:5.5,W:2.35,R:.34,rim:16,tw:.215,mass:1450,def:{tongue:1.35,deck:.45,wall:2.05,axles:2,out:!0,roofed:!0}},{id:`boat`,name:`Boat trailer`,blurb:`Speedboat included`,L:7.2,W:2.35,R:.32,rim:14,tw:.195,mass:480,def:{tongue:1.3,deck:.5,wall:.1,axles:2,out:!0,cargo:{name:`Speedboat`,mass:950,h:1.15,on:!0}}},{id:`jetski`,name:`Jet ski trailer`,blurb:`Two skis, one weekend`,L:4.7,W:2.5,R:.28,rim:14,tw:.17,mass:300,def:{tongue:1.3,deck:.45,wall:.06,axles:1,out:!0,cargo:{name:`Jet skis`,mass:520,h:.9,on:!0}}},{id:`tanker`,name:`Tanker trailer`,blurb:`Please do not crash it`,L:8.2,W:2.35,R:.4,rim:17,tw:.245,mass:2900,rimStyle:`six`,def:{tongue:1.5,deck:.98,wall:1.65,axles:2,out:!1,roofed:!0}},{id:`logger`,name:`Log trailer`,blurb:`Straight from the forest`,L:8,W:2.3,R:.4,rim:17,tw:.245,mass:1500,rimStyle:`steel`,tire:`allterrain`,def:{tongue:1.6,deck:.95,wall:1.25,axles:2,out:!1,cargo:{name:`Logs`,mass:2600,h:1.25,on:!0}}},{id:`container`,name:`Container trailer`,blurb:`Fresh off the ship`,L:7.9,W:2.44,R:.4,rim:17,tw:.245,mass:3400,def:{tongue:1.6,deck:1,wall:2.45,axles:2,out:!1,roofed:!0}},{id:`longbox`,name:`Long box trailer`,blurb:`Big-rig size, car hitch`,L:10.8,W:2.5,R:.42,rim:18,tw:.255,mass:4600,def:{tongue:1.6,deck:1.05,wall:2.6,axles:3,out:!1,roofed:!0}},{id:`rocket`,name:`Rocket trailer`,blurb:`Launch pad sold separately`,L:8.2,W:2.4,R:.36,rim:16,tw:.235,mass:1200,def:{tongue:1.5,deck:.88,wall:.08,axles:2,out:!1,cargo:{name:`Rocket`,mass:1100,h:1.55,on:!0}}}],st=e=>{let t=new Set(e.split(` `));return e=>t.has(e)},ct={glass:st(`caravan teardrop tinyhouse foodtrailer horsebox boat rocket`),roof:st(`enclosed caravan teardrop tinyhouse foodtrailer horsebox longbox`),stripes:st(`enclosed caravan teardrop tinyhouse foodtrailer horsebox longbox`),band:st(`dumper tanker container`),trim:st(`enclosed caravan teardrop foodtrailer horsebox longbox rocket`)},lt=[`Sports`,`Everyday`,`Classic`,`Trucks`,`Off-road`,`Work`,`Racing`,`Trailers`],ut=[{id:`supercar`,name:`Supercar`,blurb:`Low, wide, mid-engined`,L:4.52,W:2,H:1.16,wb:2.68,fo:1,R:.345,rim:20,tw:.29,sill:.13,top:[[0,.5],[.08,.6],[.2,.71],[.28,.78],[.45,.82],[.62,.88],[.8,.92],[.93,.9],[1,.84]],shoulder:[[0,.47],[.1,.62],[.22,.75],[.36,.7],[.55,.74],[.76,.86],[.92,.84],[1,.8]],cab:{fb:.25,ft:.44,rt:.58,rb:.86,zR:.985,inset:.27,pillars:[],solidFrom:.72},taperF:.1,taperR:.05,sweepF:.3,sweepR:.12,lean:.35,noseR:.09,flare:.035,mass:1420,cd:.33,rows:1,looks:{grille:`none`,lights:`slim`,tail:`bar`,spoiler:`lip`,trimFinish:`black`,rim:`split5`,tire:`sport`,skirts:!0},engine:`v10`,drive:`rwd`,gearbox:`seq7`},{id:`coupe`,name:`Sports coupe`,blurb:`Long hood, fast roofline`,L:4.46,W:1.87,H:1.29,wb:2.6,fo:.9,R:.33,rim:19,tw:.26,sill:.15,top:[[0,.6],[.06,.69],[.18,.81],[.34,.9],[.55,.91],[.8,.95],[.94,.94],[1,.89]],shoulder:[[0,.56],[.08,.68],[.2,.81],[.35,.83],[.55,.84],[.78,.92],[.94,.89],[1,.84]],cab:{fb:.33,ft:.49,rt:.62,rb:.9,zR:.98,inset:.23,pillars:[.62]},taperF:.1,taperR:.08,sweepF:.25,sweepR:.16,lean:.15,noseR:.1,flare:.03,mass:1390,cd:.3,rows:1,looks:{grille:`wide`,lights:`angular`,tail:`slim`,spoiler:`duck`,trimFinish:`black`,rim:`ten`,tire:`sport`,skirts:!0},engine:`i6t`,drive:`rwd`,gearbox:`man6`},{id:`muscle`,name:`Muscle car`,blurb:`Big V8, square shoulders`,L:4.86,W:1.95,H:1.37,wb:2.84,fo:.95,R:.35,rim:18,tw:.28,sill:.19,top:[[0,.78],[.05,.84],[.18,.93],[.36,.98],[.55,.97],[.8,1.01],[.95,1],[1,.95]],shoulder:[[0,.76],[.06,.83],[.2,.9],[.4,.88],[.6,.9],[.76,.96],[.95,.95],[1,.91]],cab:{fb:.37,ft:.48,rt:.63,rb:.84,zR:.985,inset:.19,pillars:[.64]},taperF:.05,taperR:.05,sweepF:.1,sweepR:.08,lean:-.12,noseR:.07,flare:.025,mass:1690,cd:.37,rows:1,looks:{grille:`full`,lights:`round`,tail:`block`,spoiler:`duck`,trimFinish:`chrome`,rim:`five`,tire:`street`,hood:`scoop`,stripes:`dual`},engine:`v8`,drive:`rwd`,gearbox:`man6`},{id:`sedan`,name:`Sedan`,blurb:`Four doors, real trunk`,L:4.72,W:1.84,H:1.44,wb:2.84,fo:.87,R:.33,rim:18,tw:.235,sill:.17,top:[[0,.68],[.05,.77],[.16,.88],[.3,.98],[.5,.97],[.8,1.03],[.95,1.04],[1,.98]],shoulder:[[0,.65],[.07,.76],[.2,.87],[.35,.89],[.6,.92],[.8,.98],[.95,.98],[1,.93]],cab:{fb:.28,ft:.43,rt:.68,rb:.87,zR:.985,inset:.19,pillars:[.44,.82]},taperF:.09,taperR:.07,sweepF:.22,sweepR:.14,lean:.08,noseR:.09,flare:.012,mass:1540,cd:.27,rows:2,looks:{grille:`bars`,lights:`angular`,tail:`slim`,spoiler:`none`,trimFinish:`chrome`,rim:`multi`,tire:`street`},engine:`i4t`,drive:`awd`,gearbox:`auto8`},{id:`hatch`,name:`Hot hatch`,blurb:`Small, light, cheeky`,L:4.12,W:1.8,H:1.45,wb:2.56,fo:.8,R:.315,rim:17,tw:.225,sill:.16,top:[[0,.7],[.06,.8],[.17,.92],[.28,.99],[.5,.97],[.8,1],[.95,1],[1,.97]],shoulder:[[0,.67],[.08,.79],[.2,.89],[.35,.9],[.6,.93],[.85,.97],[1,.93]],cab:{fb:.25,ft:.42,rt:.84,rb:.965,zR:.965,inset:.17,pillars:[.5,.86]},taperF:.09,taperR:.06,sweepF:.22,sweepR:.12,lean:.1,noseR:.09,flare:.02,mass:1210,cd:.32,rows:2,looks:{grille:`wide`,lights:`block`,tail:`vertical`,spoiler:`roof`,trimFinish:`black`,rim:`ten`,tire:`sport`,skirts:!0},engine:`i4t`,drive:`fwd`,gearbox:`man6`},{id:`roadster`,name:`Roadster`,blurb:`No roof, no worries`,L:3.95,W:1.74,H:1.22,wb:2.32,fo:.78,R:.305,rim:17,tw:.215,sill:.14,top:[[0,.57],[.06,.67],[.18,.79],[.35,.87],[.6,.86],[.8,.89],[.94,.87],[1,.81]],shoulder:[[0,.54],[.08,.66],[.2,.79],[.38,.8],[.6,.81],[.8,.86],[.94,.82],[1,.77]],cab:{fb:.35,ft:.48,rt:.62,rb:.76,inset:.15,pillars:[],open:!0},taperF:.13,taperR:.12,sweepF:.26,sweepR:.2,lean:.12,noseR:.11,flare:.022,mass:1020,cd:.36,rows:1,looks:{grille:`wide`,lights:`slim`,tail:`round`,spoiler:`none`,trimFinish:`black`,rim:`multi`,tire:`sport`},engine:`i4`,drive:`rwd`,gearbox:`man6`},{id:`suv`,name:`SUV`,blurb:`Tall, roomy, all weather`,L:4.72,W:1.94,H:1.72,wb:2.84,fo:.88,R:.375,rim:20,tw:.255,sill:.25,top:[[0,.9],[.05,1],[.15,1.08],[.27,1.14],[.5,1.12],[.85,1.15],[1,1.12]],shoulder:[[0,.87],[.06,.97],[.18,1.03],[.35,1.04],[.6,1.06],[.85,1.1],[1,1.07]],cab:{fb:.25,ft:.39,rt:.88,rb:.975,zR:.975,inset:.17,pillars:[.4,.72]},taperF:.07,taperR:.05,sweepF:.17,sweepR:.1,lean:.03,noseR:.09,flare:.022,mass:1880,cd:.34,rows:2,looks:{grille:`full`,lights:`slim`,tail:`bar`,spoiler:`roof`,trimFinish:`chrome`,rim:`split5`,tire:`street`,rack:!0},engine:`v6`,drive:`awd`,gearbox:`auto8`},{id:`pickup`,name:`Pickup`,blurb:`Crew cab, open bed`,L:5.72,W:2.02,H:1.88,wb:3.62,fo:.95,R:.41,rim:18,tw:.275,sill:.38,top:[[0,1.08],[.04,1.17],[.12,1.23],[.24,1.27],[.45,1.24],[.64,1.25],[1,1.25]],shoulder:[[0,1.05],[.05,1.14],[.15,1.18],[.3,1.18],[.6,1.2],[1,1.21]],cab:{fb:.225,ft:.32,rt:.585,rb:.62,zR:.985,inset:.16,pillars:[.5]},bed:[.655,.975],taperF:.05,taperR:.015,sweepF:.14,sweepR:.02,lean:0,noseR:.08,flare:.03,mass:2250,cd:.42,rows:2,looks:{grille:`full`,lights:`block`,tail:`vertical`,spoiler:`none`,trimFinish:`chrome`,rim:`six`,tire:`allterrain`,flares:!0},engine:`v8`,drive:`awd`,gearbox:`auto8`},{id:`offroad`,name:`Off-roader`,blurb:`Boxy, lifted, unstoppable`,L:4.28,W:1.9,H:1.88,wb:2.6,fo:.72,R:.43,rim:17,tw:.29,sill:.46,top:[[0,1.14],[.05,1.2],[.2,1.24],[.33,1.26],[.6,1.24],[1,1.24]],shoulder:[[0,1.12],[.06,1.18],[.2,1.21],[.5,1.2],[1,1.2]],cab:{fb:.33,ft:.385,rt:.955,rb:.985,zR:.99,inset:.09,pillars:[.36,.68]},taperF:.03,taperR:.01,sweepF:.04,sweepR:.02,lean:0,noseR:.05,flare:.045,mass:1980,cd:.48,rows:2,looks:{grille:`slots`,lights:`round`,tail:`block`,spoiler:`none`,trimFinish:`black`,rim:`beadlock`,tire:`mud`,flares:!0,bullbar:!0,lightbar:!0,spare:!0,rack:!0},engine:`i6d`,drive:`awd`,gearbox:`auto8`},{id:`wagon`,name:`Wagon`,blurb:`Fast, with room for the dog`,L:4.8,W:1.87,H:1.45,wb:2.88,fo:.88,R:.34,rim:19,tw:.255,sill:.16,top:[[0,.68],[.05,.77],[.16,.88],[.28,.97],[.5,.96],[.85,1],[1,.97]],shoulder:[[0,.65],[.07,.76],[.2,.87],[.35,.88],[.6,.91],[.85,.95],[1,.92]],cab:{fb:.27,ft:.42,rt:.87,rb:.975,zR:.96,inset:.19,pillars:[.38,.7]},taperF:.09,taperR:.06,sweepF:.22,sweepR:.12,lean:.08,noseR:.09,flare:.022,mass:1680,cd:.29,rows:2,looks:{grille:`wide`,lights:`angular`,tail:`bar`,spoiler:`roof`,trimFinish:`black`,rim:`split5`,tire:`sport`,rack:!0,skirts:!0},engine:`v8tt`,drive:`awd`,gearbox:`auto8`},{id:`van`,name:`Van`,blurb:`One box, endless space`,L:5,W:1.96,H:1.98,wb:3.1,fo:.9,R:.345,rim:16,tw:.225,sill:.23,top:[[0,.86],[.05,.98],[.13,1.1],[.25,1.15],[.6,1.14],[1,1.14]],shoulder:[[0,.83],[.06,.95],[.15,1.05],[.3,1.08],[.6,1.1],[1,1.1]],cab:{fb:.12,ft:.29,rt:.955,rb:.99,zR:1,inset:.12,pillars:[.24,.6],solidFrom:.27},taperF:.08,taperR:.01,sweepF:.2,sweepR:.03,lean:.05,noseR:.09,flare:.01,mass:1950,cd:.36,rows:1,looks:{grille:`bars`,lights:`block`,tail:`vertical`,spoiler:`none`,trimFinish:`black`,rim:`steel`,tire:`street`},engine:`i4d`,drive:`fwd`,gearbox:`man6`},{id:`micro`,name:`City car`,blurb:`Parks anywhere`,L:3.3,W:1.58,H:1.52,wb:2.2,fo:.56,R:.28,rim:15,tw:.175,sill:.17,top:[[0,.72],[.06,.84],[.15,.95],[.25,1],[.6,.98],[1,.96]],shoulder:[[0,.69],[.08,.82],[.2,.9],[.5,.92],[1,.92]],cab:{fb:.19,ft:.38,rt:.9,rb:.975,zR:.985,inset:.15,pillars:[.54]},taperF:.11,taperR:.07,sweepF:.17,sweepR:.1,lean:.06,noseR:.1,flare:.012,mass:860,cd:.35,rows:2,looks:{grille:`none`,lights:`round`,tail:`round`,spoiler:`none`,trimFinish:`chrome`,rim:`five`,tire:`street`},engine:`ev1`,drive:`fwd`,gearbox:`ev`}],dt={supercar:`Sports`,coupe:`Sports`,roadster:`Sports`,muscle:`Classic`,sedan:`Everyday`,hatch:`Everyday`,wagon:`Everyday`,micro:`Everyday`,suv:`Everyday`,pickup:`Trucks`,offroad:`Off-road`,van:`Work`},ft=new Set([`sedan`,`suv`,`pickup`,`offroad`,`wagon`]),pt=ut.map(e=>({...e,kind:e.id,group:dt[e.id],doors:ft.has(e.id)?4:2,mid:e.id===`supercar`}));function W(e,t,n,r,i,a){let o=pt.find(e=>e.id===i),{belt:s=1,cab:c,looks:l,...u}=a,d=a.sill??o.sill,f=e=>e.map(([e,t])=>[e,d+(t-o.sill)*s]);return{...o,top:f(o.top),shoulder:f(o.shoulder),...u,id:t,name:n,blurb:r,group:e,sill:d,cab:{...o.cab,...c},looks:{...o.looks,...l}}}var mt=[[0,.8],[.04,.86],[.2,.92],[.36,.95],[.6,.94],[.85,.97],[1,.94]],ht=[[0,.78],[.05,.84],[.2,.88],[.4,.89],[.7,.9],[.9,.92],[1,.9]],gt=[W(`Sports`,`hypercar`,`Hypercar`,`Wild, wider, four-figure power`,`supercar`,{L:4.7,W:2.07,H:1.1,wb:2.75,R:.345,rim:21,tw:.32,sill:.11,belt:1.02,cab:{fb:.24,ft:.43,rt:.55,rb:.9,inset:.3},sweepF:.38,sweepR:.18,lean:.5,flare:.05,mass:1480,looks:{spoiler:`wing`,lights:`slim`,grille:`wide`,hood:`vents`,rim:`turbine`},engine:`w16`,drive:`awd`}),W(`Sports`,`gt`,`Grand tourer`,`Crosses countries before lunch`,`coupe`,{L:4.82,W:1.96,H:1.33,wb:2.82,fo:.92,R:.35,rim:20,belt:1.04,cab:{fb:.37,ft:.51,rt:.64,rb:.91},mass:1740,looks:{grille:`full`,lights:`angular`,trimFinish:`chrome`,spoiler:`none`,rim:`multi`,skirts:!1},engine:`v12`,gearbox:`auto8`}),W(`Sports`,`convertible`,`Convertible`,`Four seats, no lid`,`coupe`,{L:4.6,H:1.34,wb:2.68,rows:2,cab:{fb:.33,ft:.46,rt:.68,rb:.82,inset:.15,pillars:[],open:!0},mass:1590,looks:{spoiler:`none`,grille:`bars`,trimFinish:`chrome`,rim:`split5`},engine:`i6t`,gearbox:`auto8`}),W(`Sports`,`shooting`,`Shooting brake`,`Sports car with a boot`,`coupe`,{L:4.55,cab:{fb:.34,ft:.49,rt:.84,rb:.965,zR:.94,pillars:[.5]},mass:1480,rows:2,looks:{spoiler:`roof`,tail:`bar`},engine:`v8tt`}),W(`Sports`,`fastback`,`Four-door coupe`,`Sleek, with room in the back`,`sedan`,{L:4.95,W:1.93,H:1.4,wb:2.95,R:.35,rim:20,tw:.27,cab:{fb:.29,ft:.44,rt:.64,rb:.92,inset:.22,pillars:[.4,.74]},mass:1820,looks:{spoiler:`lip`,trimFinish:`black`,tail:`bar`,grille:`wide`,rim:`split5`,tire:`sport`},engine:`v8tt`}),W(`Sports`,`kart`,`Track toy`,`Barely there, huge fun`,`roadster`,{L:3.6,W:1.7,H:1.08,wb:2.3,fo:.66,sill:.11,belt:.9,cage:!0,cab:{fb:.34,ft:.43,rt:.6,rb:.72},mass:620,flare:.05,looks:{lights:`round`,spoiler:`wing`,grille:`wide`,tire:`slick`,rim:`ten`},engine:`i4`,gearbox:`seq7`}),W(`Everyday`,`compact`,`Compact sedan`,`The sensible one`,`sedan`,{L:4.35,W:1.76,H:1.45,wb:2.62,fo:.82,R:.31,rim:16,tw:.2,mass:1240,looks:{grille:`wide`,trimFinish:`black`,rim:`five`},engine:`i4`,drive:`fwd`}),W(`Everyday`,`luxury`,`Luxury sedan`,`Long, quiet, important`,`sedan`,{L:5.25,W:1.94,H:1.49,wb:3.2,fo:.9,R:.36,rim:20,tw:.255,belt:1.05,cab:{fb:.29,ft:.42,rt:.69,rb:.865},mass:2060,looks:{grille:`full`,lights:`block`,tail:`bar`,rim:`multi`},engine:`v8tt`}),W(`Everyday`,`limo`,`Limousine`,`Needs two parking spots`,`sedan`,{L:7.6,W:1.92,H:1.5,wb:5.6,fo:.92,R:.35,rim:18,belt:1.04,rows:5,cab:{fb:.18,ft:.27,rt:.81,rb:.915,pillars:[.2,.4,.6,.8]},mass:2850,looks:{grille:`full`,lights:`block`},engine:`v8`,drive:`rwd`}),W(`Everyday`,`crossover`,`Crossover`,`Half hatch, half SUV`,`hatch`,{L:4.35,W:1.84,H:1.6,wb:2.66,sill:.21,R:.345,rim:18,belt:1.06,doors:4,cab:{pillars:[.44,.8]},mass:1480,looks:{lights:`slim`,tail:`slim`,rack:!0,skirts:!1,tire:`street`,flares:!0},engine:`i4t`,drive:`awd`,gearbox:`auto8`}),W(`Everyday`,`minivan`,`Minivan`,`Seats everyone you know`,`van`,{L:5.1,W:1.98,H:1.76,wb:3.06,fo:.95,sill:.17,belt:.95,rows:3,doors:4,cab:{fb:.17,ft:.34,rt:.9,rb:.975,zR:.97,inset:.15,pillars:[.32,.66],solidFrom:void 0},mass:1960,looks:{lights:`angular`,tail:`bar`,trimFinish:`chrome`,rim:`ten`,rack:!0},engine:`v6`,gearbox:`auto8`}),W(`Everyday`,`coupesuv`,`Coupe SUV`,`Tall car, fast roof`,`suv`,{L:4.8,W:1.99,H:1.65,R:.385,rim:21,cab:{fb:.25,ft:.39,rt:.66,rb:.965,zR:.97,pillars:[.4,.74]},mass:2080,looks:{spoiler:`lip`,rack:!1,trimFinish:`black`,tire:`sport`,skirts:!0},engine:`v8tt`}),W(`Classic`,`classicsport`,`Sixties sports`,`Small, curvy, very quick for its age`,`coupe`,{L:4.15,W:1.64,H:1.2,wb:2.4,fo:.78,R:.31,rim:15,tw:.18,sill:.16,belt:.95,cab:{fb:.42,ft:.52,rt:.63,rb:.9,inset:.19,pillars:[]},taperF:.18,taperR:.18,sweepF:.3,sweepR:.25,noseR:.14,mass:1080,looks:{lights:`round`,tail:`round`,grille:`bars`,trimFinish:`chrome`,rim:`multi`,spoiler:`none`,skirts:!1,tire:`street`},engine:`flat6`,gearbox:`man5`}),W(`Classic`,`landyacht`,`Land yacht`,`Six metres of chrome`,`sedan`,{L:5.75,W:2.05,H:1.42,wb:3.25,fo:1,R:.35,rim:15,tw:.22,sill:.2,top:mt,shoulder:ht,cab:{fb:.34,ft:.43,rt:.63,rb:.73,inset:.15,pillars:[.5]},taperF:.03,taperR:.03,sweepF:.06,sweepR:.05,lean:-.1,noseR:.06,mass:2240,looks:{grille:`full`,lights:`round`,tail:`vertical`,rim:`steel`},engine:`v8`,drive:`rwd`}),W(`Classic`,`cruiser`,`Fifties cruiser`,`Drop the top, find a diner`,`roadster`,{L:5.5,W:2,H:1.4,wb:3.05,fo:.98,R:.35,rim:15,tw:.2,sill:.2,top:mt,shoulder:ht,rows:2,cab:{fb:.33,ft:.4,rt:.6,rb:.69,inset:.13},taperF:.06,taperR:.08,sweepF:.1,sweepR:.1,lean:-.1,noseR:.1,mass:1900,looks:{grille:`full`,lights:`round`,tail:`round`,trimFinish:`chrome`,rim:`steel`,tire:`street`,stripes:`side`},engine:`v8`,gearbox:`auto8`}),W(`Classic`,`hotrod`,`Hot rod`,`Chopped roof, giant motor`,`muscle`,{L:4.25,W:1.72,H:1.42,wb:2.75,fo:.68,R:.37,rim:16,tw:.3,sill:.17,top:[[0,.94],[.05,1],[.2,1.04],[.42,1.08],[.6,1.08],[.8,1.02],[.95,.82],[1,.72]],shoulder:[[0,.88],[.06,.94],[.2,.97],[.45,1],[.7,.99],[.85,.9],[1,.66]],cab:{fb:.46,ft:.49,rt:.69,rb:.79,inset:.1,pillars:[]},taperF:.34,taperR:.2,sweepF:.12,sweepR:.25,lean:.05,flare:.1,wide:.12,mass:1150,looks:{grille:`full`,lights:`round`,tail:`round`,hood:`scoop`,stripes:`none`,spoiler:`none`,rim:`dish`,trimFinish:`chrome`},engine:`v8sc`,gearbox:`auto8`}),W(`Classic`,`bubble`,`Bubble classic`,`Everyone waves at it`,`micro`,{L:4.05,W:1.56,H:1.5,wb:2.4,fo:.78,R:.325,rim:15,tw:.165,sill:.2,top:[[0,.58],[.06,.74],[.16,.92],[.3,1.02],[.6,1.02],[.82,.98],[.93,.82],[1,.6]],shoulder:[[0,.52],[.07,.66],[.18,.84],[.35,.92],[.65,.93],[.85,.84],[.94,.7],[1,.54]],cab:{fb:.33,ft:.43,rt:.58,rb:.84,zR:.97,inset:.18,pillars:[.55]},taperF:.25,taperR:.25,sweepF:.3,sweepR:.3,noseR:.15,lean:.3,flare:.07,mid:!0,mass:840,looks:{grille:`none`,lights:`round`,tail:`round`,rim:`steel`,trimFinish:`chrome`},engine:`i4`,drive:`rwd`,gearbox:`man5`}),W(`Classic`,`boxy80s`,`Eighties coupe`,`Straight lines and big hair`,`coupe`,{L:4.35,W:1.7,H:1.35,wb:2.56,fo:.8,R:.31,rim:15,tw:.205,sill:.17,top:mt,shoulder:ht,belt:1,cab:{fb:.33,ft:.44,rt:.68,rb:.81,inset:.15,pillars:[.58]},taperF:.03,taperR:.03,sweepF:.05,sweepR:.04,lean:-.05,noseR:.05,mass:1180,rows:2,looks:{grille:`bars`,lights:`block`,tail:`block`,spoiler:`lip`,rim:`multi`,trimFinish:`black`,skirts:!1},engine:`i4t`,gearbox:`man5`}),W(`Classic`,`minicar`,`Sixties mini`,`Ten feet of grin`,`micro`,{L:3.05,W:1.42,H:1.35,wb:2.04,fo:.5,R:.255,rim:14,tw:.165,sill:.15,belt:.9,cab:{fb:.24,ft:.35,rt:.85,rb:.95,inset:.13,pillars:[.45]},taperF:.06,taperR:.05,mass:660,looks:{grille:`bars`,lights:`round`,tail:`vertical`,stripes:`dual`,trimFinish:`chrome`},engine:`i3`,drive:`fwd`,gearbox:`man5`}),W(`Classic`,`woody`,`Classic wagon`,`Surfboards not included`,`wagon`,{L:5.35,W:1.98,H:1.52,wb:3.02,fo:.95,R:.35,rim:15,tw:.21,sill:.21,top:mt,shoulder:ht,cab:{fb:.32,ft:.41,rt:.9,rb:.965,inset:.15,pillars:[.35,.66]},taperF:.03,taperR:.03,sweepF:.06,sweepR:.04,lean:-.1,mass:1980,looks:{grille:`full`,lights:`round`,tail:`vertical`,rim:`steel`,trimFinish:`chrome`,tire:`street`,stripes:`side`,spoiler:`none`,skirts:!1},engine:`v8`,drive:`rwd`}),W(`Trucks`,`singlecab`,`Work pickup`,`Two seats, eight-foot bed`,`pickup`,{L:5.6,wb:3.5,H:1.84,doors:2,rows:1,cab:{fb:.24,ft:.335,rt:.455,rb:.49,pillars:[]},bed:[.52,.975],mass:2020,looks:{rim:`steel`,grille:`bars`,trimFinish:`black`,flares:!1},engine:`v6`,drive:`rwd`}),W(`Trucks`,`heavyduty`,`Heavy-duty pickup`,`Moves houses`,`pickup`,{L:6.3,W:2.1,H:2.04,wb:4,fo:1,R:.44,rim:20,tw:.29,sill:.46,belt:1.06,mass:3250,looks:{grille:`full`,tire:`allterrain`,hood:`bulge`},engine:`d67`}),W(`Trucks`,`midtruck`,`Midsize pickup`,`Easier to park`,`pickup`,{L:5.3,W:1.88,H:1.79,wb:3.22,fo:.9,R:.38,rim:17,tw:.245,sill:.33,mass:1900,looks:{grille:`wide`,lights:`angular`,trimFinish:`black`},engine:`i4t`}),W(`Trucks`,`ute`,`Ute`,`Sports sedan with a bed`,`sedan`,{L:4.95,W:1.88,H:1.45,wb:2.95,R:.345,rim:19,tw:.26,doors:2,rows:1,cab:{fb:.29,ft:.42,rt:.515,rb:.57,pillars:[]},bed:[.6,.97],mass:1660,looks:{grille:`wide`,trimFinish:`black`,tire:`sport`,rim:`split5`},engine:`v8`,drive:`rwd`,gearbox:`man6`}),W(`Trucks`,`keitruck`,`Mini truck`,`Tiny, tough, adorable`,`van`,{L:3.4,W:1.48,H:1.8,wb:1.95,fo:.62,R:.275,rim:14,tw:.155,sill:.25,belt:.9,cab:{fb:.045,ft:.13,rt:.36,rb:.385,zR:.985,inset:.1,pillars:[],solidFrom:void 0},bed:[.43,.965],sweepF:.08,mass:760,looks:{grille:`none`,lights:`round`,tail:`block`,rim:`steel`},engine:`i3`,drive:`rwd`,gearbox:`man5`}),W(`Off-road`,`open4x4`,`Open 4x4`,`Doors are for other people`,`offroad`,{L:3.95,W:1.84,H:1.84,wb:2.42,cage:!0,rows:2,cab:{fb:.34,ft:.385,rt:.9,rb:.93,inset:.08,pillars:[],open:!0},doors:2,mass:1620,looks:{rack:!1,lightbar:!1},engine:`v6`,gearbox:`man6`}),W(`Off-road`,`buggy`,`Dune buggy`,`Sand in everything`,`roadster`,{L:3.5,W:1.66,H:1.5,wb:2.3,fo:.62,R:.38,rim:15,tw:.28,sill:.34,belt:.72,cage:!0,cab:{fb:.3,ft:.37,rt:.66,rb:.72,inset:.13},flare:.06,wide:.26,mid:!0,mass:720,looks:{lights:`round`,grille:`none`,tail:`round`,rim:`beadlock`,tire:`mud`,lightbar:!1},engine:`i4`,gearbox:`man5`}),W(`Off-road`,`crawler`,`Rock crawler`,`Climbs walls, slowly`,`offroad`,{L:3.9,W:1.8,H:2.02,wb:2.75,fo:.52,R:.5,rim:17,tw:.33,sill:.64,belt:.86,wide:.2,doors:2,cab:{fb:.33,ft:.38,rt:.8,rb:.84,pillars:[.55]},mass:1850,looks:{rack:!1,spare:!1},engine:`v8`}),W(`Off-road`,`expedition`,`Expedition 4x4`,`Next fuel: 400 miles`,`offroad`,{L:4.95,W:1.96,H:1.96,wb:2.9,fo:.82,R:.42,rim:18,cab:{fb:.29,ft:.35,rt:.955,rb:.985,pillars:[.32,.62]},rows:3,mass:2480,looks:{grille:`bars`,lights:`block`,tire:`allterrain`,rim:`six`,lightbar:!1},engine:`i6d`}),W(`Off-road`,`trophy`,`Desert racer`,`Eats sand dunes flat out`,`pickup`,{L:5.4,W:1.95,H:1.86,wb:3.25,fo:.82,R:.48,rim:17,tw:.32,sill:.52,belt:.86,wide:.3,doors:2,rows:1,cab:{fb:.3,ft:.385,rt:.55,rb:.6,pillars:[]},bed:[.66,.96],mass:2050,flare:.08,looks:{tire:`mud`,rim:`beadlock`,grille:`none`,lights:`slim`,lightbar:!0,trimFinish:`black`,spare:!1,stripes:`side`,bullbar:!0},engine:`v8sc`,drive:`rwd`,gearbox:`seq7`}),W(`Off-road`,`monster`,`Monster truck`,`Parks on other cars`,`pickup`,{L:5.3,W:2.05,H:2.95,wb:3.3,fo:.95,R:.84,rim:24,tw:.6,sill:1.42,belt:.98,wide:.95,doors:2,rows:1,cab:{fb:.26,ft:.35,rt:.5,rb:.545,pillars:[]},bed:[.6,.97],mass:4600,flare:.05,looks:{tire:`mud`,rim:`beadlock`,hood:`scoop`,stripes:`side`,flares:!1,lightbar:!0},engine:`drag`,gearbox:`auto8`}),W(`Work`,`highvan`,`High-roof van`,`Stand up inside`,`van`,{L:5.95,W:2.02,H:2.55,wb:3.7,fo:.98,R:.35,belt:1.04,cab:{fb:.11,ft:.235,rt:.965,rb:.99,inset:.12,pillars:[.18,.55],solidFrom:.2},mass:2380,engine:`i4d`,drive:`rwd`}),W(`Work`,`minibus`,`Minibus`,`Team transport`,`van`,{L:5.95,W:2.02,H:2.45,wb:3.7,fo:.98,R:.35,belt:1.02,rows:5,cab:{fb:.11,ft:.235,rt:.965,rb:.99,pillars:[.18,.38,.58,.78],solidFrom:void 0},mass:2650,engine:`i4d`,drive:`rwd`}),W(`Work`,`keivan`,`Micro van`,`A shoebox with doors`,`van`,{L:3.4,W:1.48,H:1.88,wb:2.4,fo:.5,R:.275,rim:14,tw:.155,sill:.19,belt:.86,rows:2,cab:{fb:.07,ft:.2,rt:.96,rb:.99,inset:.08,pillars:[.33,.68],solidFrom:void 0},sweepF:.1,mass:890,looks:{lights:`round`,grille:`none`,tail:`vertical`},engine:`i3`,drive:`fwd`}),W(`Work`,`boxtruck`,`Box truck`,`Moving day, every day`,`van`,{L:6.9,W:2.14,H:2.28,wb:4,fo:1.05,R:.4,rim:17,tw:.24,sill:.42,belt:.98,cab:{fb:.1,ft:.195,rt:.3,rb:.32,pillars:[],solidFrom:void 0},box:{f0:.345,f1:.985,z:3.05},mass:3900,looks:{lights:`block`,rim:`steel`},engine:`d67`,drive:`rwd`,gearbox:`auto8`}),W(`Work`,`camper`,`Motorhome`,`Take the house with you`,`van`,{L:6.6,W:2.16,H:2.3,wb:3.9,fo:1,R:.37,rim:16,tw:.235,sill:.34,cab:{fb:.1,ft:.21,rt:.315,rb:.335,pillars:[],solidFrom:void 0},box:{f0:.35,f1:.985,z:2.95,windows:!0},mass:3500,looks:{stripes:`side`},engine:`i6d`,drive:`rwd`,gearbox:`auto8`}),W(`Work`,`bus`,`City bus`,`Next stop: a ramp`,`van`,{L:9.8,W:2.4,H:2.95,wb:5.2,fo:2.1,R:.47,rim:22,tw:.3,sill:.3,belt:1.02,rows:8,cab:{fb:.022,ft:.04,rt:.98,rb:.992,inset:.06,pillars:[.1,.22,.34,.46,.58,.7,.82],solidFrom:void 0},taperF:.02,taperR:.01,sweepF:.1,mid:!0,mass:7400,looks:{lights:`block`,tail:`vertical`,rim:`steel`,grille:`none`},engine:`d67`,drive:`rwd`,gearbox:`auto8`}),W(`Racing`,`stockcar`,`Stock car`,`Turns left at 200 mph`,`muscle`,{L:4.95,W:2,H:1.28,wb:2.79,fo:1.02,R:.355,rim:18,tw:.3,sill:.13,belt:.95,cab:{fb:.36,ft:.49,rt:.62,rb:.82,inset:.24,pillars:[]},cd:.33,mass:1500,sweepF:.25,looks:{grille:`wide`,lights:`slim`,tail:`slim`,hood:`plain`,spoiler:`duck`,tire:`slick`,trimFinish:`body`,stripes:`side`,rim:`steel`},engine:`v8race`,gearbox:`seq7`}),W(`Racing`,`rallycar`,`Rally car`,`Sideways through the trees`,`hatch`,{L:4.1,W:1.88,H:1.42,sill:.2,R:.325,rim:16,tw:.24,rows:1,flare:.05,mass:1230,looks:{spoiler:`wing`,tire:`allterrain`,flares:!0,lightbar:!0,hood:`vents`,rim:`six`,stripes:`offset`},engine:`i4t`,drive:`awd`,gearbox:`seq7`}),W(`Racing`,`prototype`,`Endurance prototype`,`Built for 24 hours`,`supercar`,{L:4.75,W:2.02,H:1.06,wb:2.9,fo:1,R:.335,rim:18,tw:.33,sill:.09,belt:1.02,cab:{fb:.28,ft:.43,rt:.52,rb:.94,inset:.38},lean:.55,sweepF:.4,flare:.06,mass:960,looks:{spoiler:`wing`,lights:`slim`,tail:`slim`,tire:`slick`,rim:`aero`,stripes:`single`,hood:`vents`},engine:`v8tt`,gearbox:`seq7`}),W(`Racing`,`touring`,`Touring car`,`Door handles optional`,`sedan`,{L:4.7,W:1.96,H:1.34,sill:.12,belt:1.05,R:.325,rim:18,tw:.29,rows:1,flare:.045,mass:1180,looks:{spoiler:`wing`,tire:`slick`,trimFinish:`carbon`,grille:`wide`,skirts:!0,flares:!0,stripes:`offset`,rim:`ten`},engine:`i4t`,drive:`fwd`,gearbox:`seq7`}),W(`Racing`,`dragster`,`Drag coupe`,`A quarter mile at a time`,`muscle`,{L:5,W:1.84,H:1.34,wb:3.1,fo:.95,R:.39,rim:16,tw:.38,sill:.15,cab:{fb:.42,ft:.52,rt:.66,rb:.84,pillars:[]},mass:1180,flare:.05,looks:{hood:`scoop`,spoiler:`wing`,tire:`slick`,rim:`dish`,stripes:`single`,trimFinish:`black`},engine:`drag`,gearbox:`auto8`})],_t=[...pt,...gt].sort((e,t)=>lt.indexOf(e.group)-lt.indexOf(t.group)),vt=r.map(({def:e,rimStyle:t,tire:n,...r})=>({...pt.find(e=>e.id===`van`),...r,group:`Trailers`,H:e.deck+e.wall,sill:e.deck-.16,trailer:e,looks:{rim:t??`steel`,tire:n??`street`,trimFinish:`black`}})),yt=[..._t,...vt],bt=new Map(yt.map(e=>[e.id,e])),xt=e=>bt.get(e)??_t[0],St=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Ct=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],wt=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Tt=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Et=e=>Math.hypot(e[0],e[1],e[2]),en=e=>{let t=Et(e)||1;return[e[0]/t,e[1]/t,e[2]/t]},G=(e,t,n)=>e+(t-e)*n,tn=(e,t,n)=>Math.min(n,Math.max(t,e)),nn=(e,t,n)=>{let r=tn((n-e)/(t-e),0,1);return r*r*(3-2*r)},rn=e=>[-e[0],e[1],e[2]],an=class{tris=new Map;tri(e,t,n,r,i=!1){let a=wt(St(n,t),St(r,t));if(Tt(a,a)<1e-16)return;let o=this.tris.get(e);o||this.tris.set(e,o=[]),o.push(...t,...n,...r),i&&o.push(...rn(t),...rn(r),...rn(n))}quad(e,t,n,r,i,a=!1){this.tri(e,t,n,r,a),this.tri(e,t,r,i,a)}lathe(e,t,n,r,i=1,a){let o=(e,[n,o])=>{let s=e/r*Math.PI*2,c=a?a(e%r,n,o):o;return[t[0]+n*i,t[1]+Math.cos(s)*c,t[2]+Math.sin(s)*c]};for(let t=0;t<r;t++)for(let r=0;r+1<n.length;r++){let a=o(t,n[r]),s=o(t+1,n[r]),c=o(t,n[r+1]),l=o(t+1,n[r+1]);i>0?this.quad(e,a,s,l,c):this.quad(e,a,c,l,s)}}box(e,t,n,r={}){let{mirror:i=!1,taper:a=1,rotX:o=0,shearY:s=0}=r,[c,l,u]=[n[0]/2,n[1]/2,n[2]/2],d=Math.cos(o),f=Math.sin(o),p=(e,n,r)=>{let i=r>0?a:1,o=n*l*i+s*r*u,p=r*u;return[t[0]+e*c*i,t[1]+o*d-p*f,t[2]+o*f+p*d]},m=[[p(1,-1,-1),p(1,1,-1),p(1,1,1),p(1,-1,1)],[p(-1,1,-1),p(-1,-1,-1),p(-1,-1,1),p(-1,1,1)],[p(-1,-1,-1),p(1,-1,-1),p(1,-1,1),p(-1,-1,1)],[p(1,1,-1),p(-1,1,-1),p(-1,1,1),p(1,1,1)],[p(-1,-1,1),p(1,-1,1),p(1,1,1),p(-1,1,1)],[p(-1,1,-1),p(1,1,-1),p(1,-1,-1),p(-1,-1,-1)]];for(let t of m)this.quad(e,t[0],t[1],t[2],t[3],i)}tube(e,t,n,r=10,i=!1){let a=t.map((e,i)=>{let a=en(St(t[Math.min(i+1,t.length-1)],t[Math.max(i-1,0)])),o=en(wt(a,Math.abs(a[2])>.9?[1,0,0]:[0,0,1])),s=wt(a,o);return Array.from({length:r},(t,i)=>{let a=i/r*Math.PI*2;return Ct(Ct(e,o,Math.cos(a)*n),s,Math.sin(a)*n)})});for(let t=0;t+1<a.length;t++)for(let n=0;n<r;n++){let o=(n+1)%r;this.quad(e,a[t][n],a[t][o],a[t+1][o],a[t+1][n],i)}let o=a[0],s=a[a.length-1];for(let t=1;t+1<r;t++)this.tri(e,o[0],o[t+1],o[t],i),this.tri(e,s[0],s[t],s[t+1],i)}build(e=38){let t=[],n=Math.cos(e*Math.PI/180);for(let[e,r]of this.tris){let i=r.length/9,a=new Float32Array(i*3),o=new Float32Array(i),s=new Map,c=new Uint32Array(i*3),l=[];for(let e=0;e<i;e++){let t=e*9,n=[r[t],r[t+1],r[t+2]],i=[r[t+3],r[t+4],r[t+5]],u=[r[t+6],r[t+7],r[t+8]],d=wt(St(i,n),St(u,n)),f=Et(d)||1;a.set([d[0]/f,d[1]/f,d[2]/f],e*3),o[e]=f;for(let n=0;n<3;n++){let i=((Math.round(r[t+n*3]*5e3)+32768)*65536+Math.round(r[t+n*3+1]*5e3)+32768)*65536+Math.round(r[t+n*3+2]*5e3)+32768,a=s.get(i);a===void 0&&(a=l.length,s.set(i,a),l.push([])),c[e*3+n]=a,l[a].push(e)}}let u=[],d=[],f=[],p=new Uint32Array(i*3),m=new Map;for(let e=0;e<i;e++)for(let t=0;t<3;t++){let i=c[e*3+t],s=a[e*3],h=a[e*3+1],g=a[e*3+2],_=0,v=0,y=0;for(let e of l[i]){let t=a[e*3],r=a[e*3+1],i=a[e*3+2];t*s+r*h+i*g>=n&&(_+=t*o[e],v+=r*o[e],y+=i*o[e])}let b=Math.hypot(_,v,y)||1;_/=b,v/=b,y/=b;let x=((i*401+Math.round(_*200)+200)*401+Math.round(v*200)+200)*401+Math.round(y*200)+200,S=m.get(x);if(S===void 0){S=u.length/3,m.set(x,S);let n=e*9+t*3;u.push(r[n],r[n+1],r[n+2]),d.push(_,v,y),f.push(r[n+1]*.5,r[n+2]*.5+r[n]*.25)}p[e*3+t]=S}t.push({mat:e,position:new Float32Array(u),normal:new Float32Array(d),uv:new Float32Array(f),index:p})}return t}},on={front:{a:0,b:2,d:1,sign:-1},rear:{a:0,b:2,d:1,sign:1},side:{a:1,b:2,d:0,sign:1},top:{a:0,b:1,d:2,sign:1}},sn=class e{list=[];bins={};static C=.1;constructor(e){for(let[t,n]of e.tris)for(let e=0;e<n.length;e+=9){let r=[[n[e],n[e+1],n[e+2]],[n[e+3],n[e+4],n[e+5]],[n[e+6],n[e+7],n[e+8]]];this.list.push({t:r,n:en(wt(St(r[1],r[0]),St(r[2],r[0]))),mat:t})}}grid(t){let n=this.bins[t];if(n)return n;n=this.bins[t]=new Map;let{a:r,b:i,d:a,sign:o}=on[t],s=e.C;return this.list.forEach((e,t)=>{if(e.n[a]*o<=.01)return;let c=e.t.map(e=>Math.floor(e[r]/s)),l=e.t.map(e=>Math.floor(e[i]/s));for(let e=Math.min(...c);e<=Math.max(...c);e++)for(let r=Math.min(...l);r<=Math.max(...l);r++){let i=e*1e3+r,a=n.get(i);a?a.push(t):n.set(i,[t])}}),n}cast(t,n,r){let{a:i,b:a,d:o,sign:s}=on[t],c=e.C,l=null;for(let e of this.grid(t).get(Math.floor(n/c)*1e3+Math.floor(r/c))??[]){let{t,n:c,mat:u}=this.list[e],[d,f,p]=t,m=(f[i]-d[i])*(p[a]-d[a])-(p[i]-d[i])*(f[a]-d[a]);if(Math.abs(m)<1e-12)continue;let h=((n-d[i])*(p[a]-d[a])-(p[i]-d[i])*(r-d[a]))/m,g=((f[i]-d[i])*(r-d[a])-(n-d[i])*(f[a]-d[a]))/m;if(h<-1e-5||g<-1e-5||h+g>1.00001)continue;let _=d[o]+h*(f[o]-d[o])+g*(p[o]-d[o]);if(!l||(_-l.p[o])*s>0){let e=[0,0,0];e[i]=n,e[a]=r,e[o]=_,l={p:e,n:c,mat:u}}}return l}};function cn(e){let t=e.length,n=[],r=[];for(let r=0;r+1<t;r++)n.push((e[r+1][1]-e[r][1])/(e[r+1][0]-e[r][0]));for(let e=0;e<t;e++)r.push(e===0?n[0]:e===t-1?n[t-2]:n[e-1]*n[e]<=0?0:2*n[e-1]*n[e]/(n[e-1]+n[e]));return n=>{if(n<=e[0][0])return e[0][1];if(n>=e[t-1][0])return e[t-1][1];let i=0;for(;n>e[i+1][0];)i++;let a=e[i+1][0]-e[i][0],o=(n-e[i][0])/a,s=o*o,c=s*o;return(2*c-3*s+1)*e[i][1]+(c-2*s+o)*a*r[i]+(3*s-2*c)*e[i+1][1]+(c-s)*a*r[i+1]}}var ln=class{g;pr;sh;constructor(e,t,n){this.g=e,this.pr=t,this.sh=n}hit(e,t,n){if(e!==`side`&&t<0){let r=this.pr.cast(e,-t,n);return r&&{p:[-r.p[0],r.p[1],r.p[2]],n:[-r.n[0],r.n[1],r.n[2]],mat:r.mat}}return this.pr.cast(e,t,n)}patch(e,t,n,r,i,a=.004,o={}){let{mirror:s=!0,skipGlass:c=!1,jump:l=.14,straight:u=!1}=o,d=e===`front`?[0,-1,0]:e===`rear`?[0,1,0]:e===`side`?[1,0,0]:[0,0,1],f=[];for(let t=0;t<=r;t++){f.push([]);for(let o=0;o<=i;o++){let s=t/r,l=o/i,[p,m]=n(s,l),h=this.hit(e,p,m);if(!h||c&&(h.mat===`glass`||h.mat===`black`||h.mat===`interior`||h.mat===`trim`)){f[t].push(null);continue}let g=typeof a==`number`?a:a(s,l),_=u?d:h.n;f[t].push([h.p[0]+_[0]*g,h.p[1]+_[1]*g,h.p[2]+_[2]*g])}}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let i=f[n][r],a=f[n+1][r],o=f[n+1][r+1],c=f[n][r+1];if(!i||!a||!o||!c)continue;let u=e===`side`?0:e===`top`?2:1,p=[i[u],a[u],o[u],c[u]];Math.max(...p)-Math.min(...p)>l||(Tt(wt(St(a,i),St(c,i)),d)>0?this.g.quad(t,i,a,o,c,s):this.g.quad(t,i,c,o,a,s))}}quadMap(e){return(t,n)=>[G(G(e[0][0],e[1][0],t),G(e[3][0],e[2][0],t),n),G(G(e[0][1],e[1][1],t),G(e[3][1],e[2][1],t),n)]}disc(e,t,n,r,i=1){return(a,o)=>{let s=G(n,r,o),c=a*Math.PI*2;return[e+Math.cos(c)*s*i,t+Math.sin(c)*s]}}seam(e,t,n=.006){for(let r=0;r+1<t.length;r++){let[i,a]=[t[r],t[r+1]],o=a[0]-i[0],s=a[1]-i[1],c=Math.hypot(o,s),l=-s/c*(n/2),u=o/c*(n/2);this.patch(e,`black`,this.quadMap([[i[0]-l,i[1]-u],[a[0]-l,a[1]-u],[a[0]+l,a[1]+u],[i[0]+l,i[1]+u]]),Math.max(2,Math.ceil(c/.07)),1,.0015)}}get shape(){return this.sh}};function un(e){let t=e.zb(e.L),n=[0,.3,.6,1].map(n=>e.place(e.warp([0,e.L,t+(e.zs(e.L)-t)*n]))),r=Math.max(...n.map(e=>e[1]));return{frame:[n[0][0],r,n[0][2]],ball:[n[0][0],r+.2,at]}}var dn=(e,t)=>t===1?e:tn(e*t,.17,1.15),fn=[[0,0],[.08,.5],[.2,.75],[.4,.92],[.65,1],[.85,.93],[1,.78]],pn=[[0,0],[.08,.38],[.2,.68],[.32,1],[.65,1],[.85,.86],[1,.66]],mn=[[0,0],[.08,.6],[.2,.88],[.4,.98],[.65,1],[.85,.95],[1,.83]],hn=[[0,1],[.1,1],[.35,1],[.5,.7],[.7,.5],[.85,.41],[1,.33]],gn=[`I4_2_engine`,`I4_2_exhaust`],_n=[`V8_cross_engine`,`V8_cross_exhaust`],vn=[{id:`i3`,name:`1.0 three-cylinder`,note:`Tiny and thrifty`,kind:`gas`,cyl:3,litres:1,torque:95,curve:fn,idle:900,redline:6500,mass:85,inertia:.06,sound:gn},{id:`i4`,name:`2.0 four-cylinder`,note:`Revvy all-rounder`,kind:`gas`,cyl:4,litres:2,torque:205,curve:fn,idle:850,redline:7400,mass:120,inertia:.09,sound:gn},{id:`i4t`,name:`2.0 turbo four`,note:`Punchy midrange`,kind:`gas`,cyl:4,litres:2,torque:400,curve:pn,idle:850,redline:6900,mass:140,inertia:.1,sound:gn},{id:`i4d`,name:`2.2 diesel four`,note:`Torque down low`,kind:`diesel`,cyl:4,litres:2.2,torque:400,curve:pn,idle:800,redline:4600,mass:175,inertia:.16,sound:gn},{id:`i6t`,name:`3.0 turbo straight-six`,note:`Silky and quick`,kind:`gas`,cyl:6,litres:3,torque:550,curve:pn,idle:750,redline:7e3,mass:190,inertia:.14,sound:gn},{id:`v6`,name:`3.5 V6`,note:`Smooth power`,kind:`gas`,cyl:6,litres:3.5,torque:370,curve:fn,idle:750,redline:6800,mass:175,inertia:.13,sound:_n},{id:`i6d`,name:`3.0 turbo-diesel six`,note:`Tow a house`,kind:`diesel`,cyl:6,litres:3,torque:680,curve:pn,idle:700,redline:4800,mass:235,inertia:.22,sound:_n},{id:`v8`,name:`5.0 V8`,note:`The classic rumble`,kind:`gas`,cyl:8,litres:5,torque:560,curve:fn,idle:750,redline:7200,mass:215,inertia:.17,sound:_n},{id:`v8tt`,name:`4.0 twin-turbo V8`,note:`Autobahn missile`,kind:`gas`,cyl:8,litres:4,torque:830,curve:pn,idle:750,redline:7e3,mass:225,inertia:.17,sound:_n},{id:`v8sc`,name:`6.2 supercharged V8`,note:`Tire smoke included`,kind:`gas`,cyl:8,litres:6.2,torque:890,curve:mn,idle:800,redline:6500,mass:255,inertia:.21,sound:_n},{id:`v10`,name:`5.2 V10`,note:`Screams to 8,700`,kind:`gas`,cyl:10,litres:5.2,torque:575,curve:fn,idle:900,redline:8700,mass:230,inertia:.14,sound:_n},{id:`v12`,name:`6.5 V12`,note:`An orchestra`,kind:`gas`,cyl:12,litres:6.5,torque:730,curve:fn,idle:900,redline:9e3,mass:265,inertia:.18,sound:_n},{id:`rotary`,name:`1.3 twin rotary`,note:`Spins like a blender`,kind:`gas`,cyl:4,litres:1.3,torque:270,curve:pn,idle:950,redline:8800,mass:120,inertia:.07,sound:gn},{id:`flat6`,name:`4.0 flat-six`,note:`Howls behind you`,kind:`gas`,cyl:6,litres:4,torque:460,curve:fn,idle:850,redline:9e3,mass:185,inertia:.11,sound:_n},{id:`v8race`,name:`5.9 race V8`,note:`Flat out all day`,kind:`gas`,cyl:8,litres:5.9,torque:690,curve:fn,idle:1e3,redline:9e3,mass:220,inertia:.13,sound:_n},{id:`w16`,name:`8.0 quad-turbo W16`,note:`Four turbos, no manners`,kind:`gas`,cyl:16,litres:8,torque:1600,curve:pn,idle:800,redline:6900,mass:400,inertia:.3,sound:_n},{id:`drag`,name:`8.9 blown drag V8`,note:`Please wear earplugs`,kind:`gas`,cyl:8,litres:8.9,torque:1900,curve:mn,idle:1100,redline:7200,mass:300,inertia:.24,sound:_n},{id:`d67`,name:`6.7 turbo-diesel`,note:`Pulls anything`,kind:`diesel`,cyl:6,litres:6.7,torque:1250,curve:pn,idle:650,redline:3400,mass:480,inertia:.5,sound:_n},{id:`ev1`,name:`Single electric motor`,note:`Silent and instant`,kind:`electric`,cyl:0,litres:0,torque:190,curve:hn,idle:0,redline:15e3,mass:75,inertia:.03},{id:`ev2`,name:`Performance electric`,note:`Warp speed`,kind:`electric`,cyl:0,litres:0,torque:840,curve:hn,idle:0,redline:17e3,mass:150,inertia:.05},{id:`ev3`,name:`Triple electric`,note:`Bends time slightly`,kind:`electric`,cyl:0,litres:0,torque:1400,curve:hn,idle:0,redline:18e3,mass:220,inertia:.07}],yn=[{id:`man5`,name:`5-speed manual`,type:`manual`,ratios:[3.45,1.95,1.33,1,.78],shift:.35},{id:`man6`,name:`6-speed manual`,type:`manual`,ratios:[3.5,2.1,1.45,1.12,.9,.74],shift:.35},{id:`auto8`,name:`8-speed automatic`,type:`auto`,ratios:[4.7,3.13,2.1,1.67,1.29,1,.84,.67],shift:.15},{id:`seq7`,name:`7-speed race sequential`,type:`seq`,ratios:[3.2,2.25,1.7,1.35,1.1,.92,.78],shift:.06},{id:`ev`,name:`Single speed`,note:`Electric only`,type:`ev`,ratios:[1],shift:0}],bn=[{id:`fwd`,name:`Front`},{id:`rwd`,name:`Rear`},{id:`awd`,name:`All four`}],xn=[{id:`street`,name:`Street`,mu:1,slide:.95,tread:.5,soft:.6,sidewall:1},{id:`sport`,name:`Sport`,mu:1.12,slide:1.03,tread:.35,soft:.7,sidewall:1},{id:`slick`,name:`Slick`,mu:1.3,slide:1.15,tread:.05,soft:.85,sidewall:1},{id:`drift`,name:`Drift`,mu:.92,slide:.86,tread:.4,soft:.45,sidewall:1},{id:`allterrain`,name:`All-terrain`,mu:.95,slide:.92,tread:.75,soft:.6,sidewall:1},{id:`mud`,name:`Mud`,mu:.9,slide:.9,tread:.95,soft:.65,sidewall:1}],Sn=[{id:`five`,name:`Five spoke`},{id:`split5`,name:`Split five`},{id:`six`,name:`Six spoke`},{id:`ten`,name:`Ten spoke`},{id:`multi`,name:`Mesh`},{id:`turbine`,name:`Turbine`},{id:`dish`,name:`Deep dish`},{id:`beadlock`,name:`Beadlock`},{id:`steel`,name:`Steelie`},{id:`aero`,name:`Aero disc`}],Cn=[{id:`gloss`,name:`Gloss`,metallic:0,roughness:.42,clearcoat:1,ccRough:.03},{id:`metallic`,name:`Metallic`,metallic:.72,roughness:.38,clearcoat:1,ccRough:.03},{id:`satin`,name:`Satin`,metallic:.45,roughness:.46,clearcoat:.25,ccRough:.4},{id:`matte`,name:`Matte`,metallic:0,roughness:.78,clearcoat:0,ccRough:.8},{id:`chrome`,name:`Chrome`,metallic:1,roughness:.06,clearcoat:1,ccRough:.02}],wn=[[`Race red`,`#c8102e`],[`Tangerine`,`#f05a14`],[`Taxi yellow`,`#f7c600`],[`Lime`,`#8fd014`],[`British green`,`#0f4a32`],[`Teal`,`#0a8f8c`],[`Sky`,`#4fb0e8`],[`Electric blue`,`#1146d6`],[`Midnight`,`#111c3d`],[`Violet`,`#5b2a9d`],[`Hot pink`,`#ec3a8b`],[`Bronze`,`#8a5a33`],[`Arctic white`,`#f2f3f2`],[`Silver`,`#b4b8bc`],[`Gunmetal`,`#4a4f55`],[`Jet black`,`#0c0d0e`]],Tn=[{id:`chrome`,name:`Chrome`},{id:`black`,name:`Blackout`},{id:`body`,name:`Body color`},{id:`gold`,name:`Gold`},{id:`carbon`,name:`Carbon`}],En=[{id:`none`,name:`None`},{id:`dual`,name:`Dual racing`},{id:`single`,name:`Single wide`},{id:`offset`,name:`Offset`},{id:`side`,name:`Side stripe`},{id:`rocker`,name:`Rocker`},{id:`doors`,name:`Color doors`},{id:`hood`,name:`Color hood`},{id:`checker`,name:`Checkers`}],er=[{id:`wide`,name:`Wide mouth`},{id:`bars`,name:`Classic bars`},{id:`full`,name:`Full width`},{id:`slots`,name:`Seven slots`},{id:`none`,name:`Smooth`}],tr=[{id:`angular`,name:`Angular`},{id:`slim`,name:`Slim`},{id:`round`,name:`Round`},{id:`block`,name:`Block`}],nr=[{id:`bar`,name:`Light bar`},{id:`slim`,name:`Slim`},{id:`round`,name:`Round`},{id:`block`,name:`Block`},{id:`vertical`,name:`Vertical`}],rr=[{id:`none`,name:`None`},{id:`lip`,name:`Lip`},{id:`duck`,name:`Ducktail`},{id:`wing`,name:`Big wing`},{id:`roof`,name:`Roof`}],ir=[{id:`none`,name:`None`},{id:`police`,name:`Police lights`},{id:`rescue`,name:`Rescue lights`},{id:`taxi`,name:`Taxi sign`},{id:`board`,name:`Surfboard`}],ar=[{id:`plain`,name:`Plain`},{id:`scoop`,name:`Scoop`},{id:`vents`,name:`Vents`},{id:`bulge`,name:`Power bulge`}],or=[{id:`dual`,name:`Dual`},{id:`quad`,name:`Quad`},{id:`center`,name:`Center`},{id:`single`,name:`Single`}],sr=[{id:`std`,name:`Standard`,k:1},{id:`sport`,name:`Sport`,k:1.3},{id:`race`,name:`Race`,k:1.6}],cr=(e,t)=>e.find(e=>e.id===t)??e[0],lr=1.2,ur=9.81;function dr(e,t){return e.curve.map(([n,r])=>[Math.round(n*e.redline),+(r*e.torque*t).toFixed(1)])}function fr(e,t){for(let n=1;n<e.length;n++)if(t<=e[n][0]){let[r,i]=e[n-1],[a,o]=e[n];return i+(o-i)*(t-r)/(a-r)}return 0}var pr=e=>e.cargo&&xt(e.body).trailer?.cargo||null;function mr(e){if(xt(e.body).trailer)return Math.round(Math.max(260,xt(e.body).mass*e.length*e.width*(.5+.5*e.height)*e.weight)+(pr(e)?.mass??0));let t=xt(e.body),n=cr(vn,e.engine),r=e.length*e.width*(.5+.5*e.height),i=n.kind===`electric`?320:0,a=(t.mass-cr(vn,t.engine).mass-(cr(vn,t.engine).kind===`electric`?220:0))*r*e.weight*cr(ye,xe(e).heft).k;return Math.round(Math.max(420,xe(e).on?Math.min(a,16e3):a)+n.mass+i+(e.drive===`awd`?60:0))}var hr=e=>{let t=xt(e.body);return Math.max(t.R*e.tireSize,e.rimSize*.0254/2+.05)},gr=e=>dn(hr(e),e.drive===`fwd`?xe(e).front:xe(e).rear),_r=e=>{let t=e.tune*xe(e).power;return xe(e).on?Math.max(e.tune,Math.min(t,12e3/cr(vn,e.engine).torque)):t},vr=e=>e.finalDrive*(cr(vn,e.engine).kind===`electric`?2.5:1);function yr(e){if(xt(e.body).trailer)return{hp:0,nm:0,mass:mr(e),zero60:NaN,top:0,quarter:NaN,limited:`power`};let t=xt(e.body),n=cr(vn,e.engine),r=cr(yn,e.gearbox),i=cr(xn,e.tire),a=mr(e),o=gr(e),s=dr(n,_r(e)),c=vr(e),l=0;for(let e=0;e<=n.redline;e+=100)l=Math.max(l,fr(s,e)*e/7121);let u=t.W*e.width*t.H*e.height*.84,d=.5*lr*t.cd*u,f=e.drive===`awd`?1:e.drive===`rwd`?.6:.5,p=i.mu*cr(V,xe(e).grip).k*f*a*ur,m=0,h=0,g=0,_=0,v=0,y=NaN,b=NaN,x=60/(2*Math.PI*o);for(;h<90;){let e=m*x*r.ratios[_]*c;e>n.redline*.97&&_<r.ratios.length-1&&(_++,v=r.shift,e=m*x*r.ratios[_]*c);let t=n.kind===`electric`?e:Math.max(e,n.redline*.35),i=v>0||e>=n.redline?0:Math.min(p,fr(s,t)*r.ratios[_]*c*.87/o);v-=.01;let l=(i-d*m*m-.013*a*ur)/a;if(m=Math.max(0,m+l*.01),g+=m*.01,h+=.01,Number.isNaN(y)&&m>=26.82&&(y=h),Number.isNaN(b)&&g>=402.3&&(b=h),h>8&&l>0&&l<.004&&v<=0)break}let S=n.redline/(x*r.ratios[r.ratios.length-1]*c);return{hp:Math.round(l),nm:Math.round(n.torque*_r(e)),mass:a,zero60:y,top:m*2.23694,quarter:b,limited:m>S*.97?`gearing`:`power`}}var br=e=>{let t=1.25*mr(e)*ur*hr(e)*cr(sr,e.brakes).k,n=hr(e),r=xe(e);return{f:Math.round(t*.62/2*1.35*(dn(n,r.front)/n)),r:Math.round(t*.38/2*1.2*(dn(n,r.rear)/n))}};function xr(e){let t=xt(e.body),n=t.W*e.width,r=t.wb*e.wheelbase*e.length,i=t.fo*e.length,a=(t.L-t.wb-t.fo)*e.length,o=i+r+a,s=i+r,c=e=>{let n=e*t.L;return n<=t.fo?n/t.fo*i:n<=t.fo+t.wb?i+(n-t.fo)/t.wb*r:s+(n-t.fo-t.wb)/(t.L-t.fo-t.wb)*a},l=t.sill,u=t=>l+(t-l)*e.height,d=e=>cn(e.map(([e,t])=>[c(e),u(t)])),f=d(t.top),p=d(t.shoulder),m=u(t.H),h=e=>{let r=Math.min(c(.2),1),i=1-nn(0,r,e),a=nn(o-r,o,e);return n/2*(1-t.taperF*i*i-t.taperR*a*a)},g=e=>l+.05*(1-nn(0,.35,e))+.09*nn(o-.5,o,e),_=hr(e),v=t.tw*e.tireWidth,y=t.R,b=Math.max(t.R+.045,_+.035)+(e.flares?.02:0),x=(e,t)=>{let n=tn((t-l)/(p(e)-l),0,1),r=n<.5?G(.945,1,Math.sin(n/.5*(Math.PI/2))):n<.74?G(1,.988,(n-.5)/.24):G(.988,.94,(n-.74)/.26);return h(e)*r},S=(e,t)=>{let n=h(t)*.94,r=p(t),i=f(t),a=n-.07,o=Math.min(r+.03,Math.max(i,r+.012)),s=Math.abs(e);if(s>=n)return r;if(s>=a){let e=(n-s)/.07;return r+(o-r)*Math.sqrt(1-(1-e)**2)}return o+(i-o)*(1-(s/a)**2.4)},C=Math.max(.3,i-b-.02),w=Math.max(.3,o-s-b-.02),T=(l+p(0))/2,E=([e,r,i])=>{let a=1-nn(0,C,r),s=nn(o-w,o,r),c=(Math.abs(e)/(n/2))**2.4,l=Math.min(t.sweepF,C*.55),u=Math.min(t.sweepR,w*.55);return[e,r+a*(l*c+t.lean*(i-T)*.5)-s*(u*c+.06*(i-T)),i]},D=t.cab,O={fb:c(D.fb),ft:c(D.ft),rt:c(D.rt),rb:c(D.rb),zF:m,zR:l+(m-l)*(D.zR??1)},k={y0:O.fb+.3,y1:Math.max(O.rb-(D.open?.02:.24),O.fb+.9),z:l+.14,wall:.13},A={p:t,L:o,W:n,H:m,wb:r,yF:i,yR:s,y0:(i+s)/2,lift:e.ride+(_-t.R),R:_,tw:v,track:n-v-.05+(e.flares?.05:0)+(t.wide??0),archR:b,archZ:y,sill:l,fy:c,hw:h,zs:p,zt:f,zb:g,topZ:S,sideX:x,warp:E,cab:O,tub:k};return{...A,...function(e,t){let n=xe(e),{p:r,L:i,W:a,yF:o,yR:s,y0:c,cab:l,archR:u}=t;if(!n.on){let e=e=>({R:t.R,tw:t.tw,track:t.track,x:0,y:e-c,k:1,kw:1});return{place:([e,n,r])=>[e,n-c,r+t.lift],axles:{F:e(o),R:e(s)}}}let d=o+u+.05,f=Math.max(d+.2,s-u-.05),p=f-d,m=Math.min(n.long,Math.max(1,1+(11-i)/p)),h=e=>e<=d?e:e>=f?e+p*(m-1):d+(e-d)*m,g=i+p*(m-1),_=h(o),v=h(s),y=(_+v)/2,b=e=>(e-g/2)/(g/2),x=n.bend===`none`?0:n.bendAmt,S=e=>n.bend===e,C=e=>S(`balloon`)?x*Math.sqrt(Math.max(0,1-Math.min(1,Math.abs(b(e)))**2)):0,w=e=>S(`snake`)?x*Math.min(.9,g*.12)*Math.sin(b(e)*Math.PI*1.5):0,T=e=>n.fat*(1+.45*C(e)),E=e=>{let t=b(e),n=x*Math.min(1,g/5);return S(`banana`)?n*.85*t*t:S(`camel`)?n*.75*(1-t*t):S(`bumpy`)?n*.14*Math.sin(t*Math.PI*4):0},D=dn(t.R,n.front),O=dn(t.R,n.rear),k=e=>(e-_)/(v-_),A=t=>e.ride+G(D,O,k(t))-r.R+E(t)-G(E(_),E(v),k(t)),j=Math.max(r.R,t.sill),M=t.zs((l.fb+l.rb)/2),N=(l.fb+l.rb)/2,P=(l.rb-l.fb)/2,F=9;for(let e=0;e<=40;e++)F=Math.min(F,t.sill+A(e/40*g));let ee=tn(Math.min(.1,t.sill)-F,0,.5),I=([e,t,r])=>{if(n.head!==1){let i=nn(0,.22,r-M)*(1-nn(P*.95,P*1.25,Math.abs(t-N))),a=n.head-1;r>M&&(r=M+(r-M)*(1+a*i)),e*=1+a*.85*i,t=N+(t-N)*(1+a*.4*i)}let i=h(t),a=C(i),o=r>j?j+(r-j)*n.tall*(1+.55*a):r;return S(`wedge`)&&r>j&&(o=j+(o-j)*G(1-.6*x,1+.9*x,tn(i/g,0,1))),[e*T(i)+w(i),i-y,Math.max(.05,o+A(i)+ee)]},L=(e,n)=>{let r=dn(t.R,n),i=r/t.R,o=tn(Math.sqrt(i),.75,1.5),s=t.tw*o,c=t.track*T(e)+(t.tw-s),l=a*T(e)+s+.05;return{R:r,tw:s,k:i,kw:o,x:w(e),y:e-y,track:Math.max(c,G(c,l,tn((r-u)/.12,0,1)))}};return{place:I,axles:{F:L(_,n.front),R:L(v,n.rear)}}}(e,A)}}function Sr(e,t,n,r,i=0,a=18){let o=Math.max(6,Math.round(a*.6)),s=Math.cos(i),c=Math.sin(i),l=(e,t)=>{let i=e/a*Math.PI*2,l=t/o*Math.PI,u=Math.sin(l)*Math.cos(i)*r[0],d=Math.sin(l)*Math.sin(i)*r[1],f=Math.cos(l)*r[2];return[n[0]+u,n[1]+d*s+f*c,n[2]+f*s-d*c]};for(let n=0;n<a;n++)for(let r=0;r<o;r++)e.quad(t,l(n,r),l(n,r+1),l(n+1,r+1),l(n+1,r))}function Cr(e,t,n,r,i=14){let a=n.map((e,t)=>{let a=en(St(n[Math.min(t+1,n.length-1)],n[Math.max(t-1,0)])),o=en(wt(a,Math.abs(a[0])>.8?[0,0,1]:[1,0,0])),s=wt(a,o);return Array.from({length:i},(n,a)=>{let c=a/i*Math.PI*2;return Ct(Ct(e,o,Math.cos(c)*r[t]),s,Math.sin(c)*r[t])})}),o=e=>typeof t==`function`?t(e):t;for(let t=0;t+1<a.length;t++)for(let n=0;n<i;n++){let r=(n+1)%i;e.quad(o(t),a[t][n],a[t][r],a[t+1][r],a[t+1][n])}let s=a[0],c=a[a.length-1];for(let t=1;t+1<i;t++)e.tri(o(0),s[0],s[t+1],s[t]),e.tri(o(a.length-2),c[0],c[t],c[t+1])}var wr=(e,t)=>Array.from({length:e+1},(n,r)=>t(r/e)),K=(e,t,n,r,i,a=!1)=>e.box(t,[(n[0]+n[1])/2,(r[0]+r[1])/2,(i[0]+i[1])/2],[n[1]-n[0],r[1]-r[0],i[1]-i[0]],{mirror:a});function Tr(e,t,n,r=!0){let i=n[0].length,a=typeof t==`function`?t:()=>t;for(let t=0;t+1<n.length;t++)for(let r=0;r<i;r++){let o=(r+1)%i;e.quad(a(t,r),n[t][r],n[t+1][r],n[t+1][o],n[t][o])}if(!r)return;let o=n[0],s=n[n.length-1],c=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+n[t],0)/i),l=c(o),u=c(s);for(let t=0;t<i;t++){let r=(t+1)%i;e.tri(a(0,t),l,o[t],o[r]),e.tri(a(n.length-2,t),u,s[r],s[t])}}var Er=(e,t,n,r,i=24,a=1)=>Array.from({length:i},(o,s)=>{let c=s/i*Math.PI*2;return[e+Math.cos(c)*r,t,n+Math.sin(c)*r*a]}),ei=(e,t,n,r,i,a=24,o=1)=>Tr(e,t,i.map(([e,t])=>Er(n,e,r,Math.max(t,.002),a,o))),ti=e=>.24+(e.T-.24)*.5;function ni(e,t){let n=e.L,r=Math.max(.24,e.deck(n)-.07),i=e.hb-.13;K(t,`black`,[-e.hb*.98,e.hb*.98],[n-.05,n],[r-.055,r+.055]),K(t,`taillight`,[i-.1,i+.1],[n,n+.022],[r-.045,r+.045],!0),K(t,`plate`,[-.15,.15],[n,n+.012],[r-.05,r+.05]),K(t,`signal`,[e.hb,e.hb+.012],[e.T+.12,e.T+.22],[e.deck(e.T)-.06,e.deck(e.T)-.02],!0)}function ri(e,t,n,r,i=`load_wood`){let a=Math.max(6,Math.round(e.hb*2/.19)),o=(e.hb*2-.06)/a,s=e.deck(n);K(t,`black`,[-e.hb+.02,e.hb-.02],[n,r],[s-.05,s-.02]);for(let c=0;c<a;c++)K(t,i,[-e.hb+.03+c*o+.004,-e.hb+.03+(c+1)*o-.004],[n,r],[s-.045,s])}function ii(e,t,n=e.L,r=`paint`){let i=e.deck(e.T);K(t,r,[e.hb-.03,e.hb+.005],[e.T,n],[i-.13,i+.012],!0),K(t,r,[-e.hb,e.hb],[e.T-.01,e.T+.03],[i-.13,i+.012])}function ai(e,t,n={}){let{T:r,L:i,axles:a,R:o}=e,{side:s=`paint`,roof:c=`paint`,r:l=.1,crown:u=.03,corrugated:d=!1}=n,f=e.deck(r)-.1,p=a[0],m=a[a.length-1],h=o+.055,g=!e.def.out&&f<2*o,_=new Set,v=d?2*Math.round((i-r)/.14):48;for(let e=0;e<=v;e++)_.add(r+(i-r)*e/v);if(g)for(let e=0;e<=16;e++){let t=Math.cos(e/16*(Math.PI/2))*h;_.add(p-t),_.add(m+t)}let y=e=>{let t=e<p?p-e:e>m?e-m:0;return g&&t<h?Math.max(f,o+Math.sqrt(h*h-t*t)):f},b=e.track/2-e.tw/2-.07,x=(t,n)=>{let r=Math.max(e.top(t),f+.2),i=d&&n%2?.035:0,a=e.hw(t)-i,o=Math.min(y(t),r-l-.05),s=Math.min(l,a*.6),c=[];for(let e=0;e<8;e++)c.push([a,t,G(o,r-s,e/7)]);for(let e=1;e<=5;e++){let n=e/5*(Math.PI/2);c.push([a-s+Math.cos(n)*s,t,r-s+Math.sin(n)*s])}for(let e=1;e<=5;e++){let n=1-e/5;c.push([(a-s)*n,t,r+u*(1-n*n)])}return{p:c,low:o}},S=[..._].sort((e,t)=>e-t).filter((e,t,n)=>t===0||e-n[t-1]>1e-4),C=S.map(x),w=e=>e<9?s:c;for(let e=0;e+1<C.length;e++){let n=C[e].p,r=C[e+1].p,i=S[e],a=S[e+1];for(let e=0;e+1<n.length;e++)t.quad(w(e),n[e],r[e],r[e+1],n[e+1],!0);let o=Math.min(b,n[0][0]-.02,r[0][0]-.02);t.quad(`under`,[o,i,n[0][2]],[o,a,r[0][2]],r[0],n[0],!0),(n[0][2]>f+1e-4||r[0][2]>f+1e-4)&&t.quad(`under`,[o,i,f],[o,a,f],[o,a,r[0][2]],[o,i,n[0][2]],!0),t.quad(`under`,[0,i,f],[0,a,f],[o,a,f],[o,i,f],!0)}for(let[e,n]of[[C[0].p,-1],[C[C.length-1].p,1]])for(let r=0;r+1<e.length;r++)for(let i=0;i<8;i++){let a=(e,t)=>[e[0]*(1-t),e[1],e[2]],o=w(r),s=a(e[r],i/8),c=a(e[r],(i+1)/8),l=a(e[r+1],(i+1)/8),u=a(e[r+1],i/8);n<0?t.quad(o,c,s,u,l,!0):t.quad(o,s,c,l,u,!0)}}var oi=class{t;d;constructor(e,t,n){this.t=e,this.d=new ln(t,new sn(t),n)}q=([e,t,n,r])=>this.d.quadMap([[e,t],[n,t],[n,r],[e,r]]);side(e,t,n=.004,r=!0){this.d.patch(`side`,e,this.q(t),Math.max(4,Math.ceil((t[2]-t[0])/.12)),6,n,{mirror:r,jump:.4})}rear(e,t,n=.004,r=!0){this.d.patch(`rear`,e,this.q(t),8,6,n,{mirror:r,jump:.4})}front(e,t,n=.004,r=!0){this.d.patch(`front`,e,this.q(t),8,6,n,{mirror:r,jump:.5})}window(e,t=!0){this.side(`black`,[e[0]-.03,e[1]-.03,e[2]+.03,e[3]+.03],.006,t),this.side(`glass`,e,.012,t),this.side(`interior`,e,.008,t)}box(e,t=`side`){this.d.seam(t,[[e[0],e[1]],[e[2],e[1]],[e[2],e[3]],[e[0],e[3]],[e[0],e[1]]],.012)}handle(e,t){this.side(`exhaust`,[e,t,e+.14,t+.03],.03)}lights(e=!1){let{t}=this,n=t.deck(t.L),r=t.hb;e?(this.rear(`black`,[r-.19,n+.05,r-.06,n+.52]),this.rear(`taillight`,[r-.175,n+.07,r-.075,n+.38],.014),this.rear(`signal`,[r-.175,n+.4,r-.075,n+.5],.014)):(this.rear(`black`,[r-.36,n+.02,r-.08,n+.17]),this.rear(`taillight`,[r-.345,n+.035,r-.17,n+.155],.014),this.rear(`signal`,[r-.16,n+.035,r-.095,n+.155],.014)),this.rear(`plate`,[0,n+.03,.15,n+.13],.008);for(let e of[t.T+.95,t.L-.15])this.side(`signal`,[e,n+.02,e+.09,n+.06],.012)}stripes(e){let{t}=this,n=t.deck(t.T),r=Math.max(...Array.from({length:9},(e,n)=>t.top(G(t.T,t.L,n/8))))-n,i=t.T+.06,a=t.L-.06,o=e.stripes;if((o===`side`||o===`dual`||o===`single`)&&(this.side(`accent`,[i,n+r*.32,a,n+r*.42],.003),o===`dual`&&this.side(`accent`,[i,n+r*.45,a,n+r*.47],.003)),o===`rocker`&&this.side(`accent`,[i,n-.02,a,n+.14],.003),o===`checker`){let e=Math.floor((a-i)/.13);for(let t=0;t<e;t++)for(let e of[0,1])(t+e)%2&&this.side(`accent`,[i+t*.13,n+r*.3+e*.13,i+(t+1)*.13,n+r*.3+(e+1)*.13],.003)}if(o===`offset`||o===`hood`||o===`doors`)for(let[e,t]of[[.55,.32],[.75,.1]])this.d.patch(`side`,`accent`,(o,s)=>[G(i,a,e)+o*t+(s-.5)*.9,G(n-.05,n+r*.94,s)],4,24,.003,{jump:.4})}},si=e=>e.twoTone?`roof`:`paint`,ci={utility(e,t,n){let{T:r,L:i,hb:a}=t,o=t.deck(r),s=t.def.wall*e.height,c=Math.round((i-r)/.6);ri(t,n,r+.02,i-.02),ii(t,n),ni(t,n);for(let e=0;e<=c;e++)K(n,`paint`,[a-.04,a],[G(r,i-.04,e/c),G(r,i-.04,e/c)+.04],[o,o+s],!0);for(let e of[.5,1])K(n,`paint`,[a-.042,a+.002],[r,i],[o+s*e-.045,o+s*e],!0),K(n,`paint`,[-a,a],[r,r+.04],[o+s*e-.045,o+s*e]);let l=o+.95;for(let e of[-a*.9,-a*.3,a*.3,a*.9])K(n,`paint`,[e-.02,e+.02],[i-.02,i+.02],[o,l]);for(let e=0;e<=9;e++)K(n,e===9?`paint`:`black`,[-a*.9,a*.9],[i-.008,i+.008],[G(o+.03,l-.03,e/9)-.012,G(o+.03,l-.03,e/9)+.012]);if(pr(e))for(let[e,t,a,s,c,l]of[[-.35,.4,.55,.6,.5,0],[.32,.36,.6,.5,.42,0],[-.28,1.15,.7,.55,.38,0],[.38,1.1,.5,.7,.55,0],[.05,1.95,.9,.6,.46,0],[-.3,.42,.42,.42,.3,.5],[.3,.4,.5,.4,.3,.42]]){let u=r+t*Math.min(1,(i-r)/3);n.box(`load_card`,[e,u,o+l+c/2],[a,s,c]),n.box(`plate`,[e,u,o+l+c/2],[.06,s+.006,c+.006])}},flatbed(e,t,n){let{T:r,L:i,hb:a}=t,o=t.deck(r);ri(t,n,r+.02,i-.02),ii(t,n),ni(t,n);for(let e=r+.35;e<i-.2;e+=.6)K(n,`black`,[a,a+.03],[e,e+.08],[o-.11,o-.01],!0);for(let e of[-1,-.5,0,.5,1])K(n,`paint`,[e*(a-.03)-.025,e*(a-.03)+.025],[r,r+.05],[o,o+.55]);for(let e of[.3,.55])K(n,`paint`,[-a,a],[r,r+.05],[o+e-.05,o+e]);if(pr(e)){let e=Math.floor(i-r-.5);for(let t=0;t<2;t++)for(let i=0;i<e-t;i++)for(let e of[-.56,.56]){let a=r+.7+i*1+t*.5;n.box(`load_hay`,[e,a,o+.27+t*.54],[1.05,.95,.52],{taper:.97});for(let r of[-.25,.25])n.box(`accent`,[e,a+r,o+.27+t*.54],[1.056,.02,.526],{taper:.97})}}},carhauler(e,t,n){let{T:r,L:i,hb:a}=t,o=i-t.def.ramp.len,s=t.deck(r),c=t.deck(i);ri(t,n,r+.02,o),ii(t,n,o),ni(t,n);for(let e=0;e<12;e++){let r=G(o,i,e/12),s=G(o,i,(e+1)/12),c=t.deck(r),l=t.deck(s);for(let[e,t,i]of[[-a,-a*.35,`load_steel`],[-a*.35,a*.35,`black`],[a*.35,a,`load_steel`]])n.quad(i,[e,r,c],[t,r,c],[t,s,l],[e,s,l]),n.quad(`under`,[e,s,l-.05],[t,s,l-.05],[t,r,c-.05],[e,r,c-.05]);e&&K(n,`black`,[a*.38,a*.97],[r-.012,r+.012],[c-.01,c+.012],!0)}for(let e of[-a,a]){let t=Math.sign(e)*.005;for(let[r,a]of[[e+t,1],[e-t*6,-1]]){let t=[[r,o,s-.13],[r,i,c-.05],[r,i,c+.02],[r,o,s+.012]];Math.sign(e)*a>0?n.quad(`paint`,t[0],t[1],t[2],t[3]):n.quad(`paint`,t[3],t[2],t[1],t[0])}}n.tube(`paint`,[[-a*.95,r+.05,s],[-a*.95,r+.05,s+.32],[a*.95,r+.05,s+.32],[a*.95,r+.05,s]],.03,8),n.box(`black`,[0,r-.28,s+.06],[.75,.36,.3]);for(let e of[-a*.5,a*.5])K(n,`black`,[e-.22,e+.22],[r+.28,r+.36],[s,s+.09])},enclosed(e,t,n,r){ai(t,n,{roof:si(e),r:.06});let i=new oi(t,n,r),a=t.deck(t.T),o=t.top(t.T),s=t.T+1.05;i.stripes(e),i.lights(),i.side(`trim`,[t.T+.9,o-.11,t.L-.03,o-.07],.008),i.side(`trim`,[t.T+.9,a-.08,t.L-.03,a-.02],.008),i.box([s,a+.05,s+.8,o-.2]),i.handle(s+.62,a+.95),i.rear(`black`,[0,a+.2,.006,o-.1]),i.box([0,a+.2,t.hb-.05,o-.09],`rear`);for(let e of[.25,.55,.85])i.rear(`exhaust`,[t.hb-.14,G(a+.2,o,e),t.hb-.05,G(a+.2,o,e)+.05],.02);i.rear(`exhaust`,[.07,a+.25,.1,o-.15],.028),i.front(`exhaust`,[0,a,t.hb*.9,a+.55],.006),n.box(`black`,[0,(t.T+t.L)/2,o+.07],[.42,.42,.1],{taper:.9})},dumper(e,t,n){let{T:r,L:i,hb:a}=t,o=t.deck(r),s=t.def.wall*e.height,c=Math.round((i-r)/.55),l=.045;K(n,`black`,[-a,a],[r,i],[o-.05,o]),ni(t,n),K(n,`paint`,[a-l,a],[r,i],[o-.05,o+s],!0),K(n,`paint`,[-a,a],[r,r+l],[o-.05,o+s]),K(n,`paint`,[-a,a],[i-l,i],[o+.02,o+s-.05]),K(n,`paint`,[a-.06,a+.05],[r-.02,i+.02],[o+s-.03,o+s+.05],!0),K(n,`paint`,[-a,a],[r-.04,r+.06],[o+s-.03,o+s+.05]);for(let t=0;t<=c;t++){let l=G(r+.02,i-.06,t/c);K(n,t%2&&e.stripes!==`none`?`accent`:`paint`,[a,a+.045],[l,l+.06],[o-.05,o+s],!0)}for(let e of[-.6,0,.6])K(n,`black`,[e-.04,e+.04],[i,i+.03],[o+.05,o+s-.08]);if(n.tube(`exhaust`,[[0,r+.25,o-.2],[0,r+1.3,o-.1]],.06,12),n.box(`black`,[0,r-.3,o+.1],[.55,.4,.38]),pr(e)){let e=(e,t)=>{let n=e/14,c=t/20,u=Math.sin(Math.PI*n)**.7*Math.sin(Math.PI*c)**.6;return[G(-a+l,a-l,n),G(r+l,i-l,c),o+s*.45+u*(.5+.06*Math.sin(e*2.3+t*1.7)+.04*Math.sin(e*5.1-t*3.3))]};for(let t=0;t<14;t++)for(let r=0;r<20;r++)n.quad(`load_dirt`,e(t,r),e(t+1,r),e(t+1,r+1),e(t,r+1))}},caravan(e,t,n,r){ai(t,n,{roof:si(e),r:.14,crown:.04});let i=new oi(t,n,r),{T:a,L:o}=t,s=t.deck(a),c=o-a,l=t.top((a+o)/2),u=e=>a+c*e;i.stripes(e),i.lights(!0),i.box([u(.66),s,u(.66)+.68,s+1.9]),i.handle(u(.66)+.5,s+.95),i.window([u(.66)+.16,s+1.15,u(.66)+.52,s+1.65]),i.window([u(.2),s+1.05,u(.2)+1.15,s+1.65]),i.window([u(.46),s+1.25,u(.46)+.6,s+1.65]),i.window([u(.86),s+1.1,u(.86)+.5,s+1.6]),i.front(`black`,[0,s+.9,t.hb*.72,s+1.4],.006),i.front(`glass`,[0,s+.94,t.hb*.69,s+1.36],.012),i.rear(`black`,[0,s+1.1,.62,s+1.62],.006),i.rear(`glass`,[0,s+1.13,.59,s+1.59],.012),i.side(`trim`,[a+.1,s-.07,o-.05,s-.02],.008),n.box(`load_white`,[0,u(.45),l+.14],[.66,.95,.22],{taper:.85}),n.box(`load_white`,[.45,u(.75),l+.06],[.4,.4,.1],{taper:.9}),n.tube(`accent`,[[-t.hb-.05,u(.3),l-.2],[-t.hb-.05,u(.85),l-.2]],.055,12);for(let e of[-.17,.17])n.tube(`load_white`,[[e,a-.2,s-.02],[e,a-.2,s+.4]],.14,16)},teardrop(e,t,n,r){ai(t,n,{roof:si(e),r:.05,crown:.02});let i=new oi(t,n,r),{T:a,L:o}=t,s=t.deck(a),c=o-a,l=e=>a+c*e;i.stripes(e),i.lights(),i.box([l(.27),s+.06,l(.27)+.72,s+1]),i.handle(l(.27)+.56,s+.5),i.d.patch(`side`,`trim`,i.d.disc(l(.27)+.35,s+.72,.17,.21),28,2,.01),i.d.patch(`side`,`interior`,i.d.disc(l(.27)+.35,s+.72,5e-4,.175),28,3,.008),i.d.patch(`side`,`glass`,i.d.disc(l(.27)+.35,s+.72,5e-4,.175),28,3,.013),i.side(`trim`,[a+.05,s-.06,o-.05,s],.008);for(let e of[.4,.62])n.tube(`black`,[[-t.hb*.8,l(e),t.top(l(e))+.06],[t.hb*.8,l(e),t.top(l(e))+.06]],.018,8);n.box(`black`,[0,a-.25,s+.14],[.8,.34,.36])},tinyhouse(e,t,n,r){let{T:i,L:a,hb:o}=t,s=t.deck(i),c=t.top(i),l=s+(c-s)*.72,u=a-i,d=e=>i+u*e,f={...t,L:a-.9,top:()=>l,def:{...t.def,out:!0}};ai(f,n,{r:.01,crown:0});let p=new oi(f,n,r),m=a-.9;p.stripes(e);for(let e=s+.12;e<l-.05;e+=.16)p.side(`black`,[i+.01,e,m-.01,e+.008],.002);p.window([d(.12),s+.75,d(.12)+.75,s+1.45]),p.window([d(.45),s+.75,d(.45)+.75,s+1.45]);for(let e of[.12,.45])p.side(`load_white`,[d(e)-.02,s+1.08,d(e)+.77,s+1.11],.02),p.side(`accent`,[d(e)-.24,s+.7,d(e)-.05,s+1.5],.018),p.side(`accent`,[d(e)+.8,s+.7,d(e)+.99,s+1.5],.018),K(n,`load_wood`,[o,o+.16],[d(e),d(e)+.75],[s+.55,s+.68],!0);p.rear(`load_white`,[0,s,.46,s+1.75],.005),p.rear(`accent`,[0,s+.02,.41,s+1.7],.015),p.rear(`glass`,[0,s+1.1,.27,s+1.55],.022);let h=e.twoTone?`roof`:`black`,g=o+.06,_=i-.1,v=a;for(let e of[1,-1]){let t=[e*g,_,l-.03],r=[e*g,v,l-.03],i=[0,v,c],a=[0,_,c],o=e=>[e[0],e[1],e[2]+.06];e>0?(n.quad(h,o(t),o(r),o(i),o(a)),n.quad(`load_wood`,a,i,r,t),n.quad(`load_white`,t,r,o(r),o(t))):(n.quad(h,o(a),o(i),o(r),o(t)),n.quad(`load_wood`,t,r,i,a),n.quad(`load_white`,o(t),o(r),r,t));for(let[t,r]of[[_,-1],[v,1]]){let i=[[e*g,t,l-.03],[0,t,c],[0,t,c+.06],[e*g,t,l-.03+.06]];e*r<0?n.quad(`load_white`,i[0],i[1],i[2],i[3]):n.quad(`load_white`,i[3],i[2],i[1],i[0])}}for(let[e,t]of[[i,-1],[m,1]]){let r=[-o,e,l-.01],i=[o,e,l-.01],a=[0,e,c-.01];t<0?n.tri(`paint`,r,i,a):n.tri(`paint`,i,r,a)}K(n,`load_wood`,[-o,o],[m,a],[s-.1,s]),K(n,`load_white`,[o-.1,o-.02],[a-.1,a-.02],[s,l],!0);for(let e of[.4,.75])K(n,`load_white`,[o-.08,o-.04],[m,a-.05],[s+e-.04,s+e],!0);K(n,`load_steel`,[.45,.63],[d(.25),d(.25)+.18],[l,c+.32]),K(n,`black`,[.42,.66],[d(.25)-.03,d(.25)+.21],[c+.32,c+.37]),ni(t,n)},foodtrailer(e,t,n,r){ai(t,n,{roof:si(e),r:.12});let i=new oi(t,n,r),{T:a,L:o,hb:s}=t,c=t.deck(a),l=o-a,u=e=>a+l*e,d=t.top(a),f=u(.18),p=u(.76);i.stripes(e),i.lights(),i.side(`trim`,[f-.05,c+.87,p+.05,c+1.75],.006),i.side(`interior`,[f,c+.92,p,c+1.7],.01),K(n,`load_steel`,[s-.01,s+.32],[f-.05,p+.05],[c+.84,c+.88],!0);for(let e=0;e<12;e++){let t=G(f-.08,p+.08,e/12),r=G(f-.08,p+.08,(e+1)/12),i=e%2?`load_white`:`paint`,a=[[s,t,c+1.8],[s+.7,t,c+1.58],[s+.7,r,c+1.58],[s,r,c+1.8]],o=a.map(e=>[e[0],e[1],e[2]-.015]);n.quad(i,a[0],a[1],a[2],a[3],!0),n.quad(i,o[3],o[2],o[1],o[0],!0),n.quad(i,a[1],[s+.7,t,c+1.44],[s+.7,r,c+1.44],a[2],!0),n.quad(i,a[2],[s+.7,r,c+1.44],[s+.7,t,c+1.44],a[1],!0)}i.side(`plate`,[f+.1,c+.25,f+.75,c+.75],.02);for(let e=0;e<4;e++)i.side(`black`,[f+.17,c+.34+e*.09,f+.68-e%2*.12,c+.365+e*.09],.026);i.box([-.36,c+.2,.36,c+1.8],`rear`),i.rear(`glass`,[0,c+1.15,.24,c+1.6],.01),function(e,t,n){let r=(e,r,i,a)=>{let o=e/16*Math.PI;return[i,t-Math.cos(o)*r,n+a+Math.sin(o)*r]};for(let i=0;i<16;i++)for(let a of[1,-1]){let o=r(i,.55,a*.24,0),s=r(i+1,.55,a*.24,0),c=[a*.05,o[1]*.6+t*.4,n],l=[a*.05,s[1]*.6+t*.4,n];for(let[t,n]of[[0,1],[.03,-1]]){let r=e=>[e[0]-a*t,e[1],e[2]],i=[r(c),r(l),r(s),r(o)];a*n>0?e.quad(`load_hay`,i[0],i[1],i[2],i[3]):e.quad(`load_hay`,i[3],i[2],i[1],i[0])}}for(let r=1;r<10;r++){let i=r/10*Math.PI,a=r%3==0?`taillight`:r%3==1?`load_dirt`:`signal`;e.box(a,[0,t-Math.cos(i)*.46,n+Math.sin(i)*.46],[.24,.16,.16],{rotX:i})}}(n,u(.45),d+.06),n.tube(`load_steel`,[[-.5,u(.8),d],[-.5,u(.8),d+.35]],.09,14),n.box(`load_white`,[.45,u(.82),d+.1],[.55,.6,.2],{taper:.9}),n.box(`black`,[0,a-.25,c+.12],[.7,.34,.4])},horsebox(e,t,n,r){ai(t,n,{roof:si(e),r:.16,crown:.05});let i=new oi(t,n,r),{T:a,L:o}=t,s=t.deck(a),c=o-a,l=e=>a+c*e;i.stripes(e),i.lights(!0);for(let e of[.42,.7]){let t=[l(e),s+1.15,l(e)+.8,s+1.62];i.window(t);for(let e=1;e<6;e++)i.side(`exhaust`,[G(t[0],t[2],e/6)-.01,t[1],G(t[0],t[2],e/6)+.01,t[3]],.024)}i.box([l(.17),s+.03,l(.17)+.62,s+1.45]),i.handle(l(.17)+.44,s+.75),i.side(`trim`,[a+.5,s+.72,o-.04,s+.76],.01),i.front(`exhaust`,[0,s-.02,t.hb*.9,s+.42],.006),i.box([0,s+.18,t.hb-.22,s+1.25],`rear`),i.rear(`black`,[0,s+1.32,t.hb-.26,s+1.78],.006),i.rear(`exhaust`,[0,s+1.5,t.hb-.26,s+1.53],.02),i.rear(`exhaust`,[.02,s+.3,.05,s+1.2],.02)},boat(e,t,n){let{T:r,L:i,hb:a}=t,o=t.deck(r);K(n,`paint`,[a-.07,a],[r,i],[o-.11,o],!0),K(n,`paint`,[-a,a],[r,r+.07],[o-.11,o]);for(let e of[-.4,.4])K(n,`black`,[e-.05,e+.05],[r+.9,i-.1],[o-.02,o+.1]);ni(t,n),n.tube(`paint`,[[0,r*.62,at],[0,r*.62,o+.65]],.035,10),n.tube(`black`,[[-.09,r*.62+.05,o+.62],[.09,r*.62+.05,o+.62]],.05,12),pr(e)&&function(e,t,n,r,i,a,o){let s=e=>{let a=e/26,o=i*Math.sin(Math.min(1,a/.55+.03)*(Math.PI/2))**.8,s=.5*(1-a)**3;return{y:G(t,n,a),b:o,keel:r+s,chine:r+.22+s*.75,top:r+.78+.2*(1-a)**2,u:a}},c=(e,t)=>{let n=e.u>.42&&t<26,i=Math.max(.01,e.b-.14),a=n?r+.34:e.top+.05;return[[.001,e.y,e.keel],[e.b*.82,e.y,e.chine],[e.b*.95,e.y,G(e.chine,e.top,.6)],[e.b,e.y,e.top],[i,e.y,e.top+.03],[i*.96,e.y,a],[5e-4,e.y,a+(n?0:.04)]]},l=[];for(let e=0;e<=26;e++){let t=s(e);l.push(c(t,e)),e<26&&t.u<=.42&&s(e+1).u>.42&&l.push(c({...t,u:.43},e)),e===24&&l.push(c({...t,u:.4},e))}for(let t=0;t+1<l.length;t++)for(let n=0;n<6;n++){let i=n<2?a:n===2?`paint`:n===3?a:l[t][n][2]<r+.5?`seat`:n===5?`load_white`:a;e.quad(i,l[t][n],l[t+1][n],l[t+1][n+1],l[t][n+1],!0)}for(let[t,n]of[[l[0],-1],[l[l.length-1],1]])for(let r=0;r<6;r++){let i=[0,t[0][1],t[r][2]],o=[0,t[0][1],t[r+1][2]];n>0?e.quad(a,t[r],i,o,t[r+1],!0):e.quad(a,i,t[r],t[r+1],o,!0)}let u=G(t,n,.42),d=n-t,f=r+.78+.1;for(let t of[1,-1])e.quad(`glass`,...t>0?[[0,u-.3,f],[i*.8,u+.1,f],[i*.68,u+.3,f+.38],[0,u,f+.42]]:[[0,u,f+.42],[i*.68,u+.3,f+.38],[i*.8,u+.1,f],[0,u-.3,f]],!0);for(let n of[.56,.78])e.box(`load_white`,[i*.4,t+d*n,r+.52],[.5,.5,.18],{mirror:!0,taper:.95}),e.box(`load_white`,[i*.4,t+d*n+.25,r+.75],[.5,.12,.5],{mirror:!0,taper:.9});e.box(`black`,[0,n+.1,r+.78+.2],[.36,.5,.46],{taper:.8}),e.box(`black`,[0,n+.12,r+.45],[.14,.24,.7]),e.box(`paint`,[0,n+.1,r+.78+.16],[.37,.505,.06])}(n,t.T-.35,i+.05,o+.06,Math.min(1.12,a+.18),`load_white`,`accent`)},jetski(e,t,n){let{T:r,L:i,hb:a}=t,o=t.deck(r);K(n,`paint`,[a-.06,a],[r,i],[o-.09,o],!0);for(let e of[r,(r+i)/2,i-.06])K(n,`paint`,[-a,a],[e,e+.06],[o-.09,o]);for(let e of[-1,1])for(let t of[-.16,.16])K(n,`black`,[e*a*.5+t-.045,e*a*.5+t+.045],[r+.2,i-.05],[o,o+.09]);ni(t,n),pr(e)&&(li(n,-a*.5,r+.12,i+.02,o+.06,`accent`),li(n,a*.5,r+.12,i+.02,o+.06,`paint`))},tanker(e,t,n){let{T:r,L:i,hb:a}=t,o=t.deck(r),s=t.def.wall*e.height-.14,c=Math.min(a*.97,1.3),l=s/2/c,u=o+.06+s/2,d=r+.06,f=i-.06,p=Array.from({length:7},(e,t)=>{let n=Math.max(.03,t/6)*(Math.PI/2);return[d+.28*(1-Math.cos(n)),c*Math.sin(n)]}),m=p.map(([e,t])=>[d+f-e,t]).reverse(),h=Array.from({length:21},(e,t)=>[G(d+.28,f-.28,t/20),c]),g=[...p,...h.slice(1,-1),...m];ei(n,e.stripes===`none`?()=>`paint`:(e,t)=>t%20<1||t%20==19?`accent`:`paint`,0,u,g,40,l);for(let e of[.04,.34,.66,.96]){let t=G(d+.28,f-.28,e);ei(n,`exhaust`,0,u,[[t-.03,c-.01],[t-.025,c+.012],[t+.025,c+.012],[t+.03,c-.01]],40,l),K(n,`black`,[c*.3,c*.62],[t-.06,t+.06],[o-.05,o+.3],!0)}let _=u+s/2;K(n,`load_steel`,[-.28,.28],[r+.6,i-.6],[_-.01,_+.03]);for(let e of[.3,.7])n.tube(`exhaust`,[[0,G(r,i,e),_],[0,G(r,i,e),_+.14]],.2,20);for(let e of[-.16,.16])n.tube(`exhaust`,[[e,i-.02,o-.05],[e,i+.02,u],[e,i-.18,_]],.018,8);for(let e=0;e<6;e++){let t=e/6,r=G(o,u+s*.38,t),a=r<u?i:i-.18*((r-u)/(s/2));n.tube(`exhaust`,[[-.16,a,r],[.16,a,r]],.012,6)}ii(t,n,i,`black`),ni(t,n),n.box(`plate`,[0,r+.045,u+.1],[.42,.03,.3]),n.box(`taillight`,[0,r+.035,u+.1],[.3,.03,.2])},logger(e,t,n){let{T:r,L:i,hb:a}=t,o=t.deck(r),s=pr(e);K(n,`paint`,[.34,.46],[r,i],[o-.14,o],!0),ii(t,n,r+.06),ni(t,n);for(let s=0;s<4;s++){let c=G(r+.35,i-.35,s/3);K(n,`paint`,[-a,a],[c-.07,c+.07],[o-.06,o+.06]),K(n,`paint`,[a-.09,a],[c-.05,c+.05],[o,o+t.def.wall*e.height],!0)}if(K(n,`black`,[-a,a],[r+.02,r+.07],[o,o+.7]),!s)return;let c=a-.09-.2,l=Math.floor(2*c/.4)+1,u=o+.06+.2,d=0;for(let e=0;e<3;e++,u+=.2*1.72){let t=l-e%2;for(let e=0;e<t;e++,d++){let a=(e-(t-1)/2)*2*.2*.99,o=.2*(.9+.1*Math.sin(d*2.1)),s=r+.12+.07*Math.sin(d*3.7)+.07,c=i+.02+.1*Math.sin(d*5.3);ei(n,`load_bark`,a,u,[[s,o],[(s+c)/2,o*.97],[c,o*.93]],12);for(let[e,t]of[[s-.004,o],[c+.004,o*.93]])ei(n,`load_wood`,a,u,[[e-.003,t*.9],[e+.003,t*.9]],12)}}for(let e of[.3,.7]){let t=G(r,i,e);n.tube(`accent`,[[-a+.02,t,o+1.1],[-a*.5,t,u-.12],[a*.5,t,u-.12],[a-.02,t,o+1.1]],.02,6)}},container(e,t,n,r){let i={...t,T:t.T+.05,deck:e=>t.deck(e)+.12,def:{...t.def,out:!0}};ai(i,n,{r:.015,crown:0,corrugated:!0});let{T:a,L:o,hb:s}=t,c=t.deck(a),l=t.top(a),u=new oi(i,n,r);K(n,`black`,[-s*.95,s*.95],[a,o],[c-.1,c+.015]),ni(t,n);for(let e of[a+.02,o-.12])K(n,`paint`,[s-.1,s+.01],[e,e+.12],[c+.02,l+.005],!0),K(n,`paint`,[-s,s],[e,e+.12],[l-.1,l+.005]);for(let e of[c+.02,l-.1])K(n,`paint`,[s-.1,s+.01],[a+.02,o],[e,e+.105],!0);for(let e of[.22,.85])u.rear(`exhaust`,[e,c+.15,e+.035,l-.12],.035),u.rear(`exhaust`,[e-.1,c+1,e+.06,c+1.04],.045);u.rear(`black`,[0,c+.14,.008,l-.1],.012),e.stripes!==`none`&&K(n,`accent`,[s-.02,s+.004],[a+.9,o-.9],[c+1.5,c+1.9],!0)},longbox(e,t,n,r){ai(t,n,{roof:si(e),r:.03,crown:.01});let i=new oi(t,n,r),{T:a,L:o,hb:s}=t,c=t.deck(a),l=t.top(a);i.stripes(e),i.side(`trim`,[a+.03,c-.09,o-.03,c+.02],.01),i.side(`trim`,[a+.03,l-.1,o-.03,l-.03],.01);for(let e=a+1.2;e<o-.4;e+=1.2)i.side(`black`,[e,c+.02,e+.008,l-.1],.002);i.lights(),i.box([0,c+.2,s-.06,l-.08],`rear`);for(let e of[.16,.62])i.rear(`exhaust`,[e,c+.22,e+.035,l-.1],.03);for(let e of[-.6,0,.6])K(n,`signal`,[e-.06,e+.06],[o,o+.015],[l-.06,l-.03]);let u=Math.max(a+1.1,t.axles[0]-t.R-.5);K(n,`black`,[s-.05,s-.02],[a+1,u],[c-.55,c-.12],!0),K(n,`black`,[-s*.9,s*.9],[o-.14,o-.06],[.48,.6]),K(n,`black`,[.5,.58],[o-.14,o-.06],[.55,c-.08],!0)},rocket(e,t,n){let{T:r,L:i}=t,a=t.deck(r);ri(t,n,r+.02,i-.02,`load_steel`),ii(t,n),ni(t,n);for(let e of[.28,.72]){let t=G(r,i,e);K(n,`black`,[-.6,.6],[t-.1,t+.1],[a,a+.3]),K(n,`paint`,[.5,.62],[t-.1,t+.1],[a,a+.62],!0)}if(!pr(e))return;let o=a+.3+.52,s=r-.1,c=i-.15,l=c-s,u=l*.3,d=[];for(let e=0;e<=12;e++)d.push([s+u*e/12,.52*Math.sin(Math.max(.03,e/12)*(Math.PI/2))**.85]);for(let e of[.34,.42,.5,.66,.74,.82,.92])d.push([s+l*e,.52]);d.push([c,.4264]),ei(n,e=>e<9||e===13||e===16?`paint`:`load_white`,0,o,d,32),ei(n,`load_steel`,0,o,[[c,.182],[c+.12,.234],[c+.3,.3744]],24),ei(n,`black`,0,o,[[c+.3,.3536],[c+.305,.3536]],24);for(let e=0;e<4;e++){let t=e/4*Math.PI*2+Math.PI/4,r=Math.cos(t),i=Math.sin(t),a=(e,t,n)=>[r*e-i*n,t,o+i*e+r*n],s=[[.468,c-1.3],[.78,c-.35],[.78,c+.12],[.442,c-.02]],l=s.map(([e,t])=>a(e,t,.025)),u=s.map(([e,t])=>a(e,t,-.025));n.quad(`paint`,l[0],l[1],l[2],l[3]),n.quad(`paint`,u[3],u[2],u[1],u[0]);for(let e=0;e<4;e++){let t=(e+1)%4;n.quad(`paint`,u[e],u[t],l[t],l[e])}}for(let e of[-1,1]){let t=s+l*.39;n.lathe(`trim`,[e*.5,t,o],[[0,.19],[.05,.18],[.05,.14]],20,e),n.lathe(`glass`,[e*.5,t,o],[[.04,.145],[.055,5e-4]],20,e)}}};function li(e,t,n,r,i,a){Tr(e,(e,t)=>t===2||t===4||t===3?a:t===1||t===5?`load_white`:`black`,Array.from({length:19},(e,a)=>{let o=a/18,s=.5*Math.sin(Math.min(1,o/.5+.04)*(Math.PI/2))**.8,c=.3*(1-o)**3,l=G(n,r,o),u=i+.42+c*.5+.16*Math.sin(Math.PI*tn(o/.6,0,1)),d=[[s*.8,i+.16+c],[s,i+.32+c*.6],[s*.9,i+.42+c*.5],[s*.45,u]];return[...d.map(([e,n])=>[t+e,l,n]),...[...d].reverse().map(([e,n])=>[t-e,l,n]),[t,l,i+c]]}));let o=r-n,s=i+.56;e.box(`seat`,[t,n+o*.66,s+.06],[.34,o*.5,.26],{taper:.8}),e.box(a,[t,n+o*.34,s+.14],[.36,.5,.32],{taper:.6}),e.tube(`black`,[[t-.34,n+o*.4,s+.34],[t,n+o*.36,s+.32],[t+.34,n+o*.4,s+.34]],.02,8)}function ui(e){let t=xt(e.body),n=t.trailer,r=t.id,i=n.tongue,a=i+(t.L-i)*e.length,o=t.W*e.width,s=hr(e),c=t.tw*e.tireWidth,l=!n.out&&n.deck>2*t.R,u=e.ride+(s-t.R)*(l?2:1),d=n.out?o/2-c-.08:o/2,f=pr(e),p=Math.max(l?2*s+.12:.3,n.deck+u),m=n.ramp,h=e=>m&&e>a-m.len?p+(m.z-p)*((e-a+m.len)/m.len):p,g=2*s+.1,_=g*(n.axles-1),v=m?m.len*.45:0,y=tn((i+a-v)/2/.89,i+s+_/2+.1,a-s-_/2-.1),b=Array.from({length:n.axles},(e,t)=>y-_/2+g*t),x=Math.max(f?.h??0,n.wall*e.height),S=p+x,C=cn([[0,.3],[.06,.62],[.16,.88],[.32,1],[.5,.96],[.75,.72],[.92,.42],[1,.26]]),w=e=>r===`teardrop`?p+x*C((e=>tn((e-i)/(a-i),0,1))(e)):r===`caravan`?S-.75*(1-nn(-.35,.8,e-i))-.3*nn(-.6,.25,e-a):r===`horsebox`?S-.8*(1-nn(-.3,.9,e-i)):S,T=r===`enclosed`?.85:r===`horsebox`?.6:r===`boat`&&f?2.6:0;return{id:r,def:n,L:a,W:o,T:i,R:s,tw:c,track:o-c-(n.out?.02:.05),axles:b,hb:d,deck:h,hw:e=>T&&e<i+T?d*(r===`boat`?.15+.85*Math.sin((e-i)/T*(Math.PI/2)):.3+.7*Math.min(1,((e-i)/T)**.8)):d,top:w,tall:x>.25,roofed:!!n.roofed||!!f&&f.h>.5,place:([e,t,n])=>[e,t-a/2,n]}}function di(e,t,n,r,i,a=1){let o=new an,s=new an,c=new an,l=Math.round(56*a),u=e.rimSize*.0254/2,d=r/2,f=e.tire===`mud`?.016:e.tire===`allterrain`?.008:0;o.lathe(`tire`,t,[[-d*.82,u-.004],[-d*.97,G(u,n,.3)],[-d,G(u,n,.6)],[-d*.93,G(u,n,.88)],[-d*.8,n-.004],[-d*.3,n],[d*.3,n],[d*.8,n-.004],[d*.93,G(u,n,.88)],[d,G(u,n,.6)],[d*.97,G(u,n,.3)],[d*.82,u-.004]],l,i,f?(e,t,r)=>r>n*.93&&(e+ +(t>0))%2?r-f:r:void 0);let p=e.rim,m=d*.86,h=p===`dish`?.09:p===`steel`||p===`beadlock`?.05:.018;s.lathe(`rim`,t,[[m-.004,u+.006],[m+.004,u],[m,u-.012],[m-.02,u-.02],[-d*.8,u-.03]],l,i),s.lathe(`rim`,t,[[-d*.82,u-.034],[-d*.82,u+.004]],l,i);let g=m-h,_=g-(p===`dish`?0:.02),v=u-.016,y=(e,n,r)=>Ct(t,[e*i,Math.cos(r)*n,Math.sin(r)*n]),b=(e,t,n,r,a,o=0,c=_,l=g-.004,u=`rim`)=>{let d=[];for(let i=0;i<=4;i++){let s=i/4,u=G(t,n,s),f=G(r,a,s)/2/u,p=e+o*s,m=G(c,l,s)+.01*Math.sin(Math.PI*s);d.push([y(m-.03,u,p-f),y(m-.005,u,p-f),y(m,u,p-f*.6),y(m,u,p+f*.6),y(m-.005,u,p+f),y(m-.03,u,p+f)])}for(let e=0;e<4;e++)for(let t=0;t<5;t++){let[n,r,a,o]=[d[e][t],d[e+1][t],d[e+1][t+1],d[e][t+1]];i>0?s.quad(u,n,r,a,o):s.quad(u,n,o,a,r)}},x=(e,t)=>{for(let n=0;n<e;n++)t(n/e*Math.PI*2+Math.PI/2)},S=.062;switch(p){case`split5`:x(5,e=>{b(e-.13,S*.8,v,.03,.026,-.05),b(e+.13,S*.8,v,.03,.026,.05)});break;case`six`:x(6,e=>b(e,S*.8,v,.055,.075));break;case`ten`:x(10,e=>b(e,S*.8,v,.026,.024));break;case`multi`:x(12,e=>{b(e,S*.9,v,.014,.012,.26),b(e,S*.9,v,.014,.012,-.26)});break;case`turbine`:x(16,e=>b(e,S*.9,v,.018,.034,.42));break;case`dish`:x(5,e=>b(e,S*.8,v,.06,.085));break;case`beadlock`:x(8,e=>b(e,S*.8,v,.04,.055)),s.lathe(`black`,t,[[m,u+.02],[m+.016,u+.016],[m+.016,u-.018],[m,u-.022]],l,i),x(16,e=>s.lathe(`rim`,y(m+.016,u,e),[[0,.007],[.007,.006],[.007,1e-4]],6,i));break;case`steel`:s.lathe(`rim`,t,[[g,v],[g-.02,v*.86],[g+.005,v*.62],[g-.012,v*.4],[g-.012,.03]],l,i),x(8,e=>s.lathe(`black`,y(g-.006,v*.75,e),[[0,.022],[.001,1e-4]],10,i));break;case`aero`:s.lathe(`rim`,t,[[g,v],[g+.006,v*.8],[g+.004,v*.45],[g,.03]],l,i),x(5,e=>b(e,v*.5,v*.95,.02,.05,.12,g+.01,g+.008,`accent`));break;default:x(5,e=>b(e,S*.8,v,.062,.05))}s.lathe(`rim`,t,[[_-.06,S],[_+.002,S],[_+.008,S*.9],[_+.006,.034]],28,i),s.lathe(`black`,t,[[_+.004,.034],[_+.016,.03],[_+.018,1e-4]],20,i),x(5,e=>s.lathe(`disc`,y(_+.006,.047,e+.3),[[0,.008],[.01,.007],[.01,1e-4]],6,i));let C=u*.8,w=-d*.1;c.lathe(`disc`,t,[[w-.014,.05],[w-.014,C],[w+.014,C],[w+.014,.05]],40,i);let T=[];for(let e=0;e<=6;e++)T.push(y(w,C*.86,Math.PI*(.82+.06*e)-Math.PI));return c.tube(`caliper`,T,.036,8),{tire:o,rim:s,brake:c}}var fi=9,pi=4,mi=7,hi=new Map;function gi(e,t,n,r,i){let a=xe(e).wheel,o=[a,e.rim,e.rimSize,e.tire,t,n,i].join(),s=hi.get(r);if(s?.key===o)return s.w;let c=di(e,[0,0,0],t,n,r,i),l=a===`normal`?c:{...c,...function(e,t,n,r,i,a){let o=[0,0,0],s=new an,c=new an,l=n/2,u=(e,t,n)=>[e*r,Math.cos(n)*t,Math.sin(n)*t],d=(e,t,n,i,a,o=.012)=>s.lathe(e,u(t,n,i),[[0,a],[o*.7,a*.85],[o,5e-4]],12,r),f=(e,n,i,a=.86)=>{s.lathe(e,o,[[-l,.01],[-l,t*.94],[-l*.75,t],[l*.75,t],[l*(1-n),t*.97],[l,t*(a+.05)],[l*.97,t*a]],48,r),s.lathe(i,o,[[l*.97,t*a],[l*.97,t*.5],[l*.97,.001]],48,r)},p=e=>e*2.39996;if(c.lathe(`rim`,o,[[l*.9,t*.09],[l+.02,t*.085],[l+.03,t*.05],[l+.03,.001]],20,r),e===`square`){for(let[e,n]of[[a.tire,s]])for(let[r,a]of e.tris)for(let e=0;e<a.length;e+=9){let o=n=>{let[r,o,s]=[a[e+n],a[e+n+1],a[e+n+2]],c=Math.hypot(o,s)||1,l=Math.max(Math.abs(o),Math.abs(s))/c,u=G(1,Math.min(1.22,.87/l),Math.max(0,Math.min(1,(c-i)/(t-i))));return[r,o*u,s*u]};n.tri(r,o(0),o(3),o(6))}return{tire:s,rim:a.rim}}if(e===`donut`){let e=t*.655,n=t*.345,i=(t,r,i,a)=>Array.from({length:a+1},(o,s)=>{let c=G(t,r,s/a);return[-l*i*Math.cos(c),e+n*(i>1?1.03:1)*Math.sin(c)]});s.lathe(`fun_dough`,o,i(0,Math.PI*2,1,22),48,r),s.lathe(`fun_pink`,o,i(Math.PI*.62,Math.PI*1.3,1.06,12),48,r);let a=[`fun_white`,`fun_yellow`,`fun_blue`,`fun_green`,`fun_red`];for(let r=0;r<44;r++){let i=Math.PI*G(.76,1.2,r*.618%1),o=p(r),c=-l*1.09*Math.cos(i),d=e+n*1.05*Math.sin(i),f=r*1.7,m=t*.045,h=u(c,d,o);s.tube(a[r%5],[Ct(h,[0,Math.cos(f),Math.sin(f)],-m),Ct(h,[0,Math.cos(f),Math.sin(f)],m)],t*.014,6)}let c=new an;return c.lathe(`rim`,o,[[-l*.1,t*.33],[l*.1,t*.33],[l*.14,t*.08],[l*.14,.001]],24,r),{tire:s,rim:c}}if(e===`pizza`){f(`fun_dough`,.1,`fun_yellow`,.84);for(let e=0;e<11;e++)d(`fun_red`,l*.97,t*(.2+.56*Math.sqrt((e+.4)/11)),p(e),t*.105);for(let e=0;e<12;e++)d(`fun_green`,l*.97,t*(.15+.6*Math.sqrt((e+.5)/12)),p(e)+1.1,t*.035,.018)}if(e===`melon`){f(`fun_green`,.1,`fun_white`,.9),s.lathe(`fun_red`,o,[[l*.97,t*.82],[l*.99,t*.81],[l*.99,.001]],48,r);for(let e=0;e<22;e++)d(`fun_black`,l*.99,t*(.2+.52*Math.sqrt((e+.5)/22)),p(e),t*.03,.01)}if(e===`cookie`){f(`fun_dough`,.2,`fun_dough`,.88);for(let e=0;e<20;e++)d(`fun_brown`,l*.97,t*(.14+.68*Math.sqrt((e+.5)/20)),p(e),t*(.05+.03*(e*7%3)),.022)}if(e===`cheese`){f(`fun_yellow`,.04,`fun_yellow`,.94);for(let e=0;e<15;e++)d(`fun_orange`,l*.965,t*(.18+.65*Math.sqrt((e+.5)/15)),p(e),t*(.045+.04*(e*5%3)),.006)}return{tire:s,rim:c}}(a,t,n,r,e.rimSize*.0254/2,c)},u={tire:l.tire.build(50),rim:l.rim.build(32),brake:l.brake.build(40)};return hi.set(r,{key:o,w:u}),u}function _i(e,t,n){let r=new Float32Array(e.position.length);for(let i=0;i<r.length;i++)r[i]=e.position[i]*(i%3?n.k:n.kw)+t[i%3];return{...e,position:r}}function vi(e,t=1){if(xt(e.body).trailer)return function(e,t){let n=xr(e),r=ui(e),{body:i,jack:a}=function(e,t,n){let r=new an,i=new an,a=ti(n);ci[n.id](e,n,r,t),function(e,t,n){let{T:r,L:i,hb:a}=t,o=Math.min(a*.72,.62),s=t.def.ramp?i-t.def.ramp.len:i-.03,c=e=>t.deck(e)-.1;K(n,`black`,[o-.04,o+.04],[r,s],[c(r)-.06,c(r)+.05],!0);for(let e=r+.05;e<s;e+=.75)K(n,`black`,[-a*.94,a*.94],[e,e+.05],[c(r)-.02,c(r)+.05]);n.tube(`black`,[[o,r+.5,c(r)],[o*.96,r-.02,G(c(r),at,.15)],[.055,.24,at]],.045,8,!0),K(n,`black`,[-.07,.07],[.1,.34],[at-.035,at+.04]),n.box(`load_steel`,[0,.01,at+.018],[.1,.24,.06],{taper:.75}),K(n,`black`,[-.015,.015],[-.02,.1],[at+.045,at+.075]);let l=ti(t);K(n,`black`,[-G(o,.05,1-(l-.24)/(r-.24))-.03,G(o,.05,1-(l-.24)/(r-.24))+.03],[l-.05,l+.05],[at-.03,at+.03]),n.tube(`load_steel`,[[0,l,at-.14],[0,l,at+.34]],.034,12),n.tube(`black`,[[0,l,at+.3],[.13,l,at+.3],[.13,l,at+.4]],.012,8);for(let e of t.axles)n.tube(`black`,[[-t.track/2+.05,e,t.R],[t.track/2-.05,e,t.R]],.04,10);t.def.out&&function(e,t,n){let r=t.R+.065,i=t.axles[0],a=t.axles[t.axles.length-1],o=[],s=t.hb-.02,c=t.hb+t.tw+.1;for(let e=0;e<=10;e++){let n=G(-.15,Math.PI/2,e/10);o.push([i-Math.cos(n)*r,t.R+Math.sin(n)*r])}for(let e=0;e<=10;e++){let n=G(Math.PI/2,-.15,e/10);o.push([a+Math.cos(n)*r,t.R+Math.sin(n)*r])}let l=e.trimFinish===`body`||t.id===`boat`?`paint`:e.trimFinish===`black`&&t.def.roofed?`black`:t.def.roofed?`trim`:`paint`,u=(e,[n,r],o=0)=>{let s=tn(n,i,a),c=Math.hypot(n-s,r-t.R)||1;return[e,n-(n-s)/c*o,r-(r-t.R)/c*o]};for(let e=0;e+1<o.length;e++){let t=o[e],r=o[e+1];n.quad(l,u(s,t),u(c,t),u(c,r),u(s,r),!0),n.quad(`under`,u(s,r,.014),u(c,r,.014),u(c,t,.014),u(s,t,.014),!0),n.quad(l,u(c,t),u(c,t,.045),u(c,r,.045),u(c,r),!0)}}(e,t,n)}(e,n,r),i.tube(`load_steel`,[[0,a,.05],[0,a,at-.05]],.026,12),i.tube(`black`,[[0,a,.005],[0,a,.035]],.11,16);for(let e of[r,i])for(let t of e.tris.values())for(let e=0;e<t.length;e+=3){let r=n.place([t[e],t[e+1],t[e+2]]);t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2]}return{body:r,jack:i}}(e,n,r),o=[{id:`body`,meshes:i.build()},{id:`jack`,meshes:a.build()}],s={};return r.axles.forEach((n,i)=>{for(let a of[1,-1]){let c=`T${a>0?`L`:`R`}${i+1}`,l=gi(e,r.R,r.tw,a,t);s[c]=[a*r.track/2,n-r.L/2,r.R];for(let e of[`tire`,`rim`,`brake`])o.push({id:`${e}_${c}`,meshes:l[e].map(e=>_i(e,s[c],{k:1,kw:1}))})}}),{shape:n,trailer:r,parts:o,wheels:s}}(e,t);let n=xr(e),r=new an;(function(e,t,n){let{L:r,yF:i,yR:a,archR:o,archZ:s,p:c}=t,l=c.bed?[t.fy(c.bed[0]),t.fy(c.bed[1])]:null,u=[{y0:t.tub.y0,y1:t.tub.y1,z:t.tub.z,wall:t.tub.wall,mat:`interior`}];l&&u.push({y0:l[0],y1:l[1],z:t.sill+.34,wall:.07,mat:`black`});let d=[],f=c.noseR;for(let e of[12,35,60,90]){let t=e*Math.PI/180;d.push({y:f*(1-Math.cos(Math.PI/2-t)**.5*(e===90?0:1)),arch:null,tub:null,shrink:1-Math.sin(t)})}d[0].y=0;for(let[e,t]of[f*.12,f*.42].entries())d[e+1].y=t;d[3].y=f;let p=d.map(e=>({...e,y:r-e.y*.8})),m=new Set;for(let e=1;e<44;e++)m.add(f+(r-f*1.8)*e/44);let h=(e,t)=>Math.abs(e-t)<o-1e-6,g=[...m].filter(e=>!h(e,i)&&!h(e,a)&&e>f+.02&&e<r-f*.8-.02);for(let e of g)d.push({y:e,arch:null,tub:null,shrink:0});for(let e of[i,a]){d.push({y:e-o,arch:null,tub:null,shrink:0},{y:e+o,arch:null,tub:null,shrink:0});for(let t=0;t<=20;t++)d.push({y:e-o*Math.cos(t/20*Math.PI),arch:e,tub:null,shrink:0})}d.push(...p);for(let e of u)for(let t of[e.y0,e.y1]){let e=h(t,i)?i:h(t,a)?a:null;d.push({y:t,arch:e,tub:null,shrink:0})}let _=e=>e.arch!==null&&Math.abs(e.y-(e.arch-o))<1e-6?1:e.arch!==null&&Math.abs(e.y-(e.arch+o))<1e-6?-1:0;d.sort((e,t)=>Math.abs(e.y-t.y)<1e-6?_(e)-_(t):e.y-t.y);let v=[];for(let e of d){let t=v[v.length-1];if(t&&Math.abs(t.y-e.y)<1e-6&&t.arch===e.arch)continue;let n=u.findIndex(t=>e.y>t.y0+1e-6&&e.y<t.y1-1e-6),r=u.findIndex(t=>Math.abs(e.y-t.y0)<1e-6),i=u.findIndex(t=>Math.abs(e.y-t.y1)<1e-6);r>=0?v.push(e,{...e,tub:r}):i>=0?v.push({...e,tub:i},e):v.push({...e,tub:n>=0?n:null})}let y=c.flare+(e.flares?.05:0),b=v.map(n=>{let{y:c}=n,l=t.zb(c),d=n.arch===null?l:Math.max(l,s+Math.sqrt(Math.max(0,o*o-(c-n.arch)**2))),f=t.zs(c),p=Math.min(d,f-.05),m=c<r/2?i:a,h=n=>{let r=Math.hypot(c-m,Math.max(n,s)-s)-o;return y*(1-nn(-.01,e.flares?.1:.17,Math.max(0,r)))*(Math.abs(r)<.3)*nn(t.sill-.02,t.sill+.12,n)},g=[];for(let e=0;e<fi;e++){let n=G(p,f,(e/8)**.9);g.push([t.sideX(c,n)+h(n),c,n])}let _=g[8][0],v=t.hw(c)*.94;for(let e=1;e<=pi;e++){let n=v-.07*(1-Math.cos(e/pi*(Math.PI/2)));g.push([n+(_-v)*(1-e/pi),c,t.topZ(n,c)])}let b=v-.07;if(n.tub===null)for(let e=1;e<=mi;e++){let n=b*(1-e/mi);g.push([n,c,t.topZ(n,c)])}else{let e=u[n.tub],r=v-Math.max(e.wall,.072);g.push([r,c,t.topZ(r,c)],[r-.01,c,e.z]);for(let t=1;t<=5;t++)g.push([(r-.01)*(1-t/5),c,e.z])}if(n.shrink>0){let e=(l+t.zt(c))/2,r=n.shrink;for(let t of g)t[0]*=1-.045*r,t[2]=e+(t[2]-e)*(1-.1*r)}let x=g[0],S=Math.max(.3,t.track/2-t.tw/2-.1);return{pts:g,edge:[x[0],c,x[2]],inner:[Math.min(S,x[0]-.05),c,x[2]],floorIn:[Math.min(S,x[0]-.05),c,l],floorC:[0,c,l]}}),x=t.warp;for(let e of b)e.pts=e.pts.map(x),e.edge=x(e.edge),e.inner=x(e.inner),e.floorIn=x(e.floorIn),e.floorC=x(e.floorC);let S=e=>e<t.sill+.075;for(let t=0;t+1<b.length;t++){let r=b[t],i=b[t+1],a=v[t].tub!==null&&v[t+1].tub!==null?u[v[t].tub].mat:null,o=v[t].tub===null==(v[t+1].tub===null)?null:u[v[t].tub??v[t+1].tub].mat;for(let t=0;t+1<r.pts.length;t++){let s=`paint`;t>=13?s=a??o??`paint`:t>=12&&(a||o)&&(s=`paint`),t<8&&S((r.pts[t][2]+i.pts[t+1][2])/2)&&e.trimFinish!==`body`&&(s=`black`),n.quad(s,r.pts[t],i.pts[t],i.pts[t+1],r.pts[t+1],!0)}n.quad(`under`,r.inner,i.inner,i.edge,r.edge,!0),n.quad(`under`,r.floorIn,i.floorIn,i.inner,r.inner,!0),n.quad(`under`,r.floorC,i.floorC,i.floorIn,r.floorIn,!0)}for(let[e,i]of[[b[0],-1],[b[b.length-1],1]])for(let a=0;a+1<e.pts.length;a++)for(let o=0;o<10;o++){let s=(e,n)=>{let a=e[0]*(1-n),o=i<0?0:r;return t.warp([a,o,e[2]])},c=s(e.pts[a],o/10),l=s(e.pts[a],(o+1)/10),u=s(e.pts[a+1],(o+1)/10),d=s(e.pts[a+1],o/10);i<0?n.quad(`paint`,l,c,d,u,!0):n.quad(`paint`,c,l,u,d,!0)}})(e,n,r),function(e,t,n){let{cab:r,p:i}=t,a=e.twoTone?`roof`:`paint`,o=[],s=[0],c=[...i.cab.pillars].sort((e,t)=>e-t),l=[{f:.02,c:`A`}];for(let e of c)l.push({f:e-.018,c:`side`},{f:e+.018,c:`B`});l.push({f:.965,c:`side`},{f:1,c:`C`});let u=[],d=0;for(let e of l){let t=Math.max(1,Math.round((e.f-d)/.1));for(let n=1;n<=t;n++){let r=G(d,e.f,n/t);s.push(r),u.push(e.c===`side`&&i.cab.solidFrom&&r>i.cab.solidFrom?`solid`:e.c)}d=e.f}for(let e=0;e<7;e++)o.push(e===6?`A`:`front`);for(let e=0;e<4;e++)o.push(`A`);o.push(...u);for(let e=0;e<4;e++)o.push(`C`);for(let e=0;e<7;e++)o.push(e===0?`C`:`rear`);let f=(e,t,n,r,i,a)=>{let o=[],c=n(e+r),l=n(t-i),u=c-a,d=l-a,f=t=>e+r*(t/c)**2,p=e=>t-i*(e/l)**2;for(let e=0;e<=7;e++){let t=(e===7?1:e/6*.94)*u;o.push([t,f(t)])}let m=a*1.1,h=f(u)+m,g=p(d)-m;for(let e=1;e<=4;e++){let t=e/4*Math.PI/2;o.push([u+(n(h)-u)*Math.sin(t),h-m*Math.cos(t)])}for(let e=1;e<s.length;e++){let t=G(h,g,s[e]);o.push([n(t),t])}for(let e=1;e<=4;e++){let t=e/4*Math.PI/2;o.push([d+(n(g)-d)*Math.cos(t),g+m*Math.sin(t)])}for(let e=1;e<=7;e++){let t=(e===1?.94:1-(e-1)/6)*d*(e===1?1:.94);o.push([e===7?0:t,p(t)])}return o},p=e=>t.hw(e)*.94-.055,m=e=>Math.min(p(e),t.W/2*.94-.055)-i.cab.inset*G(1,1.12,nn(r.ft,r.rt,e)),h=f(r.fb,r.rb,p,.2,.1,.075),g=f(r.ft,r.rt,m,.09,.06,.075),_=e=>{let t=tn((e-r.ft)/(r.rt-r.ft),0,1);return G(r.zF,r.zR,t*t)-.045},v=[0,.05,.28,.52,.76,.945,1].map(e=>h.map(([n,r],i)=>{let[a,o]=g[i],s=Math.sin(Math.PI*e),c=t.topZ(Math.min(n,t.hw(r)*.94),r)-.02,l=i<=7?1-i/7:i>=h.length-7-1?(i-(h.length-7-1))/7:0,u=i<=7?-1:1;return t.warp([G(n,a,e)+.028*s*(n/(t.W/2)),G(r,o,e)+u*l*.018*s,G(c,_(o),e)])})),y=!!i.cab.open,b=e.trimFinish===`black`||e.trimFinish===`carbon`;for(let e=0;e+1<v.length;e++)for(let t=0;t<o.length;t++){let r=o[t],c=e===0||e===v.length-2;if(y&&!(r===`front`||r===`A`&&t<=11))continue;let l=`glass`;r===`A`&&(l=b?`black`:a),r===`B`&&(l=i.cab.solidFrom&&s[t-7-4]>i.cab.solidFrom?a:`black`),(r===`C`||r===`solid`)&&(l=a),c&&(l=e===0?r===`solid`?a:`trim`:y?`trim`:a),(r===`front`||r===`rear`)&&(l=c?e===0||y?`black`:a:`glass`);let u=v[e][t],d=v[e][t+1],f=v[e+1][t],p=v[e+1][t+1];n.quad(l,u,d,p,f,!0),y&&n.quad(l===`glass`?`glass`:`black`,u,f,p,d,!0)}if(y)return;let x=v[v.length-1];for(let e=0;e<o.length;e++)for(let t=0;t<7;t++){let i=(e,t)=>{let n=Math.max(.05,m(tn(e[1],r.ft,r.rt))),i=e[0]*(1-t),a=(i/n)**2,o=Math.min(1,(e[1]-r.ft-.09*a)/.18,(r.rt-e[1]-.06*a)/.18);if(t===0)return e;let s=Math.sqrt(tn(o,0,1)),c=1-Math.min(1,i/n)**3;return[i,e[1],e[2]+.045*Math.max(0,c)*s]};n.quad(a,i(x[e],t/7),i(x[e+1],t/7),i(x[e+1],(t+1)/7),i(x[e],(t+1)/7),!0)}}(e,n,r),function(e,t,n){let r=t.p.box;if(!r)return;let i=t.fy(r.f0),a=t.fy(r.f1),o=t.zs((i+a)/2)-.03,s=t.W/2*.97,c=e.twoTone?`roof`:`paint`,l=(e,t)=>[[s-t,e,o],[s-t,e,r.z-.06-t],[s-.06-t,e,r.z-t],[0,e,r.z-t]],u=[l(i,.04),l(i+.05,0),l(a-.05,0),l(a,.04)];for(let e=0;e<3;e++)for(let t=0;t<3;t++)n.quad(c,u[e][t],u[e+1][t],u[e+1][t+1],u[e][t+1],!0);for(let[e,t]of[[u[0],!1],[u[3],!0]])for(let r=0;r<2;r++){let i=[0,e[r][1],e[r][2]],a=[0,e[r+1][1],e[r+1][2]];t?n.quad(c,e[r],i,a,e[r+1],!0):n.quad(c,i,e[r],e[r+1],a,!0)}}(e,n,r);let i=new ln(r,new sn(r),n);(function(e,t){let n=t.shape,r=n.hw(0)*.94,i=n.zb(0),a=n.zs(0)-i,o=e=>i+a*e,s=n.p.kind===`offroad`?.72:.77;if(e.lights===`round`){let e=Math.min(.105,a*.2),n=r-e-.07;t.patch(`front`,`trim`,t.disc(n,o(s),e*.96,e*1.2),28,2,(e,t)=>.006+.014*Math.sin(Math.PI*t),{jump:.3}),t.patch(`front`,`headlight`,t.disc(n,o(s),5e-4,e),28,4,(e,t)=>.006+.016*(1-t*t),{jump:.3})}else{let n=e.lights===`slim`?[[r*.56,o(.76)],[r*.965,o(.84)],[r*.965,o(.91)],[r*.52,o(.82)]]:e.lights===`block`?[[r*.68,o(.58)],[r*.965,o(.58)],[r*.965,o(.88)],[r*.68,o(.88)]]:[[r*.6,o(.66)],[r*.965,o(.76)],[r*.965,o(.92)],[r*.52,o(.8)]],i=n.reduce((e,t)=>e+t[0],0)/4,s=n.reduce((e,t)=>e+t[1],0)/4,c=n.map(([e,t])=>[e+Math.sign(e-i)*.012,t+Math.sign(t-s)*.012]);if(t.patch(`front`,`black`,t.quadMap(c),12,4,.003,{jump:.4}),t.patch(`front`,`headlight`,t.quadMap(n),12,4,(e,t)=>.005+.008*Math.sin(Math.PI*e)*Math.sin(Math.PI*t),{jump:.4}),e.lights===`block`)for(let e of[.3,.7])t.patch(`front`,`disc`,t.disc(G(n[0][0],n[1][0],e),s,5e-4,Math.min((n[1][0]-n[0][0])*.17,a*.1)),20,2,.015,{jump:.4})}let c=(e,n,r,i,a=.004,s=e)=>t.patch(`front`,i,t.quadMap([[0,o(n)],[e,o(n)],[s,o(r)],[0,o(r)]]),10,4,a,{jump:.4}),l=(e,t,n,r,i,a=e)=>{for(let o=0;o<r;o++){let s=G(t,n,(o+.5)/r),l=G(e,a,(o+.5)/r)-.01;c(l,s-.011,s+.011,i,.01)}},u=e.lights===`round`?r-.36:e.lights===`block`?r*.64:r*.48;if(e.grille===`bars`&&(c(u*.84,.5,.88,`trim`,.004,u*.95),c(u*.84-.015,.515,.865,`black`,.007,u*.95-.015),l(u*.82,.52,.86,5,`trim`,u*.92)),e.grille===`full`){let e=Math.max(u,.4);c(e,.5,.92,`trim`),c(e-.018,.525,.895,`black`,.007),l(e-.02,.53,.89,3,`trim`),t.patch(`front`,`trim`,t.disc(0,o(.71),5e-4,.055),24,2,.022,{mirror:!1})}if(e.grille===`wide`&&(c(r*.5,.2,.66,`black`,.004,r*.42),l(r*.49,.24,.62,5,`black`,r*.42),t.patch(`front`,`trim`,t.disc(0,o(.78),5e-4,.04),24,2,.008,{mirror:!1})),e.grille===`slots`)for(let e of[0,1,2,3]){let n=u*2/7.4,r=e*n;t.patch(`front`,`black`,t.quadMap([[r-n*.3,o(.52)],[r+n*.3,o(.52)],[r+n*.3,o(.9)],[r-n*.3,o(.9)]]),2,4,.004,{mirror:e>0})}e.grille===`none`&&t.patch(`front`,`trim`,t.disc(0,o(.8),5e-4,.045),24,2,.008,{mirror:!1}),e.grille!==`wide`&&(c(r*.52,.08,.3,`black`,.004,r*.48),l(r*.5,.1,.28,2,`black`)),t.patch(`front`,`black`,t.quadMap([[r*.66,o(.12)],[r*.93,o(.14)],[r*.93,o(.4)],[r*.74,o(.34)]]),6,3,.004,{jump:.4}),t.patch(`front`,`signal`,t.quadMap([[r*.78,o(.43)],[r*.95,o(.45)],[r*.95,o(.49)],[r*.78,o(.46)]]),5,1,.005,{jump:.4}),[`pickup`,`offroad`,`van`].includes(n.p.kind)||n.p.group===`Classic`?t.patch(`front`,e.trimFinish===`body`?`paint`:`trim`,(e,t)=>[e*r*.985,o(G(.3,.47,t))],16,6,(e,t)=>.012+.05*Math.sin(Math.PI*tn(t,.02,.98))**.5,{jump:.4,straight:!0}):t.patch(`front`,e.trimFinish===`body`?`paint`:`black`,(e,t)=>[e*r*.96,o(G(.015,.07,t))],16,3,(e,t)=>.005+.045*(1-t),{jump:.4,straight:!0})})(e,i),function(e,t){let n=t.shape,r=n.L,i=n.hw(r)*.94,a=n.zb(r),o=n.zs(r)-a,s=e=>a+o*e,c=(e,n=`taillight`)=>{let r=e.reduce((e,t)=>e+t[0],0)/4,i=e.reduce((e,t)=>e+t[1],0)/4;t.patch(`rear`,`black`,t.quadMap(e.map(([e,t])=>[Math.max(0,e+Math.sign(e-r)*.01),t+Math.sign(t-i)*.01])),10,4,.003,{jump:.4}),t.patch(`rear`,n,t.quadMap(e),10,4,(e,t)=>.005+.008*Math.sin(Math.PI*e)*Math.sin(Math.PI*t),{jump:.4})},l=(e,t,n,r)=>[[e,s(n)],[t,s(n)],[t,s(r)],[e,s(r)]];switch(e.tail){case`bar`:c(l(0,i*.965,.8,.87));break;case`slim`:c([[i*.52,s(.76)],[i*.965,s(.72)],[i*.965,s(.88)],[i*.48,s(.84)]]);break;case`block`:c(l(i*.58,i*.7,.62,.86)),c(l(i*.73,i*.95,.62,.86));break;case`vertical`:c(l(i*.83,i*.965,.5,.93));break;default:{let e=Math.min(.065,o*.15);for(let n of[i-e-.05,i-e*3.5-.05])t.patch(`rear`,`trim`,t.disc(n,s(.75),e*.95,e*1.18),24,2,.008,{jump:.4}),t.patch(`rear`,`taillight`,t.disc(n,s(.75),5e-4,e),24,3,(e,t)=>.007+.012*(1-t*t),{jump:.4})}}t.patch(`rear`,`black`,t.quadMap([[0,s(.02)],[i*.8,s(.02)],[i*.72,s(.25)],[0,s(.25)]]),12,3,.004,{jump:.4}),t.patch(`rear`,`black`,t.quadMap([[0,s(.38)],[.3,s(.38)],[.3,s(.62)],[0,s(.62)]]),4,2,.003),t.patch(`rear`,`plate`,t.quadMap([[0,s(.5)-.055],[.26,s(.5)-.055],[.26,s(.5)+.055],[0,s(.5)+.055]]),4,1,.008)}(e,i),function(e,t,n){let r=t.shape,{cab:i,yF:a,yR:o,archR:s,p:c}=r,l=e=>r.zs(e)-.012,u=r.sill+.085,d=Math.max(a+s+.06,i.fb+.16),f=o-s-.04,p=[],m=c.cab.pillars,h=i.rb-.05;if(c.id===`bus`)p.push([.5,Math.min(1.45,a-s-.05)],[a+s+1.1,a+s+2.4]);else if(c.doors===4&&m.length){let e=c.bed?G(d,h,.5):(e=>G(i.fb+.33,i.rb-.23,e))(m[0]);p.push([d,e]),c.id===`limo`?p.push([f-1,f-.02]):p.push([e+.008,c.bed?h-.01:Math.max(e+.7,Math.min(f+.28,i.rb-.1))])}else p.push([d,Math.min(c.kind===`van`?d+1:f,d+1.35,c.cab.open?r.tub.y1:h)]);if(c.kind===`van`&&c.doors===2&&!c.box&&!c.bed&&c.id!==`bus`&&p[0][1]+1.05<f&&p.push([p[0][1]+.02,p[0][1]+1.05]),e.stripes===`doors`)for(let[e,n]of p)t.patch(`side`,`accent`,(t,i)=>{let a=G(e+.006,n-.006,t);return[a,G(Math.abs(a-o)<s+.06?r.archZ+s+.07:u,l(a)-.01,i)]},24,20,.0025);if(e.stripes===`checker`){let e=a+s+.06,n=Math.floor((r.L-e-.3)/.085);for(let r=0;r<n;r++)for(let n of[0,1])(r+n)%2&&t.patch(`side`,`accent`,(t,i)=>{let a=e+(r+t)*.085;return[a,l(a)-.24+(n+i)*.085]},1,1,.003)}for(let[n,i]of p){let a=i>o-s&&n<o-s,c=a?[o-s-.05,u]:[i,u],d=a?[c,[o-s-.04,r.archZ+.02],[i-.02,Math.min(l(i)-.08,r.archZ+s+.04)]]:[c];if(t.seam(`side`,[[n,l(n)],[n+.01,u],...d,[i,l(i)]]),i-n<.3)continue;let f=i-.2,p=l(f)-.1;t.patch(`side`,e.trimFinish===`body`?`paint`:`trim`,t.quadMap([[f-.1,p],[f+.09,p],[f+.09,p+.022],[f-.1,p+.022]]),6,4,(e,t)=>.004+.028*Math.sin(Math.PI*e)**.4*Math.sin(Math.PI*t)**.5)}if(e.skirts&&t.patch(`side`,e.trimFinish===`body`?`paint`:`black`,t.quadMap([[a+s+.02,r.sill+.005],[f+.02,r.sill+.005],[f+.02,r.sill+.08],[a+s+.02,r.sill+.08]]),20,4,(e,t)=>.004+.05*(1-t)**.7),e.flares)for(let n of[a,o])t.patch(`side`,e.trimFinish===`body`?`paint`:`black`,(e,t)=>{let i=Math.PI*G(0,1,e),a=s+G(.006,.085,t);return[n-Math.cos(i)*a,r.archZ+Math.sin(i)*a]},30,4,(e,t)=>.006+.032*Math.sin(Math.PI*tn(t,.02,.98))**.5,{jump:.3,straight:!0});if(e.stripes===`side`&&t.patch(`side`,`accent`,(e,t)=>{let n=G(.3,r.L-.25,e);return[n,l(n)-G(.2,.13,t)]},70,2,.003),e.stripes===`rocker`)for(let[e,n]of[[.09,.15],[.17,.185]])t.patch(`side`,`accent`,(t,i)=>[G(a+s+.03,f+.01,t),r.sill+G(e,n,i)],40,1,.003);t.seam(`side`,Array.from({length:13},(e,t)=>[o+.16+.062*Math.cos(t/12*Math.PI*2),l(o)-.13+.062*Math.sin(t/12*Math.PI*2)]),.005);let g=i.fb+.42,_=r.zs(g)+.1,v=r.hw(g)*.94+.07,y=r.H>1.6?1.3:1,b=[v+.02,g,_],x=[];for(let e=0;e<=6;e++){let t=e/6,n=Math.sqrt(1-(1-t*.999)**2.4);x.push(Array.from({length:16},(e,r)=>{let i=r/16*Math.PI*2;return[b[0]+Math.cos(i)*.1*y*n,b[1]-.07+.1*t,b[2]+Math.sin(i)*.062*y*n]}))}for(let t=0;t<6;t++)for(let r=0;r<16;r++){let i=(r+1)%16;n.quad(e.twoTone?`roof`:`paint`,x[t][r],x[t][i],x[t+1][i],x[t+1][r],!0)}for(let e=1;e<15;e++)n.tri(`disc`,x[6][0],x[6][e+1],x[6][e],!0),n.tri(`black`,x[0][0],x[0][e],x[0][e+1],!0);let S=x[6];for(let e=1;e<15;e++)n.tri(`disc`,S[0],S[e],S[e+1],!0);n.tube(`black`,[[v-.03,g-.01,_-.03],[v-.17,g+.02,_-.11]],.016,8,!0)}(e,i,r),function(e,t,n){let r=t.shape,{cab:i,L:a,p:o}=r,s=i.fb-.02,c=e=>r.hw(e)*.94-.1,l=Math.min(.3,s*.3);s>.7&&t.seam(`top`,[[.001,l],[c(l)*.55,l+.02],[c(l)-.04,l+.11],[c(s*.6),s*.6],[c(s)-.02,s+.14]]),!o.bed&&!o.box&&a-i.rb>.28&&t.seam(`top`,[[c(i.rb)-.03,i.rb-.1],[c(a-.25)-.03,a-.2]]);let u=(e,n,r)=>t.patch(`top`,`accent`,(t,r)=>[G(e,n,r),G(.02,a-.02,t)],120,2,.003,{mirror:r,skipGlass:!0,jump:.1});e.stripes===`dual`&&u(.06,.25,!0),e.stripes===`single`&&u(-.24,.24,!1),e.stripes===`offset`&&(u(.18,.42,!1),u(.45,.475,!1));for(let n of[`front`,`rear`]){let i=n===`front`?0:a,o=r.zs(i)-.02,s=r.zt(i)+.02,c=(e,r,i)=>t.patch(n,`accent`,(t,n)=>[G(e,r,t),G(o-.06,s,n)],3,6,.0025,{mirror:i,jump:.3});e.stripes===`dual`?c(.06,.25,!0):e.stripes===`single`?c(-.24,.24,!1):e.stripes===`offset`&&c(.18,.42,!1)}let d=s>.75;e.stripes===`hood`&&d&&t.patch(`top`,`accent`,(e,t)=>{let n=G(l+.02,s+.16,t);return[e*(c(n)-.03-.1*(1-nn(0,.25,t))),n]},14,24,.0012,{skipGlass:!0});let f=s*.62,p=Math.min(.62,s*.5),m=e.stripes===`single`||e.stripes===`dual`?`accent`:`paint`;if(e.hood===`scoop`&&d){let e=f-p/2;t.patch(`top`,m===`accent`?`paint`:m,(t,n)=>[t*.25,e+n*p],8,12,(e,t)=>.002+.085*(1-e**6)*(1-t)**.8);for(let r=0;r<8;r++){let i=e=>e/8*.25,a=t.hit(`top`,i(r),e),o=t.hit(`top`,i(r+1),e);if(a&&o){let t=e=>.002+.085*(1-(e/8)**6);n.quad(`black`,[o.p[0],e,o.p[2]],[a.p[0],e,a.p[2]],[a.p[0],e,a.p[2]+t(r)],[o.p[0],e,o.p[2]+t(r+1)],!0)}}}if(e.hood===`bulge`&&d&&t.patch(`top`,`paint`,(e,t)=>[e*.34,G(l+.08,s+.05,t)],10,14,(e,t)=>.001+.045*(1-nn(.5,1,e))*nn(0,.3,t)),e.hood===`vents`&&d)for(let e=0;e<4;e++){let n=f-.05+e*.065;t.patch(`top`,`black`,t.quadMap([[.3,n],[.5,n+.03],[.5,n+.065],[.3,n+.035]]),5,2,(e,t)=>.003+.008*t)}let h=e.trimFinish===`carbon`||e.trimFinish===`black`?`black`:`paint`,g=r.hw(a-.1)*.94,_=!o.cab.open&&a-i.rt<.75,v=o.box||o.bed&&e.spoiler!==`wing`?`none`:e.spoiler===`roof`&&!_?`duck`:(e.spoiler===`duck`||e.spoiler===`lip`)&&_?`roof`:e.spoiler;if(v===`lip`||v===`duck`){let e=v===`lip`?.03:.085,r=v===`lip`?.12:.24;t.patch(`top`,`paint`,(e,t)=>[e*(g-.05),a-.09-o.sweepR*e**2.4*.9-r*(1-t)],14,8,(t,n)=>.002+e*n**1.6*(1-t**8),{jump:.3,straight:!0});for(let r=0;r<14;r++){let i=(n,r)=>{let i=n/14,s=a-.09-o.sweepR*i**2.4*.9,c=t.hit(`top`,i*(g-.05),s);return c&&[c.p[0],s,c.p[2]+(r?.002+e*(1-i**8):-.01)]},s=i(r,!1),c=i(r+1,!1),l=i(r+1,!0),u=i(r,!0);s&&c&&l&&u&&n.quad(`black`,c,s,u,l,!0)}}if(v===`roof`){let t=i.rt,r=i.zR-.005,a=g-o.cab.inset-.12;n.box(h===`black`&&e.twoTone?`roof`:h,[0,t+.035,r-.03],[a*2,.23,.03],{rotX:-.08,taper:.97})}if(v===`wing`){let e=o.bed?a-.25:a-.14,t=_?i.zR:r.zt(e),s=_?i.rt-.02:e,c=t+(_?.14:.27),l=r.W*(_?.68:.86),u=[[-.13,0],[-.1,.016],[-.02,.022],[.13,.045],[.14,.04],[.02,.004],[-.1,-.01]];for(let e=0;e<u.length;e++){let t=u[e],r=u[(e+1)%u.length];n.quad(h,[-l/2,s+t[0],c+t[1]],[l/2,s+t[0],c+t[1]],[l/2,s+r[0],c+r[1]],[-l/2,s+r[0],c+r[1]])}n.box(h===`black`?`accent`:`black`,[l/2,s+.01,c+.005],[.012,.32,.13],{mirror:!0}),n.box(`black`,[l*.3,s,(t+c)/2-.02],[.016,.13,c-t+.05],{mirror:!0,taper:.7})}if(e.rack&&!o.cab.open){let e=i.ft+.22,t=i.rt-.16,a=r.hw((e+t)/2)*.94-.055-o.cab.inset-.07,s=e=>G(i.zF,i.zR,e*e)+.045,c=(e+t)/2;n.tube(`trim`,[[a,e,s(0)-.05],[a,e+.07,s(.05)],[a,c,s(.5)],[a,t-.07,s(.95)],[a,t,s(1)-.05]],.014,8,!0);for(let r of t-e>.6?[.2,.8]:[.5])n.tube(`black`,[[-a,G(e,t,r),s(r)+.008],[a,G(e,t,r),s(r)+.008]],.013,8)}if(e.lightbar&&!o.cab.open){let e=i.ft+.13,t=i.zF+.035;n.box(`black`,[0,e+.02,t],[1.04,.05,.062]);for(let r=0;r<6;r++)n.box(`headlight`,[-.425+r*.17,e-.008,t],[.14,.012,.042]);n.box(`black`,[.44,e+.02,t-.035],[.03,.03,.05],{mirror:!0})}}(e,i,r),function(e,t,n){let r=t.shape,{L:i,p:a}=r;if(a.cage){let{cab:e,tub:t}=r,o=e=>r.hw(e)*.94-.1,s=e.zF+.08,c=e.rt-.05,l=e=>o(e)-a.cab.inset*.8,u=e=>r.zs(e)-.05,d=.026;n.tube(`black`,[[o(t.y0),t.y0,u(t.y0)],[l(e.ft),e.ft+.1,s],[l(c),c,s],[o(c),c+.06,u(c)]],d,8,!0),n.tube(`black`,[[l(c),c,s],[o(e.rb+.1)-.02,Math.min(e.rb+.28,i-.15),u(e.rb)]],d*.85,8,!0);for(let t of[e.ft+.1,c])n.tube(`black`,[[-l(t),t,s],[l(t),t,s]],d,8);n.tube(`black`,[[-l(c),c,s],[o(c),c+.06,u(c)]],d*.75,8)}if(e.bullbar){let e=e=>G(r.zb(0),r.zs(0),e),t=Math.min(0,r.warp([0,0,r.zb(0)])[1])-.085;n.tube(`black`,[[-.42,t+.1,e(.2)],[-.42,t,e(.34)],[-.378,t,e(.98)],[.378,t,e(.98)],[.42,t,e(.34)],[.42,t+.1,e(.2)]],.026,10);for(let r of[.45,.7])n.tube(`black`,[[-.4074,t,e(r)],[.4074,t,e(r)]],.018,8)}if(e.spare&&!a.bed&&!a.box&&i-r.cab.rb<.5){let t=di(e,[0,0,0],r.R*.96,r.tw*.85,1,.6),a=G(r.sill,r.zs(i),.86),o=i+r.tw*.45;for(let e of[t.tire,t.rim])for(let[t,r]of e.tris)for(let e=0;e<r.length;e+=9){let i=t=>[-r[e+t+1],o+r[e+t],a+r[e+t+2]];n.tri(t,i(0),i(3),i(6))}n.box(`black`,[0,i+.02,a],[.2,.1,.2])}if(!e.engine.startsWith(`ev`)){let t=r.zb(i)+.05,a=r.hw(i)*.94,o=e.exhaust===`quad`?[a*.55,a*.55+.1]:e.exhaust===`center`?[.055]:e.exhaust===`single`?[-a*.55]:[a*.58];for(let a of o){let o=r.warp([a,i,t])[1]+.025,s=e.exhaust!==`single`,c=(e,n)=>Array.from({length:18},(r,i)=>{let o=i/18*Math.PI*2;return[a+Math.cos(o)*n,e,t+Math.sin(o)*n]}),l=[c(o-.16,.045),c(o,.045),c(o+.003,.04),c(o-.07,.037)];for(let e=0;e<3;e++)for(let t=0;t<18;t++){let r=(t+1)%18;n.quad(e===2?`black`:`exhaust`,l[e][r],l[e][t],l[e+1][t],l[e+1][r],s)}for(let e=1;e+1<18;e++)n.tri(`black`,l[3][0],l[3][e+1],l[3][e],s)}}}(e,i,r),function(e,t){let n=t.shape,r=n.p.box;if(!r)return;let i=n.fy(r.f0),a=n.fy(r.f1),o=n.zs((i+a)/2),s=(o+r.z)/2,c=n.W/2*.97;if(t.seam(`rear`,[[.002,o+.08],[.002,r.z-.12]],.01),t.seam(`rear`,[[.002,o+.08],[c-.12,o+.08],[c-.12,r.z-.12],[.002,r.z-.12]],.01),r.windows)for(let[e,n]of[[.16,.42],[.66,.9]]){let r=t=>[[G(i,a,e)-t,s-.1-t],[G(i,a,n)+t,s-.1-t],[G(i,a,n)+t,s+.42+t],[G(i,a,e)-t,s+.42+t]];t.patch(`side`,`black`,t.quadMap(r(.03)),4,3,.004),t.patch(`side`,`glass`,t.quadMap(r(0)),4,3,.009)}if(r.windows&&t.seam(`side`,[[G(i,a,.46),o+.03],[G(i,a,.46),r.z-.22],[G(i,a,.6),r.z-.22],[G(i,a,.6),o+.03]],.01),(e.stripes===`side`||e.stripes===`checker`)&&t.patch(`side`,`accent`,(e,t)=>[G(i+.06,a-.06,e),o+G(.12,.24,t)],20,1,.003),e.topper===`rescue`&&!r.windows&&!e.twoTone){let e=(i+a)/2;t.patch(`side`,`accent`,(t,n)=>[e+G(-.42,.42,t),s+.1+G(-.14,.14,n)],4,1,.004),t.patch(`side`,`accent`,(t,n)=>[e+G(-.14,.14,t),s+.1+G(-.42,.42,n)],1,4,.0045)}}(e,i),function(e,t,n){let{cab:r,p:i}=t;if(i.cab.open&&!i.cage)return;let a=i.cage?r.ft+.05:G(r.ft,r.rt,i.rows>2?.12:.4),o=r.zF+(i.cage?.11:.008),s=Math.min(.56,t.hw(a)*.94-.055-i.cab.inset);if(e.topper===`police`||e.topper===`rescue`){n.box(`black`,[0,a,o+.012],[s*2,.24,.026]);for(let[t,r]of[[1,e.topper===`police`?`beacon`:`taillight`],[-1,`taillight`]])n.box(r,[t*s*.56,a,o+.06],[s*.84,.2,.07],{taper:.9});n.box(`headlight`,[0,a,o+.055],[s*.24,.19,.06],{taper:.9})}if(e.topper===`taxi`&&(n.box(`black`,[0,a,o+.012],[.46,.17,.024]),n.box(`headlight`,[0,a,o+.085],[.42,.13,.125],{taper:.9}),n.box(`black`,[0,a,o+.08],[.27,.145,.045])),e.topper===`board`){let e=G(r.ft,r.rt,.5),t=Math.max(r.zF,r.zR)+.1,i=e=>.27*Math.sin(Math.PI*tn(e,.001,.999))**.55,a=(n,r)=>[.2+i(n)*r,e+(n-.5)*2.1,t+.1*(1-n)**4];for(let e=0;e<20;e++)for(let[t,r]of[[-1,-.12],[-.12,.12],[.12,1]]){let i=[a(e/20,t),a(e/20,r),a((e+1)/20,r),a((e+1)/20,t)],o=e=>[e[0],e[1],e[2]+.045],s=Math.abs(t)<.2&&r<.2?`accent`:`plate`;n.quad(s,o(i[0]),o(i[1]),o(i[2]),o(i[3])),n.quad(`plate`,i[3],i[2],i[1],i[0]),t===-1&&n.quad(`plate`,i[3],i[0],o(i[0]),o(i[3])),r===1&&n.quad(`plate`,i[1],i[2],o(i[2]),o(i[1]))}for(let r of[-.45,.45])n.box(`black`,[.2,e+r,t-.045],[.5,.04,.09])}}(e,n,r),function(e,t){let{tub:n,cab:r,p:i}=e,a=e.hw(n.y0)*.94-n.wall-.02,o=Math.min(e.zs(n.y0),e.zs(n.y1));t.box(`interior`,[0,n.y0+.16,(n.z+o)/2+.03],[a*2,.34,o-n.z-.02],{taper:.94}),t.box(`black`,[a*.45,n.y0+.24,o+.03],[.34,.14,.07],{taper:.8});let s=tn(a*.5,.28,.42),c=Math.min(n.z+.17,o-.42),l=n.y1-n.y0;(i.rows===2&&l>1.75?[.95,l-.34]:i.rows>2?Array.from({length:i.rows},(e,t)=>G(.95,l-.34,t/(i.rows-1))):[Math.min(.95,l-.25)]).forEach((e,a)=>{let l=n.y0+e,u=Math.min((i.cab.open?o+.3:(e=>e<r.rt?r.zR:G(r.zR,o,tn((e-r.rt)/(r.rb-r.rt),0,1)))(l+.25))-.2,c+.62),d=(e,n,r)=>{t.box(`seat`,[e,l-.22,c],[n,.5,.15],{mirror:r,taper:.92,rotX:-.08}),t.box(`seat`,[e,l+.08,(c+u)/2],[n,.13,u-c],{mirror:r,taper:.85,rotX:-.2}),t.box(`seat`,[e,l+.15,u+.05],[.24,.08,.14],{mirror:r,taper:.8,rotX:-.12}),i.kind!==`van`&&t.box(`accent`,[e,l+.008,(c+u)/2+.01],[.05,.13,(u-c)*.9],{mirror:r,rotX:-.2})};a===0?d(s,.46,!0):d(s,.52,!0)}),t.box(`interior`,[0,n.y0+.7,n.z+.12],[.2,.9,.24],{taper:.9});let u=[s,n.y0+.46,o-.02],d=[];for(let e=0;e<=24;e++){let t=e/24*Math.PI*2;d.push([u[0]+Math.cos(t)*.17,u[1]+Math.sin(t)*.17*.36,u[2]+Math.sin(t)*.17*.93])}t.tube(`black`,d,.015,8),t.tube(`black`,[[u[0]-.16,u[1],u[2]],[u[0]+.16,u[1],u[2]]],.014,6),t.tube(`black`,[u,[u[0],u[1]-.25,u[2]-.08]],.028,8)}(n,r);for(let e of r.tris.values())for(let t=0;t<e.length;t+=3){let r=n.place([e[t],e[t+1],e[t+2]]);e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2]}(function(e,t,n){let r=xe(e);if(!r.stuff.length)return;let i=e=>r.stuff.includes(e),a=new an,o=new sn(n),{cab:s,L:c}=t,l=r.stuffSize,u=(e,n)=>{let r=t.place(n),i=e===`top`?o.cast(e,r[0],r[1]):e===`side`?o.cast(e,r[1],r[2]):o.cast(e,r[0],r[2]);return i?i.p:r},d=e=>t.hw(e)*.94,f=[`prop`,`hat`,`duck`,`fin`].filter(i),p=!!t.p.cab.open;if(f.forEach((e,n)=>{let r=f.length===1?.5:(n+.5)/f.length,i=p?Math.min(s.rb+.2,c-.15):G(s.ft+.05,s.rt-.05,r),o=u(`top`,[p&&f.length>1?G(-.85,.85,r)*d(i):0,i,t.H]),m=l*(f.length>2?.7:1),h=(e,t,n)=>[o[0]+e*m,o[1]+t*m,o[2]+n*m],g=(e,t,n)=>[e*m,t*m,n*m];if(e===`duck`){Sr(a,`fun_yellow`,h(0,.02,.2),g(.27,.36,.23)),Sr(a,`fun_yellow`,h(0,-.2,.54),g(.19,.19,.18)),Cr(a,`fun_yellow`,[h(0,.22,.26),h(0,.42,.4),h(0,.48,.5)],[.17*m,.09*m,.01*m]),Sr(a,`fun_orange`,h(0,-.4,.5),g(.1,.12,.035));for(let e of[-1,1])Sr(a,`fun_black`,h(e*.09,-.35,.61),g(.03,.03,.035),0,10),Sr(a,`fun_yellow`,h(e*.26,.05,.24),g(.06,.2,.12),.35)}if(e===`hat`&&(Cr(a,`fun_black`,[h(0,0,-.05),h(0,0,.035)],[.4*m,.4*m],28),Cr(a,e=>e===0?`fun_red`:`fun_black`,[h(0,0,.03),h(0,0,.13),h(0,0,.5)],[.245*m,.25*m,.28*m],28)),e===`prop`){let e=[`fun_red`,`fun_yellow`,`fun_blue`,`fun_green`];for(let t=0;t<16;t++)for(let n=0;n<6;n++){let r=(e,t)=>{let n=e/16*Math.PI*2,r=t/6*(Math.PI/2);return h(Math.sin(r)*Math.cos(n)*.28,Math.sin(r)*Math.sin(n)*.28,Math.cos(r)*.22-.02)};a.quad(e[Math.floor(t/4)],r(t,n),r(t,n+1),r(t+1,n+1),r(t+1,n))}Cr(a,`fun_black`,[h(0,0,.18),h(0,0,.36)],[.018*m,.018*m],8),Sr(a,`fun_red`,h(.19,.05,.36),g(.19,.055,.016),.3),Sr(a,`fun_blue`,h(-.19,-.05,.36),g(.19,.055,.016),-.3),Sr(a,`fun_yellow`,h(0,0,.37),g(.035,.035,.035),0,10)}e===`fin`&&function(e,t,n,r,i,a){let o=(e,t)=>[n+t*r/2,e[0],e[1]];for(let s=0;s<i.length;s++){let c=i[s],l=i[(s+1)%i.length];e.tri(t,[n+r,...a],o(c,1),o(l,1)),e.tri(t,[n-r,...a],o(l,-1),o(c,-1)),e.quad(t,o(c,1),o(c,-1),o(l,-1),o(l,1))}}(a,`fun_grey`,o[0],.05*m,[[-.38,-.06],[-.2,.2],[.02,.42],[.22,.52],[.17,.34],[.18,.16],[.26,-.06]].map(([e,t])=>[o[1]+e*m,o[2]+t*m]),[o[1]+.02*m,o[2]+.12*m])}),i(`eyes`))for(let e of[-1,1]){let n=s.fb-.02,r=u(`top`,[e*d(n)*.42,n,t.zt(n)]),i=.2*l,o=[r[0],r[1],r[2]+i*.75];Sr(a,`fun_white`,o,[i,i,i],0,24);let c=en([-e*.28,-1,e*.22]);Sr(a,`fun_black`,Ct(o,c,i*.66),[i*.46,i*.42,i*.46]),Sr(a,`fun_white`,Ct(Ct(o,c,i*1.04),[.3,0,.5],i*.3),[i*.1,i*.06,i*.1],0,8)}if(i(`ears`))for(let e of[-1,1]){let n=p?s.ft:G(s.ft,s.rt,.12),r=u(`top`,[e*.3,n,t.H]),i=.36*l,o=[r[0]+e*.05*l,r[1]+.06*l,r[2]+i*.85];Sr(a,`fun_white`,o,[.12*l,.055*l,i],.2),Sr(a,`fun_pink`,[o[0],o[1]-.032*l,o[2]],[.07*l,.04*l,i*.8],.2)}if(i(`horn`)){let e=Math.min(s.fb*.45,.6),n=u(`top`,[0,e,t.zt(e)]),r=en([0,-.62,.78]),i=.75*l;Cr(a,`fun_gold`,wr(18,e=>Ct([n[0],n[1],n[2]-.04],r,i*e)),Array.from({length:19},(e,t)=>l*.085*(1-t/18)*(t%3==0?.82:1)+.003))}let m=(e,n)=>u(`front`,[e,0,G(t.zb(0),t.zs(0),n)]);if(i(`stache`)){let e=m(0,.58),t=e[1]-.05*l,n=.62*l;for(let r of[-1,1])Cr(a,`fun_brown`,wr(14,i=>[e[0]+r*n*(i*.95+.015),t+.05*i,e[2]+l*(-.1*Math.sin(i*Math.PI*.9)+.2*i**3)]),Array.from({length:15},(e,t)=>l*(.012+.085*Math.sin(Math.PI*Math.min(1,.22+t/14*.8))**1.2)))}if(i(`teeth`)){let e=d(0)*.74;for(let[n,r]of[[.56,-1],[.1,1]])for(let i=0;i<(r<0?7:6);i++){let o=m(G(-e,e,(i+(r<0?.5:1))/7),n),s=(t.zs(0)-t.zb(0))*.22*Math.min(1.5,l),c=e/7*.97,u=o[1],d=[o[0]-c,u-.03,o[2]],f=[o[0]+c,u-.03,o[2]],p=[o[0],u-.09,o[2]],h=[o[0],u+.05,o[2]],g=[o[0],u-.05,o[2]+r*s];for(let[e,t]of[[d,p],[p,f],[f,h],[h,d]])r<0?a.tri(`fun_white`,e,g,t):a.tri(`fun_white`,e,t,g);r<0?a.quad(`fun_white`,d,p,f,h):a.quad(`fun_white`,h,f,p,d)}}let h=e=>u(`rear`,[0,c,G(t.zb(c),t.zs(c),e)]);if(i(`pigtail`)){let e=h(.8);Cr(a,`fun_pink`,wr(46,t=>[e[0]+Math.sin(t*15)*.11*l*Math.min(1,t*4),e[1]-.03+t*.42*l,e[2]+(.1*t+(1-Math.cos(t*15))*.1*Math.min(1,t*4))*l]),Array.from({length:47},(e,t)=>l*.04*(1.1-t/46)),10)}if(i(`key`)){let e=h(.62),t=e[1]+.34*l;Cr(a,`fun_gold`,[[e[0],e[1]-.05,e[2]],[e[0],t,e[2]]],[.04*l,.04*l]);for(let n of[-1,1])a.tube(`fun_gold`,wr(24,r=>[e[0]+n*l*(.18-.16*Math.cos(r*Math.PI*2)),t+.02*l,e[2]+Math.sin(r*Math.PI*2)*.13*l]),.036*l,10)}let g=(e,n,r)=>{let i=G(t.sill,t.zs(e),r),a=t.place([n*t.hw(e),e,i]),o=u(`side`,[t.hw(e),e,i]),s=t.place([0,e,i])[0];return[n>0?o[0]:2*s-o[0],a[1],a[2]]};if(i(`rockets`))for(let e of[1,-1]){let t=g(G(s.fb,s.rb,.55),e,.9),n=.13*l,r=.55*l,i=t[0]+e*n*1.15,o=t[2]+.02,c=e=>[i,t[1]+e,o];Cr(a,e=>e<4||e===5?`fun_red`:`fun_white`,[c(-r-.3*l),c(-r-.2*l),c(-r-.1*l),c(-r-.03*l),c(-r),c(r*.5),c(r*.65),c(r)],[.004,n*.5,n*.8,n*.96,n,n,n,n*.95],20),Cr(a,`fun_grey`,[c(r),c(r+.1*l)],[n*.55,n*.9],20),Cr(a,`fun_flame`,wr(8,e=>c(r+.08*l+e*.5*l)),Array.from({length:9},(e,t)=>n*.75*(1-(t/8)**1.5)+.004),14),a.box(`black`,[i-e*n*1.1,t[1],o],[n*1.1,r,.05])}if(i(`wings`))for(let e of[1,-1]){let t=g(G(s.fb,s.rb,.72),e,.97);for(let n=0;n<6;n++){let r=G(.12,1.15,n/5),i=(.95-Math.abs(n-3)*.1)*l,o=[t[0]+e*Math.cos(r)*i,t[1]+.34*l*(1-n/6),t[2]+Math.sin(r)*i];Cr(a,`fun_white`,wr(8,e=>{let n=Ct(t,St(o,t),e);return[n[0],n[1],n[2]+.12*l*Math.sin(e*Math.PI)]}),[.03,.07,.09,.1,.1,.095,.08,.055,.008].map(e=>e*l),8)}}for(let[e,t]of a.tris){let r=n.tris.get(e);if(r)for(let e of t)r.push(e);else n.tris.set(e,t)}})(e,n,r);let a=(e,t)=>{let r=n.axles[e];return[r.x+t*r.track/2,r.y,r.R]},o={FL:a(`F`,1),FR:a(`F`,-1),RL:a(`R`,1),RR:a(`R`,-1)},s=[{id:`body`,meshes:r.build()}];for(let r of[`FL`,`FR`,`RL`,`RR`]){let i=gi(e,n.R,n.tw,r[1]===`L`?1:-1,t);for(let e of[`tire`,`rim`,`brake`])s.push({id:`${e}_${r}`,meshes:i[e].map(e=>_i(e,o[r],n.axles[r[0]]))})}if(!e.hitch)return{shape:n,parts:s,wheels:o};let c=function(e){let t=new an,{ball:n,frame:[r,i,a]}=un(e),o=at-.055,s=a-.005,c=i+.06;t.box(`black`,[r,i-.14,s],[.075,.42,.07]),t.box(`black`,[r,i-.3,s],[.8,.07,.06]);let l=Math.max(s,o)+.045,u=Math.min(s,o)-.045;if(t.box(`black`,[r,c,(l+u)/2],[.07,.05,l-u]),l-u>.6)for(let e of[-1,1])t.tube(`black`,[[r+e*.35,i-.3,s],[r,c,o]],.026,8);t.box(`black`,[r,(c+n[1])/2+.02,o],[.06,n[1]-c+.06,.03]),t.tube(`exhaust`,[[r,n[1],o],[r,n[1],at-.01]],.012,10);let d=e=>{let t=-Math.PI/2+e/8*Math.PI;return Array.from({length:16},(e,i)=>{let a=i/16*Math.PI*2,o=.027*Math.cos(t);return[r+Math.cos(a)*o,n[1]+Math.sin(a)*o,at+.027*Math.sin(t)]})};for(let e=0;e<8;e++){let n=d(e),r=d(e+1);for(let e=0;e<16;e++){let i=(e+1)%16;t.quad(`exhaust`,n[e],n[i],r[i],r[e])}}return{soup:t,ball:n}}(n);return s.push({id:`hitch`,meshes:c.soup.build()}),{shape:n,parts:s,wheels:o,ball:c.ball}}function yi(e){let t=[9,9,9],n=[-9,-9,-9];for(let r of e.parts)for(let e of r.meshes)for(let r=0;r<e.position.length;r++){let i=r%3,a=e.position[r];a<t[i]&&(t[i]=a),a>n[i]&&(n[i]=a)}return{lo:t,hi:n}}var bi=e=>{let{lo:t,hi:n}=yi(e);return Math.max(n[0]-t[0],n[1]-t[1],(n[2]-t[2])*1.5)},xi={load_wood:[`#9a6f43`,0,.75],load_bark:[`#553a24`,0,.95],load_hay:[`#d2ab4a`,0,.95],load_dirt:[`#5d4229`,0,1],load_card:[`#b98a56`,0,.85],load_white:[`#eceeec`,0,.35],load_steel:[`#8d949b`,.8,.4]},Si=Array.from({length:256},(e,t)=>{let n=t;for(let e=0;e<8;e++)n=n&1?0xedb88320^n>>>1:n>>>1;return n>>>0}),Ci=e=>{let t=0xffffffff;for(let n of e)t=Si[(t^n)&255]^t>>>8;return(t^0xffffffff)>>>0},wi=(e,t,n,r=255,i=16)=>Ei(i,Uint8Array.from({length:i*i*4},(i,a)=>[e,t,n,r][a%4])),Ti=e=>Ei(256,rt(e));function Ei(e,t){let n=new Uint8Array(e*(e*4+1));for(let r=0;r<e;r++)n.set(t.subarray(r*e*4,(r+1)*e*4),r*(e*4+1)+1);let r=(e,t)=>{let n=new Uint8Array(12+t.length),r=new DataView(n.buffer);return r.setUint32(0,t.length),n.set([...e].map(e=>e.charCodeAt(0)),4),n.set(t,8),r.setUint32(8+t.length,Ci(n.subarray(4,8+t.length))),n},i=new Uint8Array(13),a=new DataView(i.buffer);a.setUint32(0,e),a.setUint32(4,e),i.set([8,6,0,0,0],8);let o=[new Uint8Array([137,80,78,71,13,10,26,10]),r(`IHDR`,i),r(`IDAT`,function(e,t){t||={};var n=I();n.p(e);var r=L(e,t,t.dictionary?6:2,4);return B(r,t),R(r,r.length-4,n.d()),r}(n)),r(`IEND`,new Uint8Array)],s=new Uint8Array(o.reduce((e,t)=>e+t.length,0)),c=0;for(let e of o)s.set(e,c),c+=e.length;return s}var ea=(e,t)=>{let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=String(+e[r].toFixed(t));return n.join(` `)},ta=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),na=e=>ta(e).map(e=>+(e<=.04045?e/12.92:((e+.055)/1.055)**2.4).toFixed(4)),ra=e=>Math.round(255*(.3+e.tint*.62)),ia=e=>{let t=cr(Cn,e.finish);return{baseColor:[...ta(e.color).map(e=>+e.toFixed(4)),1],metallic:t.metallic,roughness:t.roughness,clearcoat:t.clearcoat,clearcoatRoughness:t.ccRough}},aa=7e6,oa=34*Math.PI/180,sa=class{place;nodes=[];beams=[];tris=[];at=new Map;raw=new Map;joined=new Set;constructor(e){this.place=e}node=(e,t,n,r)=>{let i={id:e,p:this.place(t,r),w:n,group:r};return this.raw.set(e,t),this.nodes.push(i),this.at.set(e,i),e};beam=(e,t,n)=>{let r=e<t?`${e}|${t}`:`${t}|${e}`;e===t||this.joined.has(r)||(this.joined.add(r),this.beams.push({a:e,b:t,c:0,strength:n.deform*4,kind:`body`,...n}))};all(e,t,n,r){for(let i of e)for(let e of t)this.beam(i,e,{k:n,deform:r})}budget(){let e=new Map,{beams:t,at:n}=this;for(let n of t)if(n.kind!==`shock`)for(let t of[n.a,n.b])e.set(t,(e.get(t)??0)+n.k);let r=t=>Math.min(1,aa*n.get(t).w/(e.get(t)??1));for(let e of t)e.kind!==`shock`&&(e.k=Math.round(e.k*Math.min(r(e.a),r(e.b))),e.c=+(e.k*6e-5).toFixed(1))}skin(e){let t=(t,n,r)=>{let[i,a,o]=[t,n,r].map(e=>this.raw.get(e)),s=a.map((e,t)=>e-i[t]),c=o.map((e,t)=>e-i[t]),l=[s[1]*c[2]-s[2]*c[1],s[2]*c[0]-s[0]*c[2],s[0]*c[1]-s[1]*c[0]],u=i.map((t,n)=>(t+a[n]+o[n])/3-e[n]);this.tris.push(l[0]*u[0]+l[1]*u[1]+l[2]*u[2]>=0?[t,n,r]:[t,r,n])};return{tri:t,quad:(e,n,r,i)=>{t(e,n,r),t(e,r,i)}}}round(){for(let e of this.nodes)e.p=e.p.map(e=>+e.toFixed(4)),e.w=+e.w.toFixed(3)}};function ca({node:e,beam:t},n){let{q:r,hub:i,sx:a,y:o,R:s,xw:c,reach:l,caster:u,up:d,m:f,K:p,turn:m}=n,h=c-.09,g=Math.min(.36,h-.2),_=h-g,v=(t,i,o,s,c,l)=>e(`${r}_${t}`,[a*i+n.x,o,s],c,l),y=v(`hl`,h,o-u,s-l,d*1.1,i),b=v(`hu`,h,o+u,s+l,+d,i),x=v(`ht`,h,o+.14,s,d*.7,i),S=v(`wi`,c-.1,o,s,d*1.1,i),C=v(`wo`,c+.1,o,s,d*1.1,i),w=[y,b,x,S,C];for(let e of w)for(let n of w)t(e,n,{k:32e5*f,deform:16e4*f,kind:`arm`});let T=[v(`a1`,_,o-.2,s-l,1,`mount`),v(`a2`,_,o+.2,s-l,1,`mount`),v(`b1`,_,o-.2,s+l,1,`mount`),v(`b2`,_,o+.2,s+l,1,`mount`),v(`ti`,_,o+.14,s,.8,`mount`),v(`st`,h-.1,o,s+l+n.strut,1,`mount`)],E=(e,n)=>t(e,n,{k:26e5*f,deform:11e4*f,strength:26e4*f,kind:`arm`});E(y,T[0]),E(y,T[1]),E(b,T[2]),E(b,T[3]),m?t(x,T[4],{k:22e5*f,deform:9e4*f,strength:22e4*f,kind:`steer`,factor:+(a*m*.14*Math.sin(oa)/g).toFixed(4)}):E(x,T[4]);for(let e of T)for(let n of T)t(e,n,{k:p,deform:9e4*f});return{hl:y,hu:b,wi:S,wo:C,mounts:T}}function la({at:e},t,n,r){let i=e.get(t.a).p,a=e.get(t.b).p,o=Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2]),s=Math.abs(i[2]-a[2])/o,c=(2*Math.PI*r)**2*n/(s*s),l=2*Math.sqrt(c*n);return t.k=Math.round(c),t.c=Math.round(l*.28),t.cRebound=Math.round(l*.55),t.pre=+(n*9.81/s/c).toFixed(4),{k:c,crit:l,cos:s}}function ua(e,t,n,r=[]){let i=[[`id`,`posX`,`posY`,`posZ`],{frictionCoef:.5},{nodeMaterial:`|NM_METAL`},{selfCollision:!1},{collision:!0}],a=``;for(let o of[...t].sort((e,t)=>e.group.localeCompare(t.group)))o.group!==a&&(a=o.group,i.push({group:`${e}_${a}`},{selfCollision:n.includes(a)}),r.length&&i.push({collision:!r.includes(a)})),i.push([o.id,...o.p,{nodeWeight:o.w,...o.fuel?{engineGroup:`fuel`}:{},...o.extra}]);return i.push({group:``},{selfCollision:!1}),i}function da(e,t,n){let r=[[`id1:`,`id2:`]],i=e=>JSON.stringify([e.k,e.c,Math.round(e.deform),Math.round(e.strength)]),a=e.filter(e=>e.kind===`body`||e.kind===`arm`).sort((e,t)=>i(e).localeCompare(i(t))),o=``;for(let e of a)i(e)!==o&&(o=i(e),r.push({beamSpring:e.k,beamDamp:e.c},{beamDeform:Math.round(e.deform),beamStrength:Math.round(e.strength)})),r.push([e.a,e.b]);let s=Math.round(7e4*t);for(let i of e.filter(e=>e.kind===`shock`))r.push([i.a,i.b,{beamType:`|BOUNDED`,beamSpring:i.k,beamDamp:i.c,beamDampRebound:i.cRebound,beamDampVelocitySplit:.25,beamDampFast:Math.round(i.c*.6),beamDampReboundFast:Math.round(i.cRebound*.6),beamDeform:Math.round(i.deform),beamStrength:Math.round(i.strength),precompressionRange:i.pre,longBoundRange:.1,shortBoundRange:n,boundZone:.04,beamLimitSpring:s,beamLimitDamp:Math.round(1200*t)}]);return r.push({beamType:`|NORMAL`},{beamSpring:0,beamDamp:0},{beamDeform:`FLT_MAX`,beamStrength:`FLT_MAX`}),r}function fa(e,t){let{m:n,axle:r}=t,i=cr(xn,e.tire),a=Math.round(Math.min(95,Math.max(22,29+(t.mass-1400)/70))),o=Math.sqrt(n),s=t=>[{hubRadius:+(e.rimSize*.0254/2*t.k-.005).toFixed(3)},{hubWidth:+(t.tw*.82).toFixed(3)}],c=e=>[{radius:+e.R.toFixed(3)},{tireWidth:+(e.tw*.96).toFixed(3)}];return{table:[[`name`,`hubGroup`,`group`,`node1:`,`node2:`,`nodeS`,`nodeArm:`,`wheelDir`],{selfCollision:!1},{collision:!0},s(r)[0],{wheelOffset:0},s(r)[1],{numRays:t.rays},{hubTreadBeamSpring:Math.round(5e5*o),hubTreadBeamDamp:6},{hubPeripheryBeamSpring:Math.round(5e5*o),hubPeripheryBeamDamp:6},{hubSideBeamSpring:Math.round(8e5*o),hubSideBeamDamp:6},{hubNodeWeight:t.hubNodeWeight},{hubNodeMaterial:`|NM_METAL`},{hubFrictionCoef:.5},{hubBeamDeform:Math.round(6e4*n),hubBeamStrength:Math.round(16e4*n)},{hasTire:!0},...c(r),{wheelSideBeamSpring:a*550,wheelSideBeamDamp:10},{wheelSideBeamSpringExpansion:281e3,wheelSideBeamDampExpansion:14},{wheelSideTransitionZone:.09,wheelSideBeamPrecompression:.98},{wheelReinfBeamSpring:15e3,wheelReinfBeamDamp:45},{wheelReinfBeamDampCutoffHz:250,wheelReinfBeamPrecompression:.98},{wheelTreadBeamSpring:5e4,wheelTreadBeamDamp:20},{wheelTreadBeamDampCutoffHz:500,wheelTreadBeamPrecompression:.98},{wheelTreadReinfBeamSpring:12e4,wheelTreadReinfBeamDamp:16},{wheelTreadReinfBeamDampCutoffHz:500,wheelTreadReinfBeamPrecompression:.98},{wheelPeripheryBeamSpring:35e3,wheelPeripheryBeamDamp:10},{wheelPeripheryBeamDampCutoffHz:500,wheelPeripheryBeamPrecompression:.98},{wheelPeripheryReinfBeamSpring:95e3,wheelPeripheryReinfBeamDamp:10},{wheelPeripheryReinfBeamDampCutoffHz:500,wheelPeripheryReinfBeamPrecompression:.98},{wheelSideBeamDeform:15e3,wheelSideBeamStrength:22e3},{wheelTreadBeamDeform:12e3,wheelTreadBeamStrength:18e3},{wheelPeripheryBeamDeform:4e4,wheelPeripheryBeamStrength:45e3},{nodeWeight:t.tireNodeWeight},{nodeMaterial:`|NM_RUBBER`},{triangleCollision:!1},{pressurePSI:a},{dragCoef:5},{frictionCoef:+(i.mu*t.grip).toFixed(3),slidingFrictionCoef:+(i.slide*t.grip).toFixed(3),stribeckExponent:1.75,treadCoef:i.tread},{noLoadCoef:1.36,loadSensitivitySlope:+(16e-5/n).toFixed(6),fullLoadCoef:.5,softnessCoef:i.soft},{enableBrakeThermals:!1},{enableABS:t.abs},{brakeSpring:Math.round(110*cr(sr,e.brakes).k)}],size:e=>[...s(e),...c(e)]}}var pa=(e,t,n)=>({hub:+(.55*Math.sqrt(t)).toFixed(3),tire:+(Math.max(.19,.19*n.tw*n.R/.0884)*(e.tire===`mud`?1.25:1)).toFixed(3)}),ma=[`FR`,`FL`,`RR`,`RL`],ha=e=>Math.max(.06,Math.min(.11,150/e)),ga=-.45,_a=6,va=e=>`cardesigner_${e.name.toLowerCase().normalize(`NFKD`).replace(/[^a-z0-9]+/g,`_`).replace(/^_+|_+$/g,``)||`car`}`;function ya(e,t){let{slug:n,files:r}=function(e,t){let n=va(e),r=`vehicles/${n}`,i=vi(e),a=yr(e),o=xt(e.body),s=i.parts.flatMap(e=>e.meshes.map(t=>({name:`${n}_${e.id}_${t.mat}`,part:e.id,mesh:t}))),c=e=>oe(JSON.stringify(e,null,1)),l=[e.paint,e.twoTone?e.roof:e.paint,e.accent].map(ia),u={fwd:`FWD`,rwd:`RWD`,awd:`AWD`}[e.drive],d=cr(yn,e.gearbox),f={Body:l[0],Roof:l[1],Accent:l[2],...Object.fromEntries(wn.map(([e,t])=>[e,ia({color:t,finish:`metallic`})]))},p={[`${r}/${n}.jbeam`]:c((o.trailer?function(e,t,n,r){let i=t.trailer,a=mr(e),o=i.axles.length*2,s=pr(e),c=xe(e),l=Math.max(.6,a/1400),u=Math.max(.25,a/o*4/1400),d=new sa(e=>i.place(e)),{nodes:f,beams:p,at:m,node:h,beam:g}=d,_=24e5*l,v=(i.tall?6e4:95e3)*l,y=_a,b=i.L-(i.def.ramp?.len??0),x=Array.from({length:y},(e,t)=>i.def.ramp?t===5?i.L-.04:G(i.T,b,t/4):G(i.T+.02,i.L-.04,t/5)),S=x.map((e,t)=>{let n=i.deck(e)-.02,r=Math.max(.1,n-.22),a=i.hw(e)*.96,o=Math.min(a,i.hb-(i.def.out?0:i.tw+.16)),c=Math.max(a,.2),l=[[`l`,1],[`c`,0],[`r`,-1]].flatMap(([i,a])=>[h(`b${i}${t}`,[a*o,e,r],1.2,`body`),h(`d${i}${t}`,[a*c,e,n],1,`body`)]);if(i.tall)for(let[n,r]of[[`l`,1],[`r`,-1]])l.push(h(`w${n}${t}`,[r*c,e,i.top(e)-.03],s?1.1:.7,`body`));return l});for(let e=0;e<y;e++)d.all(S[e],S[e],_,v),e+1<y&&d.all(S[e],S[e+1],_,v);let C=ti(i),w=4*Math.sqrt(l),T=[...S[0],...S[1]],E=[h(`tg`,[0,0,at],w*2,`tongue`)];m.get(`tg`).extra={tag:`tow_hitch`,couplerStrength:801e3,importElectrics:[`lowhighbeam`,`reverse`,`signal_L`,`signal_R`],importInputs:[`brake`,`parkingbrake`]};let D=[0,1,2].map(e=>{let t=e/3*Math.PI*2+Math.PI/2;return h(`j${e}`,[Math.cos(t)*.12,C+Math.sin(t)*.12,at],w,`jack`)});E.push(...D),d.all(E,E,24e5*l,14e4*l),d.all(E,T,18e5*l,11e4*l);let O=h(`jf`,[0,C,.01],1.2*w,`jack`);m.get(O).extra={frictionCoef:.8};for(let e of D)g(O,e,{k:12e5*l,deform:6e4*l,kind:`steer`,factor:ga});let k=pa(e,u,i),A=24*Math.max(Math.sqrt(u),u)/5,j=Math.min(.17,e.rimSize*.0254/2*.72),M=[];i.axles.forEach((e,t)=>{for(let[n,r]of[[`R`,-1],[`L`,1]]){let a=`T${n}${t+1}`,{hl:o,hu:s,wi:c,wo:f,mounts:m}=ca(d,{q:a.toLowerCase(),hub:`hub_${a}`,sx:r,x:0,y:e,R:i.R,xw:i.track/2,reach:j,caster:0,strut:.06,up:A,m:u,K:_,turn:0}),h=x.map((t,n)=>[Math.abs(t-e),n]).sort((e,t)=>e[0]-t[0]).slice(0,3).map(e=>e[1]);for(let e of m)for(let t of h)for(let n of[`bc`,`dc`,r>0?`bl`:`br`,r>0?`dl`:`dr`])g(e,`${n}${t}`,{k:15e5*u,deform:7e4*Math.max(u,l*.7)});g(o,m[5],{k:1,deform:6e4*u,strength:25e4*u,kind:`shock`}),M.push({c:a,outer:f,inner:c,arm:s,spring:p[p.length-1]})}});let N=(e,t=e=>e.w)=>f.filter(e).reduce((e,n)=>e+t(n),0),P=f.filter(e=>e.group===`body`);for(let e of f)e.group===`mount`&&(e.w*=Math.min(4.5*u,a*.12/(o*6)));let F=e=>d.raw.get(e.id)[1],ee=i.axles.reduce((e,t)=>e+t,0)/i.axles.length,I=o*2*16*(k.hub+k.tire),L=a-N(e=>e.group!==`body`)-I;for(let e of P){let t=Number(e.id.slice(2));e.w*=(x[Math.min(5,t+1)]-x[Math.max(0,t-1)])/2}let te=L/P.reduce((e,t)=>e+t.w,0);for(let e of P)e.w*=te;let R=ha(a)*a*ee-N(e=>e.group!==`body`,e=>e.w*(ee-F(e))),z=P.reduce((e,t)=>e+t.w*F(t),0)/L,B=(L*(ee-z)-R)/P.reduce((e,t)=>e+t.w*(F(t)-z)**2,0),ne=.75/Math.max(z-i.T,i.L-z),re=Math.max(-ne,Math.min(ne,B));for(let e of P)e.w*=1+re*(F(e)-z);if(c.made===`tough`)for(let e of p)e.kind===`body`&&(e.deform=1e9,e.strength=1e9);d.budget();let ie=f.filter(e=>!e.group.startsWith(`hub_`)),ae=ie.reduce((e,t)=>e+t.w,0),oe=ie.reduce((e,t)=>e+t.w*F(t),0)/ee/o;for(let t of M)la(d,t.spring,Math.min(oe,ae/o),1.9*Math.sqrt(e.stiffness));let{quad:se}=d.skin([0,(i.T+i.L)/2,i.deck(i.T)]),ce=i.roofed,le=i.tall&&(ce||i.id!==`logger`);for(let e=0;e+1<y;e++){let t=e+1;for(let n of[`l`,`r`])se(`d${n}${e}`,`d${n}${t}`,`dc${t}`,`dc${e}`),se(`b${n}${e}`,`b${n}${t}`,`d${n}${t}`,`d${n}${e}`),se(`b${n}${e}`,`b${n}${t}`,`bc${t}`,`bc${e}`),i.tall&&se(`d${n}${e}`,`d${n}${t}`,`w${n}${t}`,`w${n}${e}`);i.tall&&ce&&se(`wl${e}`,`wr${e}`,`wr${t}`,`wl${t}`)}for(let e of[0,5]){for(let t of[`l`,`r`])se(`b${t}${e}`,`d${t}${e}`,`dc${e}`,`bc${e}`);le&&se(`dl${e}`,`dr${e}`,`wr${e}`,`wl${e}`)}d.round();let ue=[[`id1:`,`id2:`]];for(let e of p)e.kind===`steer`&&ue.push([e.a,e.b,{beamSpring:e.k,beamDamp:e.c,beamDeform:Math.round(e.deform),beamStrength:Math.round(e.strength),inputSource:`feet`,factor:e.factor,inRate:.8,outRate:.8,autoCenterRate:.8}]);let{table:de}=fa(e,{mass:u*1400,m:u,rays:16,hubNodeWeight:k.hub,tireNodeWeight:k.tire,axle:{R:i.R,tw:i.tw,k:1},grip:cr(V,c.grip).k,abs:!1}),fe=Math.round(.65*9.81*(a/o)*i.R*cr(sr,e.brakes).k);for(let e of M)de.push([e.c,`${n}_wheel_${e.c}`,`${n}_tire_${e.c}`,e.outer,e.inner,9999,e.arm,e.c[1]===`R`?1:-1,{brakeTorque:fe,parkingTorque:fe}]);let pe=[[`mesh`,`[group]:`,`nonFlexMaterials`]];for(let{name:e,part:t}of r){let[r,i]=t.split(`_`);pe.push([e,r===`body`?[`${n}_body`,`${n}_tongue`]:[r===`jack`?`${n}_jack`:r===`tire`?`${n}_tire_${i}`:r===`rim`?`${n}_wheel_${i}`:`${n}_hub_${i}`]])}let me=Math.max(4.2,i.L);return{[n]:{information:{authors:`Owen's Car Designer`,name:e.name},slotType:`main`,refNodes:[[`ref:`,`back:`,`left:`,`up:`],[`bc2`,`bc3`,`bl2`,`dc2`]],cameraExternal:{distance:+(me*1.15).toFixed(2),distanceMin:+(me*.6).toFixed(2),offset:{x:0,y:0,z:.5},fov:65},cameraChase:{distance:+(me*1.15).toFixed(2),distanceMin:+(me*.6).toFixed(2),defaultRotation:{x:0,y:-12,z:0},offset:{x:0,y:0,z:.7},fov:65},controller:[[`fileName`],[`vehicleController`,{}],[`trailerFeet`,{}]],glowMap:{[`${n}_taillight`]:{simpleFunction:{lowhighbeam:.4,brake:1},off:`${n}_taillight`,on:`${n}_taillight_on`}},flexbodies:pe,nodes:ua(n,f,[],[`mount`]),beams:da(p,u,.08),hydros:ue,triangles:[[`id1:`,`id2:`,`id3:`],{group:`${n}_body`},{dragCoef:ce?14:8},...d.tris,{group:``}],pressureWheels:de}}}:function(e,t,n,r){let i=function(e,t){let n=t.shape,r=mr(e),i=r/1400,a=cr(vn,e.engine),o=new sa((e,t)=>t===`body`||t===`engine`?n.place(e):e),{nodes:s,beams:c,tris:l,at:u,node:d,beam:f}=o,p=xe(e),m=[.06,n.yF,n.yF+n.archR+.12,0,n.yR-n.archR-.1,n.yR,n.L-.06];m[3]=(m[2]+m[4])/2;let h=n.sill+.03,g=m.length,_=[`fl`,`fc`,`fr`,`sl`,`sr`,`tc`];m.forEach((e,t)=>{let r=t===1||t===5?Math.max(.28,n.track/2-n.tw/2-.16):n.hw(e)*.88,i=n.hw(e)*.92,a=n.zs(e)-.02,o=Math.max(a+.02,n.zt(e)-.02);d(`fl${t}`,[r,e,h],1,`body`),d(`fc${t}`,[0,e,h],1,`body`),d(`fr${t}`,[-r,e,h],1,`body`),d(`sl${t}`,[i,e,a],.6,`body`),d(`sr${t}`,[-i,e,a],.6,`body`),d(`tc${t}`,[0,e,o],.5,`body`)});let v=24e5*i,y=[11e3,24e3,46e3,46e3,26e3,13e3].map(e=>e*i),b=(e,t,n)=>o.all(e,t,v,n),x=e=>_.map(t=>`${t}${e}`);for(let e=0;e<g;e++)b(x(e),x(e),Math.max(y[e-1]??0,y[e]??0)*.8),e+1<g&&b(x(e),x(e+1),y[e]);let S=!n.p.cab.open,C=e=>n.hw(e)*.94-.055-n.p.cab.inset,w=(e,t)=>m.map((t,n)=>[Math.abs(t-e),n]).sort((e,t)=>e[0]-t[0]).slice(0,t).map(e=>e[1]),T=[n.cab.ft+.03,(n.cab.ft+n.cab.rt)/2,n.cab.rt-.03];if(S){T.forEach((e,t)=>{for(let[r,i]of[[`rl`,1],[`rr`,-1]])d(`${r}${t}`,[i*C(e),e,G(n.cab.zF,n.cab.zR,(t/2)**2)-.05],.45,`body`)});let e=e=>w([n.cab.fb+.1,T[1],n.cab.rb-.1][e],3),t=[0,1,2].flatMap(e=>[`rl${e}`,`rr${e}`]);b(t,t,22e3*i);for(let t=0;t<3;t++)for(let n of e(t))b([`rl${t}`,`rr${t}`],[`sl${n}`,`sr${n}`,`tc${n}`],2e4*i)}let E=[],D=n.p.box;if(D)for(let e of[D.f0,(D.f0+D.f1)/2,D.f1])E.push([n.fy(e),n.W/2*.9,D.z-.05]);else if(n.p.cage)for(let e of[n.cab.ft,n.cab.rt-.05])E.push([e,C(e),n.H+.08]);if(E.length){E.forEach(([e,t,n],r)=>{d(`xl${r}`,[t,e,n],.4,`body`),d(`xr${r}`,[-t,e,n],.4,`body`)});let e=E.flatMap((e,t)=>[`xl${t}`,`xr${t}`]);b(e,e,2e4*i),E.forEach(([e],t)=>{for(let n of w(e,3))b([`xl${t}`,`xr${t}`],[`sl${n}`,`sr${n}`,`tc${n}`],2e4*i)})}let O=!!n.p.mid,k=a.kind===`electric`?e.drive===`fwd`?n.yF:n.yR:O?n.yR-.42:n.yF+.08,A=Math.max(9,a.mass/5),j=h+.1,M=[d(`e1l`,[.2,k-.2,j],A,`engine`),d(`e1r`,[-.2,k-.2,j],A,`engine`),d(`e2l`,[.2,k+.2,j],A,`engine`),d(`e2r`,[-.2,k+.2,j],A,`engine`),d(`e3`,[0,k,j+.3],A,`engine`)];b(M,M,9e4*i);let N=w(k,2);for(let e of N)for(let t of M)for(let n of[`fl`,`fc`,`fr`,`sl`,`sr`])f(t,`${n}${e}`,{k:5e5*i,deform:45e3*i});let P={},F=24*Math.max(Math.sqrt(i),i)/5,ee=cr(ve,p.steer),I=[];for(let[t,r,a]of[[`FL`,1,!0],[`FR`,-1,!0],[`RL`,1,!1],[`RR`,-1,!1]]){let s=n.axles[a?`F`:`R`],l=s.R,u=e.rimSize*.0254/2*s.k,d=Math.min(.17,u*.72),p=a?ee.f:ee.r,m=t.toLowerCase(),h=s.track/2,g=s.y,{hl:_,hu:y,wi:b,wo:x,mounts:S}=ca(o,{q:m,hub:`hub_${t}`,sx:r,x:s.x,y:g,R:l,xw:h,reach:d,caster:a?.018:0,strut:.3,up:F,m:i,K:v,turn:p});P[t]={outer:x,inner:b,arm:y,group:`hub_${t}`};let C=a?1:5;for(let e of S)for(let t of[C-1,C,C+1])for(let n of[`fl`,`fr`,`fc`,`sl`,`sr`,`tc`])(n===`fl`||n===`sl`)&&r<0||(n===`fr`||n===`sr`)&&r>0||f(e,`${n}${t}`,{k:15e5*i,deform:5e4*i});f(_,S[5],{k:1,deform:6e4*i,strength:25e4*i,kind:`shock`}),I.push({corner:t,beam:c[c.length-1]})}if(t.ball){let{ball:e,frame:[t,r,a]}=un(n),o=Math.max(.1,a),s=3.5*Math.max(.8,Math.sqrt(i)),c=[d(`h1l`,[t+.32,r-.28,o],s,`hitch`),d(`h1r`,[t-.32,r-.28,o],s,`hitch`),d(`h2`,[t,r-.05,Math.max(o,e[2])+.18],s,`hitch`),d(`tw`,e,s*2,`hitch`)];u.get(`tw`).extra={couplerTag:`tow_hitch`,couplerStrength:2001e3,couplerRadius:1};for(let e of c)for(let t of c)f(e,t,{k:24e5*Math.max(.7,i),deform:12e4*Math.max(1,i),strength:4e5*Math.max(1,i)});for(let e of c)for(let t of[5,6])for(let n of[`fl`,`fc`,`fr`,`sl`,`sr`])f(e,`${n}${t}`,{k:9e5*Math.max(.7,i),deform:6e4*Math.max(1,i),strength:24e4*Math.max(1,i)})}let L=pa(e,i,n.axles.F).hub,te=[n.axles.F,n.axles.R].map(t=>pa(e,i,t).tire),R=128*(L+(te[0]+te[1])/2),z=s.filter(e=>e.group===`engine`||e.group===`hitch`||e.group.startsWith(`hub_`)).reduce((e,t)=>e+t.w,0),B=4.5*i,ne=s.filter(e=>e.group===`mount`);for(let e of ne)e.w*=B;let re=s.filter(e=>e.group===`body`),ie=a.kind===`electric`?0:38;for(let e of re){let t=Number(e.id.slice(2));e.id[0]===`f`&&a.kind===`electric`&&t>=2&&t<=4&&(e.w*=2),e.id[0]!==`r`&&e.id[0]!==`x`&&(t===0||t===6)&&(e.w*=.55)}let ae=r-z-R-ie-ne.reduce((e,t)=>e+t.w,0),oe=re.reduce((e,t)=>e+t.w,0);for(let e of re)e.w*=ae/oe;for(let e of[`fl5`,`fr5`])ie&&(u.get(e).fuel=!0);let se=e=>u.get(e).group===`body`;for(let e of c)e.kind===`body`&&(p.made===`jelly`&&se(e.a)&&se(e.b)&&(e.k*=.04),(p.made===`jelly`||p.made===`tough`)&&(e.deform=1e9,e.strength=1e9),p.made===`cookie`&&(e.deform*=.6,e.strength=e.deform*1.2));o.budget();let ce=s.filter(e=>!e.group.startsWith(`hub_`)),le=n.axles.F.y,ue=n.axles.R.y,de=0,fe=0;for(let e of ce){let t=e.w+(e.fuel?ie/2:0);de+=t,fe+=t*e.p[1]}let pe=(fe/de-le)/(ue-le),me=n.p.kind===`offroad`||n.p.kind===`pickup`?1.45:n.p.kind===`supercar`?2.1:1.75;for(let{corner:t,beam:n}of I){let r=de*(t[0]===`F`?1-pe:pe)/2,{k:i,crit:a,cos:s}=la(o,n,r,me*Math.sqrt(e.stiffness)*(t[0]===`F`?1:1.08));p.bouncy&&(n.k=Math.round(i*.7),n.c=Math.round(a*.05),n.cRebound=Math.round(a*.07)),p.bouncy&&(n.pre=+(r*9.81/s/n.k).toFixed(4))}if(p.on){let[e,t,n,r]=[`fc3`,`fc4`,`fl3`,`tc3`].map(e=>u.get(e));t.p=[e.p[0],t.p[1],e.p[2]],n.p=[n.p[0],e.p[1],e.p[2]],r.p=[e.p[0],e.p[1],r.p[2]]}let{tri:he,quad:ge}=o.skin([0,n.y0,(n.sill+n.zs(n.L/2))/2]);for(let e=0;e+1<g;e++){let t=e+1;for(let n of[`l`,`r`])ge(`f${n}${e}`,`f${n}${t}`,`s${n}${t}`,`s${n}${e}`),ge(`s${n}${e}`,`s${n}${t}`,`tc${t}`,`tc${e}`),ge(`f${n}${e}`,`f${n}${t}`,`fc${t}`,`fc${e}`)}for(let e of[0,g-1])for(let t of[`l`,`r`])ge(`f${t}${e}`,`s${t}${e}`,`tc${e}`,`fc${e}`);if(S){let e=w(n.cab.fb+.1,1)[0],t=Math.max(w(n.cab.rb-.1,1)[0],e+1),r=Math.min(Math.max(e,3),t);ge(`rl0`,`rr0`,`rr1`,`rl1`),ge(`rl1`,`rr1`,`rr2`,`rl2`),ge(`sl${e}`,`sr${e}`,`rr0`,`rl0`),ge(`sl${t}`,`sr${t}`,`rr2`,`rl2`);for(let n of[`l`,`r`])he(`s${n}${e}`,`r${n}0`,`r${n}1`),r!==e&&he(`s${n}${e}`,`s${n}${r}`,`r${n}1`),r!==t&&he(`s${n}${r}`,`s${n}${t}`,`r${n}1`),he(`s${n}${t}`,`r${n}1`,`r${n}2`)}if(D){let e=w(n.fy(D.f0),1)[0],t=g-1;for(let n of[0,1]){ge(`xl${n}`,`xr${n}`,`xr${n+1}`,`xl${n+1}`);for(let r of[`l`,`r`])he(`x${r}${n}`,`x${r}${n+1}`,`s${r}${n?t:e}`)}for(let n of[`l`,`r`])he(`s${n}${e}`,`s${n}${t}`,`x${n}1`);ge(`xl2`,`xr2`,`sr${t}`,`sl${t}`),ge(`xl0`,`xr0`,`sr${e}`,`sl${e}`)}o.round();let _e=Math.min(n.cab.zF-.16,n.zs(n.tub.y0)+.26),V=n.place([Math.min(.4,n.hw(n.tub.y0)*.42),n.tub.y0+.82,_e]);return{nodes:s,beams:c,tris:l,ref:[`fc3`,`fc4`,`fl3`,`tc3`],engine:M,corners:P,hubNodeWeight:L,tireNodeWeight:te,rays:16,mass:r,driver:[V[0],+V[1].toFixed(3),+V[2].toFixed(3)],cameraNodes:[`sl2`,`sr2`,`sl3`,`sr3`,`fl3`,`fr3`]}}(e,t),a=t.shape,o=cr(vn,e.engine),s=cr(yn,e.gearbox),c=br(e),l=o.kind===`electric`,u=i.mass/1400,d=+vr(e).toFixed(3),f=_r(e),p=xe(e),{F:m,R:h}=a.axles,g=cr(V,p.grip).k,_=m.R!==h.R||m.tw!==h.tw,v=e.drive===`awd`&&_?+(d*m.R/h.R).toFixed(3):d,y=ua(n,i.nodes,[`body`]),b=da(i.beams,u,Math.min(.12,Math.max(.05,.09+e.ride*.4))),x=[[`id1:`,`id2:`]];for(let e of i.beams.filter(e=>e.kind===`steer`))x.push({beamSpring:e.k,beamDamp:e.c},{beamDeform:Math.round(e.deform),beamStrength:Math.round(e.strength)},[e.a,e.b,{factor:e.factor,steeringWheelLock:450,inRate:2,outRate:2,autoCenterRate:2}]);let S=[[`id1:`,`id2:`,`id3:`],{group:`${n}_body`},{groundModel:`plastic`},{dragCoef:Math.round(a.p.cd*32)},...i.tris,{group:``}],{table:C,size:w}=fa(e,{mass:i.mass,m:u,rays:i.rays,hubNodeWeight:i.hubNodeWeight,tireNodeWeight:i.tireNodeWeight[0],axle:m,grip:g,abs:e.abs});for(let e of ma){let t=i.corners[e],r=e[0]===`F`;e===`RR`&&_&&C.push(...w(h),{nodeWeight:i.tireNodeWeight[1]}),C.push([e,`${n}_wheel_${e}`,`${n}_tire_${e}`,t.outer,t.inner,9999,t.arm,e[1]===`R`?1:-1,{brakeTorque:r?c.f:c.r,parkingTorque:r?0:Math.round(c.r*1.3)}])}let T=[[`mesh`,`[group]:`,`nonFlexMaterials`]];for(let{name:e,part:t}of r){let[r,i]=t.split(`_`);T.push([e,[r===`body`||r===`hitch`?`${n}_${r}`:r===`tire`?`${n}_tire_${i}`:r===`rim`?`${n}_wheel_${i}`:`${n}_hub_${i}`]])}let E=[[`type`,`name`,`inputName`,`inputIndex`]],D=i.engine.slice(0,3),O=e=>({diffType:`lsd`,lsdPreload:60,lsdLockCoef:.18,lsdRevLockCoef:.05,gearRatio:1,friction:4,...e}),k=(e,t,n,r)=>{E.push([`differential`,`differential_${e}`,t,n,O({gearRatio:r,lsdLockCoef:e===`F`?.1:.2,uiName:e===`F`?`Front Differential`:`Rear Differential`})]),E.push([`shaft`,`wheelaxle${e}L`,`differential_${e}`,1,{connectedWheel:`${e}L`,friction:1,uiName:`${e===`F`?`Front`:`Rear`} Left Axle`}],[`shaft`,`wheelaxle${e}R`,`differential_${e}`,2,{connectedWheel:`${e}R`,friction:1,uiName:`${e===`F`?`Front`:`Rear`} Right Axle`}])},A={},j=l&&e.drive===`awd`;if(l){let t=e.drive===`fwd`?[`F`]:e.drive===`rwd`?[`R`]:[`F`,`R`];for(let e of t){let t=e===`F`?`frontMotor`:`rearMotor`;E.push([`electricMotor`,t,`dummy`,0,{uiName:e===`F`?`Front Motor`:`Rear Motor`}]),k(e,t,1,e===`F`?v:d),A[t]={torque:[[`rpm`,`torque`],...dr(o,f*(j?.5:1)),[o.redline+800,0]],maxRPM:o.redline,inertia:o.inertia,friction:2,dynamicFriction:4e-4,electricalEfficiency:.94,"torqueReactionNodes:":D,energyStorage:`mainBattery`}}A.vehicleController={shiftLogicName:`electricMotor`,motorNames:t.map(e=>e===`F`?`frontMotor`:`rearMotor`),automaticModes:`PRND`,defaultAutomaticMode:`N`,defaultRegen:.15,brakeRegenCoef:.3,topSpeedLimitReverse:15},A.energyStorage=[[`type`,`name`],[`electricBattery`,`mainBattery`]],A.mainBattery={energyType:`electricEnergy`,batteryCapacity:75,startingCapacity:75}}else{E.push([`combustionEngine`,`mainEngine`,`dummy`,0]),s.type===`auto`?E.push([`torqueConverter`,`torqueConverter`,`mainEngine`,1],[`automaticGearbox`,`gearbox`,`torqueConverter`,1]):E.push([`frictionClutch`,`clutch`,`mainEngine`,1],[s.type===`seq`?`sequentialGearbox`:`manualGearbox`,`gearbox`,`clutch`,1]),e.drive===`fwd`&&k(`F`,`gearbox`,1,d),e.drive===`rwd`&&(E.push([`shaft`,`driveshaft`,`gearbox`,1,{friction:1,uiName:`Driveshaft`}]),k(`R`,`driveshaft`,1,d)),e.drive===`awd`&&(E.push([`differential`,`transfercase`,`gearbox`,1,O({diffTorqueSplit:.55,uiName:`Center Differential`})]),E.push([`shaft`,`driveshaft`,`transfercase`,1,{friction:1,uiName:`Rear Driveshaft`}],[`shaft`,`driveshaft_F`,`transfercase`,2,{friction:1,uiName:`Front Driveshaft`}]),k(`R`,`driveshaft`,1,d),k(`F`,`driveshaft_F`,1,v));let t=o.torque*f,n=o.redline;if(A.mainEngine={torque:[[`rpm`,`torque`],...dr(o,f),[n+1e3,+(t*.3).toFixed(1)]],idleRPM:o.idle,maxRPM:n,revLimiterRPMDrop:150,inertia:o.inertia,friction:Math.round(8+o.litres*3.2),dynamicFriction:+(.016+o.litres*.0026).toFixed(4),engineBrakeTorque:Math.round(18+o.litres*11),burnEfficiency:o.kind===`diesel`?.42:.34,energyStorage:`mainTank`,requiredEnergyType:o.kind===`diesel`?`diesel`:`gasoline`,"torqueReactionNodes:":D,thermalsEnabled:!1,...o.sound?{soundConfig:`soundConfig`,soundConfigExhaust:`soundConfigExhaust`}:{}},o.sound){let e={onLoadGain:1,offLoadGain:.6,maxLoadMix:.8,minLoadMix:0,fundamentalFrequencyCylinderCount:o.cyl};A.soundConfig={sampleName:o.sound[0],intakeMuffling:.7,mainGain:-6,...e},A.soundConfigExhaust={sampleName:o.sound[1],mainGain:1,...e}}A.energyStorage=[[`type`,`name`],[`fuelTank`,`mainTank`]],A.mainTank={energyType:o.kind===`diesel`?`diesel`:`gasoline`,fuel:{"[engineGroup]:":[`fuel`]},fuelCapacity:55,startingFuelCapacity:50},A.gearbox={gearRatios:[+(-s.ratios[0]*.95).toFixed(2),0,...s.ratios],friction:3,"gearboxNode:":[`e2l`],...s.type===`auto`?{parkLockTorque:Math.round(2200*u)}:{}},s.type===`auto`?A.torqueConverter={converterDiameter:+Math.min(.75,.2+t*14e-5).toFixed(3),converterStiffness:12,couplingAVRatio:.9,stallTorqueRatio:1.9,lockupClutchTorque:Math.round(t*1.5+150),additionalEngineInertia:.08}:A.clutch={clutchTorque:Math.round(t*1.8+80)},A.vehicleController={calculateOptimalLoadShiftPoints:!0,lowShiftDownRPM:Math.round(n*.2),lowShiftUpRPM:Math.round(n*.36),highShiftDownRPM:Math.round(n*.5),highShiftUpRPM:Math.round(n*.94),...s.type===`auto`?{automaticModes:`PRNDS`,transmissionGearChangeDelay:.6}:{clutchLaunchStartRPM:Math.round(n*.2),clutchLaunchTargetRPM:Math.round(n*.38),transmissionShiftDelay:s.shift}}}let M=(e,t,r)=>({simpleFunction:r,off:`${n}_${e}`,on:`${n}_${t}`}),N=i.cameraNodes,P=a.place([0,a.cab.fb-.1,a.zt(a.cab.fb)+.2]),F=Math.max(4.2,p.on?bi(t):a.L);return{[n]:{information:{authors:`Owen's Car Designer`,name:e.name},slotType:`main`,refNodes:[[`ref:`,`back:`,`left:`,`up:`],i.ref],cameraExternal:{distance:+(F*1.15).toFixed(2),distanceMin:+(F*.6).toFixed(2),offset:{x:0,y:0,z:.4},fov:65},cameraChase:{distance:+(F*1.15).toFixed(2),distanceMin:+(F*.6).toFixed(2),defaultRotation:{x:0,y:-12,z:0},offset:{x:0,y:0,z:.6},fov:65},camerasInternal:[[`type`,`x`,`y`,`z`,`fov`,`id1:`,`id2:`,`id3:`,`id4:`,`id5:`,`id6:`],{nodeWeight:1.24},{selfCollision:!1},{collision:!1},{beamSpring:46e3,beamDamp:300},{beamDeform:5001e3,beamStrength:`FLT_MAX`},[`driver`,...i.driver,65,...N],[`hood`,+P[0].toFixed(3),+P[1].toFixed(3),+P[2].toFixed(3),65,...N]],controller:[[`fileName`],[`vehicleController`,{}]],powertrain:E,...A,glowMap:{[`${n}_headlight`]:M(`headlight`,`headlight_on`,{lowhighbeam:1}),[`${n}_taillight`]:M(`taillight`,`taillight_on`,{lowhighbeam:.4,brake:1})},flexbodies:T,nodes:y,beams:b,hydros:x,triangles:S,pressureWheels:C}}})(e,i,n,s)),[`${r}/${n}.dae`]:oe(function(e,t){let n=[...new Set(t.map(e=>e.mesh.mat))].map(t=>`${e}_${t}`),r=t.map(({name:t,mesh:n})=>{let r=n.position.length/3,i=(e,n,r,i)=>`<source id="${t}-${e}"><float_array id="${t}-${e}-array" count="${r*i.length}">${n}</float_array><technique_common><accessor source="#${t}-${e}-array" count="${r}" stride="${i.length}">${i.map(e=>`<param name="${e}" type="float"/>`).join(``)}</accessor></technique_common></source>`;return`<geometry id="${t}-mesh" name="${t}"><mesh>${i(`positions`,ea(n.position,4),r,[`X`,`Y`,`Z`])}${i(`normals`,ea(n.normal,3),r,[`X`,`Y`,`Z`])}${i(`map0`,ea(n.uv,4),r,[`S`,`T`])}<vertices id="${t}-vertices"><input semantic="POSITION" source="#${t}-positions"/></vertices><triangles material="${e}_${n.mat}-material" count="${n.index.length/3}"><input semantic="VERTEX" source="#${t}-vertices" offset="0"/><input semantic="NORMAL" source="#${t}-normals" offset="0"/><input semantic="TEXCOORD" source="#${t}-map0" offset="0" set="0"/><p>${n.index.join(` `)}</p></triangles></mesh></geometry>`}).join(`
`);return`<?xml version="1.0" encoding="utf-8"?>
<COLLADA xmlns="http://www.collada.org/2005/11/COLLADASchema" version="1.4.1">
<asset><contributor><authoring_tool>Owen's Car Designer</authoring_tool></contributor><created>2027-01-01T00:00:00</created><modified>2027-01-01T00:00:00</modified><unit name="meter" meter="1"/><up_axis>Z_UP</up_axis></asset>
<library_effects>${n.map(e=>`<effect id="${e}-effect"><profile_COMMON><technique sid="common"><lambert><diffuse><color sid="diffuse">0.8 0.8 0.8 1</color></diffuse></lambert></technique></profile_COMMON></effect>`).join(``)}</library_effects>
<library_materials>${n.map(e=>`<material id="${e}-material" name="${e}"><instance_effect url="#${e}-effect"/></material>`).join(``)}</library_materials>
<library_geometries>
${r}
</library_geometries>
<library_visual_scenes><visual_scene id="Scene" name="Scene">
${t.map(({name:t,mesh:n})=>`<node id="${t}" name="${t}" type="NODE"><matrix sid="transform">1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1</matrix><instance_geometry url="#${t}-mesh" name="${t}"><bind_material><technique_common><instance_material symbol="${e}_${n.mat}-material" target="#${e}_${n.mat}-material"><bind_vertex_input semantic="UVMap" input_semantic="TEXCOORD" input_set="0"/></instance_material></technique_common></bind_material></instance_geometry></node>`).join(`
`)}
</visual_scene></library_visual_scenes>
<scene><instance_visual_scene url="#Scene"/></scene>
</COLLADA>
`}(n,s)),[`${r}/main.materials.json`]:c(function(e,t){let n={},r=`/vehicles/${t}/${t}`,i=(e,r,i={})=>{let a=`${t}_${e}`;n[a]={name:a,mapTo:a,class:`Material`,Stages:[r,{},{},{}],activeLayers:1,dynamicCubemap:!0,translucentBlendOp:`None`,version:1.5,...i}};[`paint`,`roof`,`accent`].forEach((e,t)=>i(e,{baseColorFactor:[1,1,1,1],metallicFactor:1,roughnessFactor:1,clearCoatFactor:1,clearCoatRoughnessFactor:1,instanceDiffuse:!0,colorPaletteMap:`${r}_palette${t+1}.color.png`,colorPaletteMapUseUV:0}));let a=xe(e);if(a.skin!==`none`){let t=cr(Cn,e.paint.finish);i(`paint`,{baseColorFactor:[1,1,1,1],baseColorMap:`${r}_skin.color.png`,metallicFactor:t.metallic*.5,roughnessFactor:t.roughness,clearCoatFactor:t.clearcoat,clearCoatRoughnessFactor:t.ccRough})}let o=(e,t,n,r,a={})=>i(e,{baseColorFactor:[...na(t),1],metallicFactor:n,roughnessFactor:r,...a}),s={chrome:[`#e8eaec`,1,.08],black:[`#101113`,.3,.35],body:[e.paint.color,.3,.3],gold:[`#d6a23c`,1,.2],carbon:[`#1b1d20`,.5,.28]};if(o(`trim`,...s[e.trimFinish]??s.black),o(`black`,`#131416`,0,.55),o(`under`,`#0b0b0c`,0,.95),o(`interior`,`#1d1e21`,0,.85),o(`seat`,`#2a2b2f`,0,.75),o(`tire`,`#17181a`,0,.9),o(`rim`,e.rimColor,.75,.3),o(`disc`,`#9a9da1`,1,.35),o(`caliper`,e.caliper,0,.35,{clearCoatFactor:1}),o(`exhaust`,`#d6d8da`,1,.15),o(`plate`,`#e9ebe6`,0,.5),o(`signal`,`#e98a1c`,0,.25),o(`beacon`,`#1446ff`,0,.2,{emissiveFactor:[.05,.15,1],emissiveIntensityNits:1500}),o(`headlight`,`#e9eef2`,.5,.12),o(`taillight`,`#b00d14`,0,.16),o(`headlight_on`,`#ffffff`,0,.2,{emissiveFactor:[1,.98,.94],emissiveIntensityNits:15e3}),o(`taillight_on`,`#ff1420`,0,.2,{emissiveFactor:[1,.02,.03],emissiveIntensityNits:4e3}),a.on)for(let[e,[t,n,r,i]]of Object.entries(it))o(e,t,n,r,i?{emissiveFactor:na(t),emissiveIntensityNits:i}:{});if(xt(e.body).trailer)for(let[e,[t,n,r]]of Object.entries(xi))o(e,t,n,r);return i(`glass`,{baseColorFactor:[.01,.015,.017,1],metallicFactor:.1,roughnessFactor:0,opacityMap:`${r}_glass_o.data.png`},{translucent:!0,translucentBlendOp:`PreMulAlpha`,translucentRecvShadows:!0,castShadows:!1,doubleSided:!0}),n}(e,n)),[`${r}/${n}_palette1.color.png`]:wi(255,0,0),[`${r}/${n}_palette2.color.png`]:wi(0,255,0),[`${r}/${n}_palette3.color.png`]:wi(0,0,255),[`${r}/${n}_glass_o.data.png`]:wi(ra(e),ra(e),ra(e)),[`${r}/base.pc`]:c({format:2,model:n,mainPartName:n,parts:{},vars:{},paints:l}),[`${r}/info.json`]:c({Name:e.name,Brand:`Owen's Car Designer`,Author:`Owen's Car Designer`,Type:o.trailer?`Trailer`:`Car`,"Body Style":o.name,Description:`${o.name} built in Owen's Car Designer`,default_pc:`base`,defaultPaintName1:`Body`,defaultPaintName2:`Roof`,defaultPaintName3:`Accent`,paints:f}),[`${r}/info_base.json`]:c(o.trailer?{Configuration:o.name,"Config Type":`Factory`,Weight:a.mass,Value:1500+a.mass*4,defaultPaintName1:`Body`,defaultPaintName2:`Roof`,defaultPaintName3:`Accent`}:{Configuration:cr(vn,e.engine).name,"Config Type":`Factory`,Drivetrain:u,Transmission:d.type===`auto`||d.type===`ev`?`Automatic`:d.type===`seq`?`Sequential`:`Manual`,Power:a.hp,Torque:a.nm,Weight:a.mass,"Top Speed":+(a.top*.44704).toFixed(1),...Number.isFinite(a.zero60)?{"0-60 mph":+a.zero60.toFixed(1)}:{},Value:15e3+a.hp*90,defaultPaintName1:`Body`,defaultPaintName2:`Roof`,defaultPaintName3:`Accent`})},m=xe(e);if(m.skin!==`none`&&(p[`${r}/${n}_skin.color.png`]=Ti(m.skin)),m.boost&&!o.trailer){let e=(e,t)=>`if thrusters and thrusters.applyAccel then thrusters.applyAccel(${e}, ${t}) end`;p[`${r}/input_actions_crazy.json`]=c({crazyBoost:{order:1,onDown:e(`vec3(obj:getDirectionVector()) * 35`,.5),title:`Rocket boost`,desc:`Shoves the car forward`},crazyJump:{order:2,onDown:e(`vec3(0, 0, 50)`,.18),title:`Jump`,desc:`Pops the car into the air`}}),p[`${r}/inputmaps/keyboard_crazy.json`]=c({name:`Keyboard`,version:1,devicetype:`keyboard`,vidpid:`6F1D2B61`,guid:`{6F1D2B61-D5A0-11CF-BFC7-444553540000}`,bindings:[{control:`y`,action:`crazyBoost`},{control:`u`,action:`crazyJump`}]})}return t&&(p[`${r}/default.jpg`]=t,p[`${r}/base.jpg`]=t),{slug:n,files:p}}(e,t);return{filename:`${n}.zip`,data:function(e,t){t||={};var n=Object.create(null),r=[];re(e,``,n,t);var i=0,a=0;for(var s in n){var c=n[s],l=c[0],u=c[1],d=u.level==0?0:8,f=oe(s),p=f.length,m=u.comment,h=m&&oe(m),g=h?h.length:0,_=se(u.extra);p>65535&&C(11),g>65535&&C(15);var v=d?ne(l,u):l,y=v.length,b=ee();b.p(l),r.push(te(u,{size:l.length,crc:b.d(),c:v,f,m:h,u:p!=s.length||h&&m.length!=g,o:i,compression:d}));var x=30+p+_+ce(l.length,y,-1)+y;a+=x+46+p+_+ce(l.length,y,i)+g,i+=x}for(var S=new o(a+ue(r.length,i)),w=i,T=a-i,E=0;E<r.length;++E){var f=r[E];S.set(f.c,le(S,f.o,f,f.f,f.u,f.c.length,-1)),i=le(S,i,f,f.f,f.u,f.c.length,f.o,f.m)}return de(S,i,0,r.length,T,w),S}(r,{level:6})}}var ba={length:[.85,1.2],width:[.9,1.15],height:[.85,1.2],wheelbase:[.9,1.15],tint:[0,1],rimSize:[14,24],tireSize:[.85,1.35],tireWidth:[.8,1.35],tune:[.5,3],finalDrive:[2.4,7],ride:[-.08,.3],stiffness:[.5,2.2],weight:[.7,1.4]};function xa(e){let t=e.looks;return{v:1,name:e.name,body:e.id,variant:`standard`,length:1,width:1,height:1,wheelbase:1,paint:{color:`#c8102e`,finish:`gloss`},roof:{color:`#0c0d0e`,finish:`gloss`},accent:{color:`#f2f3f2`,finish:`gloss`},twoTone:!1,stripes:t.stripes??`none`,trimFinish:t.trimFinish??`black`,grille:t.grille??`wide`,lights:t.lights??`angular`,tail:t.tail??`slim`,spoiler:t.spoiler??`none`,hood:t.hood??`plain`,exhaust:`dual`,topper:`none`,skirts:!!t.skirts,flares:!!t.flares,rack:!!t.rack,bullbar:!!t.bullbar,lightbar:!!t.lightbar,spare:!!t.spare,hitch:!1,cargo:!!e.trailer?.cargo?.on,tint:.45,rim:t.rim??`five`,rimColor:`#b4b8bc`,rimSize:e.rim,tireSize:1,tireWidth:1,tire:t.tire??`street`,caliper:`#c8102e`,engine:e.engine,tune:1,drive:e.drive,gearbox:e.gearbox,finalDrive:+Math.min(6.6,Math.max(3.6,3.6*(e.R/.35)*(e.mass>2800?1.25:1))).toFixed(2),ride:0,stiffness:1,brakes:`std`,abs:!0,weight:1,crazy:H()}}function Sa(e){let t=cr(vn,e.engine).kind===`electric`;return t&&e.gearbox!==`ev`?{...e,gearbox:`ev`}:!t&&e.gearbox===`ev`?{...e,gearbox:`auto8`}:e}var Ca=e=>typeof e==`string`&&/^#[0-9a-f]{6}$/i.test(e);function wa(e){let t=e&&typeof e==`object`?e:{},n=xa(xt(String(t.body))),r=n;for(let[e,[n,i]]of Object.entries(ba)){let a=Number(t[e]);t[e]!=null&&Number.isFinite(a)&&(r[e]=Math.min(i,Math.max(n,a)))}let i=(e,n)=>{n.some(n=>n.id===t[e])&&(r[e]=t[e])};i(`stripes`,En),i(`trimFinish`,Tn),i(`grille`,er),i(`lights`,tr),i(`tail`,nr),i(`spoiler`,rr),i(`hood`,ar),i(`exhaust`,or),i(`topper`,ir),i(`rim`,Sn),i(`tire`,xn),i(`engine`,vn),i(`drive`,bn),i(`gearbox`,yn),i(`brakes`,sr);for(let e of[`twoTone`,`skirts`,`flares`,`rack`,`bullbar`,`lightbar`,`spare`,`abs`,`hitch`,`cargo`])typeof t[e]==`boolean`&&(r[e]=t[e]);for(let e of[`rimColor`,`caliper`])Ca(t[e])&&(r[e]=t[e]);for(let e of[`paint`,`roof`,`accent`]){let n=t[e];n&&Ca(n.color)&&Cn.some(e=>e.id===n.finish)&&(r[e]={color:n.color,finish:n.finish})}return typeof t.variant==`string`&&/^[a-z0-9]{1,16}$/.test(t.variant)&&(r.variant=t.variant),typeof t.name==`string`&&t.name.trim()&&(r.name=t.name.trim().slice(0,32)),n.crazy=function(e){let t=e&&typeof e==`object`?e:{},n=H(),r=n;for(let e of[`on`,`bouncy`,`boost`])typeof t[e]==`boolean`&&(r[e]=t[e]);for(let[e,[n,i]]of Object.entries(fe)){let a=Number(t[e]);t[e]!=null&&Number.isFinite(a)&&(r[e]=Math.min(i,Math.max(n,a)))}for(let[e,n]of Object.entries({bend:pe,wheel:me,skin:he,made:_e,grip:V,steer:ve,heft:ye}))n.some(n=>n.id===t[e])&&(r[e]=t[e]);return Array.isArray(t.stuff)&&(n.stuff=ge.map(e=>e.id).filter(e=>t.stuff.includes(e))),n}(t.crazy),Sa(n)}var Ta=[`Turbo`,`Midnight`,`Thunder`,`Rocket`,`Shadow`,`Blaze`,`Nitro`,`Cosmic`,`Savage`,`Electric`,`Golden`,`Ghost`],Ea=[`Falcon`,`Viking`,`Comet`,`Panther`,`Bandit`,`Hornet`,`Mammoth`,`Cobalt`,`Wolf`,`Raptor`,`Bolt`,`Badger`];function eo(e=Math.random){let t=t=>t[Math.floor(e()*t.length)],n=(t,n)=>t+e()*(n-t),r=xa(t(_t)),i=()=>t(wn)[1];r.name=`${t(Ta)} ${t(Ea)}`,r.paint={color:i(),finish:t([`gloss`,`gloss`,`metallic`,`metallic`,`satin`,`matte`,`chrome`])},r.roof={color:t([`#0c0d0e`,`#f2f3f2`,i()]),finish:`gloss`};do r.accent={color:i(),finish:`gloss`};while(r.accent.color===r.paint.color);return r.twoTone=e()<.35,r.stripes=e()<.45?t(En).id:`none`,r.length=n(.94,1.08),r.width=n(.97,1.07),r.height=n(.93,1.07),r.trimFinish=t(Tn).id,r.grille=t(er).id,r.lights=t(tr).id,r.tail=t(nr).id,r.spoiler=t(rr).id,r.hood=t(ar).id,r.exhaust=t(or).id,r.rim=t(Sn).id,r.rimColor=t([`#b4b8bc`,`#0c0d0e`,`#4a4f55`,`#b8862f`,`#f2f3f2`,i()]),r.caliper=i(),r.tireSize=n(.97,1.1),r.tint=e(),r.engine=t(vn).id,r.gearbox=t(yn.slice(0,4)).id,r.drive=t([`fwd`,`rwd`,`awd`]),r.tune=n(.9,1.7),r.stiffness=n(.8,1.6),r.ride=n(-.04,.06),Sa(r)}var to=(e,t=Math.random)=>({...e,name:we(t),crazy:U(t)}),no=e=>{let t=new TextEncoder().encode(JSON.stringify(e));return btoa(String.fromCharCode(...t)).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)},ro=e=>{try{let t=atob(e.replace(/-/g,`+`).replace(/_/g,`/`));return wa(JSON.parse(new TextDecoder().decode(Uint8Array.from(t,e=>e.charCodeAt(0)))))}catch{return null}},io={i3:`i4`,i4:`i4t`,i4t:`i6t`,flat6:`v8tt`,rotary:`i6t`,i6t:`v8tt`,v6:`v8tt`,v8:`v8sc`,v8tt:`v8sc`,v8race:`drag`,v10:`v12`,v12:`w16`,i4d:`i6d`,i6d:`d67`,d67:`v8sc`,v8sc:`drag`,w16:`drag`,drag:`drag`,ev1:`ev2`,ev2:`ev3`},ao={i4:`i3`,i4t:`i4`,i6t:`i4t`,v6:`i4t`,v8:`v6`,v8tt:`i6t`,v8sc:`v8`,v10:`v8`,v12:`v8tt`,w16:`v12`,drag:`v8`,i6d:`i4d`,d67:`i6d`,flat6:`i4`,v8race:`v8`,ev1:`i3`},oo=e=>({color:e,finish:`gloss`}),so=e=>({color:e,finish:`metallic`}),co=e=>({color:e,finish:`matte`}),lo=(e,t)=>Math.max(14,Math.min(24,e.rim+t)),uo=e=>t=>`${e} ${t}`,fo=e=>t=>`${t} ${e}`,po=e=>io[e.engine]??e.engine,mo=e=>e.engine===`d67`?`auto8`:`seq7`,ho=[{id:`standard`,label:`Standard`,name:e=>e,make:()=>({})},{id:`base`,label:`Budget`,name:uo(`Budget`),make:e=>({engine:ao[e.engine]??e.engine,rim:`steel`,rimSize:lo(e,-2),trimFinish:`black`,spoiler:`none`,skirts:!1,rack:!1,tint:.15,stripes:`none`,exhaust:`single`,tire:`street`})},{id:`sport`,label:`Sport`,name:fo(`Sport`),make:e=>({engine:po(e),tire:`sport`,ride:-.02,stiffness:1.35,brakes:`sport`,skirts:!0,trimFinish:`black`,rim:`split5`,rimSize:lo(e,1),exhaust:`quad`,spoiler:e.bed||e.box?`none`:`duck`,caliper:`#f7c600`})},{id:`track`,label:`Track`,name:fo(`Track Pack`),make:e=>({engine:po(e),tune:1.2,gearbox:mo(e),tire:`slick`,ride:-.04,stiffness:1.8,brakes:`race`,weight:.85,spoiler:`wing`,hood:`vents`,skirts:!0,trimFinish:`carbon`,rim:`ten`,rimColor:`#b8862f`,rack:!1})},{id:`luxury`,label:`Luxury`,name:uo(`Executive`),make:e=>({paint:so(`#111c3d`),trimFinish:`chrome`,rim:`multi`,rimSize:lo(e,1),tint:.75,stiffness:.75,gearbox:`auto8`,grille:`full`,stripes:`none`,spoiler:`none`,caliper:`#4a4f55`,weight:1.08})},{id:`electric`,label:`Electric`,name:uo(`Electric`),make:e=>({engine:e.mass>1900||e.group===`Sports`?`ev2`:`ev1`,tune:e.mass>3e3?1.6:1.1,grille:`none`,tail:`bar`,lights:`slim`,rim:`aero`,accent:oo(`#4fb0e8`),hood:`plain`})},{id:`plaid`,label:`Triple motor`,name:uo(`Lightning`),make:()=>({engine:`ev3`,drive:`awd`,grille:`none`,tail:`bar`,rim:`turbine`,tire:`sport`,brakes:`race`,paint:so(`#5b2a9d`),stiffness:1.4})},{id:`wide`,label:`Widebody`,name:uo(`Widebody`),make:e=>({width:1.07,tireWidth:1.28,flares:!0,rim:`dish`,rimSize:lo(e,1),ride:-.05,spoiler:`wing`,skirts:!0,tune:1.3,stiffness:1.5,tire:`sport`})},{id:`drift`,label:`Drift`,name:uo(`Drift`),make:e=>({drive:`rwd`,engine:[`i3`,`i4`,`ev1`].includes(e.engine)?`i4t`:po(e),tune:1.4,gearbox:`man6`,tire:`drift`,rim:`dish`,rimColor:`#f2f3f2`,ride:-.045,stiffness:1.6,spoiler:`wing`,hood:`vents`,finalDrive:4.2,stripes:`rocker`,accent:oo(`#ec3a8b`),skirts:!0})},{id:`drag`,label:`Drag`,name:uo(`Drag`),make:()=>({engine:`drag`,drive:`rwd`,gearbox:`auto8`,tire:`slick`,tireWidth:1.3,hood:`scoop`,rim:`dish`,stripes:`single`,finalDrive:3.6,weight:.85,spoiler:`wing`,exhaust:`quad`})},{id:`rally`,label:`Rally`,name:uo(`Rally`),make:e=>({engine:e.mass>1700?e.engine:`i4t`,tune:1.3,drive:`awd`,gearbox:mo(e),tire:`allterrain`,tireSize:1.05,ride:.05,lightbar:!e.cab.open,flares:!0,rim:`six`,rimColor:`#f2f3f2`,paint:oo(`#1146d6`),accent:oo(`#f7c600`),stripes:`side`,brakes:`sport`,abs:!1})},{id:`trail`,label:`Trail`,name:fo(`Trail`),make:()=>({drive:`awd`,tire:`allterrain`,tireSize:1.1,ride:.07,flares:!0,rack:!0,bullbar:!0,trimFinish:`black`,rim:`beadlock`,rimColor:`#4a4f55`,finalDrive:4.2,skirts:!1,spoiler:`none`})},{id:`lifted`,label:`Lifted`,name:uo(`Lifted`),make:()=>({drive:`awd`,tire:`mud`,tireSize:1.25,ride:.2,flares:!0,bullbar:!0,lightbar:!0,rim:`beadlock`,rimColor:`#0c0d0e`,finalDrive:4.8,stiffness:.9,skirts:!1})},{id:`safari`,label:`Safari`,name:uo(`Safari`),make:()=>({drive:`awd`,paint:co(`#a08a5f`),twoTone:!0,roof:oo(`#f2f3f2`),tire:`allterrain`,tireSize:1.08,ride:.09,rack:!0,bullbar:!0,lightbar:!0,spare:!0,flares:!0,rim:`steel`,rimColor:`#f2f3f2`,skirts:!1})},{id:`lowrider`,label:`Lowrider`,name:fo(`Lowrider`),make:()=>({paint:so(`#5b2a9d`),twoTone:!0,roof:so(`#b4b8bc`),trimFinish:`gold`,rim:`multi`,rimColor:`#d6a23c`,rimSize:14,ride:-.08,stiffness:.5,tint:.3,spoiler:`none`,tireWidth:.85})},{id:`police`,label:`Police`,name:uo(`Police`),livery:!0,make:()=>({topper:`police`,paint:oo(`#0c0d0e`),accent:oo(`#f2f3f2`),stripes:`doors`,tune:1.25,brakes:`sport`,bullbar:!0,rim:`steel`,rimColor:`#4a4f55`,trimFinish:`black`,twoTone:!1,spoiler:`none`,rack:!1,lightbar:!1})},{id:`sheriff`,label:`Sheriff`,name:uo(`Sheriff`),livery:!0,make:()=>({topper:`police`,paint:oo(`#f2f3f2`),accent:oo(`#8a5a33`),stripes:`side`,tune:1.15,bullbar:!0,rim:`steel`,rimColor:`#b8862f`,trimFinish:`black`,twoTone:!1,rack:!1,lightbar:!1})},{id:`fire`,label:`Fire chief`,name:uo(`Fire`),livery:!0,make:()=>({topper:`rescue`,paint:oo(`#c8102e`),accent:oo(`#f7c600`),stripes:`side`,trimFinish:`chrome`,twoTone:!0,roof:oo(`#f2f3f2`),rack:!1,lightbar:!1})},{id:`rescue`,label:`Ambulance`,name:()=>`Ambulance`,livery:!0,make:()=>({topper:`rescue`,paint:oo(`#f2f3f2`),accent:oo(`#1146d6`),stripes:`side`,tune:1.3,twoTone:!1,stiffness:.85,rack:!1,lightbar:!1})},{id:`taxi`,label:`Taxi`,name:fo(`Taxi`),livery:!0,make:()=>({topper:`taxi`,paint:oo(`#f7c600`),accent:oo(`#0c0d0e`),stripes:`checker`,rim:`steel`,twoTone:!1,spoiler:`none`,rack:!1,lightbar:!1,tint:.1})},{id:`delivery`,label:`Delivery`,name:uo(`Delivery`),livery:!0,make:()=>({paint:oo(`#6b4423`),accent:oo(`#f7c600`),stripes:`side`,rim:`steel`,rimColor:`#4a4f55`,trimFinish:`black`})},{id:`service`,label:`Service`,name:uo(`Service`),livery:!0,make:()=>({paint:oo(`#f05a14`),accent:oo(`#f2f3f2`),stripes:`checker`,topper:`rescue`,rack:!1,lightbar:!1,rim:`steel`})},{id:`school`,label:`School`,name:e=>e===`City bus`?`School bus`:`School ${e}`,livery:!0,make:()=>({paint:oo(`#f2a900`),accent:oo(`#0c0d0e`),stripes:`side`,rim:`steel`,rimColor:`#0c0d0e`,trimFinish:`black`})},{id:`party`,label:`Party`,name:uo(`Party`),make:()=>({paint:so(`#ec3a8b`),accent:so(`#5b2a9d`),stripes:`side`,rim:`dish`,rimColor:`#d6a23c`,trimFinish:`chrome`,tint:.9,tune:1.5})},{id:`surf`,label:`Surf`,name:uo(`Surf`),make:()=>({paint:oo(`#0a8f8c`),twoTone:!0,roof:oo(`#f2f3f2`),topper:`board`,rack:!0,trimFinish:`chrome`,rim:`steel`,rimColor:`#f2f3f2`,lightbar:!1,spoiler:`none`})},{id:`vintage`,label:`Concours`,name:uo(`Concours`),make:()=>({paint:oo(`#0f4a32`),trimFinish:`chrome`,rim:`multi`,rimColor:`#e8eaec`,twoTone:!0,roof:oo(`#e9e2cf`),stripes:`none`,spoiler:`none`,tint:.1})},{id:`restomod`,label:`Restomod`,name:fo(`Restomod`),make:e=>({engine:po(e),paint:so(`#4a4f55`),rim:`split5`,rimSize:lo(e,3),tire:`sport`,tireWidth:1.15,ride:-.04,stiffness:1.4,brakes:`race`,gearbox:`man6`,trimFinish:`black`})},{id:`rat`,label:`Rat rod`,name:uo(`Rusty`),make:e=>({paint:co(`#6e4128`),accent:co(`#0c0d0e`),rim:`steel`,rimColor:`#7c1f14`,trimFinish:`black`,ride:-.06,engine:po(e),exhaust:`quad`,tint:.1})},{id:`stealth`,label:`Stealth`,name:uo(`Stealth`),make:e=>({paint:co(`#15171a`),accent:co(`#0c0d0e`),rimColor:`#0c0d0e`,trimFinish:`black`,tint:1,twoTone:!1,engine:po(e),caliper:`#c8102e`})},{id:`sleeper`,label:`Sleeper`,name:fo(`Sleeper`),make:()=>({paint:oo(`#a89f8c`),engine:`v8sc`,tune:1.5,drive:`awd`,rim:`steel`,spoiler:`none`,stripes:`none`,skirts:!1,hood:`plain`,exhaust:`single`,brakes:`sport`,tire:`sport`,tint:.1})},{id:`chrome`,label:`Show car`,name:fo(`Show Car`),make:e=>({paint:{color:`#4fb0e8`,finish:`chrome`},trimFinish:`gold`,rim:`turbine`,rimSize:lo(e,2),rimColor:`#d6a23c`,ride:-.05,tint:.8})},{id:`racer`,label:`Race livery`,name:fo(`Racer`),make:()=>({paint:oo(`#4fb0e8`),accent:oo(`#f05a14`),stripes:`dual`,tune:1.2,tire:`slick`,rimColor:`#0c0d0e`})},{id:`checkers`,label:`Checkers`,name:uo(`Checkered`),make:()=>({paint:oo(`#c8102e`),accent:oo(`#f2f3f2`),stripes:`checker`,twoTone:!0,roof:oo(`#f2f3f2`),rimColor:`#f2f3f2`})},{id:`army`,label:`Army`,name:uo(`Army`),make:()=>({paint:co(`#4b5135`),accent:co(`#2c3020`),trimFinish:`black`,rim:`steel`,rimColor:`#4b5135`,tire:`mud`,bullbar:!0,drive:`awd`,ride:.06,flares:!0})},{id:`tow`,label:`Tow rig`,name:fo(`Tow Rig`),make:()=>({engine:`d67`,hitch:!0,topper:`rescue`,paint:oo(`#f05a14`),accent:oo(`#0c0d0e`),stripes:`doors`,bullbar:!0,lightbar:!1,tire:`allterrain`,finalDrive:4.4})},{id:`baja`,label:`Baja`,name:uo(`Baja`),make:e=>({engine:po(e),tire:`mud`,tireSize:1.14,ride:.13,stiffness:.8,flares:!0,lightbar:!e.cab.open,bullbar:!0,stripes:`side`,paint:oo(`#f2f3f2`),accent:oo(`#c8102e`),rim:`beadlock`,drive:`awd`})},{id:`flame`,label:`Hot hood`,name:uo(`Blazing`),make:e=>({paint:oo(`#0c0d0e`),accent:oo(`#f05a14`),stripes:`hood`,engine:po(e),rimColor:`#f05a14`,trimFinish:`black`})},{id:`grave`,label:`Night crusher`,name:()=>`Night Crusher`,make:()=>({paint:oo(`#111c3d`),accent:oo(`#8fd014`),stripes:`side`,rimColor:`#8fd014`,twoTone:!0,roof:oo(`#8fd014`)})}],go={Sports:[`standard`,`base`,`sport`,`track`,`wide`,`drift`,`plaid`,`stealth`,`chrome`,`safari`,`racer`],Everyday:[`standard`,`base`,`sport`,`luxury`,`electric`,`police`,`taxi`,`rally`,`wide`,`drift`,`trail`,`sleeper`,`lowrider`],Classic:[`standard`,`vintage`,`restomod`,`lowrider`,`rat`,`drag`,`flame`,`racer`,`surf`,`electric`],Trucks:[`standard`,`base`,`sport`,`trail`,`lifted`,`baja`,`lowrider`,`tow`,`sheriff`,`fire`,`army`,`electric`],"Off-road":[`standard`,`trail`,`lifted`,`safari`,`baja`,`army`,`stealth`,`flame`,`electric`,`checkers`],Work:[`standard`,`delivery`,`service`,`electric`,`sleeper`,`lowrider`,`trail`,`chrome`],Trailers:[`standard`,`trail`,`lifted`,`army`,`vintage`,`chrome`,`stealth`,`checkers`,`racer`,`party`,`delivery`,`service`],Racing:[`standard`,`racer`,`checkers`,`flame`,`stealth`,`wide`,`drift`,`plaid`]},_o={suv:[`safari`,`lifted`,`sheriff`,`fire`],expedition:[`police`,`fire`,`surf`,`luxury`],offroad:[`surf`,`sheriff`],open4x4:[`surf`],buggy:[`rat`,`racer`],monster:[`grave`],muscle:[`police`,`drift`,`track`,`stealth`],van:[`surf`,`police`,`rescue`,`taxi`,`party`],highvan:[`rescue`,`police`,`party`],minibus:[`school`,`party`,`police`],bus:[`school`,`party`,`police`],boxtruck:[`rescue`,`fire`,`army`,`party`],camper:[`safari`,`surf`,`party`],keivan:[`surf`,`taxi`],woody:[`police`],landyacht:[`police`,`taxi`,`luxury`],boxy80s:[`rally`,`drift`,`police`,`wide`],minicar:[`rally`,`checkers`],bubble:[`baja`,`rally`],hatch:[`track`,`checkers`],limo:[`party`,`stealth`],luxury:[`stealth`],wagon:[`surf`,`track`],micro:[`checkers`],convertible:[`lowrider`,`luxury`],gt:[`luxury`]},vo={monster:[`trail`,`lifted`,`baja`,`base`,`lowrider`,`tow`],crawler:[`lifted`],rallycar:[`plaid`],minivan:[`drift`],limo:[`rally`,`trail`,`drift`],kart:[`safari`,`plaid`],prototype:[`drift`],dragster:[`drift`]},yo=new Map(ho.map(e=>[e.id,e]));function bo(e){let t=xt(e),n=new Set(vo[t.id]);return[...new Set([...go[t.group],..._o[t.id]??[]])].filter(e=>!n.has(e)).map(e=>yo.get(e))}yt.reduce((e,t)=>e+bo(t.id).length,0);function xo(e,t){let n=xt(e),r=bo(e).find(e=>e.id===t)??ho[0];return Sa({...xa(n),...r.make(n),variant:r.id,name:r.name(n.name)})}var So=new Set(yt.flatMap(e=>ho.map(t=>t.name(e.name)))),Co=(e,t)=>So.has(e.name)?t:e.name;function wo(e,t){let n=xa(xt(t)),r=yo.get(e.variant);return n.hitch=e.hitch,r?.livery?{...n,name:Co(e,n.name),crazy:e.crazy}:{...n,crazy:e.crazy,name:Co(e,n.name),paint:e.paint,roof:e.roof,accent:e.accent,twoTone:e.twoTone,rimColor:e.rimColor,caliper:e.caliper,tint:e.tint}}function To(e=Math.random){let t=t=>t[Math.floor(e()*t.length)],n=t(vt),r=t(bo(n.id)),i=xo(n.id,r.id),a=n.trailer?.cargo?e()<.7:!1;return r.make(n).paint?{...i,cargo:a}:{...i,cargo:a,paint:{...i.paint,color:t(wn)[1]},accent:{...i.accent,color:t(wn)[1]}}}function Eo(e=Math.random){if(e()<.5)return{...eo(e),variant:`custom`};let t=t=>t[Math.floor(e()*t.length)],n=t(_t),r=t(bo(n.id)),i=xo(n.id,r.id);return r.make(n).paint?i:{...i,paint:{...i.paint,color:t(wn)[1]}}}var q=(e,t={},...n)=>{let r=document.createElement(e),{cls:i,...a}=t;return Object.assign(r,a),i&&(r.className=i),r.append(...n),r};function es(e,t){return e.setAttribute(`role`,`radiogroup`),e.setAttribute(`aria-label`,t),e.addEventListener(`keydown`,t=>{let n={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[t.key];if(!n)return;let r=[...e.querySelectorAll(`button`)],i=r.indexOf(document.activeElement);if(i<0)return;t.preventDefault();let a=r[(i+n+r.length)%r.length];a.focus(),a.click()}),e}var ts=(e,t)=>(e.type=`button`,e.setAttribute(`role`,`radio`),e.setAttribute(`aria-checked`,String(t)),e),ns=(e,t)=>{e.querySelectorAll(`[aria-checked=true]`).forEach(e=>e.setAttribute(`aria-checked`,`false`)),t.setAttribute(`aria-checked`,`true`)},rs=(e,...t)=>q(`section`,{cls:`group`},q(`div`,{cls:`head`},q(`h2`,{textContent:e})),...t);function is(e,t,n,r){let i=es(q(`div`,{cls:`chips`}),e);for(let e of t){let t=ts(q(`button`,{textContent:e.name}),e.id===n);t.onclick=()=>{ns(i,t),r(e.id)},i.append(t)}return i}function as(e,t,n){let r=es(q(`div`,{cls:`swatches`}),e),i=wn.some(([,e])=>e===t);for(let[e,i]of wn.slice(0,15)){let a=ts(q(`button`,{title:e,ariaLabel:e}),i===t);a.style.background=i,a.onclick=()=>{ns(r,a),n(i)},r.append(a)}let a=q(`input`,{type:`color`,value:t,ariaLabel:`${e}: any color`}),o=q(`label`,{cls:`any`,title:`Any color`},a);return i&&t!==wn[15][1]||o.setAttribute(`aria-checked`,`true`),a.oninput=()=>{ns(r,o),n(a.value)},r.append(o),r}function os(e,[t,n],r,i,a){let o=q(`output`,{textContent:i(r)}),s=q(`input`,{type:`range`,min:String(t),max:String(n),step:String((n-t)/200),value:String(r),ariaLabel:e}),c=()=>s.style.setProperty(`--p`,`${(Number(s.value)-t)/(n-t)*100}%`);return s.oninput=()=>{let e=Number(s.value);o.textContent=i(e),s.ariaValueText=i(e),c(),a(e)},s.ariaValueText=i(r),c(),q(`label`,{cls:`slide`},e,o,s)}function ss(e,t,n){let r=q(`button`,{cls:`switch`,type:`button`},e,q(`i`));return r.setAttribute(`role`,`switch`),r.setAttribute(`aria-checked`,String(t)),r.onclick=()=>{let e=r.getAttribute(`aria-checked`)!==`true`;r.setAttribute(`aria-checked`,String(e)),n(e)},r}var cs=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,ls={body:cs(`<path d="M2.500 16v-2.500c0-1.500 1-2.300 2.700-2.600L8 7h7l3.500 4c2 .2 3 1.200 3 2.800V16h-2M9.500 16h5"/><circle cx="7" cy="16" r="2.300"/><circle cx="17" cy="16" r="2.300"/>`),paint:cs(`<path d="M12 3s6.500 6.800 6.500 11.200a6.500 6.500 0 0 1-13 0C5.500 9.800 12 3 12 3z"/><path d="M9 14.500a3 3 0 0 0 3 3"/>`),trim:cs(`<path d="M3 9h18l-1.500 7h-15z"/><path d="M7.500 9l.7 7M12 9v7M16.500 9l-.7 7"/>`),wheels:cs(`<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.800"/><path d="M12 6.200V12m0 0l5.500-1.800M12 12l3.400 4.700M12 12l-3.400 4.700M12 12L6.500 10.200"/>`),engine:cs(`<path d="M4 10v6M4 13h2.500M6.500 9.500h3L11 8h4v2.500h2.500L19 12h1.500v5H19l-1.500 2H10l-2-2H6.500zM11 8V5.500M8.800 5.500h4.700"/>`),handling:cs(`<path d="M8 3h8M8 21h8M8.500 6l7 2.300-7 2.700 7 2.700-7 2.700L15 18.500M12 3v2M12 19v2"/>`),crazy:cs(`<circle cx="12" cy="12" r="9"/><circle cx="8.800" cy="9.500" r="1.700"/><circle cx="15.200" cy="8.800" r="2.400"/><path d="M7 14.200c2.800 1.600 7.200 1.600 10 0-.3 3-2.200 4.600-5 4.600s-4.700-1.600-5-4.600z"/>`),undo:cs(`<path d="M8 5L4 9l4 4"/><path d="M4 9h10a5.500 5.500 0 0 1 0 11h-3"/>`),redo:cs(`<path d="M16 5l4 4-4 4"/><path d="M20 9H10a5.500 5.500 0 0 0 0 11h3"/>`),light:cs(`<path d="M11 6c5.500 0 9 2.500 9 6s-3.500 6-9 6c-2 0-2-12 0-12z"/><path d="M7 7.500L3 6.500M6.500 12H2.500M7 16.500l-4 1"/>`),sound:cs(`<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18.300 6.300a8 8 0 0 1 0 11.400"/>`),garage:cs(`<path d="M3 20V9l9-5 9 5v11"/><path d="M7 20v-8h10v8M7 15h10"/>`),dice:cs(`<rect x="4" y="4" width="16" height="16" rx="3.500"/><path d="M8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01" stroke-width="2.600"/>`),send:cs(`<path d="M12 3v12M7.500 10.500L12 15l4.500-4.500M4 20h16"/>`),install:cs(`<rect x="6" y="2.500" width="12" height="19" rx="2.500"/><path d="M12 7v7M9 11.500l3 3 3-3M10.500 18.200h3"/>`),x:cs(`<path d="M6 6l12 12M18 6L6 18"/>`)},us=()=>matchMedia(`(display-mode: standalone)`).matches||navigator.standalone===!0,ds=/iPhone|iPad/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,fs=null,ps=null,ms=null,hs=!1,gs=!1,_s=0,vs=`https://github.com/brianfietsam/OwensCarDesigner/releases/latest/download/Owens-Car-Designer-Setup.exe`,ys=/Windows NT/.test(navigator.userAgent),bs=()=>!fs||window.desktop?null:ys?`windows`:us()?null:ps?`prompt`:ds?`share`:null;async function xs(){let e=ps;ps=null,await e?.prompt(),fs?.changed()}var Ss=()=>!!ms||!!window.desktop;function Cs(){fs?.save(),window.desktop?window.desktop.installUpdate():location.reload()}async function ws(){if(window.desktop)return window.desktop.checkForUpdate();if(hs)return`ready`;try{await ms.update();let e=ms.installing;return e?await new Promise(t=>{e.addEventListener(`statechange`,()=>{e.state===`activated`?t(`ready`):e.state===`redundant`&&t(`offline`)})}):hs?`ready`:`current`}catch{return`offline`}}function Ts(e){if(e.trailer)return function(e){let t=ui(xa(e)),n=Math.min(20,112/t.L,38/t.top((t.T+t.L)/2)),r=(116/n-t.L)/2,i=e=>((e+r)*n).toFixed(1),a=e=>(42-e*n).toFixed(1),o=e=>Array.from({length:25},(n,r)=>{let o=t.T+(t.L-t.T)*r/24;return`${i(o)} ${a(e(o))}`}).join(`L`),s=t.deck(t.T),c=t.def.wall>.25,l=t.tall?`<path d="M${i(t.T)} ${a(s)}L${o(t.top)}L${i(t.L)} ${a(t.deck(t.L))}z" fill="${c?`#8b9299`:`#aab0b6`}"/>`:``,u=t.axles.map(e=>`<circle cx="${i(e)}" cy="${a(t.R)}" r="${(t.R*n).toFixed(1)}" fill="#15171a"/><circle cx="${i(e)}" cy="${a(t.R)}" r="${(t.R*.55*n).toFixed(1)}" fill="#d5d8db"/>`).join(``);return`<svg viewBox="0 0 116 44" aria-hidden="true">${l}<path d="M${o(t.deck)}" fill="none" stroke="#3a4047" stroke-width="2.4"/><path d="M${i(0)} ${a(at)}L${i(t.T)} ${a(s)}M${i(t.T*.55)} ${a(at)}V${a(.03)}" fill="none" stroke="#3a4047" stroke-width="2"/>${u}</svg>`}(e);let t=xr(xa(e)),n=Math.min(20,112/t.L,38/(e.box?.z??t.H)),r=(116/n-t.L)/2,i=e=>((e+r)*n).toFixed(1),a=e=>(42-e*n).toFixed(1),o=[],s=t.sill+.03;for(let e=0;e<=24;e++){let n=e/24*t.L;o.push(`${i(n)} ${a(Math.max(t.zs(n),t.zt(n)))}`)}let c=t.cab,l=e.cab.open?`M${i(c.fb)} ${a(t.zt(c.fb))}L${i(c.ft)} ${a(c.zF)}`:`M${i(c.fb)} ${a(t.zt(c.fb))}Q${i(c.ft-.1)} ${a(c.zF)} ${i(c.ft+.2)} ${a(c.zF)}L${i(c.rt-.1)} ${a(c.zR)}Q${i(c.rt)} ${a(c.zR)} ${i(c.rb)} ${a(t.zt(c.rb))}z`,u=[t.yF,t.yR].map(e=>`<circle cx="${i(e)}" cy="${a(t.R)}" r="${(t.R*n).toFixed(1)}" fill="#15171a"/><circle cx="${i(e)}" cy="${a(t.R)}" r="${(t.R*.55*n).toFixed(1)}" fill="#d5d8db"/>`).join(``),d=e.box?`<path d="M${i(t.fy(e.box.f0))} ${a(t.zs(t.L*.6))}V${a(e.box.z)}H${i(t.fy(e.box.f1))}V${a(t.zs(t.L*.9))}z" fill="#aab0b6"/>`:``,f=e.cage?`<path d="M${i(c.ft)} ${a(c.zF)}L${i(c.rt-.05)} ${a(c.zF+.05)}L${i(c.rb)} ${a(t.zs(c.rb))}" fill="none" stroke="#3a4047" stroke-width="1.6"/>`:``;return`<svg viewBox="0 0 116 44" aria-hidden="true"><path d="${l}" fill="${e.cab.open?`none`:`#3a4047`}" stroke="#3a4047" stroke-width="${e.cab.open?1.6:0}"/>${d}${f}<path d="M${i(.03)} ${a(s)}L${o.join(`L`)}L${i(t.L-.03)} ${a(s)}z" fill="#8b9299"/>${u}</svg>`}var Es=null;function ec(e){(Es??=new AudioContext).resume();let t=Es.currentTime,n=t+2.6,r=Es.createGain(),i=Es.createBiquadFilter();r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(.16,t+.08),r.gain.setValueAtTime(.16,t+1.9),r.gain.linearRampToValueAtTime(0,n),i.type=`lowpass`,i.Q.value=2,i.connect(r).connect(Es.destination);let a=e.kind===`electric`,o=t=>a?90+t/11:t/60*(e.cyl/2),s=(n,r)=>{let i=Math.max(e.idle,300),a=e.redline*.96;n.setValueAtTime(o(i)*r,t),n.setValueAtTime(o(i)*r,t+.25),n.exponentialRampToValueAtTime(o(a)*r,t+1.15),n.setValueAtTime(o(a)*r,t+1.35),n.exponentialRampToValueAtTime(o(i)*r,t+2.2)};s(i.frequency,a?6:4.5);let c=a?[[`sine`,1,.5],[`triangle`,2.02,.2]]:[[`sawtooth`,1,.5],[`sawtooth`,.5,e.cyl>=8?.5:.25],[`square`,.25,e.cyl>=8?.3:.08],[`sawtooth`,1.503,.12]];for(let[e,r,a]of c){let o=Es.createOscillator(),c=Es.createGain();o.type=e,c.gain.value=a,s(o.frequency,r),o.connect(c).connect(i),o.start(t),o.stop(n)}}var tc={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},nc={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},rc=1e3,ic=1001,ac=1002,oc=1003,sc=1004,cc=1005,lc=1006,uc=1007,dc=1008,fc=1009,pc=1010,mc=1011,hc=1012,gc=1013,_c=1014,vc=1015,yc=1016,bc=1017,xc=1018,Sc=1020,Cc=35902,wc=35899,Tc=1021,Ec=1022,el=1023,tl=1026,nl=1027,rl=1028,il=1029,al=1030,ol=1031,sl=1033,cl=33776,ll=33777,ul=33778,dl=33779,fl=35840,pl=35841,ml=35842,hl=35843,gl=36196,_l=37492,vl=37496,yl=37488,bl=37489,xl=37490,Sl=37491,Cl=37808,wl=37809,Tl=37810,El=37811,eu=37812,tu=37813,nu=37814,ru=37815,iu=37816,au=37817,ou=37818,su=37819,cu=37820,lu=37821,uu=36492,du=36494,fu=36495,pu=36283,mu=36284,hu=36285,gu=36286,_u=2300,vu=2301,yu=2302,bu=2303,xu=2400,Su=2401,Cu=2402,wu=3200,Tu=`srgb`,Eu=`srgb-linear`,ed=`linear`,td=`srgb`,nd=7680,rd=35044,id=2e3;function ad(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var od={};function sd(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function cd(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function J(...e){e=cd(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Y(...e){e=cd(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ld(...e){let t=e.join(` `);t in od||(od[t]=!0,J(...e))}var ud={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},dd=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},fd=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),pd=1234567,md=Math.PI/180,hd=180/Math.PI;function gd(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(fd[e&255]+fd[e>>8&255]+fd[e>>16&255]+fd[e>>24&255]+`-`+fd[t&255]+fd[t>>8&255]+`-`+fd[t>>16&15|64]+fd[t>>24&255]+`-`+fd[n&63|128]+fd[n>>8&255]+`-`+fd[n>>16&255]+fd[n>>24&255]+fd[r&255]+fd[r>>8&255]+fd[r>>16&255]+fd[r>>24&255]).toLowerCase()}function _d(e,t,n){return Math.max(t,Math.min(n,e))}function vd(e,t){return(e%t+t)%t}function yd(e,t,n){return(1-n)*e+n*t}function bd(e){return 2**Math.floor(Math.log2(e))}function xd(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Sd(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=xd(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Cd(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=xd(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var wd={DEG2RAD:md,RAD2DEG:hd,generateUUID:gd,clamp:_d,euclideanModulo:vd,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:yd,damp:function(e,t,n,r){return yd(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(vd(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(pd=e);let t=pd+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*md},radToDeg:function(e){return e*hd},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:bd,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:J(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:Cd,denormalize:Sd},X=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_d(this.x,e.x,t.x),this.y=_d(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_d(this.x,e,t),this.y=_d(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_d(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_d(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Td=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:J(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_d(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ef.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ef.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_d(this.x,e.x,t.x),this.y=_d(this.y,e.y,t.y),this.z=_d(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_d(this.x,e,t),this.y=_d(this.y,e,t),this.z=_d(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_d(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ed.copy(this).projectOnVector(e),this.sub(Ed)}reflect(e){return this.sub(Ed.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_d(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ed=new Z,ef=new Td,tf=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ld(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(nf.makeScale(e,t)),this}rotate(e){return ld(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(nf.makeRotation(-e)),this}translate(e,t){return ld(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(nf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nf=new tf,rf=new tf().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),af=new tf().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),of=function(){let e={enabled:!0,workingColorSpace:Eu,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=sf(e.r),e.g=sf(e.g),e.b=sf(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=cf(e.r),e.g=cf(e.g),e.b=cf(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ed:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Eu]:{primaries:t,whitePoint:r,transfer:ed,toXYZ:rf,fromXYZ:af,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Tu},outputColorSpaceConfig:{drawingBufferColorSpace:Tu}},[Tu]:{primaries:t,whitePoint:r,transfer:td,toXYZ:rf,fromXYZ:af,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Tu}}}),e}();function sf(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function cf(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var lf,uf=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lf===void 0&&(lf=ad(`canvas`)),lf.width=e.width,lf.height=e.height;let t=lf.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=lf}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ad(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=sf(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(sf(t[e]/255)*255):t[e]=sf(t[e]);return{data:t,width:e.width,height:e.height}}return J(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},df=0,ff=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=gd(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(pf(r[t].image)):e.push(pf(r[t]))}else e=pf(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function pf(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?uf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(J(`Texture: Unable to serialize Texture.`),{})}var mf=0,hf=new Z,gf=class e extends dd{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ic,i=ic,a=lc,o=dc,s=el,c=fc,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=gd(),this.name=``,this.source=new ff(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new X(0,0),this.repeat=new X(1,1),this.center=new X(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tf,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hf).x}get height(){return this.source.getSize(hf).y}get depth(){return this.source.getSize(hf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){J(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?J(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rc:e.x-=Math.floor(e.x);break;case ic:e.x=e.x<0?0:1;break;case ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case rc:e.y-=Math.floor(e.y);break;case ic:e.y=e.y<0?0:1;break;case ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gf.DEFAULT_IMAGE=null,gf.DEFAULT_MAPPING=300,gf.DEFAULT_ANISOTROPY=1;var _f=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_d(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_d(this.x,e.x,t.x),this.y=_d(this.y,e.y,t.y),this.z=_d(this.z,e.z,t.z),this.w=_d(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_d(this.x,e,t),this.y=_d(this.y,e,t),this.z=_d(this.z,e,t),this.w=_d(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_d(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vf=class extends dd{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:lc,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _f(0,0,e,t),this.scissorTest=!1,this.viewport=new _f(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new gf({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:lc,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ff(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},yf=class extends vf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bf=class extends gf{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=oc,this.minFilter=oc,this.wrapR=ic,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},xf=class extends gf{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=oc,this.minFilter=oc,this.wrapR=ic,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Sf=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Cf.setFromMatrixColumn(e,0).length(),i=1/Cf.setFromMatrixColumn(e,1).length(),a=1/Cf.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tf,e,Ef)}lookAt(e,t,n){let r=this.elements;return np.subVectors(e,t),np.lengthSq()===0&&(np.z=1),np.normalize(),ep.crossVectors(n,np),ep.lengthSq()===0&&(Math.abs(n.z)===1?np.x+=1e-4:np.z+=1e-4,np.normalize(),ep.crossVectors(n,np)),ep.normalize(),tp.crossVectors(np,ep),r[0]=ep.x,r[4]=tp.x,r[8]=np.x,r[1]=ep.y,r[5]=tp.y,r[9]=np.y,r[2]=ep.z,r[6]=tp.z,r[10]=np.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Cf.set(r[0],r[1],r[2]).length(),o=Cf.set(r[4],r[5],r[6]).length(),s=Cf.set(r[8],r[9],r[10]).length();i<0&&(a=-a),wf.copy(this);let c=1/a,l=1/o,u=1/s;return wf.elements[0]*=c,wf.elements[1]*=c,wf.elements[2]*=c,wf.elements[4]*=l,wf.elements[5]*=l,wf.elements[6]*=l,wf.elements[8]*=u,wf.elements[9]*=u,wf.elements[10]*=u,t.setFromRotationMatrix(wf),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=id,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=id,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Cf=new Z,wf=new Sf,Tf=new Z(0,0,0),Ef=new Z(1,1,1),ep=new Z,tp=new Z,np=new Z,rp=new Sf,ip=new Td,ap=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(_d(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-_d(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(_d(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-_d(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(_d(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-_d(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:J(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ip.setFromEuler(this),this.setFromQuaternion(ip,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ap.DEFAULT_ORDER=`XYZ`;var op=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},sp=0,cp=new Z,lp=new Td,up=new Sf,dp=new Z,fp=new Z,pp=new Z,mp=new Td,hp=new Z(1,0,0),gp=new Z(0,1,0),_p=new Z(0,0,1),vp={type:`added`},yp={type:`removed`},bp={type:`childadded`,child:null},xp={type:`childremoved`,child:null},Sp=!0,Cp=!0,wp=class e extends dd{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=gd(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Z,n=new ap,r=new Td,i=new Z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Sf},normalMatrix:{value:new tf}}),this.matrix=new Sf,this.matrixWorld=new Sf,this.matrixAutoUpdate=Sp,this.matrixWorldAutoUpdate=Cp,this.matrixWorldNeedsUpdate=!1,this.layers=new op,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lp.setFromAxisAngle(e,t),this.quaternion.multiply(lp),this}rotateOnWorldAxis(e,t){return lp.setFromAxisAngle(e,t),this.quaternion.premultiply(lp),this}rotateX(e){return this.rotateOnAxis(hp,e)}rotateY(e){return this.rotateOnAxis(gp,e)}rotateZ(e){return this.rotateOnAxis(_p,e)}translateOnAxis(e,t){return cp.copy(e).applyQuaternion(this.quaternion),this.position.add(cp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hp,e)}translateY(e){return this.translateOnAxis(gp,e)}translateZ(e){return this.translateOnAxis(_p,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(up.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dp.copy(e):dp.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),fp.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?up.lookAt(fp,dp,this.up):up.lookAt(dp,fp,this.up),this.quaternion.setFromRotationMatrix(up),r&&(up.extractRotation(r.matrixWorld),lp.setFromRotationMatrix(up),this.quaternion.premultiply(lp.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?Y(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vp),bp.child=e,this.dispatchEvent(bp),bp.child=null):Y(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yp),xp.child=e,this.dispatchEvent(xp),xp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),up.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),up.multiply(e.parent.matrixWorld)),e.applyMatrix4(up),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vp),bp.child=e,this.dispatchEvent(bp),bp.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fp,e,pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fp,mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ld(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Sp}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ld(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Sp=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ld(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Cp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ld(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Cp=e}};wp.DEFAULT_UP=new Z(0,1,0);var Tp=class extends wp{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ep={type:`move`},em=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tp,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tp,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tp,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ep)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tp;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},tm={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},nm={h:0,s:0,l:0},rm={h:0,s:0,l:0};function im(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var am=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tu){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,of.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=of.workingColorSpace){return this.r=e,this.g=t,this.b=n,of.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=of.workingColorSpace){if(e=vd(e,1),t=_d(t,0,1),n=_d(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=im(i,r,e+1/3),this.g=im(i,r,e),this.b=im(i,r,e-1/3)}return of.colorSpaceToWorking(this,r),this}setStyle(e,t=Tu){function n(t){t!==void 0&&parseFloat(t)<1&&J(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:J(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);J(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tu){let n=tm[e.toLowerCase()];return n===void 0?J(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sf(e.r),this.g=sf(e.g),this.b=sf(e.b),this}copyLinearToSRGB(e){return this.r=cf(e.r),this.g=cf(e.g),this.b=cf(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tu){return of.workingToColorSpace(om.copy(this),e),Math.round(_d(om.r*255,0,255))*65536+Math.round(_d(om.g*255,0,255))*256+Math.round(_d(om.b*255,0,255))}getHexString(e=Tu){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=of.workingColorSpace){of.workingToColorSpace(om.copy(this),t);let n=om.r,r=om.g,i=om.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=of.workingColorSpace){return of.workingToColorSpace(om.copy(this),t),e.r=om.r,e.g=om.g,e.b=om.b,e}getStyle(e=Tu){of.workingToColorSpace(om.copy(this),e);let t=om.r,n=om.g,r=om.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(nm),this.setHSL(nm.h+e,nm.s+t,nm.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(nm),e.getHSL(rm),nm.s===0&&(nm.h=rm.h),rm.s===0&&(rm.h=nm.h);let n=yd(nm.h,rm.h,t),r=yd(nm.s,rm.s,t),i=yd(nm.l,rm.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},om=new am;am.NAMES=tm;var sm=class extends wp{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ap,this.environmentIntensity=1,this.environmentRotation=new ap,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},cm=new Z,lm=new Z,um=new Z,dm=new Z,fm=new Z,pm=new Z,mm=new Z,hm=new Z,gm=new Z,_m=new Z,vm=new _f,ym=new _f,bm=new _f,xm=class e{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),cm.subVectors(e,t),r.cross(cm);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){cm.subVectors(r,t),lm.subVectors(n,t),um.subVectors(e,t);let a=cm.dot(cm),o=cm.dot(lm),s=cm.dot(um),c=lm.dot(lm),l=lm.dot(um),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,dm)!==null&&dm.x>=0&&dm.y>=0&&dm.x+dm.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,dm)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,dm.x),s.addScaledVector(a,dm.y),s.addScaledVector(o,dm.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return vm.setScalar(0),ym.setScalar(0),bm.setScalar(0),vm.fromBufferAttribute(e,t),ym.fromBufferAttribute(e,n),bm.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(vm,i.x),a.addScaledVector(ym,i.y),a.addScaledVector(bm,i.z),a}static isFrontFacing(e,t,n,r){return cm.subVectors(n,t),lm.subVectors(e,t),cm.cross(lm).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cm.subVectors(this.c,this.b),lm.subVectors(this.a,this.b),cm.cross(lm).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;fm.subVectors(r,n),pm.subVectors(i,n),hm.subVectors(e,n);let s=fm.dot(hm),c=pm.dot(hm);if(s<=0&&c<=0)return t.copy(n);gm.subVectors(e,r);let l=fm.dot(gm),u=pm.dot(gm);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(fm,a);_m.subVectors(e,i);let f=fm.dot(_m),p=pm.dot(_m);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(pm,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return mm.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(mm,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(fm,a).addScaledVector(pm,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sm=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wm.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wm.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,wm):wm.fromBufferAttribute(r,t),wm.applyMatrix4(e.matrixWorld),this.expandByPoint(wm);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Tm.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Tm.copy(e.boundingBox)),Tm.applyMatrix4(e.matrixWorld),this.union(Tm)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,wm),wm.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ah),oh.subVectors(this.max,ah),Em.subVectors(e.a,ah),eh.subVectors(e.b,ah),th.subVectors(e.c,ah),!uh(lh,Em,eh,th,oh)))return!1;nh.subVectors(eh,Em),rh.subVectors(th,eh),ih.subVectors(Em,th);let t=[0,-nh.z,nh.y,0,-rh.z,rh.y,0,-ih.z,ih.y,nh.z,0,-nh.x,rh.z,0,-rh.x,ih.z,0,-ih.x,-nh.y,nh.x,0,-rh.y,rh.x,0,-ih.y,ih.x,0];return uh(t,Em,eh,th,oh)?(sh.crossVectors(nh,rh),t=[sh.x,sh.y,sh.z],uh(t,Em,eh,th,oh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wm).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wm).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Cm[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cm[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cm[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cm[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cm[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cm[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cm[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cm[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cm)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Cm=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],wm=new Z,Tm=new Sm,Em=new Z,eh=new Z,th=new Z,nh=new Z,rh=new Z,ih=new Z,ah=new Z,oh=new Z,sh=new Z,ch=new Z,lh=[1,0,0,0,1,0,0,0,1];function uh(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ch.fromArray(e,a);let o=i.x*Math.abs(ch.x)+i.y*Math.abs(ch.y)+i.z*Math.abs(ch.z),s=t.dot(ch),c=n.dot(ch),l=r.dot(ch);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var dh=new Z,fh=new X,ph=0,mh=class extends dd{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ph++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=rd,this.updateRanges=[],this.gpuType=vc,this.version=0,this._normalizationScale=e===void 0?void 0:xd(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fh.fromBufferAttribute(this,t),fh.applyMatrix3(e),this.setXY(t,fh.x,fh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dh.fromBufferAttribute(this,t),dh.applyMatrix3(e),this.setXYZ(t,dh.x,dh.y,dh.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dh.fromBufferAttribute(this,t),dh.applyMatrix4(e),this.setXYZ(t,dh.x,dh.y,dh.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dh.fromBufferAttribute(this,t),dh.applyNormalMatrix(e),this.setXYZ(t,dh.x,dh.y,dh.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dh.fromBufferAttribute(this,t),dh.transformDirection(e),this.setXYZ(t,dh.x,dh.y,dh.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Sd(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Cd(e,this.array):Math.round(e*t)}},hh=class extends mh{constructor(e,t,n){super(new Uint16Array(e),t,n)}},gh=class extends mh{constructor(e,t,n){super(new Uint32Array(e),t,n)}},_h=class extends mh{constructor(e,t,n){super(new Float32Array(e),t,n)}},vh=new Sm,yh=new Z,bh=new Z,xh=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?vh.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yh.subVectors(e,this.center);let t=yh.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(yh,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yh.copy(e.center).add(bh)),this.expandByPoint(yh.copy(e.center).sub(bh)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sh=0,Ch=new Sf,wh=new wp,Th=new Z,Eh=new Sm,eg=new Sm,tg=new Z,ng=new Z,rg=new Z,ig=class e extends dd{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=gd(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?gh:hh)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new tf().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ch.makeRotationFromQuaternion(e),this.applyMatrix4(Ch),this}rotateX(e){return Ch.makeRotationX(e),this.applyMatrix4(Ch),this}rotateY(e){return Ch.makeRotationY(e),this.applyMatrix4(Ch),this}rotateZ(e){return Ch.makeRotationZ(e),this.applyMatrix4(Ch),this}translate(e,t,n){return Ch.makeTranslation(e,t,n),this.applyMatrix4(Ch),this}scale(e,t,n){return Ch.makeScale(e,t,n),this.applyMatrix4(Ch),this}lookAt(e){return wh.lookAt(e),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Th).negate(),this.translate(Th.x,Th.y,Th.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new _h(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&J(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sm);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Y(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Eh.setFromBufferAttribute(n),this.morphTargetsRelative?(ng.addVectors(this.boundingBox.min,Eh.min),rg.addVectors(this.boundingBox.max,Eh.max),this.boundingBox.expandByPoint(ng),this.boundingBox.expandByPoint(rg)):(this.boundingBox.expandByPoint(Eh.min),this.boundingBox.expandByPoint(Eh.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Y(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xh);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Y(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Z,1/0);else if(e){let n=this.boundingSphere.center;if(Eh.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];eg.setFromBufferAttribute(n),this.morphTargetsRelative?(ng.addVectors(Eh.min,eg.min),rg.addVectors(Eh.max,eg.max),Eh.expandByPoint(ng),Eh.expandByPoint(rg)):(Eh.expandByPoint(eg.min),Eh.expandByPoint(eg.max))}Eh.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)tg.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(tg));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)tg.fromBufferAttribute(a,t),o&&(Th.fromBufferAttribute(e,t),tg.add(Th)),r=Math.max(r,n.distanceToSquared(tg))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Y(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Y(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new mh(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Z,s[e]=new Z;let l=new Z,u=new Z,d=new Z,f=new X,p=new X,m=new X,h=new Z,g=new Z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Z,b=new Z,x=new Z,S=new Z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new mh(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Z,i=new Z,a=new Z,o=new Z,s=new Z,c=new Z,l=new Z,u=new Z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tg.fromBufferAttribute(e,t),tg.normalize(),e.setXYZ(t,tg.x,tg.y,tg.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new mh(a,r,i)}if(this.index===null)return J(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ag=new Z,og=new Z,sg=new tf,cg=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ag.subVectors(n,t).cross(og.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ag),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sg.getNormalMatrix(e),r=this.coplanarPoint(ag).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lg=0,ug=class extends dd{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=gd(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new am(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nd,this.stencilZFail=nd,this.stencilZPass=nd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){J(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?J(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new am().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new cg().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new X().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new X().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},dg=new Z,fg=new Z,pg=new Z,mg=new Z,hg=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dg)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dg.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dg.copy(this.origin).addScaledVector(this.direction,t),dg.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){fg.copy(e).add(t).multiplyScalar(.5),pg.copy(t).sub(e).normalize(),mg.copy(this.origin).sub(fg);let i=e.distanceTo(t)*.5,a=-this.direction.dot(pg),o=mg.dot(this.direction),s=-mg.dot(pg),c=mg.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(fg).addScaledVector(pg,d),f}intersectSphere(e,t){if(e.radius<0)return null;dg.subVectors(e.center,this.origin);let n=dg.dot(this.direction),r=dg.dot(dg)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,dg)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,I=T-P*D,L=E-F*D,te=O-P*A,R=k-F*A,z=j-P*N,B=M-F*N,ne=z*R-B*te,re=I*B-L*z,ie=te*L-R*I;if(r){if(ne<0||re<0||ie<0)return null}else if((ne<0||re<0||ie<0)&&(ne>0||re>0||ie>0))return null;let ae=ne+re+ie;if(ae===0)return null;let oe=ee*(ne*D+re*A+ie*N);return(ae>0?oe<0:oe>0)?null:this.at(oe/ae,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gg=class extends ug{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new am(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ap,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_g=new Sf,vg=new hg,yg=new xh,bg=new Z,xg=new Z,Sg=new Z,Cg=new Z,wg=new Z,Tg=new Z,Eg=new Z,e_=new X,t_=new X,n_=new X,r_=new _f,i_=new _f,a_=new Z,o_=new Z,s_=class extends wp{constructor(e=new ig,t=new gg){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){i_.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(r_.fromBufferAttribute(a[e],t),o?i_.addScaledVector(r_,r):i_.addScaledVector(r_.sub(n),r))}n.add(i_)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yg.copy(n.boundingSphere),yg.applyMatrix4(i),vg.copy(e.ray).recast(e.near),yg.containsPoint(vg.origin)===!1&&(vg.intersectSphere(yg,bg)===null||vg.origin.distanceToSquared(bg)>(e.far-e.near)**2)||(_g.copy(i).invert(),vg.copy(e.ray).applyMatrix4(_g),(n.boundingBox===null||vg.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,vg)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=c_(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=c_(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=c_(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=c_(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function c_(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,xg),e.getVertexAttribute(`position`,c,Sg),e.getVertexAttribute(`position`,l,Cg);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;o_.copy(s),o_.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(o_);return c<n.near||c>n.far?null:{distance:c,point:o_.clone(),object:e}}(e,t,n,r,xg,Sg,Cg,a_);if(u){let t=new Z;xm.getBarycoord(a_,xg,Sg,Cg,t),i&&(e.getVertexAttribute(`uv`,s,e_),e.getVertexAttribute(`uv`,c,t_),e.getVertexAttribute(`uv`,l,n_),u.uv=new X().addScaledVector(e_,t.x).addScaledVector(t_,t.y).addScaledVector(n_,t.z)),a&&(e.getVertexAttribute(`uv1`,s,e_),e.getVertexAttribute(`uv1`,c,t_),e.getVertexAttribute(`uv1`,l,n_),u.uv1=new X().addScaledVector(e_,t.x).addScaledVector(t_,t.y).addScaledVector(n_,t.z)),o&&(e.getVertexAttribute(`normal`,s,wg),e.getVertexAttribute(`normal`,c,Tg),e.getVertexAttribute(`normal`,l,Eg),u.normal=new Z().addScaledVector(wg,t.x).addScaledVector(Tg,t.y).addScaledVector(Eg,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new Z,materialIndex:0};xm.getNormal(xg,Sg,Cg,n.normal),u.face=n,u.barycoord=t}return u}var l_=class extends gf{constructor(e=null,t=1,n=1,r,i,a,o,s,c=oc,l=oc,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},u_=new xh,d_=new X(.5,.5),f_=new Z,p_=class{constructor(e=new cg,t=new cg,n=new cg,r=new cg,i=new cg,a=new cg){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=id,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),u_.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),u_.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(u_)}intersectsSprite(e){return u_.center.set(0,0,0),u_.radius=.7071067811865476+d_.distanceTo(e.center),u_.applyMatrix4(e.matrixWorld),this.intersectsSphere(u_)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(f_.x=r.normal.x>0?e.max.x:e.min.x,f_.y=r.normal.y>0?e.max.y:e.min.y,f_.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(f_)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},m_=new Sf,h_=class e{constructor(){this.coordinateSystem=id,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];m_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new p_),n[e].setFromProjectionMatrix(m_,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new p_),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},g_=class extends gf{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},__=class extends gf{constructor(e,t,n=_c,r,i,a,o=oc,s=oc,c,l=tl,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ff(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},v_=class extends __{constructor(e,t=_c,n=301,r,i,a=oc,o=oc,s,c=tl){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},y_=class extends gf{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},b_=class e extends ig{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new _h(c,3)),this.setAttribute(`normal`,new _h(l,3)),this.setAttribute(`uv`,new _h(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},x_=class e extends ig{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new Z,l=new X;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new _h(a,3)),this.setAttribute(`normal`,new _h(o,3)),this.setAttribute(`uv`,new _h(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},S_=class e extends ig{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new _h(p,3)),this.setAttribute(`normal`,new _h(m,3)),this.setAttribute(`uv`,new _h(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},C_=class e extends ig{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new Z,d=new Z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new _h(p,3)),this.setAttribute(`normal`,new _h(m,3)),this.setAttribute(`uv`,new _h(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},w_=class extends ug{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new am(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function T_(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(e1(i))i.isRenderTargetTexture?(J(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(e1(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function E_(e){let t={};for(let n=0;n<e.length;n++){let r=T_(e[n]);for(let e in r)t[e]=r[e]}return t}function e1(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function t1(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:of.workingColorSpace}var n1={clone:T_,merge:E_},r1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,a1=class extends ug{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r1,this.fragmentShader=i1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=T_(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new am().setHex(r.value);break;case`v2`:this.uniforms[n].value=new X().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new _f().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new tf().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Sf().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},o1=class extends a1{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},s1=class extends ug{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new am(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new am(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ap,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},c1=class extends s1{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new X(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new am(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new am(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new am(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return _d(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ld(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ld(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},l1=class extends ug{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},u1=class extends ug{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function d1(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function f1(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var p1=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},m1=class extends p1{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Su:i=e,o=2*t-n;break;case Cu:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Su:a=e,s=2*n-t;break;case Cu:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},h1=class extends p1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},g1=class extends p1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_1=class extends p1{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=b1(n,t,g,y,r);i[p]=v1(x,o,_,b,m)}return i}};function v1(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function y1(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function b1(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=v1(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=y1(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var x1=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=d1(t,this.TimeBufferType),this.values=d1(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:d1(e.times,Array),values:d1(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),f1(e.settings)&&(n.settings={inTangents:d1(e.settings.inTangents,Array),outTangents:d1(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new g1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new h1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new m1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _1(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _u:t=this.InterpolantFactoryMethodDiscrete;break;case vu:t=this.InterpolantFactoryMethodLinear;break;case yu:t=this.InterpolantFactoryMethodSmooth;break;case bu:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return J(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _u;case this.InterpolantFactoryMethodLinear:return vu;case this.InterpolantFactoryMethodSmooth:return yu;case this.InterpolantFactoryMethodBezier:return bu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;f1(this.settings)&&(S1(this.settings.inTangents,e),S1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;f1(this.settings)&&(C1(this.settings.inTangents,e),C1(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Y(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Y(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Y(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Y(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Y(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===yu,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,f1(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function S1(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function C1(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}x1.prototype.ValueTypeName=``,x1.prototype.TimeBufferType=Float32Array,x1.prototype.ValueBufferType=Float32Array,x1.prototype.DefaultInterpolation=vu;var w1=class extends x1{constructor(e,t,n){super(e,t,n)}};w1.prototype.ValueTypeName=`bool`,w1.prototype.ValueBufferType=Array,w1.prototype.DefaultInterpolation=_u,w1.prototype.InterpolantFactoryMethodLinear=void 0,w1.prototype.InterpolantFactoryMethodSmooth=void 0;var T1=class extends x1{constructor(e,t,n,r){super(e,t,n,r)}};T1.prototype.ValueTypeName=`color`;var E1=class extends x1{constructor(e,t,n,r){super(e,t,n,r)}};E1.prototype.ValueTypeName=`number`;var e0=class extends p1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Td.slerpFlat(i,0,a,c-o,a,c,s);return i}},t0=class extends x1{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new e0(this.times,this.values,this.getValueSize(),e)}};t0.prototype.ValueTypeName=`quaternion`,t0.prototype.InterpolantFactoryMethodSmooth=void 0;var n0=class extends x1{constructor(e,t,n){super(e,t,n)}};n0.prototype.ValueTypeName=`string`,n0.prototype.ValueBufferType=Array,n0.prototype.DefaultInterpolation=_u,n0.prototype.InterpolantFactoryMethodLinear=void 0,n0.prototype.InterpolantFactoryMethodSmooth=void 0;var r0=class extends x1{constructor(e,t,n,r){super(e,t,n,r)}};r0.prototype.ValueTypeName=`vector`;var i0=class extends wp{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new am(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},a0=new Sf,o0=new Z,s0=new Z,c0=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new X(512,512),this.mapType=fc,this.map=null,this.mapPass=null,this.matrix=new Sf,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new p_,this._frameExtents=new X(1,1),this._viewportCount=1,this._viewports=[new _f(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;o0.setFromMatrixPosition(e.matrixWorld),t.position.copy(o0),s0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(s0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){a0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(a0,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(a0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},l0=new Z,u0=new Td,d0=new Z,f0=class extends wp{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Sf,this.projectionMatrix=new Sf,this.projectionMatrixInverse=new Sf,this.coordinateSystem=id,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(l0,u0,d0),d0.x===1&&d0.y===1&&d0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(l0,u0,d0.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(l0,u0,d0),d0.x===1&&d0.y===1&&d0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(l0,u0,d0.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},p0=new Z,m0=new X,h0=new X,g0=class extends f0{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(md*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hd*2*Math.atan(Math.tan(md*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){p0.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(p0.x,p0.y).multiplyScalar(-e/p0.z),p0.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(p0.x,p0.y).multiplyScalar(-e/p0.z)}getViewSize(e,t){return this.getViewBounds(e,m0,h0),t.subVectors(h0,m0)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(md*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_0=class extends f0{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},v0=class extends c0{constructor(){super(new _0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},y0=class extends i0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(wp.DEFAULT_UP),this.updateMatrix(),this.target=new wp,this.shadow=new v0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},b0=-90,x0=1,S0=class extends wp{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new g0(b0,x0,e,t);r.layers=this.layers,this.add(r);let i=new g0(b0,x0,e,t);i.layers=this.layers,this.add(i);let a=new g0(b0,x0,e,t);a.layers=this.layers,this.add(a);let o=new g0(b0,x0,e,t);o.layers=this.layers,this.add(o);let s=new g0(b0,x0,e,t);s.layers=this.layers,this.add(s);let c=new g0(b0,x0,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},C0=class extends g0{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},w0=RegExp(`[\\[\\]\\.:\\/]`,`g`),T0=`[^\\[\\]\\.:\\/]`,E0=`((?:WC+[\\/:])*)`.replace(`WC`,T0),ev=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,T0),tv=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,T0),nv=RegExp(`^`+E0+`([^\\[\\]:\\/]+)?`+ev+tv+`$`),rv=[`material`,`materials`,`bones`,`map`],iv=[`__proto__`,`constructor`,`prototype`],av=class{constructor(e,t,n){let r=n||ov.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ov=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(w0,``)}static parseTrackName(e){let t=nv.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);rv.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){J(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(iv.includes(r)||iv.includes(n.objectIndex)||iv.includes(i)||iv.includes(a)){Y(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Y(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Y(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Y(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Y(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Y(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Y(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Y(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Y(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Y(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Y(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){Y(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ov.Composite=av,ov.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ov.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ov.prototype.GetterByBindingType=[ov.prototype._getValue_direct,ov.prototype._getValue_array,ov.prototype._getValue_arrayElement,ov.prototype._getValue_toArray],ov.prototype.SetterByBindingTypeAndVersioning=[[ov.prototype._setValue_direct,ov.prototype._setValue_direct_setNeedsUpdate,ov.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ov.prototype._setValue_array,ov.prototype._setValue_array_setNeedsUpdate,ov.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ov.prototype._setValue_arrayElement,ov.prototype._setValue_arrayElement_setNeedsUpdate,ov.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ov.prototype._setValue_fromArray,ov.prototype._setValue_fromArray_setNeedsUpdate,ov.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sv=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=_d(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(_d(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var cv=class extends dd{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function lv(e,t,n,r){let i=function(e){switch(e){case fc:case pc:return{byteLength:1,components:1};case hc:case mc:case yc:return{byteLength:2,components:1};case bc:case xc:return{byteLength:2,components:4};case _c:case gc:case vc:return{byteLength:4,components:1};case Cc:case wc:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case Tc:return e*t;case rl:case il:return e*t/i.components*i.byteLength;case al:case ol:return e*t*2/i.components*i.byteLength;case Ec:return e*t*3/i.components*i.byteLength;case el:case sl:return e*t*4/i.components*i.byteLength;case cl:case ll:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ul:case dl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pl:case hl:return Math.max(e,16)*Math.max(t,8)/4;case fl:case ml:return Math.max(e,8)*Math.max(t,8)/2;case gl:case _l:case yl:case bl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case vl:case xl:case Sl:case Cl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case El:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case eu:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case tu:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case nu:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ru:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case iu:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case au:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ou:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case su:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case cu:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case lu:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case uu:case du:case fu:return Math.ceil(e/4)*Math.ceil(t/4)*16;case pu:case mu:return Math.ceil(e/4)*Math.ceil(t/4)*8;case hu:case gu:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?J(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function uv(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function dv(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var fv={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},pv=class extends yf{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new g_(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new b_(5,5,5),i=new a1({name:`CubemapFromEquirect`,uniforms:T_(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new s_(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=lc),new S0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},mv=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new S0(1,10,null),this._boxMesh=new s_(new b_(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=vv(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_v(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vv(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_v(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hv(e,t,n){return new pv(e,{minFilter:dc,generateMipmaps:t,type:yc,colorSpace:Eu,depthBuffer:n})}function gv(e,t,n){return new a1({name:e,uniforms:t,vertexShader:fv.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _v(e){return gv(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function vv(e){return gv(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yv=256,bv=256,xv=512,Sv=class{constructor(e){this._cubeMapGenerator=new mv(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(bd(6/i),16),yv),o=Math.min(2*a,bv),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hv(a,!1,!1),n.texture.minFilter=lc);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gv(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(bd(n),bv),xv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hv(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Q={common:{diffuse:{value:new am(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new tf},alphaMap:{value:null},alphaMapTransform:{value:new tf},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tf}},envmap:{envMap:{value:null},envMapRotation:{value:new tf},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tf}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tf}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tf},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tf},normalScale:{value:new X(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tf},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tf}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tf}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tf}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new am(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new am(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tf},alphaTest:{value:0},uvTransform:{value:new tf}},sprite:{diffuse:{value:new am(0xffffff)},opacity:{value:1},center:{value:new X(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tf},alphaMap:{value:null},alphaMapTransform:{value:new tf},alphaTest:{value:0}}},Cv={basic:{uniforms:E_([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:fv.meshbasic_vert,fragmentShader:fv.meshbasic_frag},lambert:{uniforms:E_([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new am(0)},envMapIntensity:{value:1}}]),vertexShader:fv.meshlambert_vert,fragmentShader:fv.meshlambert_frag},phong:{uniforms:E_([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new am(0)},specular:{value:new am(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fv.meshphong_vert,fragmentShader:fv.meshphong_frag},standard:{uniforms:E_([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new am(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fv.meshphysical_vert,fragmentShader:fv.meshphysical_frag},toon:{uniforms:E_([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new am(0)}}]),vertexShader:fv.meshtoon_vert,fragmentShader:fv.meshtoon_frag},matcap:{uniforms:E_([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:fv.meshmatcap_vert,fragmentShader:fv.meshmatcap_frag},points:{uniforms:E_([Q.points,Q.fog]),vertexShader:fv.points_vert,fragmentShader:fv.points_frag},dashed:{uniforms:E_([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fv.linedashed_vert,fragmentShader:fv.linedashed_frag},depth:{uniforms:E_([Q.common,Q.displacementmap]),vertexShader:fv.depth_vert,fragmentShader:fv.depth_frag},normal:{uniforms:E_([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:fv.meshnormal_vert,fragmentShader:fv.meshnormal_frag},sprite:{uniforms:E_([Q.sprite,Q.fog]),vertexShader:fv.sprite_vert,fragmentShader:fv.sprite_frag},background:{uniforms:{uvTransform:{value:new tf},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fv.background_vert,fragmentShader:fv.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tf}},vertexShader:fv.backgroundCube_vert,fragmentShader:fv.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fv.cube_vert,fragmentShader:fv.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fv.equirect_vert,fragmentShader:fv.equirect_frag},distance:{uniforms:E_([Q.common,Q.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fv.distance_vert,fragmentShader:fv.distance_frag},shadow:{uniforms:E_([Q.lights,Q.fog,{color:{value:new am(0)},opacity:{value:1}}]),vertexShader:fv.shadow_vert,fragmentShader:fv.shadow_frag}};Cv.physical={uniforms:E_([Cv.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tf},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tf},clearcoatNormalScale:{value:new X(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tf},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tf},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tf},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tf},sheen:{value:0},sheenColor:{value:new am(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tf},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tf},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tf},transmissionSamplerSize:{value:new X},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tf},attenuationDistance:{value:0},attenuationColor:{value:new am(0)},specularColor:{value:new am(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tf},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tf},anisotropyVector:{value:new X},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tf}}]),vertexShader:fv.meshphysical_vert,fragmentShader:fv.meshphysical_frag};var wv={r:0,b:0,g:0},Tv=new Sf,Ev=new tf;Ev.set(-1,0,0,0,1,0,0,0,1);function ey(e,t,n,r,i,a){let o=new am(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Sv(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(wv,t1(e)),n.buffers.color.setClear(wv.r,wv.g,wv.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new s_(new b_(1,1,1),new a1({name:`BackgroundCubeMaterial`,uniforms:T_(Cv.backgroundCube.uniforms),vertexShader:Cv.backgroundCube.vertexShader,fragmentShader:Cv.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ev),l.material.toneMapped=of.getTransfer(i.colorSpace)!==td,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new s_(new S_(2,2),new a1({name:`BackgroundMaterial`,uniforms:T_(Cv.background.uniforms),vertexShader:Cv.background.vertexShader,fragmentShader:Cv.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=of.getTransfer(i.colorSpace)!==td,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ty(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ny(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ry(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(J(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&J(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&J(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function iy(e){let t=this,n=null,r=0,i=!1,a=!1,o=new cg,s=new tf,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ay=256,oy=3,sy=20,cy=256,ly=16,uy=3,dy=new Z,fy=new am,py=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mv(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=dy}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(fy));let h=new S0(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ay,bd(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ay:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hv(e,!1,!1),n=Math.log2(e)-oy;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hv(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gv(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cy}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=gv(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ly}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ly);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-uy)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(cy*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gv(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function my(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new py(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new py(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new pv(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function hy(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ld(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gy(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?gh:hh)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function _y(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function vy(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Y(`WebGLInfo: Unknown draw mode:`,r)}}}}function yy(e,t,n){let r=new WeakMap,i=new _f;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new bf(h,p,m,u);g.type=vc,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new X(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function by(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var xy={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Sy(e,t,n,r,i,a){let o=new yf(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ig;u.setAttribute(`position`,new _h([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new _h([0,2,0,0,2,0],2));let d=new o1({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new s_(u,d),p=new _0(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new yf(t,n,{type:yc,depthBuffer:!1,stencilBuffer:!1}),c=new yf(t,n,{type:yc,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new __(t,n),a===!0&&(l.format=nl,l.type=Sc)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},of.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=xy[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Cy=new gf,wy=new __(1,1),Ty=new v_(1),Ey=new bf,e2=new xf,t2=new g_,n2=[],r2=[],i2=new Float32Array(16),a2=new Float32Array(9),o2=new Float32Array(4);function s2(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=n2[i];if(a===void 0&&(a=new Float32Array(i),n2[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function c2(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function l2(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function u2(e,t){let n=r2[t];n===void 0&&(n=new Int32Array(t),r2[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function d2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function f2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c2(n,t))return;e.uniform2fv(this.addr,t),l2(n,t)}}function p2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(c2(n,t))return;e.uniform3fv(this.addr,t),l2(n,t)}}function m2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c2(n,t))return;e.uniform4fv(this.addr,t),l2(n,t)}}function h2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c2(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),l2(n,t)}else{if(c2(n,r))return;o2.set(r),e.uniformMatrix2fv(this.addr,!1,o2),l2(n,r)}}function g2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c2(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),l2(n,t)}else{if(c2(n,r))return;a2.set(r),e.uniformMatrix3fv(this.addr,!1,a2),l2(n,r)}}function _2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c2(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),l2(n,t)}else{if(c2(n,r))return;i2.set(r),e.uniformMatrix4fv(this.addr,!1,i2),l2(n,r)}}function v2(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function y2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c2(n,t))return;e.uniform2iv(this.addr,t),l2(n,t)}}function b2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(c2(n,t))return;e.uniform3iv(this.addr,t),l2(n,t)}}function x2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c2(n,t))return;e.uniform4iv(this.addr,t),l2(n,t)}}function S2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function C2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c2(n,t))return;e.uniform2uiv(this.addr,t),l2(n,t)}}function w2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(c2(n,t))return;e.uniform3uiv(this.addr,t),l2(n,t)}}function T2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c2(n,t))return;e.uniform4uiv(this.addr,t),l2(n,t)}}function E2(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function e4(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?E2(wy):Cy,n.setTexture2D(t||a,i)}function t4(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||e2,i)}function n4(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?E2(Ty):t2,n.setTextureCube(t||a,i)}function r4(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ey,i)}function i4(e,t){e.uniform1fv(this.addr,t)}function a4(e,t){let n=s2(t,this.size,2);e.uniform2fv(this.addr,n)}function o4(e,t){let n=s2(t,this.size,3);e.uniform3fv(this.addr,n)}function s4(e,t){let n=s2(t,this.size,4);e.uniform4fv(this.addr,n)}function c4(e,t){let n=s2(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function l4(e,t){let n=s2(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function u4(e,t){let n=s2(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function d4(e,t){e.uniform1iv(this.addr,t)}function f4(e,t){e.uniform2iv(this.addr,t)}function p4(e,t){e.uniform3iv(this.addr,t)}function m4(e,t){e.uniform4iv(this.addr,t)}function h4(e,t){e.uniform1uiv(this.addr,t)}function g4(e,t){e.uniform2uiv(this.addr,t)}function _4(e,t){e.uniform3uiv(this.addr,t)}function v4(e,t){e.uniform4uiv(this.addr,t)}function y4(e,t,n){let r=this.cache,i=t.length,a=u2(n,i),o;c2(r,a)||(e.uniform1iv(this.addr,a),l2(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?E2(wy):Cy;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function b4(e,t,n){let r=this.cache,i=t.length,a=u2(n,i);c2(r,a)||(e.uniform1iv(this.addr,a),l2(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||e2,a[e])}function x4(e,t,n){let r=this.cache,i=t.length,a=u2(n,i),o;c2(r,a)||(e.uniform1iv(this.addr,a),l2(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?E2(Ty):t2;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function S4(e,t,n){let r=this.cache,i=t.length,a=u2(n,i);c2(r,a)||(e.uniform1iv(this.addr,a),l2(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ey,a[e])}var C4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return d2;case 35664:return f2;case 35665:return p2;case 35666:return m2;case 35674:return h2;case 35675:return g2;case 35676:return _2;case 5124:case 35670:return v2;case 35667:case 35671:return y2;case 35668:case 35672:return b2;case 35669:case 35673:return x2;case 5125:return S2;case 36294:return C2;case 36295:return w2;case 36296:return T2;case 35678:case 36198:case 36298:case 36306:case 35682:return e4;case 35679:case 36299:case 36307:return t4;case 35680:case 36300:case 36308:case 36293:return n4;case 36289:case 36303:case 36311:case 36292:return r4}}(t.type)}},w4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return i4;case 35664:return a4;case 35665:return o4;case 35666:return s4;case 35674:return c4;case 35675:return l4;case 35676:return u4;case 5124:case 35670:return d4;case 35667:case 35671:return f4;case 35668:case 35672:return p4;case 35669:case 35673:return m4;case 5125:return h4;case 36294:return g4;case 36295:return _4;case 36296:return v4;case 35678:case 36198:case 36298:case 36306:case 35682:return y4;case 35679:case 36299:case 36307:return b4;case 35680:case 36300:case 36308:case 36293:return x4;case 36289:case 36303:case 36311:case 36292:return S4}}(t.type)}},T4=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},E4=/(\w+)(\])?(\[|\.)?/g;function e3(e,t){e.seq.push(t),e.map[t.id]=t}function t3(e,t,n){let r=e.name,i=r.length;for(E4.lastIndex=0;;){let a=E4.exec(r),o=E4.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){e3(n,l===void 0?new C4(s,e,t):new w4(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new T4(s),e3(n,e)),n=e}}}var n3=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);t3(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function r3(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var i3=37297,a3=0,o3=new tf;function s3(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var c3={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},l3=new Z;function u3(e){return e!==``}function d3(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function f3(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p3=/^[ \t]*#include +<([\w\d./]+)>/gm;function m3(e){return e.replace(p3,h3)}function h3(e,t){let n=fv[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return m3(n)}var g3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _3(e){return e.replace(g3,v3)}function v3(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function y3(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var b3={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},x3={302:`ENVMAP_MODE_REFRACTION`},S3={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function C3(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return b3[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:x3[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:S3[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(u3).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(u3).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(u3).join(`
`)).length>0&&(g+=`
`)):(h=[y3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(u3).join(`
`),g=[y3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:fv.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=c3[t];return n===void 0?(J(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,fv.colorspace_pars_fragment,function(e,t){let n=function(e){of._getMatrix(o3,of.workingColorSpace,e);let t=`mat3( ${o3.elements.map(e=>e.toFixed(4))} )`;switch(of.getTransfer(e)){case ed:return[t,`LinearTransferOETF`];case td:return[t,`sRGBTransferOETF`];default:return J(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(of.getLuminanceCoefficients(l3),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${l3.x.toFixed(4)}, ${l3.y.toFixed(4)}, ${l3.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(u3).join(`
`)),o=m3(o),o=d3(o,n),o=f3(o,n),s=m3(s),s=d3(s,n),s=f3(s,n),o=_3(o),s=_3(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=r3(i,i.VERTEX_SHADER,v),x=r3(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=s3(i,b,`vertex`),n=s3(i,x,`fragment`);Y(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):J(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new n3(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,i3)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=a3++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var w3=0,T3=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new E3(e),t.set(e,n)),n}},E3=class{constructor(e){this.id=w3++,this.code=e,this.usedTimes=0}};function e6(e,t,n,r,i,a){let o=new op,s=new T3,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&J(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Cv[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,I=!!x,L=I&&x.isPMREMTexture===!0,te=!!i.aoMap,R=!!i.lightMap,z=!!i.bumpMap&&i.wireframe===!1,B=!!i.normalMap,ne=!!i.displacementMap,re=!!i.emissiveMap,ie=!!i.metalnessMap,ae=!!i.roughnessMap,oe=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=oe&&!!i.anisotropyMap,he=se&&!!i.clearcoatMap,ge=se&&!!i.clearcoatNormalMap,_e=se&&!!i.clearcoatRoughnessMap,V=ce&&!!i.diffuseRoughnessMap,ve=de&&!!i.iridescenceMap,ye=de&&!!i.iridescenceThicknessMap,be=fe&&!!i.sheenColorMap,H=fe&&!!i.sheenRoughnessMap,xe=!!i.specularMap,U=!!i.specularColorMap,Se=!!i.specularIntensityMap,Ce=pe&&!!i.transmissionMap,we=pe&&!!i.thicknessMap,Te=!!i.gradientMap,Ee=!!i.alphaMap,et=i.alphaTest>0,tt=!!i.alphaHash,nt=!!i.extensions,rt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(rt=e.toneMapping);let it=L?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,at={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:of.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:I,envMapMode:I&&x.mapping,envMapPMREM:L,envMapMaxLod:L?it.length-1:null,envMapSize:L?it[0].width:null,aoMap:te,lightMap:R,bumpMap:z,normalMap:B,displacementMap:ne,emissiveMap:re,normalMapObjectSpace:B&&i.normalMapType===1,normalMapTangentSpace:B&&i.normalMapType===0,packedNormalMap:B&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ie,roughnessMap:ae,anisotropy:oe,anisotropyMap:me,clearcoat:se,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:V,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:fe,sheenColorMap:be,sheenRoughnessMap:H,specularMap:xe,specularColorMap:U,specularIntensityMap:Se,transmission:pe,transmissionMap:Ce,thicknessMap:we,gradientMap:Te,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ee,alphaTest:et,alphaHash:tt,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:R&&p(i.lightMap.channel),bumpMapUv:z&&p(i.bumpMap.channel),normalMapUv:B&&p(i.normalMap.channel),displacementMapUv:ne&&p(i.displacementMap.channel),emissiveMapUv:re&&p(i.emissiveMap.channel),metalnessMapUv:ie&&p(i.metalnessMap.channel),roughnessMapUv:ae&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:V&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:H&&p(i.sheenRoughnessMap.channel),specularMapUv:xe&&p(i.specularMap.channel),specularColorMapUv:U&&p(i.specularColorMap.channel),specularIntensityMapUv:Se&&p(i.specularIntensityMap.channel),transmissionMapUv:Ce&&p(i.transmissionMap.channel),thicknessMapUv:we&&p(i.thicknessMap.channel),alphaMapUv:Ee&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(B||oe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||Ee),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&B===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:rt,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&of.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:re&&i.emissiveMap.isVideoTexture===!0&&of.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:nt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(nt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Cv[t];n=n1.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new C3(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function t6(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function n6(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function r6(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function i6(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||n6),r.length>1&&r.sort(t||r6),i.length>1&&i.sort(t||r6)}}}function a6(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new i6,e.set(t,[i])):n>=r.length?(i=new i6,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function o6(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Z,color:new am};break;case`SpotLight`:n={position:new Z,direction:new Z,color:new am,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Z,color:new am,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Z,skyColor:new am,groundColor:new am};break;case`RectAreaLight`:n={color:new am,position:new Z,halfWidth:new Z,halfHeight:new Z}}return e[t.id]=n,n}}}var s6=0;function c6(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function l6(e){let t=new o6,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new Z,a=new Sf,o=new Sf;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(c6);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=s6++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function u6(e){let t=new l6(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function d6(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new u6(e),t.set(n,[a])):r>=i.length?(a=new u6(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var f6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p6=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,m6=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],h6=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],g6=new Sf,_6=new Z,v6=new Z;function y6(e,t,n){let r=new p_,i=new X,a=new X,o=new _f,s=new l1,c=new u1,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new a1({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new X},radius:{value:4}},vertexShader:f6,fragmentShader:p6}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ig;m.setAttribute(`position`,new mh(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new s_(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(J(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){J(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){J(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new yf(i.x,i.y,{format:al,type:yc,minFilter:lc,magFilter:lc,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new __(i.x,i.y,vc),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=tl,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=oc,d.map.depthTexture.magFilter=oc}else l.isPointLight?(d.map=new pv(i.x),d.map.depthTexture=new v_(i.x,_c)):(d.map=new yf(i.x,i.y),d.map.depthTexture=new __(i.x,i.y,_c)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=tl,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=lc,d.map.depthTexture.magFilter=lc):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=oc,d.map.depthTexture.magFilter=oc);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),_6.setFromMatrixPosition(l.matrixWorld),e.position.copy(_6),v6.copy(e.position),v6.add(m6[t]),e.up.copy(h6[t]),e.lookAt(v6),e.updateMatrixWorld(),n.makeTranslation(-_6.x,-_6.y,-_6.z),g6.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(g6,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new yf(i.x,i.y,{format:al,type:yc}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function b6(e,t){let n=new function(){let t=!1,n=new _f,r=null,i=new _f(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ud[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new am(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),I=new _f().fromArray(F),L=new _f().fromArray(ee);function te(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=te(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),z(e.DEPTH_TEST),r.setFunc(3),ae(!1),oe(1),z(e.CULL_FACE),ie(0);function z(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function B(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ne={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ne[103]=e.MIN,ne[104]=e.MAX;let re={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ie(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(B(e.BLEND),p=!1);else if(p===!1&&(z(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Y(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Y(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Y(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Y(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ne[n],ne[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(re[r],re[i],re[o],re[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ae(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function oe(t){t===0?B(e.CULL_FACE):(z(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function se(t,n,i){t?(z(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):B(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:z,disable:B,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ie,setMaterial:function(t,a){t.side===2?B(e.CULL_FACE):z(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ae(o),t.blending===1&&t.transparent===!1?ie(0):ie(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ae,setCullFace:oe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:se,setScissorTest:function(t){t?z(e.SCISSOR_TEST):B(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new am(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,I.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function x6(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new X,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ad(`canvas`)}function v(e,t,n){let r=1,i=le(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),J(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&J(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];J(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||J(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ed:of.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,J(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)J(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)J(`WebGLRenderer: Texture marked for update but image is incomplete`);else{z(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=te(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=of.getPrimaries(of.workingColorSpace),r=o.colorSpace===``?null:of.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ce(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(L(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===nl,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=le(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let F={[rc]:e.REPEAT,[ic]:e.CLAMP_TO_EDGE,[ac]:e.MIRRORED_REPEAT},ee={[oc]:e.NEAREST,[sc]:e.NEAREST_MIPMAP_NEAREST,[cc]:e.NEAREST_MIPMAP_LINEAR,[lc]:e.LINEAR,[uc]:e.LINEAR_MIPMAP_NEAREST,[dc]:e.LINEAR_MIPMAP_LINEAR},I={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function L(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ld(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=oc,s=s!==1003&&s!==1006&&a.mipmaps.length>0?sc:oc),e.texParameteri(n,e.TEXTURE_WRAP_S,F[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,F[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,F[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ee[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ee[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,I[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function te(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function R(e,t,n){return Math.floor(Math.floor(e/n)/t)}function z(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=te(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=of.getPrimaries(of.workingColorSpace),r=o.colorSpace===``?null:of.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ce(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);L(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===nl,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=R(n.start,r.width,4),c=R(t.start,r.width,4);n.start<=i+1&&a===c&&R(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=lv(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=lv(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=le(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=le(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function B(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,oe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ne(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,oe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,oe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function re(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=oe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ie(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)re(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?re(i.__webglFramebuffer[0],t,0):re(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ne(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ne(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ae=[];function oe(e){return Math.min(i.maxSamples,e.samples)}function se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(of.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&J(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Y(`WebGLTextures: Unsupported texture color space:`,n)),t}function le(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&J(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?z(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?z(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&B(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ie(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&se(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=oe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ne(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),L(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)B(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else B(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),L(c,a),B(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),L(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)B(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else B(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ie(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ae.length=0,ae.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ae.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ae))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=B,this.useMultisampledRTT=se,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function S6(e,t){return{convert:function(n,r=``){let i,a=of.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var C6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w6=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,T6=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new y_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new a1({vertexShader:C6,fragmentShader:w6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new s_(new S_(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},E6=class extends dd{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new T6,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new X,C=null,w=null,T=new g0;T.viewport=new _f;let E=new g0;E.viewport=new _f;let D=[T,E],O=new C0,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new em,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new em,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new em,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&J(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&J(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?nl:tl,a=_.stencil?Sc:_c);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new yf(d.textureWidth,d.textureHeight,{format:el,type:fc,depthTexture:new __(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new yf(f.framebufferWidth,f.framebufferHeight,{format:el,type:fc,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=hd*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null,ee=new uv;ee.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new g0,o.layers.enable(n),o.viewport=new _f,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new y_,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},eb=new Sf,tb=new tf;tb.set(-1,0,0,0,1,0,0,0,1);function nb(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(eb.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(tb),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,t1(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function rb(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?J(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):J(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ib=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ab=null,ob=class{constructor(e={}){let{canvas:t=function(){let e=ad(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=fc}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([sl,ol,il]),g=new Set([fc,_c,hc,Sc,bc,xc]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Tu;let j=0,M=0,N=null,P=-1,F=null,ee=new _f,I=new _f,L=null,te=new am(0),R=0,z=t.width,B=t.height,ne=1,re=null,ie=null,ae=new _f(0,0,z,B),oe=new _f(0,0,z,B),se=!1,ce=new p_,le=new h_,ue=!1,de=!1,fe=new Sf,pe=new Z,me=new _f,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function _e(){return N===null?ne:1}let V=n;function ve(e,n){return t.getContext(e,n)}let ye,be,H,xe,U,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,mt,!1),t.addEventListener(`webglcontextrestored`,ht,!1),t.addEventListener(`webglcontextcreationerror`,gt,!1),V===null){let t=`webgl2`;if((V=ve(t,e))===null)throw ve(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}pt()}catch(e){throw t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),Y(`WebGLRenderer: `+e.message),e}function pt(){ye=new hy(V),ye.init(),ut=new S6(V,ye),be=new ry(V,ye,e,ut),H=new b6(V,ye),be.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),O=V.createFramebuffer(),k=V.createFramebuffer(),A=V.createFramebuffer(),xe=new vy(V),U=new t6,Se=new x6(V,ye,H,U,be,ut,xe),Ce=new my(T),we=new dv(V),dt=new ty(V,we),Te=new gy(V,we,xe,dt),Ee=new by(V,Te,we,dt,xe),st=new yy(V,be,Se),it=new iy(U),et=new e6(T,Ce,ye,be,dt,it),tt=new nb(T,U),nt=new a6,rt=new d6(ye),ot=new ey(T,Ce,H,Ee,p,s),at=new y6(T,Ee,be),ft=new rb(V,xe,be,H),ct=new ny(V,ye,xe),lt=new _y(V,ye,xe),xe.programs=et.programs,T.capabilities=be,T.extensions=ye,T.properties=U,T.renderLists=nt,T.shadowMap=at,T.state=H,T.info=xe}m!==1009&&(w=new Sy(m,t.width,t.height,o,r,i));let W=new E6(T,V);function mt(e){e.preventDefault(),sd(`WebGLRenderer: Context Lost.`),E=!0}function ht(){sd(`WebGLRenderer: Context Restored.`),E=!1;let e=xe.autoReset,t=at.enabled,n=at.autoUpdate,r=at.needsUpdate,i=at.type;pt(),xe.autoReset=e,at.enabled=t,at.autoUpdate=n,at.needsUpdate=r,at.type=i}function gt(e){Y(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _t(e){let t=e.target;t.removeEventListener(`dispose`,_t),function(e){(function(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){et.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&et.releaseShaderCache(e)})(e),U.remove(e)}(t)}function vt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ue===!0&&it.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,tn(e,t,r),e.side=0,e.needsUpdate=!0,tn(e,t,r),e.side=2):tn(e,t,r)}this.xr=W,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(e){e!==void 0&&e!==ne&&(ne=e,this.setSize(z,B,!1))},this.getSize=function(e){return e.set(z,B)},this.setSize=function(e,n,r=!0){W.isPresenting?J(`WebGLRenderer: Can't change size while VR device is presenting.`):(z=e,B=n,t.width=Math.floor(e*ne),t.height=Math.floor(n*ne),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(z*ne,B*ne).floor()},this.setDrawingBufferSize=function(e,n,r){z=e,B=n,ne=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)Y(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){J(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ee)},this.getViewport=function(e){return e.copy(ae)},this.setViewport=function(e,t,n,r){e.isVector4?ae.set(e.x,e.y,e.z,e.w):ae.set(e,t,n,r),H.viewport(ee.copy(ae).multiplyScalar(_e()).round())},this.getScissor=function(e){return e.copy(oe)},this.setScissor=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),H.scissor(I.copy(oe).multiplyScalar(_e()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(e){H.setScissorTest(se=e)},this.setOpaqueSort=function(e){re=e},this.setTransparentSort=function(e){ie=e},this.getClearColor=function(e){return e.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ot.getClearColor(),r=ot.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,V.clearBufferuiv(V.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,V.clearBufferiv(V.COLOR,0,v))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),w!==null&&w.dispose(),ot.dispose(),nt.dispose(),rt.dispose(),Se.dispose(),U.dispose(),Ce.dispose(),Ee.dispose(),Te.dispose(),dt.dispose(),ft.dispose(),et.dispose(),W.dispose(),W.removeEventListener(`sessionstart`,bt),W.removeEventListener(`sessionend`,xt),St.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=he);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=he),Se.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:of.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ce.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),b=x.state.lights;if(ue===!0&&(de===!0||e!==F)){let t=e===F&&r.id===P;it.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==it.numPlanes||v.numIntersection!==it.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===G(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):tn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(H.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(V,`projectionMatrix`,e.projectionMatrix),A.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(V,pe.setFromMatrixPosition(e.matrixWorld)),be.logarithmicDepthBuffer&&A.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(V,`sunShadowMap`,b.state.sunShadowMap,Se),b.state.directionalShadowMap.length>0&&A.setValue(V,`directionalShadowMap`,b.state.directionalShadowMap,Se),b.state.spotShadowMap.length>0&&A.setValue(V,`spotShadowMap`,b.state.spotShadowMap,Se),b.state.pointShadowMap.length>0&&A.setValue(V,`pointShadowMap`,b.state.pointShadowMap,Se)),i.isSkinnedMesh){A.setOptional(V,i,`bindMatrix`),A.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(V,`boneTexture`,e.boneTexture,Se))}i.isBatchedMesh&&(A.setOptional(V,i,`batchingTexture`),A.setValue(V,`batchingTexture`,i._matricesTexture,Se),A.setOptional(V,i,`batchingIdTexture`),A.setValue(V,`batchingIdTexture`,i._indirectTexture,Se),A.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(V,`batchingColorTexture`,i._colorsTexture,Se));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&st.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(ab===null&&(ab=new l_(ib,16,16,al,yc),ab.name=`DFG_LUT`,ab.minFilter=lc,ab.magFilter=lc,ab.wrapS=ic,ab.wrapT=ic,ab.generateMipmaps=!1,ab.needsUpdate=!0),ab)),O){if(A.setValue(V,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&tt.refreshFogUniforms(j,a),tt.refreshMaterialUniforms(j,r,ne,B,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}n3.upload(V,nn(v),j,Se)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(n3.upload(V,nn(v),j,Se),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(V,`center`,i.center),A.setValue(V,`modelViewMatrix`,i.modelViewMatrix),A.setValue(V,`normalMatrix`,i.normalMatrix),A.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ft.update(n,w),ft.bind(n,w)}}return w}(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Te.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;dt.setup(i,r,s,n,c);let h,g=ct;if(c!==null&&(h=we.get(c),(g=lt).setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*_e()),g.setMode(V.LINES)):g.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*_e()),i.isLineSegments?g.setMode(V.LINES):i.isLineLoop?g.setMode(V.LINE_LOOP):g.setMode(V.LINE_STRIP)}else i.isPoints?g.setMode(V.POINTS):i.isSprite&&g.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(ye.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?we.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=rt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),de=this.localClippingEnabled,(ue=it.init(this.clippingPlanes,de))===!0&&it.setGlobalState(this.clippingPlanes,t),D!==null&&at.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vt(o,n,t,e),r.add(o)}else vt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ye.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yt=null;function bt(){St.stop()}function xt(){St.start()}let St=new uv;function Ct(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?le:ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(fe);let i=Ee.update(e),a=e.material;a.visible&&b.push(e,i,a,n,me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?le:ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ee.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),me.copy(e.boundingSphere.center)),me.applyMatrix4(e.matrixWorld).applyMatrix4(fe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,me.z,s,t)}}else a.visible&&b.push(e,i,a,n,me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ct(i[e],t,n,r)}function wt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ue===!0&&it.setGlobalState(T.clippingPlanes,n),r&&H.viewport(ee.copy(r)),i.length>0&&Et(i,t,n),a.length>0&&Et(a,t,n),o.length>0&&Et(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Tt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ye.has(`EXT_color_buffer_half_float`)||ye.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new yf(1,1,{generateMipmaps:!0,type:e?yc:fc,minFilter:dc,samples:Math.max(4,be.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:of.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ee;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(te),(R=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ge&&ot.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ue===!0&&it.setGlobalState(T.clippingPlanes,r),Et(e,n,r),Se.updateMultisampleRenderTarget(a),Se.updateRenderTargetMipmap(a),ye.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,en(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Se.updateMultisampleRenderTarget(a),Se.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(te,R),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Et(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&en(o,t,n,s,l,c)}}function en(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function G(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function tn(e,t,n){t.isScene!==!0&&(t=he);let r=U.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=et.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=et.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ce.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_t),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rn(e,s),d}else s.uniforms=et.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=et.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=it.uniform),rn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=G(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function nn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=n3.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rn(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function an(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=be.textureFormatReadable(e.format),t.__typeReadable=be.textureTypeReadable(e.type)),t}St.setAnimationLoop(function(e){yt&&yt(e)}),typeof self<`u`&&St.setContext(self),this.setAnimationLoop=function(e){yt=e,W.setAnimationLoop(e),e===null?St.stop():St.start()},W.addEventListener(`sessionstart`,bt),W.addEventListener(`sessionend`,xt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Y(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=W.enabled===!0&&W.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(W.cameraAutoUpdate===!0&&W.updateCamera(t),t=W.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=rt.get(e,C.length),x.init(t),x.state.textureUnits=Se.getTextureUnits(),C.push(x),fe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?le.setFromArrayCamera(t):ce.setFromProjectionMatrix(fe,id,t.reversedDepth),de=this.localClippingEnabled,ue=it.init(this.clippingPlanes,de),b=nt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,W.enabled===!0&&W.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Ct(e,t,-1/0,T.sortObjects)}Ct(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(re,ie),(ge=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1)&&ot.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ue===!0&&it.beginShadows();let i=x.state.shadowsArray;if(at.render(i,e,t),ue===!0&&it.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Tt(n,r,e,i[t]);ge&&ot.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wt(b,e,n,n.viewport)}}else r.length>0&&Tt(n,r,e,t),ge&&ot.render(e),wt(b,e,t)}N!==null&&M===0&&(Se.updateMultisampleRenderTarget(N),Se.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),dt.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],Se.setTextureUnits(x.state.textureUnits),ue===!0&&it.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),ee.copy(e.viewport),I.copy(e.scissor),L=e.scissorTest,H.viewport(ee),H.scissor(I),H.setScissorTest(L),P=-1;return}if(o.__webglFramebuffer===void 0)Se.setupRenderTarget(e);else if(o.__hasExternalTextures)Se.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Se.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Se.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ee.copy(e.viewport),I.copy(e.scissor),L=e.scissorTest}else ee.copy(ae).multiplyScalar(ne).round(),I.copy(oe).multiplyScalar(ne).round(),L=se;if(n!==0&&(r=O),H.bindFramebuffer(V.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(ee),H.scissor(I),H.setScissorTest(L),i){let r=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=U.get(e.textures[r]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}P=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Y(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=an(o);if(u.__formatReadable===!1){Y(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Y(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,ut.convert(c),ut.convert(l),a)}finally{H.bindFramebuffer(V.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let f=an(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,ut.convert(u),ut.convert(d),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),H.bindFramebuffer(V.READ_FRAMEBUFFER,o);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(p),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Se.setTexture2D(e,0),H.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ut.convert(t.format),_=ut.convert(t.type),v;t.isData3DTexture?(Se.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Se.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(Se.setTexture2D(t,0),v=V.TEXTURE_2D),H.activeTexture(V.TEXTURE0),H.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(V.UNPACK_ROW_LENGTH),b=H.getParameter(V.UNPACK_IMAGE_HEIGHT),x=H.getParameter(V.UNPACK_SKIP_PIXELS),S=H.getParameter(V.UNPACK_SKIP_ROWS),C=H.getParameter(V.UNPACK_SKIP_IMAGES);H.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(V.UNPACK_SKIP_PIXELS,l),H.pixelStorei(V.UNPACK_SKIP_ROWS,u),H.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(V.READ_FRAMEBUFFER,k),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(V.UNPACK_ROW_LENGTH,y),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(V.UNPACK_SKIP_PIXELS,x),H.pixelStorei(V.UNPACK_SKIP_ROWS,S),H.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&Se.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Se.setTextureCube(e,0):e.isData3DTexture?Se.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Se.setTexture2DArray(e,0):Se.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,H.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return id}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=of._getDrawingBufferColorSpace(e),t.unpackColorSpace=of._getUnpackColorSpace()}},sb={type:`change`},cb={type:`start`},lb={type:`end`},ub=new hg,db=new cg,fb=Math.cos(70*wd.DEG2RAD),pb=new Z,mb=2*Math.PI,hb={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gb=1e-6,_b=class extends cv{constructor(e,t=null){super(e,t),this.state=hb.NONE,this.target=new Z,this.cursor=new Z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:tc.ROTATE,MIDDLE:tc.DOLLY,RIGHT:tc.PAN},this.touches={ONE:nc.ROTATE,TWO:nc.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new Z,this._lastQuaternion=new Td,this._lastTargetPosition=new Z,this._quat=new Td().setFromUnitVectors(e.up,new Z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new sv,this._sphericalDelta=new sv,this._scale=1,this._panOffset=new Z,this._rotateStart=new X,this._rotateEnd=new X,this._rotateDelta=new X,this._panStart=new X,this._panEnd=new X,this._panDelta=new X,this._dollyStart=new X,this._dollyEnd=new X,this._dollyDelta=new X,this._dollyDirection=new Z,this._mouse=new X,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=yb.bind(this),this._onPointerDown=vb.bind(this),this._onPointerUp=bb.bind(this),this._onContextMenu=e8.bind(this),this._onMouseWheel=Cb.bind(this),this._onKeyDown=wb.bind(this),this._onTouchStart=Tb.bind(this),this._onTouchMove=Eb.bind(this),this._onMouseDown=xb.bind(this),this._onMouseMove=Sb.bind(this),this._interceptControlDown=t8.bind(this),this._interceptControlUp=n8.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=hb.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(sb),this.update(),this.state=hb.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;pb.copy(t).sub(this.target),pb.applyQuaternion(this._quat),this._spherical.setFromVector3(pb),this.autoRotate&&this.state===hb.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=mb:n>Math.PI&&(n-=mb),r<-Math.PI?r+=mb:r>Math.PI&&(r-=mb),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(pb.setFromSpherical(this._spherical),pb.applyQuaternion(this._quatInverse),t.copy(this.target).add(pb),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=pb.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new Z(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new Z(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=pb.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(ub.origin.copy(this.object.position),ub.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ub.direction))<fb?this.object.lookAt(this.target):(db.setFromNormalAndCoplanarPoint(this.object.up,this.target),ub.intersectPlane(db,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>gb||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gb||this._lastTargetPosition.distanceToSquared(this.target)>gb?(this.dispatchEvent(sb),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?mb/60/60*this.autoRotateSpeed:mb/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){pb.setFromMatrixColumn(t,0),pb.multiplyScalar(-e),this._panOffset.add(pb)}_panUp(e,t){this.screenSpacePanning===!0?pb.setFromMatrixColumn(t,1):(pb.setFromMatrixColumn(t,0),pb.crossVectors(this.object.up,pb)),pb.multiplyScalar(e),this._panOffset.add(pb)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;pb.copy(r).sub(this.target);let i=pb.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(mb*this._rotateDelta.x/t.clientHeight),this._rotateUp(mb*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(mb*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-mb*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(mb*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-mb*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(mb*this._rotateDelta.x/t.clientHeight),this._rotateUp(mb*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new X,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function vb(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function yb(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function bb(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(lb),this.state=hb.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function xb(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case tc.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=hb.DOLLY;break;case tc.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=hb.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=hb.ROTATE}break;case tc.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=hb.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=hb.PAN}break;default:this.state=hb.NONE}this.state!==hb.NONE&&this.dispatchEvent(cb)}function Sb(e){switch(this.state){case hb.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case hb.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case hb.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function Cb(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===hb.NONE&&(e.preventDefault(),this.dispatchEvent(cb),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(lb))}function wb(e){this.enabled!==!1&&this._handleKeyDown(e)}function Tb(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case nc.ROTATE:if(this.enableRotate===!1){this.state=hb.NONE;break}this._handleTouchStartRotate(e),this.state=hb.TOUCH_ROTATE;break;case nc.PAN:if(this.enablePan===!1){this.state=hb.NONE;break}this._handleTouchStartPan(e),this.state=hb.TOUCH_PAN;break;default:this.state=hb.NONE}break;case 2:switch(this.touches.TWO){case nc.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=hb.TOUCH_DOLLY_PAN;break;case nc.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=hb.TOUCH_DOLLY_ROTATE;break;default:this.state=hb.NONE}break;default:this.state=hb.NONE}this.state!==hb.NONE&&this.dispatchEvent(cb)}function Eb(e){switch(this._trackPointer(e),this.state){case hb.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case hb.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case hb.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case hb.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=hb.NONE}}function e8(e){this.enabled!==!1&&e.preventDefault()}function t8(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function n8(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var r8={chrome:[`#e8eaec`,1,.08],black:[`#101113`,.3,.35],body:[`#15171a`,.3,.4],gold:[`#d6a23c`,1,.2],carbon:[`#1b1d20`,.5,.28]},i8={hero:[-38,11,1],front:[-18,8,.88],side:[-90,6,1],rear:[-146,13,.98],wheel:[-68,4,.72],top:[-40,38,1.08]};function a8(e){let t=new sm;t.add(new s_(new C_(20,32,16),new a1({side:1,vertexShader:`varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec3 p; void main(){ float h = p.y; vec3 c = mix(vec3(.24), vec3(.34), smoothstep(-.05,.5,h)); c = mix(vec3(.16), c, smoothstep(-.12,.02,h)); gl_FragColor = vec4(c,1.); }`})));let n=(e,n,r,i)=>{let a=new s_(new S_(e,n),new gg({color:new am(i,i,i),side:2}));a.position.set(...r),a.lookAt(0,0,0),t.add(a)};n(2.2,16,[0,9,0],4.5),n(16,2.2,[11,4.5,0],5),n(16,2.2,[-11,4.5,0],4),n(9,3,[0,4,13],3.5),n(9,2,[0,5,-13],3);let r=new py(e),i=r.fromScene(t,.015).texture;return r.dispose(),i}var o8=class{host;renderer;scene=new sm;cam=new g0(28,1,.1,80);ctl;car=new Tp;mats=new Map;floor;size=4.6;tall=1.4;sun=new y0(`#fff`,1.1);midZ=.6;midY=0;goal=null;dirty=!0;bump=0;boing=!1;skins=new Map;bg=new am(`#d9d9d6`);bgGoal=new am(`#d9d9d6`);beams=new Tp;lightsOn=!1;model=null;calm=matchMedia(`(prefers-reduced-motion: reduce)`).matches;constructor(e){this.host=e,this.renderer=new ob({antialias:!0,preserveDrawingBuffer:!1}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,2)),this.renderer.toneMapping=7,this.renderer.toneMappingExposure=1,this.renderer.shadowMap.enabled=!0,e.append(this.renderer.domElement),this.scene.environment=a8(this.renderer),this.scene.background=this.bg;let t=this.sun;t.position.set(4,11.2,4.8),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.radius=9,Object.assign(t.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:24}),t.shadow.bias=-6e-4,t.shadow.normalBias=.03,this.scene.add(t);let n=new s_(new x_(12,48),new w_({opacity:.22}));n.rotation.x=-Math.PI/2,n.position.y=.002,n.receiveShadow=!0,this.scene.add(n),this.floor=new s_(new x_(12,48),new a1({transparent:!0,depthWrite:!1,uniforms:{s:{value:new X(1,2)}},vertexShader:`varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 p; uniform vec2 s; void main(){ vec2 d = max(abs(p) - s + .35, 0.); float k = smoothstep(.75, 0., length(d)); gl_FragColor = vec4(0.,0.,0., k*k*.62); }`})),this.floor.rotation.x=-Math.PI/2,this.floor.position.y=.001,this.scene.add(this.floor),this.car.rotation.x=-Math.PI/2,this.scene.add(this.car),this.car.add(this.beams),this.ctl=new _b(this.cam,this.renderer.domElement),Object.assign(this.ctl,{enableDamping:!0,dampingFactor:.08,enablePan:!1,minPolarAngle:.25,maxPolarAngle:1.54,rotateSpeed:.7}),this.ctl.addEventListener(`start`,()=>{this.goal=null}),this.ctl.addEventListener(`change`,()=>{this.dirty=!0}),new ResizeObserver(()=>this.resize()).observe(e),this.resize(),this.renderer.domElement.addEventListener(`webglcontextlost`,()=>console.warn(`Graphics context lost`)),this.renderer.domElement.addEventListener(`webglcontextrestored`,()=>{console.warn(`Graphics context restored`),this.scene.environment=a8(this.renderer),this.dirty=!0});let r=()=>{requestAnimationFrame(r),this.frame()};r()}material(e){let t=this.mats.get(e);return t||(t=new c1,t.name=e,this.mats.set(e,t)),t}update(e,t){t&&this.rebuild(e),this.paint(e),this.dirty=!0}rebuild(e){let t=!this.model,n=this.size,r=this.tall;this.model=vi(e);for(let e of[...this.car.children])e!==this.beams&&(this.car.remove(e),e.geometry.dispose());for(let e of this.model.parts)for(let t of e.meshes)this.car.add(this.mesh(t));let i=this.model.shape;this.size=Math.max(i.L,3.9),this.tall=(i.p.box?.z??i.H)+i.lift+.15;let a=Math.max(4,i.L*.62);Object.assign(this.sun.shadow.camera,{left:-a,right:a,top:a,bottom:-a}),this.sun.shadow.camera.updateProjectionMatrix(),this.midZ=this.tall*.44,this.midY=i.L/2-i.y0;let o=this.floor.material.uniforms.s.value;if(o.set(i.W/2+.05,i.L/2+.05),this.boing=xe(e).on,this.boing||this.model.trailer){let{lo:e,hi:t}=yi(this.model),n=t[1]-e[1],r=Math.max(4,n*.62,t[2]);this.size=Math.max(3.9,n,(t[0]-e[0])*1.15)*1.07,this.tall=t[2]+.1,this.midZ=this.tall*.46,this.midY=-(e[1]+t[1])/2,o.set((t[0]-e[0])/2,this.model.trailer?n/2-.45:n/2),Object.assign(this.sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r}),this.sun.shadow.camera.updateProjectionMatrix()}t?this.look(`hero`,!0):(Math.abs(n-this.size)>.25||this.boing&&Math.abs(r-this.tall)>.2)&&this.look(`hero`),!t&&!this.calm&&(this.bump=1)}mesh(e){let t=new ig;t.setAttribute(`position`,new mh(e.position,3)),t.setAttribute(`normal`,new mh(e.normal,3)),t.setAttribute(`uv`,new mh(e.uv,2)),t.setIndex(new mh(e.index,1));let n=new s_(t,this.material(e.mat));return n.castShadow=e.mat!==`glass`,e.mat===`glass`&&(n.renderOrder=2),n}skin(e){if(e===`none`)return null;let t=this.skins.get(e);return t||(t=new l_(rt(e),256,256),this.skins.set(e,t),Object.assign(t,{wrapS:rc,wrapT:rc,colorSpace:Tu,magFilter:lc,minFilter:dc,generateMipmaps:!0,anisotropy:8,needsUpdate:!0})),t}paint(e){let t=(e,t,n,r,i={})=>{let a=this.material(e);a.color.set(t),Object.assign(a,{metalness:n,roughness:r,...i}),a.needsUpdate=!0},n=(e,n)=>{let r=cr(Cn,n.finish);t(e,n.color,r.metallic,r.roughness,{clearcoat:r.clearcoat,clearcoatRoughness:r.ccRough})};n(`paint`,e.paint),n(`roof`,e.roof),n(`accent`,e.accent);let r=xe(e),i=this.skin(r.skin);if(i){let n=cr(Cn,e.paint.finish);t(`paint`,`#ffffff`,n.metallic*.5,n.roughness,{clearcoat:n.clearcoat,clearcoatRoughness:n.ccRough})}this.material(`paint`).map=i;for(let[e,[n,r,i]]of Object.entries(xi))t(e,n,r,i);if(r.on)for(let[e,[n,r,i,a]]of Object.entries(it))t(e,n,r,i,{clearcoat:a?0:.5}),a&&(this.material(e).emissive.set(n),this.material(e).emissiveIntensity=1.6);let a=r8[e.trimFinish]??r8.black;t(`trim`,e.trimFinish===`body`?e.paint.color:a[0],a[1],a[2],{clearcoat:.6}),t(`black`,`#131416`,.1,.5),t(`under`,`#0b0b0c`,0,.95),t(`interior`,`#1d1e21`,0,.85),t(`seat`,`#2a2b2f`,0,.75),t(`tire`,`#17181a`,0,.86),t(`rim`,e.rimColor,.75,.3,{clearcoat:.7}),t(`disc`,`#9a9da1`,.95,.32),t(`caliper`,e.caliper,.1,.4,{clearcoat:1}),t(`exhaust`,`#d6d8da`,1,.15),t(`plate`,`#e9ebe6`,0,.5),t(`signal`,`#e98a1c`,0,.25,{clearcoat:1}),t(`beacon`,`#1446ff`,0,.2,{clearcoat:1}),this.material(`beacon`).emissive.set(`#0a2cff`);let o=this.material(`glass`);Object.assign(o,{transparent:!0,opacity:.38+e.tint*.57,metalness:.1,roughness:.03,side:2,depthWrite:!1,envMapIntensity:1.1}),o.color.set(`#0c1114`),this.glow();let s={h:0,s:0,l:0};new am(e.paint.color).getHSL(s);let c=s.s<.12;this.bgGoal.setHSL(c?.1:(s.h+.47)%1,r.on?.55:c?.3:.24,s.l>.8?.5:.64),this.calm&&this.bg.copy(this.bgGoal)}glow(){let e=this.lightsOn,t=this.material(`headlight`),n=this.material(`taillight`);Object.assign(t,{metalness:.5,roughness:.12,clearcoat:1,emissiveIntensity:e?3.5:.25}),t.color.set(`#e9eef2`),t.emissive.set(`#f4f8ff`),Object.assign(n,{metalness:.1,roughness:.16,clearcoat:1,emissiveIntensity:e?2.4:.15}),n.color.set(`#b00d14`),n.emissive.set(`#ff1420`)}setLights(e){this.lightsOn=e,this.glow(),this.dirty=!0}look(e,t=!1){let[n,r,i]=i8[e],a=n*Math.PI/180,o=r*Math.PI/180,s=this.cam.aspect,c=Math.tan(this.cam.fov*Math.PI/360),l=Math.max(this.size*.52/(c*s),this.size*.27/c,this.tall*.82/c)+.8,u=l*i,d=new Z(0,this.midZ,this.midY),f=new Z(Math.sin(a)*Math.cos(o)*-u,d.y+Math.sin(o)*u,d.z+Math.cos(a)*Math.cos(o)*u);t||this.calm?(this.cam.position.copy(f),this.ctl.target.copy(d),this.ctl.update()):this.goal={pos:f,target:d},this.ctl.minDistance=2.2,this.ctl.maxDistance=l*1.7,this.dirty=!0}resize(){let e=this.host.clientWidth,t=this.host.clientHeight;e&&t&&(this.renderer.setSize(e,t),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.model&&this.look(`hero`,!0),this.dirty=!0)}frame(){if(this.goal){let e=this.cam.position,t=new sv().setFromVector3(e.clone().sub(this.ctl.target)),n=new sv().setFromVector3(this.goal.pos.clone().sub(this.goal.target)),r=n.theta-t.theta;r>Math.PI&&(r-=2*Math.PI),r<-Math.PI&&(r+=2*Math.PI),t.theta+=r*.09,t.phi+=(n.phi-t.phi)*.09,t.radius+=(n.radius-t.radius)*.09,this.ctl.target.lerp(this.goal.target,.09),e.setFromSpherical(t).add(this.ctl.target),Math.abs(r)<.002&&e.distanceTo(this.goal.pos)<.02&&(this.goal=null),this.dirty=!0}if(this.bump>0){this.bump=Math.max(0,this.bump-(this.boing?.03:.06));let e=Math.sin(this.bump*Math.PI*(this.boing?6:2))*this.bump;this.car.position.y=this.boing?0:Math.max(-.008,e*.012),this.car.scale.set(1-e*(this.boing?.05:0),1,1+e*(this.boing?.1:0)),this.dirty=!0}Math.abs(this.bg.r-this.bgGoal.r)+Math.abs(this.bg.g-this.bgGoal.g)+Math.abs(this.bg.b-this.bgGoal.b)>.004&&(this.bg.lerp(this.bgGoal,.08),this.dirty=!0),this.ctl.update()&&(this.dirty=!0),this.dirty&&(this.dirty=!1,this.renderer.render(this.scene,this.cam))}snapshot(e,t){let n=this.renderer,r=n.getSize(new X),i=n.getPixelRatio(),a=this.cam.position.clone(),o=this.ctl.target.clone(),s=this.cam.aspect,c=this.goal;n.setPixelRatio(1),n.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.look(`hero`,!0),this.cam.lookAt(this.ctl.target),n.render(this.scene,this.cam);let l=n.domElement.toDataURL(`image/jpeg`,.9);return n.setPixelRatio(i),n.setSize(r.x,r.y),this.cam.aspect=s,this.cam.updateProjectionMatrix(),this.cam.position.copy(a),this.ctl.target.copy(o),this.ctl.update(),this.goal=c,this.dirty=!0,this.frame(),l}},s8=e=>document.getElementById(e),c8={get(e,t){try{return JSON.parse(localStorage.getItem(e)??`null`)??t}catch{return t}},set(e,t){try{return localStorage.setItem(e,JSON.stringify(t)),!0}catch{return!1}}},l8=!!window.claude,u8=`https://brianfietsam.github.io/OwensCarDesigner/`,d8=location.hash.startsWith(`#car=`)?ro(location.hash.slice(5)):null,$=d8??wa(c8.get(`car`,xa(_t[0])));d8&&history.replaceState(null,``,location.pathname+location.search);var f8=[],p8=[],m8=$,h8=0,g8=!1,_8=!1,v8=()=>xt($.body).trailer,y8=()=>v8()?`trailer`:`car`,b8=null;try{b8=new o8(s8(`view`))}catch(e){console.error(`3D view unavailable`,e),s8(`view`).append(q(`p`,{cls:`note`,textContent:`This browser cannot show 3D graphics. You can still design and export your car.`,style:`padding:110px 24px`}))}var x8=new Set([`paint`,`roof`,`accent`,`tint`,`rimColor`,`caliper`,`name`,`engine`,`tune`,`drive`,`gearbox`,`finalDrive`,`stiffness`,`brakes`,`abs`,`weight`]);function S8(e,t=!1){let n=$.engine.startsWith(`ev`),r=Object.keys(e).some(e=>!x8.has(e));$=Sa({...$,...e}),C8(r||n!==$.engine.startsWith(`ev`)),t&&dx()}function C8(e){_8||=e,g8||(g8=!0,requestAnimationFrame(()=>{g8=!1,b8?.update($,_8),_8=!1})),nx(),clearTimeout(h8),h8=window.setTimeout(w8,350)}function w8(){clearTimeout(h8),JSON.stringify(m8)!==JSON.stringify($)&&(f8=[...f8.slice(-60),m8],p8=[],m8=$,c8.set(`car`,$),tx())}function T8(e){w8(),$=e,C8(!0),w8(),px()}function E8(e){w8();let t=e?f8:p8,n=e?p8:f8,r=t.pop();r&&(n.push($),$=m8=r,c8.set(`car`,$),_8=!0,b8?.update($,!0),_8=!1,px())}var ex=s8(`name`);ex.oninput=()=>S8({name:ex.value.slice(0,32)}),ex.onchange=()=>{ex.value.trim()||S8({name:`My car`}),ex.value=$.name},ex.onkeydown=e=>{e.key===`Enter`&&ex.blur()};function tx(){let e=(e,t,n,r={})=>{let i=q(`button`,{cls:`icon`,type:`button`,title:t,ariaLabel:t,innerHTML:ls[e],onclick:n,disabled:!!r.off});return r.on!==void 0&&i.setAttribute(`aria-pressed`,String(r.on)),i};s8(`tools`).replaceChildren(...bs()?[e(`install`,`Install the app`,wx)]:[],e(`undo`,`Undo`,()=>E8(!0),{off:!f8.length}),e(`redo`,`Redo`,()=>E8(!1),{off:!p8.length}),e(`light`,`Headlights`,()=>{b8?.setLights(!b8.lightsOn),tx()},{on:!!b8?.lightsOn}),...v8()?[]:[e(`sound`,`Rev the engine`,()=>{try{ec(cr(vn,$.engine))}catch{hx(`Sound is not available here`)}})],e(`garage`,`Garage`,Ex))}function nx(){let e=yr($),t=(e,t,n)=>q(`div`,{},q(`dt`,{textContent:e}),q(`dd`,{},t,q(`small`,{textContent:n}))),n=v8();if(n){let r=xr($);s8(`specs`).replaceChildren(t(`Length`,r.L.toFixed(1),`m`),t(`Width`,r.W.toFixed(1),`m`),t(`Axles`,String(n.axles),``),t(`Weight`,e.mass.toLocaleString(`en-US`),`kg`))}else s8(`specs`).replaceChildren(t(`Power`,String(e.hp),`hp`),t(`0 to 60`,Number.isFinite(e.zero60)?e.zero60.toFixed(1):`–`,`s`),t(`Top speed`,String(Math.round(e.top)),`mph`),t(`Weight`,e.mass.toLocaleString(`en-US`),`kg`))}var rx=[[`body`,`Body`,`hero`],[`paint`,`Paint`,`hero`],[`trim`,`Trim`,`front`],[`wheels`,`Wheels`,`wheel`],[`engine`,`Engine`,`rear`],[`handling`,`Handling`,`side`],[`crazy`,`Crazy`,`hero`]],ix=`body`,ax=e=>`${Math.round(e*100)}%`,ox=e=>`${e>=0?`+`:`−`}${Math.abs(Math.round(e*100))} cm`,sx=null,cx=new Set([`skin`,`made`,`grip`,`steer`,`heft`,`bouncy`,`boost`,`power`]);function lx(e,t=!1){let n=Object.keys(e).every(e=>cx.has(e));$={...$,crazy:{...$.crazy,...e}},C8(!n),t&&dx()}var ux={body(){let e=xt($.body),t=sx??e.group,n=q(`div`,{cls:`bodies`}),r=e=>{$=e,C8(!0),w8();let t=s8(`panel`).scrollTop;px(),s8(`panel`).scrollTop=t};n.setAttribute(`role`,`radiogroup`),n.setAttribute(`aria-label`,`Body style`);for(let e of yt.filter(e=>e.group===t)){let t=q(`button`,{type:`button`,innerHTML:Ts(e)},q(`b`,{textContent:e.name}),q(`span`,{textContent:e.blurb}));t.setAttribute(`role`,`radio`),t.setAttribute(`aria-checked`,String(e.id===$.body)),t.onclick=()=>r(wo($,e.id)),n.append(t)}let i=is(`Kind of vehicle`,lt.map(e=>({id:e,name:e})),t,e=>{sx=e;let t=s8(`panel`).scrollTop;dx(),s8(`panel`).scrollTop=t});i.classList.add(`small`);let a=is(`${e.name} version`,bo(e.id).map(e=>({id:e.id,name:e.label})),$.variant,e=>r(function(e,t){let n=xo(e.body,t),r=yo.get(t)?.make(xt(e.body))??{},i=yo.get(e.variant)?.make(xt(e.body))??{};return{...n,crazy:e.crazy,hitch:n.hitch||e.hitch&&!i.hitch,cargo:e.cargo,name:Co(e,n.name),paint:r.paint||i.paint?n.paint:e.paint}}($,e)));a.classList.add(`small`);let o=xr(xa(e)),s=e.trailer,c=t===`Trailers`?[q(`p`,{cls:`note`,textContent:`Any of these can go behind any car here. Switch on Trailer hitch in the car’s Trim tab, then send both to BeamNG. Save your car in the Garage first, so you can come back to it.`})]:[],l=e=>t=>`${(e*t).toFixed(2)} m`;return[rs(`${e.name} versions`,a),rs(`All bodies`,i,...c,n),rs(`Proportions`,os(`Length`,ba.length,$.length,l(o.L),e=>S8({length:e})),os(`Width`,ba.width,$.width,l(o.W),e=>S8({width:e})),...s?s.wall>.25?[os(`Height`,ba.height,$.height,ax,e=>S8({height:e}))]:[]:[os(`Roof height`,ba.height,$.height,e=>`${(o.sill+(o.H-o.sill)*e).toFixed(2)} m`,e=>S8({height:e})),os(`Wheelbase`,ba.wheelbase,$.wheelbase,ax,e=>S8({wheelbase:e}))])]},paint(){let e=(e,t)=>[as(t,$[e].color,t=>S8({[e]:{...$[e],color:t}})),is(`${t} finish`,Cn,$[e].finish,t=>S8({[e]:{...$[e],finish:t}}))],t=v8(),n=$.body,r=!t||ct.stripes(n)?En.filter(e=>!t||![`single`,`hood`,`doors`].includes(e.id)):ct.band(n)?[{id:`none`,name:`None`},{id:`side`,name:`Band`}]:[];return[rs(`Body`,...e(`paint`,`Body color`)),...t&&!ct.roof(n)?[]:[rs(`Roof`,ss(`Contrast roof`,$.twoTone,e=>S8({twoTone:e},!0)),...$.twoTone?e(`roof`,`Roof color`):[])],...r.length?[rs(`Stripes`,is(`Stripes`,r,r.some(e=>e.id===$.stripes)?$.stripes:r[1].id,e=>S8({stripes:e},!0)),...$.stripes===`none`?[]:e(`accent`,`Stripe color`))]:[],...t&&!ct.glass(n)?[]:[rs(`Glass`,os(`Window tint`,ba.tint,$.tint,ax,e=>S8({tint:e})))]]},trim(){let e=(e,t,n)=>rs(e,is(e,n,String($[t]),e=>S8({[t]:e}))),t=(e,t)=>ss(e,!!$[t],e=>S8({[t]:e})),n=v8();return n?[...n.cargo?[rs(`Load`,t(n.cargo.name,`cargo`),q(`p`,{cls:`note`,textContent:`Adds ${n.cargo.mass.toLocaleString(`en-US`)} kg, so pulling it takes more power.`}))]:[],...ct.trim($.body)?[e(`Trim finish`,`trimFinish`,Tn)]:[],...n.cargo||ct.trim($.body)?[]:[q(`p`,{cls:`note`,textContent:`Nothing to trim on this one. Try Paint or Wheels.`})]]:[e(`Trim finish`,`trimFinish`,Tn),e(`Grille`,`grille`,er),e(`Headlights`,`lights`,tr),e(`Taillights`,`tail`,nr),e(`Spoiler`,`spoiler`,rr),e(`Hood`,`hood`,ar),e(`On the roof`,`topper`,ir),...$.engine.startsWith(`ev`)?[]:[e(`Exhaust`,`exhaust`,or)],rs(`Add-ons`,q(`div`,{cls:`switches`},t(`Side skirts`,`skirts`),t(`Fender flares`,`flares`),t(`Roof rack`,`rack`),t(`Bull bar`,`bullbar`),t(`Roof light bar`,`lightbar`),t(`Rear spare wheel`,`spare`))),rs(`Towing`,ss(`Trailer hitch`,$.hitch,e=>{S8({hitch:e}),b8?.look(e?`rear`:`front`)}),q(`p`,{cls:`note`,textContent:`Pulls any trailer from the Trailers shelf in the Body tab.`}))]},wheels(){return[rs(`Wheel design`,is(`Wheel design`,Sn,$.rim,e=>S8({rim:e}))),rs(`Wheel color`,as(`Wheel color`,$.rimColor,e=>S8({rimColor:e}))),rs(`Tires`,is(`Tires`,xn,$.tire,e=>S8({tire:e}))),rs(`Size`,os(`Wheel size`,ba.rimSize,$.rimSize,e=>`${Math.round(e)} in`,e=>S8({rimSize:Math.round(e)})),os(`Tire height`,ba.tireSize,$.tireSize,e=>`${Math.round(hr({...$,tireSize:e})*200/2.54)} in`,e=>S8({tireSize:e})),os(`Tire width`,ba.tireWidth,$.tireWidth,e=>`${Math.round(xr({...$,tireWidth:e}).tw*1e3/5)*5} mm`,e=>S8({tireWidth:e}))),rs(`Brake calipers`,as(`Caliper color`,$.caliper,e=>S8({caliper:e})))]},engine(){let e=cr(vn,$.engine).kind===`electric`;return[rs(`Engine`,function(e,t,n,r){let i=es(q(`div`,{cls:`list`}),e);for(let e of t){let t=ts(q(`button`,{},q(`b`,{textContent:e.name}),q(`em`,{textContent:e.value??``}),q(`span`,{textContent:e.note??``})),e.id===n);t.onclick=()=>{ns(i,t),r(e.id)},i.append(t)}return i}(`Engine`,vn.map(e=>({...e,value:(e=>`${yr({...Sa({...$,engine:e}),tune:1}).hp} hp`)(e.id)})),$.engine,t=>S8({engine:t},e!==t.startsWith(`ev`)))),rs(`Tuning`,os(`Power`,ba.tune,$.tune,ax,e=>S8({tune:e})),os(`Gearing`,ba.finalDrive,$.finalDrive,e=>`${vr({...$,finalDrive:e}).toFixed(2)}, ${e<3.3?`top speed`:e>4.1?`acceleration`:`balanced`}`,e=>S8({finalDrive:e}))),rs(`Driven wheels`,is(`Driven wheels`,bn,$.drive,e=>S8({drive:e}))),e?rs(`Gearbox`,q(`p`,{cls:`note`,textContent:`Electric cars run one gear, so there is nothing to shift.`})):rs(`Gearbox`,is(`Gearbox`,yn.filter(e=>e.id!==`ev`),$.gearbox,e=>S8({gearbox:e})))]},crazy(){let e=$.crazy,t=fe,n=e=>`${e.toFixed(1)}×`,r=v8(),i=ss(`Crazy mode`,e.on,t=>{t&&JSON.stringify({...e,on:!1})===JSON.stringify(H())?T8({...to($),name:$.name}):lx({on:t},!0),b8?.look(`hero`)});if(i.classList.add(`crazy-on`),!e.on)return[i,q(`p`,{cls:`note`,textContent:r?`Put it on donuts or give it a silly paint job. It all goes to BeamNG with you, and your normal trailer is safe when you switch this off.`:`Bend it, put it on donuts, give it googly eyes and a rocket. It all goes to BeamNG with you, and your normal car is safe when you switch this off.`})];let a=(t,n,r,i=!1)=>is(t,r,e[n],e=>lx({[n]:e},i)),o=(r,i)=>os(r,t[i],e[i],n,e=>lx({[i]:Math.abs(e-1)<.04?1:e})),s=q(`div`,{cls:`group`},i,q(`div`,{cls:`row`,style:`margin:0`},q(`button`,{cls:`btn`,type:`button`,innerHTML:ls.dice,onclick:()=>{let e=s8(`panel`).scrollTop;T8(to($)),s8(`panel`).scrollTop=e}},`Crazier!`),q(`button`,{cls:`btn`,type:`button`,onclick:()=>T8({...$,crazy:{...H(),on:!0}})},`Start over`)));return r?[s,rs(`Silly wheels`,a(`Silly wheels`,`wheel`,me),q(`p`,{cls:`note`,textContent:`Square wheels look square but still roll round in BeamNG.`})),rs(`Crazy paint`,a(`Crazy paint`,`skin`,he)),rs(`Tires like`,a(`Tires like`,`grip`,V))]:[s,rs(`Stick things on`,function(e,t,n,r){let i=q(`div`,{cls:`chips`}),a=new Set(n);i.setAttribute(`role`,`group`),i.setAttribute(`aria-label`,e);for(let e of t){let n=q(`button`,{type:`button`,textContent:e.name});n.setAttribute(`aria-pressed`,String(a.has(e.id))),n.onclick=()=>{a.delete(e.id)||a.add(e.id),n.setAttribute(`aria-pressed`,String(a.has(e.id))),r(t.map(e=>e.id).filter(e=>a.has(e)))},i.append(n)}return i}(`Stick things on`,ge,e.stuff,e=>lx({stuff:e})),os(`How big`,t.stuffSize,e.stuffSize,n,e=>lx({stuffSize:e}))),rs(`Bend it`,a(`Bend it`,`bend`,pe,!0),...e.bend===`none`?[]:[os(`How much`,t.bendAmt,e.bendAmt,ax,e=>lx({bendAmt:e}))]),rs(`Stretch it`,o(`Long`,`long`),o(`Wide`,`fat`),o(`Tall`,`tall`),o(`Big head`,`head`)),rs(`Silly wheels`,a(`Silly wheels`,`wheel`,me),o(`Front wheels`,`front`),o(`Back wheels`,`rear`),q(`p`,{cls:`note`,textContent:`Square wheels look square but still roll round in BeamNG.`})),rs(`Crazy paint`,a(`Crazy paint`,`skin`,he)),rs(`Made of`,a(`Made of`,`made`,_e)),rs(`Steering`,a(`Steering`,`steer`,ve)),rs(`Tires like`,a(`Tires like`,`grip`,V)),rs(`Heavy as`,a(`Heavy as`,`heft`,ye)),rs(`Too much power`,os(`Extra power`,t.power,e.power,n,e=>lx({power:e})),q(`div`,{cls:`switches`},ss(`Pogo suspension`,e.bouncy,e=>lx({bouncy:e})),ss(`Rocket boost and jump`,e.boost,e=>lx({boost:e}))),q(`p`,{cls:`note`,textContent:`In BeamNG, press Y to blast forward and U to jump.`}))]},handling(){return[rs(`Suspension`,os(`Ride height`,ba.ride,$.ride,ox,e=>S8({ride:e})),os(`Stiffness`,ba.stiffness,$.stiffness,e=>`${ax(e)}, ${e<.85?`soft`:e>1.4?`race`:`firm`}`,e=>S8({stiffness:e}))),rs(`Brakes`,is(`Brakes`,sr,$.brakes,e=>S8({brakes:e})),...v8()?[]:[ss(`Anti-lock brakes`,$.abs,e=>S8({abs:e}))]),rs(`Weight`,os(`Body weight`,ba.weight,$.weight,ax,e=>S8({weight:e})))]}};function dx(){s8(`panel`).replaceChildren(...ux[ix]());for(let e of s8(`panel`).querySelectorAll(`.chips.small`)){let t=e.querySelector(`[aria-checked=true]`);t&&(e.scrollLeft=t.offsetLeft-e.offsetLeft-(e.clientWidth-t.offsetWidth)/2)}}function fx(){ix===`engine`&&v8()&&(ix=`body`),s8(`tabs`).replaceChildren(...rx.filter(([e])=>e!==`engine`||!v8()).map(([e,t,n])=>{let r=q(`button`,{type:`button`,innerHTML:ls[e]},t);return r.setAttribute(`role`,`tab`),r.setAttribute(`aria-selected`,String(e===ix)),r.onclick=()=>{ix=e,fx(),dx(),s8(`panel`).scrollTop=0,b8?.look(n)},r}))}function px(){sx=null,ex.value=$.name,tx(),nx(),fx(),dx()}var mx=0;function hx(e,t){let n=s8(`toast`);n.replaceChildren(e),t&&n.append(q(`button`,{type:`button`,textContent:t[0],onclick:()=>{t[1](),n.classList.remove(`on`)}})),(document.querySelector(`dialog[open]`)??document.body).append(n),n.classList.add(`on`),clearTimeout(mx),mx=window.setTimeout(()=>n.classList.remove(`on`),4200)}function gx(...e){let t=q(`dialog`,{},...e),n=q(`button`,{cls:`icon x`,type:`button`,ariaLabel:`Close`,innerHTML:ls.x,onclick:()=>t.close()});return t.append(n),t.onclick=e=>{e.target===t&&t.close()},t.onclose=()=>{document.body.append(s8(`toast`)),t.remove()},document.body.append(t),t.showModal(),t}async function _x(){let e=no($),t=l8?e:`${window.desktop?u8:location.origin+location.pathname}#car=${e}`;try{await navigator.clipboard.writeText(t),hx(l8?`Car code copied`:`Link copied`)}catch{let e=q(`input`,{value:t,readOnly:!0});gx(q(`h1`,{textContent:`Copy this`}),q(`div`,{cls:`paste`},e)),e.select()}}var vx=e=>Uint8Array.from(atob(e.split(`,`)[1]),e=>e.charCodeAt(0));async function yx(e){e.disabled=!0;let t=e.innerHTML;e.textContent=`Building your mod…`,await new Promise(e=>setTimeout(e,30));try{let{filename:e,data:t}=ya($,b8?vx(b8.snapshot(640,360)):void 0),n=new Blob([t],{type:`application/zip`});if(l8){let t=await window.claude.use(`downloads`);if(!t)throw Error(`Downloads are not available in this view`);await t.save({filename:e,data:n})}else{let t=q(`a`,{href:URL.createObjectURL(n),download:e});t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),2e4)}hx(`${e} is ready`)}catch(e){console.error(`Export failed`,e),hx(e instanceof Error&&e.message?e.message:`The download did not finish. Try again.`)}e.disabled=!1,e.innerHTML=t}var bx=e=>q(`b`,{textContent:e}),xx=()=>$.crazy.on&&$.crazy.boost&&!v8()?[q(`p`,{},`While driving, press `,bx(`Y`),` for rocket boost and `,bx(`U`),` to jump.`)]:[],Sx=()=>v8()?[q(`p`,{},`To tow it, send a car with `,bx(`Trailer hitch`),` switched on in its Trim tab. In the game, load the car, add this trailer with `,bx(`Spawn New`),`, back up until the ball is under the coupler and press `,bx(`L`),`. L also lets go.`)]:$.hitch?[q(`p`,{},`To hook up a trailer, back up until the ball is under its coupler and press `,bx(`L`),`. L also lets go.`)]:[];async function Cx(e){let t=window.desktop;w8(),e.disabled=!0,await new Promise(e=>setTimeout(e,30));try{let{filename:n,data:r}=ya($,b8?vx(b8.snapshot(640,360)):void 0),i=await t.sendMod(n,r),a=q(`button`,{cls:`btn`,type:`button`,textContent:`Open mods folder`,onclick:()=>void t.openMods()});if(i.ok){let e=q(`button`,{cls:`btn go`,type:`button`,textContent:`Start BeamNG.drive`});e.onclick=async()=>{hx(await t.startGame()?`Starting BeamNG.drive`:`Could not start it. Open BeamNG.drive yourself.`)},gx(q(`h1`,{textContent:`${$.name} is in BeamNG.drive`}),q(`p`,{},`In the game, open `,bx(`Vehicles`),` and search for `,bx($.name),`. If the game was already running and it is not there, restart the game.`),...xx(),...Sx(),q(`p`,{cls:`note`,textContent:`Sending a ${y8()} with the same name again replaces the old version.`}),q(`div`,{cls:`row`},e,a))}else if(i.reason===`no-game`){let n=q(`button`,{cls:`btn go`,type:`button`,textContent:`Choose folder`}),r=gx(q(`h1`,{textContent:`Where is BeamNG.drive?`}),q(`p`,{textContent:`Its folder was not found on this PC. If the game is new here, start it once and try again.`}),q(`p`,{},`If you moved the folder, open the BeamNG launcher and choose `,bx(`Manage User Folder`),` to see where it is, then pick that folder here.`),q(`div`,{cls:`row`},n));n.onclick=async()=>{let n=await t.chooseFolder();n===`ok`?(r.close(),Cx(e)):n===`wrong`&&hx(`That does not look like a BeamNG folder`)}}else i.reason===`busy`?hx(`BeamNG.drive is using this ${y8()}. Close the game and send it again.`):hx(`Could not save the ${y8()}: ${i.message}`)}catch(e){console.error(`Export failed`,e),hx(`Could not send the ${y8()}. Try again.`)}e.disabled=!1}function wx(){bs()===`prompt`?xs():bs()===`windows`?gx(q(`h1`,{textContent:`Get Owen's Car Designer for Windows`}),q(`p`,{textContent:`It puts your cars straight into BeamNG.drive, works without internet and updates itself.`}),q(`ol`,{},q(`li`,{textContent:`Download the installer and open it.`}),q(`li`,{},`If Windows says it protected your PC, choose `,bx(`More info`),`, then `,bx(`Run anyway`),`. It says that because the app has no paid certificate.`)),q(`p`,{cls:`note`,textContent:`To move a saved car over, use Copy link in the Garage here and paste it in the Garage there.`}),q(`div`,{cls:`row`},q(`a`,{cls:`btn go`,href:vs,textContent:`Download for Windows`}))):gx(q(`h1`,{textContent:`Install Owen's Car Designer`}),q(`p`,{textContent:`It gets its own icon, works without internet and updates itself.`}),q(`ol`,{},q(`li`,{},`Tap the `,q(`b`,{textContent:`Share`}),` button in your browser.`),q(`li`,{},`Choose `,q(`b`,{textContent:`Add to Home Screen`}),`.`)))}async function Tx(){let e=await window.desktop.saveReport().catch(()=>`failed`);e===`saved`?hx(`Report saved`):e===`failed`&&hx(`Could not save the report`)}function Ex(){w8();let e=()=>c8.get(`garage`,[]).map(e=>({spec:wa(e.spec),pic:/^data:image\/jpeg;base64,/.test(e.pic)?e.pic:``})),t=q(`div`,{cls:`cars`}),n=()=>{let r=e();t.replaceChildren(...r.map((e,t)=>q(`article`,{},q(`button`,{cls:`load`,type:`button`,onclick:()=>{T8(e.spec),u.close()}},q(`img`,{src:e.pic,alt:``}),e.spec.name),q(`button`,{cls:`icon del`,type:`button`,ariaLabel:`Remove ${e.spec.name}`,innerHTML:ls.x,onclick:()=>{c8.set(`garage`,r.filter((e,n)=>n!==t)),n(),hx(`${e.spec.name} removed`,[`Undo`,()=>{c8.set(`garage`,r),n()}])}})))),r.length||t.replaceChildren(q(`p`,{cls:`note`,textContent:`No saved cars yet. Save this one to start your collection.`}))},r=q(`button`,{cls:`btn go`,type:`button`,textContent:`Save ${$.name}`});r.onclick=()=>{let t={spec:$,pic:b8?.snapshot(320,200)??``};c8.set(`garage`,[t,...e().filter(e=>e.spec.name!==$.name)])?(n(),hx(`${$.name} saved`)):hx(`This browser is out of storage space`)};let i=q(`input`,{placeholder:`Paste a car link or code`,ariaLabel:`Car link or code`,autocomplete:`off`}),a=()=>{let e=ro(i.value.trim().split(`#car=`).pop());e?(T8(e),u.close()):hx(`That is not a car code`)};i.onkeydown=e=>{e.key===`Enter`&&a()};let o=window.desktop?`Windows app`:l8?`Preview`:/^(localhost|127\.)/.test(location.hostname)?`Local`:`Production`,s=q(`dl`,{cls:`about`});for(let[e,t]of[[`Version`,`1.6.0`],[`Commit`,`085c1b2`],[`Environment`,o],[`Build date`,`2027-01-01`]])s.append(q(`dt`,{textContent:e}),q(`dd`,{textContent:t}));let c=q(`button`,{cls:`btn`,type:`button`,textContent:`Check for updates`});c.onclick=async()=>{c.disabled=!0,c.textContent=`Checking…`;let e=await ws();c.disabled=!1,c.textContent=e===`ready`?`Restart to update`:`Check for updates`,e===`ready`?c.onclick=Cs:hx(e===`current`?`You have the newest version`:`Could not check. Are you online?`)};let l=q(`button`,{cls:`btn`,type:`button`,textContent:`Save problem report`,onclick:()=>void Tx()}),u=gx(q(`h1`,{textContent:`Garage`}),t,q(`div`,{cls:`row`,style:`margin:0 0 16px`},r,q(`button`,{cls:`btn`,type:`button`,textContent:l8?`Copy car code`:`Copy link`,onclick:()=>void _x()})),q(`div`,{cls:`paste`},i,q(`button`,{cls:`btn`,type:`button`,textContent:`Open`,onclick:a})),q(`details`,{},q(`summary`,{textContent:`About Owen's Car Designer 1.6.0`}),s,...Ss()?[q(`div`,{cls:`row`},c,...window.desktop?[l]:[])]:[]));n()}s8(`go`).append(q(`button`,{cls:`btn`,type:`button`,innerHTML:ls.dice,onclick:()=>{let e=v8()?To():Eo();T8($.crazy.on?to(e):e),b8?.look(`hero`)}},`Surprise me`),q(`button`,{cls:`btn go`,type:`button`,innerHTML:ls.send,onclick:e=>{window.desktop?Cx(e.currentTarget):function(){w8();let e=q(`button`,{cls:`btn go`,type:`button`,innerHTML:ls.send},`Download the mod`);e.onclick=()=>void yx(e);let t=(...e)=>q(`li`,{},...e);gx(q(`h1`,{textContent:v8()?`Tow the ${$.name}`:`Drive the ${$.name}`}),q(`p`,{textContent:`You get one zip file. BeamNG.drive loads it as a new ${y8()}.`}),q(`ol`,{},t(`Download the zip on the PC that runs BeamNG.drive. Do not unzip it.`),t(`Open the BeamNG launcher, choose `,bx(`Manage User Folder`),`, then `,bx(`Open in Explorer`),`.`),t(`Put the zip in the `,bx(`mods`),` folder there. Create the folder if it is missing.`),t(`Start the game, pick any map, open `,bx(`Vehicles`),` and search for `,bx($.name),`.`)),...xx(),...Sx(),q(`p`,{cls:`note`,textContent:`Exporting again with the same name replaces the old version of this ${y8()}.`}),q(`div`,{cls:`row`},e,q(`button`,{cls:`btn`,type:`button`,textContent:l8?`Copy code`:`Copy link to this ${y8()}`,onclick:()=>void _x()})))}()}},`Send to BeamNG`)),addEventListener(`keydown`,e=>{if(!(e.ctrlKey||e.metaKey)||e.target instanceof HTMLInputElement&&e.target.type===`text`||document.querySelector(`dialog[open]`))return;let t=e.key.toLowerCase();(t===`z`||t===`y`)&&(e.preventDefault(),E8(t===`z`&&!e.shiftKey))}),addEventListener(`pagehide`,w8),addEventListener(`hashchange`,()=>{let e=location.hash.startsWith(`#car=`)?ro(location.hash.slice(5)):null;e&&(history.replaceState(null,``,location.pathname+location.search),document.querySelector(`dialog[open]`)?.close(),T8(e))}),b8?.update($,!0),px(),function(e){if(window.desktop){fs=e,window.desktop.onUpdateReady(e.ready);return}if(window.claude||!(`serviceWorker`in navigator))return;fs=e,e.changed(),addEventListener(`beforeinstallprompt`,t=>{t.preventDefault(),ps=t,e.changed()}),addEventListener(`appinstalled`,()=>{ps=null,e.changed()});for(let e of[`pointerdown`,`keydown`])addEventListener(e,()=>{gs=!0},{capture:!0,once:!0});let t=navigator.serviceWorker,n=new URL(`sw.js`,document.baseURI).href,r=t.controller?.scriptURL===n;t.addEventListener(`controllerchange`,()=>{let i=r;r=t.controller?.scriptURL===n,i&&(hs=!0,gs?e.ready():Cs())});let i=()=>{ms&&!hs&&ms.update().catch(()=>void 0)};document.addEventListener(`visibilitychange`,()=>{document.hidden?_s=Date.now():hs&&Date.now()-_s>3e5&&!document.querySelector(`dialog[open]`)?Cs():i()}),setInterval(i,36e5),t.register(`./sw.js`,{updateViaCache:`none`}).then(e=>{ms=e,i()},e=>console.warn(`Offline use and updates are off`,e)),us()&&navigator.storage?.persist?.()}({changed:tx,ready:()=>hx(`An update is ready`,[`Restart`,Cs]),save:()=>{w8(),c8.set(`car`,$)}});var e5=`version`,t5=c8.get(e5,``);t5&&t5!==`1.6.0`&&hx(`Updated to version 1.6.0`),c8.set(e5,`1.6.0`),window.desktop?.diedLastTime().then(e=>{e&&function(){let e=q(`button`,{cls:`btn go`,type:`button`,textContent:`Save problem report`}),t=gx(q(`h1`,{textContent:`The app closed by itself last time`}),q(`p`,{textContent:`Your car is still here. You can save a report and send it along, so this can be fixed.`}),q(`p`,{cls:`note`,textContent:`The zip has the app log, crash files and details of this PC such as its graphics card. It stays on this PC until you share it.`}),q(`div`,{cls:`row`},e,q(`button`,{cls:`btn`,type:`button`,textContent:`Not now`,onclick:()=>t.close()})));e.onclick=()=>{t.close(),Tx()}}()});