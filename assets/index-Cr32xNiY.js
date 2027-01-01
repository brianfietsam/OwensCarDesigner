(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var o=Uint8Array,s=Uint16Array,c=Int32Array,vt=new o([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),i=new o([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),a=new o([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),e=function(e,t){for(var n=new s(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new c(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},t=e(vt,2),n=t.b,l=t.r;n[28]=258,l[258]=28;var u=e(i,0);u.b;for(var d=u.r,f=new s(32768),p=0;p<32768;++p){var m=(p&43690)>>1|(p&21845)<<1;m=(m&52428)>>2|(m&13107)<<2,m=(m&61680)>>4|(m&3855)<<4,f[p]=((m&65280)>>8|(m&255)<<8)>>1}for(var h=(function(e,t,n){for(var r=e.length,i=0,a=new s(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new s(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var c;if(n){c=new s(1<<t);var l=15-t;for(i=0;i<r;++i)if(e[i])for(var u=i<<4|e[i],d=t-e[i],p=o[e[i]-1]++<<d,m=p|(1<<d)-1;p<=m;++p)c[f[p]>>l]=u}else for(c=new s(r),i=0;i<r;++i)e[i]&&(c[i]=f[o[e[i]-1]++]>>15-e[i]);return c}),g=new o(288),p=0;p<144;++p)g[p]=8;for(var p=144;p<256;++p)g[p]=9;for(var p=256;p<280;++p)g[p]=7;for(var p=280;p<288;++p)g[p]=8;for(var _=new o(32),p=0;p<32;++p)_[p]=5;var v=h(g,9,0),y=h(_,5,0),b=function(e){return(e+7)/8|0},x=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new o(e.subarray(t,n))},S=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`invalid extra field`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`,`comment too long`],C=function(e,t,n){var r=Error(t||S[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,C),!n)throw r;return r},w=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},T=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},E=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(i<=1){var c=i&&n[0].s,l=new o(c+1);return l[c]=1,{t:l,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var u=n[0],d=n[1],f=0,p=1,m=2;for(n[0]={s:-1,f:u.f+d.f,l:u,r:d};p!=i-1;)u=n[n[f].f<n[m].f?f++:m++],d=n[f!=p&&n[f].f<n[m].f?f++:m++],n[p++]={s:-1,f:u.f+d.f,l:u,r:d};for(var h=a[0].s,r=1;r<i;++r)a[r].s>h&&(h=a[r].s);var g=new s(h+1),_=D(n[p-1],g,0);if(_>t){var r=0,v=0,y=_-t,b=1<<y;for(a.sort(function(e,t){return g[t.s]-g[e.s]||e.f-t.f});r<i;++r){var x=a[r].s;if(g[x]>t)v+=b-(1<<_-g[x]),g[x]=t;else break}for(v>>=y;v>0;){var S=a[r].s;g[S]<t?v-=1<<t-g[S]++-1:++r}for(;r>=0&&v;--r){var C=a[r].s;g[C]==t&&(--g[C],++v)}_=t}return{t:new o(g),l:_}},D=function(e,t,n){return e.s==-1?Math.max(D(e.l,t,n+1),D(e.r,t,n+1)):t[e.s]=n},O=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new s(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},c=1;c<=t;++c)if(e[c]==i&&c!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[c]}return{c:n.subarray(0,r),n:t}},k=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},A=function(e,t,n){var r=n.length,i=b(t+2);e[i]=r,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},j=function(e,t,n,r,o,c,l,u,d,f,p){w(t,p++,n),++o[256];for(var m=E(o,15),b=m.t,x=m.l,S=E(c,15),C=S.t,D=S.l,j=O(b),M=j.c,N=j.n,ee=O(C),P=ee.c,te=ee.n,F=new s(19),I=0;I<M.length;++I)++F[M[I]&31];for(var I=0;I<P.length;++I)++F[P[I]&31];for(var ne=E(F,7),L=ne.t,R=ne.l,z=19;z>4&&!L[a[z-1]];--z);var re=f+5<<3,ie=k(o,g)+k(c,_)+l,ae=k(o,b)+k(c,C)+l+14+3*z+k(F,L)+2*F[16]+3*F[17]+7*F[18];if(d>=0&&re<=ie&&re<=ae)return A(t,p,e.subarray(d,d+f));var oe,se,ce,le;if(w(t,p,1+(ae<ie)),p+=2,ae<ie){oe=h(b,x,0),se=b,ce=h(C,D,0),le=C;var ue=h(L,R,0);w(t,p,N-257),w(t,p+5,te-1),w(t,p+10,z-4),p+=14;for(var I=0;I<z;++I)w(t,p+3*I,L[a[I]]);p+=3*z;for(var de=[M,P],fe=0;fe<2;++fe)for(var pe=de[fe],I=0;I<pe.length;++I){var me=pe[I]&31;w(t,p,ue[me]),p+=L[me],me>15&&(w(t,p,pe[I]>>5&127),p+=pe[I]>>12)}}else oe=v,se=g,ce=y,le=_;for(var I=0;I<u;++I){var he=r[I];if(he>255){var me=he>>18&31;T(t,p,oe[me+257]),p+=se[me+257],me>7&&(w(t,p,he>>23&31),p+=vt[me]);var ge=he&31;T(t,p,ce[ge]),p+=le[ge],ge>3&&(T(t,p,he>>5&8191),p+=i[ge])}else T(t,p,oe[he]),p+=se[he]}return T(t,p,oe[256]),p+se[256]},M=new c([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),N=new o(0),ee=function(e,t,n,r,a,u){var f=u.z==null?e.length:u.z,p=new o(r+f+5*(1+Math.ceil(f/7e3))+a),m=p.subarray(r,p.length-a),h=u.l,g=(u.r||0)&7,_=u.w||0;if(t){g&&(m[0]=u.r>>3);for(var v=M[t-1],y=v>>13,S=v&8191,C=(1<<n)-1,w=u.p||new s(32768),T=u.h||new s(C+1),E=Math.ceil(n/3),D=2*E,O=function(t){return(e[t]^e[t+1]<<E^e[t+2]<<D)&C},k=new c(25e3),N=new s(288),ee=new s(32),P=0,te=0,F=u.i||0,I=0,ne=_;F+2<f;++F){var L=O(F),R=F&32767,z=T[L];if(w[R]=z,T[L]=R,_<=F){var re=f-F;if((P>7e3||I>24576)&&(re>423||!h)){g=j(e,m,0,k,N,ee,te,I,ne,F-ne,g),I=P=te=0,ne=F;for(var ie=0;ie<286;++ie)N[ie]=0;for(var ie=0;ie<30;++ie)ee[ie]=0}var ae=2,oe=0,se=S,ce=R-z&32767;if(re>2&&L==O(F-ce))for(var le=Math.min(y,re)-1,ue=Math.min(32767,F),de=Math.min(258,re);ce<=ue&&--se&&R!=z;){if(e[F+ae]==e[F+ae-ce]){for(var fe=0;fe<de&&e[F+fe]==e[F+fe-ce];++fe);if(fe>ae){if(ae=fe,oe=ce,fe>le)break;for(var pe=Math.min(ce,fe-2),me=0,ie=0;ie<pe;++ie){var he=F-ce+ie&32767,ge=he-w[he]&32767;ge>me&&(me=ge,z=he)}}}R=z,z=w[R],ce+=R-z&32767}if(oe){k[I++]=268435456|l[ae]<<18|d[oe];var _e=l[ae]&31,ve=d[oe]&31;te+=vt[_e]+i[ve],++N[257+_e],++ee[ve],_=F+ae,++P}else k[I++]=e[F],++N[e[F]]}}for(F=Math.max(F,_);F<f;++F)k[I++]=e[F],++N[e[F]];g=j(e,m,h,k,N,ee,te,I,ne,F-ne,g),h||(u.r=g&7|m[g/8|0]<<3,g-=7,u.h=T,u.p=w,u.i=F)}else{for(var B=Math.max(f,_+h),F=_;F<B;F+=65535){var ye=F+65535;ye>=f&&(m[g/8|0]=h,ye=f),g=A(m,g+1,e.subarray(F,ye))}u.i=f}return x(p,0,r+b(g)+a)},P=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),te=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=P[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},F=function(){var e=1,t=0;return{p:function(n){for(var r=e,i=t,a=n.length|0,o=0;o!=a;){for(var s=Math.min(o+2655,a);o<s;++o)i+=r+=n[o];r=(r&65535)+15*(r>>16),i=(i&65535)+15*(i>>16)}e=r,t=i},d:function(){return e%=65521,t%=65521,(e&255)<<24|(e&65280)<<8|(t&255)<<8|t>>8}}},I=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),s=new o(a.length+e.length);s.set(a),s.set(e,a.length),e=s,i.w=a.length}return ee(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},ne=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},L=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},R=function(e,t,n){for(;n;++t)n-=e[t]=n%256,n/=256},z=function(e,t){var n=t.level,r=n==0?0:n<6?1:n==9?3:2;if(e[0]=120,e[1]=r<<6|(t.dictionary&&32),e[1]|=31-(e[0]<<8|e[1])%31,t.dictionary){var i=F();i.p(t.dictionary),L(e,2,i.d())}};function re(e,t){return I(e,t||{},0,0)}var ie=function(e,t,n,r){for(var i in e){var a=e[i],s=t+i,c=r;Array.isArray(a)&&(c=ne(r,a[1]),a=a[0]),ArrayBuffer.isView(a)?n[s]=[a,c]:(n[s+=`/`]=[new o(0),c],ie(a,s,n,r))}},ae=typeof TextEncoder<`u`&&new TextEncoder,oe=typeof TextDecoder<`u`&&new TextDecoder;try{oe.decode(N,{stream:!0})}catch{}function se(e,t){if(t){for(var n=new o(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(ae)return ae.encode(e);for(var i=e.length,a=new o(e.length+(e.length>>1)),s=0,c=function(e){a[s++]=e},r=0;r<i;++r){if(s+5>a.length){var l=new o(s+8+(i-r<<1));l.set(a),a=l}var u=e.charCodeAt(r);u<128||t?c(u):(u<2048?c(192|u>>6):(u>55295&&u<57344?(u=65536+((u&1023)<<10)|e.charCodeAt(++r)&1023,c(240|u>>18),c(128|u>>12&63)):c(224|u>>12),c(128|u>>6&63)),c(128|u&63))}return x(a,0,s)}var ce=function(e){var t=0;if(e)for(var n in e){var r=e[n].length;t+=r+4}return t>65535&&C(9),t},le=function(e,t,n){return Math.max(e,t,n)>0xffffffff?n<0?20:28:0},ue=function(e,t,n,r,i,a,s,c){var l=r.length,u=c&&c.length,d=n.extra,f=n.size;d&&d[1]&&C(9),L(e,t,s>=0?33639248:67324752),t+=4,s>=0&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(a<0&&8),e[t++]=i&&8,e[t++]=n.compression,e[t++]=n.compression>>8;var p=new Date(n.mtime==null?Date.now():n.mtime),m=p.getFullYear()-1980;if((m<0||m>119)&&C(10),L(e,t,m<<25|p.getMonth()+1<<21|p.getDate()<<16|p.getHours()<<11|p.getMinutes()<<5|p.getSeconds()>>1),t+=4,a>=0){var h=le(f,a,s);if(h){var g=new o(h-4);d=ne(d||{},{1:g}),R(g,0,f),R(g,8,a),s>=0&&(R(g,16,s),s=0xffffffff),f=a=0xffffffff}L(e,t,n.crc),L(e,t+4,a),L(e,t+8,f)}for(var _ in L(e,t+12,l),L(e,t+14,ce(d)),t+=16,s>=0&&(L(e,t,u),L(e,t+6,n.attrs),L(e,t+10,s),t+=14),e.set(r,t),t+=l,d){var v=d[_],y=v.length;L(e,t,+_),L(e,t+2,y),e.set(v,t+4),t+=4+y}return u&&(e.set(c,t),t+=u),t},de=function(e,t){return e>65535||t>0xffffffff?98:22},fe=function(e,t,n,r,i,a){(r>65535||a>0xffffffff)&&(L(e,t,0x6064b50),e[t+4]=44,e[t+12]=e[t+14]=45,R(e,t+24,r),R(e,t+32,r),R(e,t+40,i),R(e,t+48,a),L(e,t+56,0x7064b50),R(e,t+64,t+n),e[t+72]=1,r=65535,i=a=0xffffffff,t+=76),L(e,t,0x6054b50),L(e,t+8,r),L(e,t+10,r),L(e,t+12,i),L(e,t+16,a)},pe={bendAmt:[.1,1],long:[.4,3.5],fat:[.65,1.8],tall:[.6,2],head:[.6,2],front:[.5,2.6],rear:[.5,2.6],stuffSize:[.5,2],power:[1,10]},me=[{id:`none`,name:`Straight`},{id:`banana`,name:`Banana`},{id:`camel`,name:`Camel`},{id:`snake`,name:`Snake`},{id:`bumpy`,name:`Bumpy`},{id:`balloon`,name:`Balloon`},{id:`wedge`,name:`Doorstop`}],he=[{id:`normal`,name:`Normal`},{id:`donut`,name:`Donuts`},{id:`pizza`,name:`Pizzas`},{id:`melon`,name:`Watermelons`},{id:`cookie`,name:`Cookies`},{id:`cheese`,name:`Cheese`},{id:`square`,name:`Square`}],ge=[{id:`none`,name:`Normal paint`},{id:`rainbow`,name:`Rainbow`},{id:`dots`,name:`Polka dots`},{id:`cow`,name:`Cow`},{id:`zebra`,name:`Zebra`},{id:`tiger`,name:`Tiger`},{id:`lava`,name:`Lava`},{id:`candy`,name:`Candy cane`},{id:`galaxy`,name:`Galaxy`},{id:`camo`,name:`Pink camo`}],_e=[{id:`eyes`,name:`Googly eyes`},{id:`duck`,name:`Rubber duck`},{id:`stache`,name:`Mustache`},{id:`teeth`,name:`Monster teeth`},{id:`horn`,name:`Unicorn horn`},{id:`ears`,name:`Bunny ears`},{id:`hat`,name:`Top hat`},{id:`prop`,name:`Propeller hat`},{id:`fin`,name:`Shark fin`},{id:`wings`,name:`Angel wings`},{id:`rockets`,name:`Rockets`},{id:`key`,name:`Wind-up key`},{id:`pigtail`,name:`Pig tail`}],ve=[{id:`metal`,name:`Metal`},{id:`jelly`,name:`Jelly`},{id:`tough`,name:`Unbreakable`},{id:`cookie`,name:`Cookie`}],B=[{id:`normal`,name:`Normal`,k:1},{id:`ice`,name:`Ice skates`,k:.22},{id:`glue`,name:`Super glue`,k:2.6}],ye=[{id:`normal`,name:`Normal`,f:1,r:0},{id:`backwards`,name:`Backwards`,f:-1,r:0},{id:`forklift`,name:`Forklift`,f:0,r:-.8},{id:`crab`,name:`Crab`,f:1,r:.8},{id:`spin`,name:`Extra twisty`,f:1,r:-.8}],be=[{id:`normal`,name:`Normal`,k:1},{id:`feather`,name:`Feather`,k:.55},{id:`elephant`,name:`Elephant`,k:3.5}],xe=Object.freeze({on:!1,bend:`none`,bendAmt:.6,long:1,fat:1,tall:1,head:1,front:1,rear:1,wheel:`normal`,skin:`none`,stuff:[],stuffSize:1,made:`metal`,grip:`normal`,steer:`normal`,heft:`normal`,bouncy:!1,boost:!1,power:1}),V=()=>({...xe,stuff:[]}),Se=e=>e.crazy.on?e.crazy:xe;function H(e=Math.random){let t=t=>t[Math.floor(e()*t.length)],n=t=>e()<t,r=(t,n)=>t+e()*(n-t),i={...V(),on:!0},a=e=>t(e.slice(1)).id;n(.55)&&(i.bend=a(me),i.bendAmt=r(.4,1)),n(.4)&&(i.long=n(.5)?r(.45,.7):r(1.6,2.8)),n(.3)&&(i.fat=n(.3)?r(.7,.85):r(1.2,1.7)),n(.3)&&(i.tall=n(.3)?r(.65,.8):r(1.3,1.9)),n(.35)&&(i.head=n(.3)?r(.6,.75):r(1.35,1.9)),n(.6)&&(i.front=r(.6,2),i.rear=n(.3)?i.front:r(.6,2.4)),n(.6)&&(i.wheel=a(he)),n(.7)&&(i.skin=a(ge));let o=new Set(Array.from({length:1+Math.floor(e()*4)},()=>t(_e).id));return i.stuff=_e.map(e=>e.id).filter(e=>o.has(e)),i.stuffSize=r(.8,1.6),n(.4)&&(i.made=a(ve)),n(.25)&&(i.grip=a(B)),n(.3)&&(i.steer=a(ye)),n(.2)&&(i.heft=a(be)),i.bouncy=n(.4),i.boost=!0,n(.5)&&(i.power=Math.round(r(1.5,8)*10)/10),i}var U=[`Wobbly`,`Soggy`,`Sneezy`,`Bonkers`,`Cheesy`,`Grumpy`,`Wiggly`,`Turbo`,`Stinky`,`Dizzy`,`Jiggly`,`Zonked`],Ce=[`Pickle`,`Waffle`,`Noodle`,`Banana`,`Potato`,`Goblin`,`Burrito`,`Walrus`,`Muffin`,`Nugget`,`Yeti`,`Llama`],we=(e=Math.random)=>`${U[Math.floor(e()*U.length)]} ${Ce[Math.floor(e()*Ce.length)]}`,Te=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function Ee(e,t,n){let r=e*n,i=t*n,a=Math.floor(r),o=Math.floor(i),s=e=>e*e*(3-2*e),c=s(r-a),l=s(i-o),u=(e,t)=>Te((e+n)%n,(t+n)%n+n*17);return(u(a,o)*(1-c)+u(a+1,o)*c)*(1-l)+(u(a,o+1)*(1-c)+u(a+1,o+1)*c)*l}var et=(e,t,n)=>{let r=r=>{let i=(r+e*12)%12;return Math.round(255*(n-t*Math.min(n,1-n)*Math.max(-1,Math.min(i-3,9-i,1))))};return[r(0),r(8),r(4)]},tt=e=>e-Math.floor(e),nt={rainbow:e=>et(e,.95,.55),dots:(e,t)=>{let n=Math.floor(t*8),r=tt(e*8+n%2/2)-.5,i=tt(t*8)-.5;return Math.hypot(r,i)<.3?et(Te(Math.floor(e*8+n%2/2)%8,n),.9,.55):[250,248,240]},cow:(e,t)=>Ee(e,t,6)*.75+Ee(e,t,14)*.25>.55?[28,24,24]:[248,245,238],zebra:(e,t)=>Math.sin(Math.PI*2*(e*9+Ee(e,t,4)*1.6))>0?[22,22,24]:[246,246,244],tiger:(e,t)=>Math.sin(Math.PI*2*(e*8+Ee(e,t,5)*1.8))+Ee(e,t,9)>1.15?[26,18,14]:[244,130,20],lava:(e,t)=>{let n=Math.abs(Ee(e,t,7)*.7+Ee(e,t,15)*.3-.5)*9;return n<.45?[255,214,60]:n<1?[248,84,14]:[44,20,18]},candy:(e,t)=>tt(e*5+t*5)<.5?[222,18,42]:[252,250,248],galaxy:(e,t)=>{let n=Ee(e,t,4),r=Ee(e,t,10);return Te(Math.floor(e*128),Math.floor(t*128))>.992?[255,255,255]:[Math.round(24+150*n*r),Math.round(14+40*r),Math.round(60+150*n)]},camo:(e,t)=>{let n=Ee(e,t,5)*.7+Ee(e,t,12)*.3;return n>.6?[150,20,90]:n>.47?[255,120,190]:n>.36?[255,190,220]:[214,50,130]}};function rt(e){let t=new Uint8Array(262144),n=nt[e];for(let e=0;e<256;e++)for(let r=0;r<256;r++)t.set([...n?n(r/256,e/256):[255,255,255],255],(e*256+r)*4);return t}var it={fun_white:[`#fbfaf6`,0,.3],fun_black:[`#111114`,0,.2],fun_yellow:[`#ffd21e`,0,.3],fun_orange:[`#ff7a12`,0,.35],fun_pink:[`#ff8fc0`,0,.3],fun_red:[`#e0202c`,0,.3],fun_blue:[`#1f8bff`,0,.3],fun_green:[`#2f9e3c`,0,.45],fun_brown:[`#5a3216`,0,.6],fun_dough:[`#d9a05b`,0,.7],fun_gold:[`#f0b93a`,1,.2],fun_grey:[`#6f7f8c`,0,.45],fun_flame:[`#ff9a1f`,0,.5,6e3]},at=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],ot=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],st=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ct=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],lt=e=>Math.hypot(e[0],e[1],e[2]),ut=e=>{let t=lt(e)||1;return[e[0]/t,e[1]/t,e[2]/t]},W=(e,t,n)=>e+(t-e)*n,dt=(e,t,n)=>Math.min(n,Math.max(t,e)),ft=(e,t,n)=>{let r=dt((n-e)/(t-e),0,1);return r*r*(3-2*r)},pt=e=>[-e[0],e[1],e[2]],mt=class{tris=new Map;tri(e,t,n,r,i=!1){let a=st(at(n,t),at(r,t));if(ct(a,a)<1e-16)return;let o=this.tris.get(e);o||this.tris.set(e,o=[]),o.push(...t,...n,...r),i&&o.push(...pt(t),...pt(r),...pt(n))}quad(e,t,n,r,i,a=!1){this.tri(e,t,n,r,a),this.tri(e,t,r,i,a)}lathe(e,t,n,r,i=1,a){let o=(e,[n,o])=>{let s=e/r*Math.PI*2,c=a?a(e%r,n,o):o;return[t[0]+n*i,t[1]+Math.cos(s)*c,t[2]+Math.sin(s)*c]};for(let t=0;t<r;t++)for(let r=0;r+1<n.length;r++){let a=o(t,n[r]),s=o(t+1,n[r]),c=o(t,n[r+1]),l=o(t+1,n[r+1]);i>0?this.quad(e,a,s,l,c):this.quad(e,a,c,l,s)}}box(e,t,n,r={}){let{mirror:i=!1,taper:a=1,rotX:o=0,shearY:s=0}=r,[c,l,u]=[n[0]/2,n[1]/2,n[2]/2],d=Math.cos(o),f=Math.sin(o),p=(e,n,r)=>{let i=r>0?a:1,o=n*l*i+s*r*u,p=r*u;return[t[0]+e*c*i,t[1]+o*d-p*f,t[2]+o*f+p*d]},m=[[p(1,-1,-1),p(1,1,-1),p(1,1,1),p(1,-1,1)],[p(-1,1,-1),p(-1,-1,-1),p(-1,-1,1),p(-1,1,1)],[p(-1,-1,-1),p(1,-1,-1),p(1,-1,1),p(-1,-1,1)],[p(1,1,-1),p(-1,1,-1),p(-1,1,1),p(1,1,1)],[p(-1,-1,1),p(1,-1,1),p(1,1,1),p(-1,1,1)],[p(-1,1,-1),p(1,1,-1),p(1,-1,-1),p(-1,-1,-1)]];for(let t of m)this.quad(e,t[0],t[1],t[2],t[3],i)}tube(e,t,n,r=10,i=!1){let a=t.map((e,i)=>{let a=ut(at(t[Math.min(i+1,t.length-1)],t[Math.max(i-1,0)])),o=ut(st(a,Math.abs(a[2])>.9?[1,0,0]:[0,0,1])),s=st(a,o);return Array.from({length:r},(t,i)=>{let a=i/r*Math.PI*2;return ot(ot(e,o,Math.cos(a)*n),s,Math.sin(a)*n)})});for(let t=0;t+1<a.length;t++)for(let n=0;n<r;n++){let o=(n+1)%r;this.quad(e,a[t][n],a[t][o],a[t+1][o],a[t+1][n],i)}let o=a[0],s=a[a.length-1];for(let t=1;t+1<r;t++)this.tri(e,o[0],o[t+1],o[t],i),this.tri(e,s[0],s[t],s[t+1],i)}build(e=38){let t=[],n=Math.cos(e*Math.PI/180);for(let[e,r]of this.tris){let i=r.length/9,a=new Float32Array(i*3),o=new Float32Array(i),s=new Map,c=new Uint32Array(i*3),l=[];for(let e=0;e<i;e++){let t=e*9,n=[r[t],r[t+1],r[t+2]],i=[r[t+3],r[t+4],r[t+5]],u=[r[t+6],r[t+7],r[t+8]],d=st(at(i,n),at(u,n)),f=lt(d)||1;a.set([d[0]/f,d[1]/f,d[2]/f],e*3),o[e]=f;for(let n=0;n<3;n++){let i=((Math.round(r[t+n*3]*5e3)+32768)*65536+Math.round(r[t+n*3+1]*5e3)+32768)*65536+Math.round(r[t+n*3+2]*5e3)+32768,a=s.get(i);a===void 0&&(a=l.length,s.set(i,a),l.push([])),c[e*3+n]=a,l[a].push(e)}}let u=[],d=[],f=[],p=new Uint32Array(i*3),m=new Map;for(let e=0;e<i;e++)for(let t=0;t<3;t++){let i=c[e*3+t],s=a[e*3],h=a[e*3+1],g=a[e*3+2],_=0,v=0,y=0;for(let e of l[i]){let t=a[e*3],r=a[e*3+1],i=a[e*3+2];t*s+r*h+i*g>=n&&(_+=t*o[e],v+=r*o[e],y+=i*o[e])}let b=Math.hypot(_,v,y)||1;_/=b,v/=b,y/=b;let x=((i*401+Math.round(_*200)+200)*401+Math.round(v*200)+200)*401+Math.round(y*200)+200,S=m.get(x);if(S===void 0){S=u.length/3,m.set(x,S);let n=e*9+t*3;u.push(r[n],r[n+1],r[n+2]),d.push(_,v,y),f.push(r[n+1]*.5,r[n+2]*.5+r[n]*.25)}p[e*3+t]=S}t.push({mat:e,position:new Float32Array(u),normal:new Float32Array(d),uv:new Float32Array(f),index:p})}return t}},ht={front:{a:0,b:2,d:1,sign:-1},rear:{a:0,b:2,d:1,sign:1},side:{a:1,b:2,d:0,sign:1},top:{a:0,b:1,d:2,sign:1}},gt=class e{list=[];bins={};static C=.1;constructor(e){for(let[t,n]of e.tris)for(let e=0;e<n.length;e+=9){let r=[[n[e],n[e+1],n[e+2]],[n[e+3],n[e+4],n[e+5]],[n[e+6],n[e+7],n[e+8]]];this.list.push({t:r,n:ut(st(at(r[1],r[0]),at(r[2],r[0]))),mat:t})}}grid(t){let n=this.bins[t];if(n)return n;n=this.bins[t]=new Map;let{a:r,b:i,d:a,sign:o}=ht[t],s=e.C;return this.list.forEach((e,t)=>{if(e.n[a]*o<=.01)return;let c=e.t.map(e=>Math.floor(e[r]/s)),l=e.t.map(e=>Math.floor(e[i]/s));for(let e=Math.min(...c);e<=Math.max(...c);e++)for(let r=Math.min(...l);r<=Math.max(...l);r++){let i=e*1e3+r,a=n.get(i);a?a.push(t):n.set(i,[t])}}),n}cast(t,n,r){let{a:i,b:a,d:o,sign:s}=ht[t],c=e.C,l=null;for(let e of this.grid(t).get(Math.floor(n/c)*1e3+Math.floor(r/c))??[]){let{t,n:c,mat:u}=this.list[e],[d,f,p]=t,m=(f[i]-d[i])*(p[a]-d[a])-(p[i]-d[i])*(f[a]-d[a]);if(Math.abs(m)<1e-12)continue;let h=((n-d[i])*(p[a]-d[a])-(p[i]-d[i])*(r-d[a]))/m,g=((f[i]-d[i])*(r-d[a])-(n-d[i])*(f[a]-d[a]))/m;if(h<-1e-5||g<-1e-5||h+g>1.00001)continue;let _=d[o]+h*(f[o]-d[o])+g*(p[o]-d[o]);if(!l||(_-l.p[o])*s>0){let e=[0,0,0];e[i]=n,e[a]=r,e[o]=_,l={p:e,n:c,mat:u}}}return l}},_t=[`Sports`,`Everyday`,`Classic`,`Trucks`,`Off-road`,`Work`,`Racing`],r=[{id:`supercar`,name:`Supercar`,blurb:`Low, wide, mid-engined`,L:4.52,W:2,H:1.16,wb:2.68,fo:1,R:.345,rim:20,tw:.29,sill:.13,top:[[0,.5],[.08,.6],[.2,.71],[.28,.78],[.45,.82],[.62,.88],[.8,.92],[.93,.9],[1,.84]],shoulder:[[0,.47],[.1,.62],[.22,.75],[.36,.7],[.55,.74],[.76,.86],[.92,.84],[1,.8]],cab:{fb:.25,ft:.44,rt:.58,rb:.86,zR:.985,inset:.27,pillars:[],solidFrom:.72},taperF:.1,taperR:.05,sweepF:.3,sweepR:.12,lean:.35,noseR:.09,flare:.035,mass:1420,cd:.33,rows:1,looks:{grille:`none`,lights:`slim`,tail:`bar`,spoiler:`lip`,trimFinish:`black`,rim:`split5`,tire:`sport`,skirts:!0},engine:`v10`,drive:`rwd`,gearbox:`seq7`},{id:`coupe`,name:`Sports coupe`,blurb:`Long hood, fast roofline`,L:4.46,W:1.87,H:1.29,wb:2.6,fo:.9,R:.33,rim:19,tw:.26,sill:.15,top:[[0,.6],[.06,.69],[.18,.81],[.34,.9],[.55,.91],[.8,.95],[.94,.94],[1,.89]],shoulder:[[0,.56],[.08,.68],[.2,.81],[.35,.83],[.55,.84],[.78,.92],[.94,.89],[1,.84]],cab:{fb:.33,ft:.49,rt:.62,rb:.9,zR:.98,inset:.23,pillars:[.62]},taperF:.1,taperR:.08,sweepF:.25,sweepR:.16,lean:.15,noseR:.1,flare:.03,mass:1390,cd:.3,rows:1,looks:{grille:`wide`,lights:`angular`,tail:`slim`,spoiler:`duck`,trimFinish:`black`,rim:`ten`,tire:`sport`,skirts:!0},engine:`i6t`,drive:`rwd`,gearbox:`man6`},{id:`muscle`,name:`Muscle car`,blurb:`Big V8, square shoulders`,L:4.86,W:1.95,H:1.37,wb:2.84,fo:.95,R:.35,rim:18,tw:.28,sill:.19,top:[[0,.78],[.05,.84],[.18,.93],[.36,.98],[.55,.97],[.8,1.01],[.95,1],[1,.95]],shoulder:[[0,.76],[.06,.83],[.2,.9],[.4,.88],[.6,.9],[.76,.96],[.95,.95],[1,.91]],cab:{fb:.37,ft:.48,rt:.63,rb:.84,zR:.985,inset:.19,pillars:[.64]},taperF:.05,taperR:.05,sweepF:.1,sweepR:.08,lean:-.12,noseR:.07,flare:.025,mass:1690,cd:.37,rows:1,looks:{grille:`full`,lights:`round`,tail:`block`,spoiler:`duck`,trimFinish:`chrome`,rim:`five`,tire:`street`,hood:`scoop`,stripes:`dual`},engine:`v8`,drive:`rwd`,gearbox:`man6`},{id:`sedan`,name:`Sedan`,blurb:`Four doors, real trunk`,L:4.72,W:1.84,H:1.44,wb:2.84,fo:.87,R:.33,rim:18,tw:.235,sill:.17,top:[[0,.68],[.05,.77],[.16,.88],[.3,.98],[.5,.97],[.8,1.03],[.95,1.04],[1,.98]],shoulder:[[0,.65],[.07,.76],[.2,.87],[.35,.89],[.6,.92],[.8,.98],[.95,.98],[1,.93]],cab:{fb:.28,ft:.43,rt:.68,rb:.87,zR:.985,inset:.19,pillars:[.44,.82]},taperF:.09,taperR:.07,sweepF:.22,sweepR:.14,lean:.08,noseR:.09,flare:.012,mass:1540,cd:.27,rows:2,looks:{grille:`bars`,lights:`angular`,tail:`slim`,spoiler:`none`,trimFinish:`chrome`,rim:`multi`,tire:`street`},engine:`i4t`,drive:`awd`,gearbox:`auto8`},{id:`hatch`,name:`Hot hatch`,blurb:`Small, light, cheeky`,L:4.12,W:1.8,H:1.45,wb:2.56,fo:.8,R:.315,rim:17,tw:.225,sill:.16,top:[[0,.7],[.06,.8],[.17,.92],[.28,.99],[.5,.97],[.8,1],[.95,1],[1,.97]],shoulder:[[0,.67],[.08,.79],[.2,.89],[.35,.9],[.6,.93],[.85,.97],[1,.93]],cab:{fb:.25,ft:.42,rt:.84,rb:.965,zR:.965,inset:.17,pillars:[.5,.86]},taperF:.09,taperR:.06,sweepF:.22,sweepR:.12,lean:.1,noseR:.09,flare:.02,mass:1210,cd:.32,rows:2,looks:{grille:`wide`,lights:`block`,tail:`vertical`,spoiler:`roof`,trimFinish:`black`,rim:`ten`,tire:`sport`,skirts:!0},engine:`i4t`,drive:`fwd`,gearbox:`man6`},{id:`roadster`,name:`Roadster`,blurb:`No roof, no worries`,L:3.95,W:1.74,H:1.22,wb:2.32,fo:.78,R:.305,rim:17,tw:.215,sill:.14,top:[[0,.57],[.06,.67],[.18,.79],[.35,.87],[.6,.86],[.8,.89],[.94,.87],[1,.81]],shoulder:[[0,.54],[.08,.66],[.2,.79],[.38,.8],[.6,.81],[.8,.86],[.94,.82],[1,.77]],cab:{fb:.35,ft:.48,rt:.62,rb:.76,inset:.15,pillars:[],open:!0},taperF:.13,taperR:.12,sweepF:.26,sweepR:.2,lean:.12,noseR:.11,flare:.022,mass:1020,cd:.36,rows:1,looks:{grille:`wide`,lights:`slim`,tail:`round`,spoiler:`none`,trimFinish:`black`,rim:`multi`,tire:`sport`},engine:`i4`,drive:`rwd`,gearbox:`man6`},{id:`suv`,name:`SUV`,blurb:`Tall, roomy, all weather`,L:4.72,W:1.94,H:1.72,wb:2.84,fo:.88,R:.375,rim:20,tw:.255,sill:.25,top:[[0,.9],[.05,1],[.15,1.08],[.27,1.14],[.5,1.12],[.85,1.15],[1,1.12]],shoulder:[[0,.87],[.06,.97],[.18,1.03],[.35,1.04],[.6,1.06],[.85,1.1],[1,1.07]],cab:{fb:.25,ft:.39,rt:.88,rb:.975,zR:.975,inset:.17,pillars:[.4,.72]},taperF:.07,taperR:.05,sweepF:.17,sweepR:.1,lean:.03,noseR:.09,flare:.022,mass:1880,cd:.34,rows:2,looks:{grille:`full`,lights:`slim`,tail:`bar`,spoiler:`roof`,trimFinish:`chrome`,rim:`split5`,tire:`street`,rack:!0},engine:`v6`,drive:`awd`,gearbox:`auto8`},{id:`pickup`,name:`Pickup`,blurb:`Crew cab, open bed`,L:5.72,W:2.02,H:1.88,wb:3.62,fo:.95,R:.41,rim:18,tw:.275,sill:.38,top:[[0,1.08],[.04,1.17],[.12,1.23],[.24,1.27],[.45,1.24],[.64,1.25],[1,1.25]],shoulder:[[0,1.05],[.05,1.14],[.15,1.18],[.3,1.18],[.6,1.2],[1,1.21]],cab:{fb:.225,ft:.32,rt:.585,rb:.62,zR:.985,inset:.16,pillars:[.5]},bed:[.655,.975],taperF:.05,taperR:.015,sweepF:.14,sweepR:.02,lean:0,noseR:.08,flare:.03,mass:2250,cd:.42,rows:2,looks:{grille:`full`,lights:`block`,tail:`vertical`,spoiler:`none`,trimFinish:`chrome`,rim:`six`,tire:`allterrain`,flares:!0},engine:`v8`,drive:`awd`,gearbox:`auto8`},{id:`offroad`,name:`Off-roader`,blurb:`Boxy, lifted, unstoppable`,L:4.28,W:1.9,H:1.88,wb:2.6,fo:.72,R:.43,rim:17,tw:.29,sill:.46,top:[[0,1.14],[.05,1.2],[.2,1.24],[.33,1.26],[.6,1.24],[1,1.24]],shoulder:[[0,1.12],[.06,1.18],[.2,1.21],[.5,1.2],[1,1.2]],cab:{fb:.33,ft:.385,rt:.955,rb:.985,zR:.99,inset:.09,pillars:[.36,.68]},taperF:.03,taperR:.01,sweepF:.04,sweepR:.02,lean:0,noseR:.05,flare:.045,mass:1980,cd:.48,rows:2,looks:{grille:`slots`,lights:`round`,tail:`block`,spoiler:`none`,trimFinish:`black`,rim:`beadlock`,tire:`mud`,flares:!0,bullbar:!0,lightbar:!0,spare:!0,rack:!0},engine:`i6d`,drive:`awd`,gearbox:`auto8`},{id:`wagon`,name:`Wagon`,blurb:`Fast, with room for the dog`,L:4.8,W:1.87,H:1.45,wb:2.88,fo:.88,R:.34,rim:19,tw:.255,sill:.16,top:[[0,.68],[.05,.77],[.16,.88],[.28,.97],[.5,.96],[.85,1],[1,.97]],shoulder:[[0,.65],[.07,.76],[.2,.87],[.35,.88],[.6,.91],[.85,.95],[1,.92]],cab:{fb:.27,ft:.42,rt:.87,rb:.975,zR:.96,inset:.19,pillars:[.38,.7]},taperF:.09,taperR:.06,sweepF:.22,sweepR:.12,lean:.08,noseR:.09,flare:.022,mass:1680,cd:.29,rows:2,looks:{grille:`wide`,lights:`angular`,tail:`bar`,spoiler:`roof`,trimFinish:`black`,rim:`split5`,tire:`sport`,rack:!0,skirts:!0},engine:`v8tt`,drive:`awd`,gearbox:`auto8`},{id:`van`,name:`Van`,blurb:`One box, endless space`,L:5,W:1.96,H:1.98,wb:3.1,fo:.9,R:.345,rim:16,tw:.225,sill:.23,top:[[0,.86],[.05,.98],[.13,1.1],[.25,1.15],[.6,1.14],[1,1.14]],shoulder:[[0,.83],[.06,.95],[.15,1.05],[.3,1.08],[.6,1.1],[1,1.1]],cab:{fb:.12,ft:.29,rt:.955,rb:.99,zR:1,inset:.12,pillars:[.24,.6],solidFrom:.27},taperF:.08,taperR:.01,sweepF:.2,sweepR:.03,lean:.05,noseR:.09,flare:.01,mass:1950,cd:.36,rows:1,looks:{grille:`bars`,lights:`block`,tail:`vertical`,spoiler:`none`,trimFinish:`black`,rim:`steel`,tire:`street`},engine:`i4d`,drive:`fwd`,gearbox:`man6`},{id:`micro`,name:`City car`,blurb:`Parks anywhere`,L:3.3,W:1.58,H:1.52,wb:2.2,fo:.56,R:.28,rim:15,tw:.175,sill:.17,top:[[0,.72],[.06,.84],[.15,.95],[.25,1],[.6,.98],[1,.96]],shoulder:[[0,.69],[.08,.82],[.2,.9],[.5,.92],[1,.92]],cab:{fb:.19,ft:.38,rt:.9,rb:.975,zR:.985,inset:.15,pillars:[.54]},taperF:.11,taperR:.07,sweepF:.17,sweepR:.1,lean:.06,noseR:.1,flare:.012,mass:860,cd:.35,rows:2,looks:{grille:`none`,lights:`round`,tail:`round`,spoiler:`none`,trimFinish:`chrome`,rim:`five`,tire:`street`},engine:`ev1`,drive:`fwd`,gearbox:`ev`}],yt={supercar:`Sports`,coupe:`Sports`,roadster:`Sports`,muscle:`Classic`,sedan:`Everyday`,hatch:`Everyday`,wagon:`Everyday`,micro:`Everyday`,suv:`Everyday`,pickup:`Trucks`,offroad:`Off-road`,van:`Work`},bt=new Set([`sedan`,`suv`,`pickup`,`offroad`,`wagon`]),xt=r.map(e=>({...e,kind:e.id,group:yt[e.id],doors:bt.has(e.id)?4:2,mid:e.id===`supercar`}));function G(e,t,n,r,i,a){let o=xt.find(e=>e.id===i),{belt:s=1,cab:c,looks:l,...u}=a,d=a.sill??o.sill,f=e=>e.map(([e,t])=>[e,d+(t-o.sill)*s]);return{...o,top:f(o.top),shoulder:f(o.shoulder),...u,id:t,name:n,blurb:r,group:e,sill:d,cab:{...o.cab,...c},looks:{...o.looks,...l}}}var St=[[0,.8],[.04,.86],[.2,.92],[.36,.95],[.6,.94],[.85,.97],[1,.94]],Ct=[[0,.78],[.05,.84],[.2,.88],[.4,.89],[.7,.9],[.9,.92],[1,.9]],wt=[G(`Sports`,`hypercar`,`Hypercar`,`Wild, wider, four-figure power`,`supercar`,{L:4.7,W:2.07,H:1.1,wb:2.75,R:.345,rim:21,tw:.32,sill:.11,belt:1.02,cab:{fb:.24,ft:.43,rt:.55,rb:.9,inset:.3},sweepF:.38,sweepR:.18,lean:.5,flare:.05,mass:1480,looks:{spoiler:`wing`,lights:`slim`,grille:`wide`,hood:`vents`,rim:`turbine`},engine:`w16`,drive:`awd`}),G(`Sports`,`gt`,`Grand tourer`,`Crosses countries before lunch`,`coupe`,{L:4.82,W:1.96,H:1.33,wb:2.82,fo:.92,R:.35,rim:20,belt:1.04,cab:{fb:.37,ft:.51,rt:.64,rb:.91},mass:1740,looks:{grille:`full`,lights:`angular`,trimFinish:`chrome`,spoiler:`none`,rim:`multi`,skirts:!1},engine:`v12`,gearbox:`auto8`}),G(`Sports`,`convertible`,`Convertible`,`Four seats, no lid`,`coupe`,{L:4.6,H:1.34,wb:2.68,rows:2,cab:{fb:.33,ft:.46,rt:.68,rb:.82,inset:.15,pillars:[],open:!0},mass:1590,looks:{spoiler:`none`,grille:`bars`,trimFinish:`chrome`,rim:`split5`},engine:`i6t`,gearbox:`auto8`}),G(`Sports`,`shooting`,`Shooting brake`,`Sports car with a boot`,`coupe`,{L:4.55,cab:{fb:.34,ft:.49,rt:.84,rb:.965,zR:.94,pillars:[.5]},mass:1480,rows:2,looks:{spoiler:`roof`,tail:`bar`},engine:`v8tt`}),G(`Sports`,`fastback`,`Four-door coupe`,`Sleek, with room in the back`,`sedan`,{L:4.95,W:1.93,H:1.4,wb:2.95,R:.35,rim:20,tw:.27,cab:{fb:.29,ft:.44,rt:.64,rb:.92,inset:.22,pillars:[.4,.74]},mass:1820,looks:{spoiler:`lip`,trimFinish:`black`,tail:`bar`,grille:`wide`,rim:`split5`,tire:`sport`},engine:`v8tt`}),G(`Sports`,`kart`,`Track toy`,`Barely there, huge fun`,`roadster`,{L:3.6,W:1.7,H:1.08,wb:2.3,fo:.66,sill:.11,belt:.9,cage:!0,cab:{fb:.34,ft:.43,rt:.6,rb:.72},mass:620,flare:.05,looks:{lights:`round`,spoiler:`wing`,grille:`wide`,tire:`slick`,rim:`ten`},engine:`i4`,gearbox:`seq7`}),G(`Everyday`,`compact`,`Compact sedan`,`The sensible one`,`sedan`,{L:4.35,W:1.76,H:1.45,wb:2.62,fo:.82,R:.31,rim:16,tw:.2,mass:1240,looks:{grille:`wide`,trimFinish:`black`,rim:`five`},engine:`i4`,drive:`fwd`}),G(`Everyday`,`luxury`,`Luxury sedan`,`Long, quiet, important`,`sedan`,{L:5.25,W:1.94,H:1.49,wb:3.2,fo:.9,R:.36,rim:20,tw:.255,belt:1.05,cab:{fb:.29,ft:.42,rt:.69,rb:.865},mass:2060,looks:{grille:`full`,lights:`block`,tail:`bar`,rim:`multi`},engine:`v8tt`}),G(`Everyday`,`limo`,`Limousine`,`Needs two parking spots`,`sedan`,{L:7.6,W:1.92,H:1.5,wb:5.6,fo:.92,R:.35,rim:18,belt:1.04,rows:5,cab:{fb:.18,ft:.27,rt:.81,rb:.915,pillars:[.2,.4,.6,.8]},mass:2850,looks:{grille:`full`,lights:`block`},engine:`v8`,drive:`rwd`}),G(`Everyday`,`crossover`,`Crossover`,`Half hatch, half SUV`,`hatch`,{L:4.35,W:1.84,H:1.6,wb:2.66,sill:.21,R:.345,rim:18,belt:1.06,doors:4,cab:{pillars:[.44,.8]},mass:1480,looks:{lights:`slim`,tail:`slim`,rack:!0,skirts:!1,tire:`street`,flares:!0},engine:`i4t`,drive:`awd`,gearbox:`auto8`}),G(`Everyday`,`minivan`,`Minivan`,`Seats everyone you know`,`van`,{L:5.1,W:1.98,H:1.76,wb:3.06,fo:.95,sill:.17,belt:.95,rows:3,doors:4,cab:{fb:.17,ft:.34,rt:.9,rb:.975,zR:.97,inset:.15,pillars:[.32,.66],solidFrom:void 0},mass:1960,looks:{lights:`angular`,tail:`bar`,trimFinish:`chrome`,rim:`ten`,rack:!0},engine:`v6`,gearbox:`auto8`}),G(`Everyday`,`coupesuv`,`Coupe SUV`,`Tall car, fast roof`,`suv`,{L:4.8,W:1.99,H:1.65,R:.385,rim:21,cab:{fb:.25,ft:.39,rt:.66,rb:.965,zR:.97,pillars:[.4,.74]},mass:2080,looks:{spoiler:`lip`,rack:!1,trimFinish:`black`,tire:`sport`,skirts:!0},engine:`v8tt`}),G(`Classic`,`classicsport`,`Sixties sports`,`Small, curvy, very quick for its age`,`coupe`,{L:4.15,W:1.64,H:1.2,wb:2.4,fo:.78,R:.31,rim:15,tw:.18,sill:.16,belt:.95,cab:{fb:.42,ft:.52,rt:.63,rb:.9,inset:.19,pillars:[]},taperF:.18,taperR:.18,sweepF:.3,sweepR:.25,noseR:.14,mass:1080,looks:{lights:`round`,tail:`round`,grille:`bars`,trimFinish:`chrome`,rim:`multi`,spoiler:`none`,skirts:!1,tire:`street`},engine:`flat6`,gearbox:`man5`}),G(`Classic`,`landyacht`,`Land yacht`,`Six metres of chrome`,`sedan`,{L:5.75,W:2.05,H:1.42,wb:3.25,fo:1,R:.35,rim:15,tw:.22,sill:.2,top:St,shoulder:Ct,cab:{fb:.34,ft:.43,rt:.63,rb:.73,inset:.15,pillars:[.5]},taperF:.03,taperR:.03,sweepF:.06,sweepR:.05,lean:-.1,noseR:.06,mass:2240,looks:{grille:`full`,lights:`round`,tail:`vertical`,rim:`steel`},engine:`v8`,drive:`rwd`}),G(`Classic`,`cruiser`,`Fifties cruiser`,`Drop the top, find a diner`,`roadster`,{L:5.5,W:2,H:1.4,wb:3.05,fo:.98,R:.35,rim:15,tw:.2,sill:.2,top:St,shoulder:Ct,rows:2,cab:{fb:.33,ft:.4,rt:.6,rb:.69,inset:.13},taperF:.06,taperR:.08,sweepF:.1,sweepR:.1,lean:-.1,noseR:.1,mass:1900,looks:{grille:`full`,lights:`round`,tail:`round`,trimFinish:`chrome`,rim:`steel`,tire:`street`,stripes:`side`},engine:`v8`,gearbox:`auto8`}),G(`Classic`,`hotrod`,`Hot rod`,`Chopped roof, giant motor`,`muscle`,{L:4.25,W:1.72,H:1.42,wb:2.75,fo:.68,R:.37,rim:16,tw:.3,sill:.17,top:[[0,.94],[.05,1],[.2,1.04],[.42,1.08],[.6,1.08],[.8,1.02],[.95,.82],[1,.72]],shoulder:[[0,.88],[.06,.94],[.2,.97],[.45,1],[.7,.99],[.85,.9],[1,.66]],cab:{fb:.46,ft:.49,rt:.69,rb:.79,inset:.1,pillars:[]},taperF:.34,taperR:.2,sweepF:.12,sweepR:.25,lean:.05,flare:.1,wide:.12,mass:1150,looks:{grille:`full`,lights:`round`,tail:`round`,hood:`scoop`,stripes:`none`,spoiler:`none`,rim:`dish`,trimFinish:`chrome`},engine:`v8sc`,gearbox:`auto8`}),G(`Classic`,`bubble`,`Bubble classic`,`Everyone waves at it`,`micro`,{L:4.05,W:1.56,H:1.5,wb:2.4,fo:.78,R:.325,rim:15,tw:.165,sill:.2,top:[[0,.58],[.06,.74],[.16,.92],[.3,1.02],[.6,1.02],[.82,.98],[.93,.82],[1,.6]],shoulder:[[0,.52],[.07,.66],[.18,.84],[.35,.92],[.65,.93],[.85,.84],[.94,.7],[1,.54]],cab:{fb:.33,ft:.43,rt:.58,rb:.84,zR:.97,inset:.18,pillars:[.55]},taperF:.25,taperR:.25,sweepF:.3,sweepR:.3,noseR:.15,lean:.3,flare:.07,mid:!0,mass:840,looks:{grille:`none`,lights:`round`,tail:`round`,rim:`steel`,trimFinish:`chrome`},engine:`i4`,drive:`rwd`,gearbox:`man5`}),G(`Classic`,`boxy80s`,`Eighties coupe`,`Straight lines and big hair`,`coupe`,{L:4.35,W:1.7,H:1.35,wb:2.56,fo:.8,R:.31,rim:15,tw:.205,sill:.17,top:St,shoulder:Ct,belt:1,cab:{fb:.33,ft:.44,rt:.68,rb:.81,inset:.15,pillars:[.58]},taperF:.03,taperR:.03,sweepF:.05,sweepR:.04,lean:-.05,noseR:.05,mass:1180,rows:2,looks:{grille:`bars`,lights:`block`,tail:`block`,spoiler:`lip`,rim:`multi`,trimFinish:`black`,skirts:!1},engine:`i4t`,gearbox:`man5`}),G(`Classic`,`minicar`,`Sixties mini`,`Ten feet of grin`,`micro`,{L:3.05,W:1.42,H:1.35,wb:2.04,fo:.5,R:.255,rim:14,tw:.165,sill:.15,belt:.9,cab:{fb:.24,ft:.35,rt:.85,rb:.95,inset:.13,pillars:[.45]},taperF:.06,taperR:.05,mass:660,looks:{grille:`bars`,lights:`round`,tail:`vertical`,stripes:`dual`,trimFinish:`chrome`},engine:`i3`,drive:`fwd`,gearbox:`man5`}),G(`Classic`,`woody`,`Classic wagon`,`Surfboards not included`,`wagon`,{L:5.35,W:1.98,H:1.52,wb:3.02,fo:.95,R:.35,rim:15,tw:.21,sill:.21,top:St,shoulder:Ct,cab:{fb:.32,ft:.41,rt:.9,rb:.965,inset:.15,pillars:[.35,.66]},taperF:.03,taperR:.03,sweepF:.06,sweepR:.04,lean:-.1,mass:1980,looks:{grille:`full`,lights:`round`,tail:`vertical`,rim:`steel`,trimFinish:`chrome`,tire:`street`,stripes:`side`,spoiler:`none`,skirts:!1},engine:`v8`,drive:`rwd`}),G(`Trucks`,`singlecab`,`Work pickup`,`Two seats, eight-foot bed`,`pickup`,{L:5.6,wb:3.5,H:1.84,doors:2,rows:1,cab:{fb:.24,ft:.335,rt:.455,rb:.49,pillars:[]},bed:[.52,.975],mass:2020,looks:{rim:`steel`,grille:`bars`,trimFinish:`black`,flares:!1},engine:`v6`,drive:`rwd`}),G(`Trucks`,`heavyduty`,`Heavy-duty pickup`,`Moves houses`,`pickup`,{L:6.3,W:2.1,H:2.04,wb:4,fo:1,R:.44,rim:20,tw:.29,sill:.46,belt:1.06,mass:3250,looks:{grille:`full`,tire:`allterrain`,hood:`bulge`},engine:`d67`}),G(`Trucks`,`midtruck`,`Midsize pickup`,`Easier to park`,`pickup`,{L:5.3,W:1.88,H:1.79,wb:3.22,fo:.9,R:.38,rim:17,tw:.245,sill:.33,mass:1900,looks:{grille:`wide`,lights:`angular`,trimFinish:`black`},engine:`i4t`}),G(`Trucks`,`ute`,`Ute`,`Sports sedan with a bed`,`sedan`,{L:4.95,W:1.88,H:1.45,wb:2.95,R:.345,rim:19,tw:.26,doors:2,rows:1,cab:{fb:.29,ft:.42,rt:.515,rb:.57,pillars:[]},bed:[.6,.97],mass:1660,looks:{grille:`wide`,trimFinish:`black`,tire:`sport`,rim:`split5`},engine:`v8`,drive:`rwd`,gearbox:`man6`}),G(`Trucks`,`keitruck`,`Mini truck`,`Tiny, tough, adorable`,`van`,{L:3.4,W:1.48,H:1.8,wb:1.95,fo:.62,R:.275,rim:14,tw:.155,sill:.25,belt:.9,cab:{fb:.045,ft:.13,rt:.36,rb:.385,zR:.985,inset:.1,pillars:[],solidFrom:void 0},bed:[.43,.965],sweepF:.08,mass:760,looks:{grille:`none`,lights:`round`,tail:`block`,rim:`steel`},engine:`i3`,drive:`rwd`,gearbox:`man5`}),G(`Off-road`,`open4x4`,`Open 4x4`,`Doors are for other people`,`offroad`,{L:3.95,W:1.84,H:1.84,wb:2.42,cage:!0,rows:2,cab:{fb:.34,ft:.385,rt:.9,rb:.93,inset:.08,pillars:[],open:!0},doors:2,mass:1620,looks:{rack:!1,lightbar:!1},engine:`v6`,gearbox:`man6`}),G(`Off-road`,`buggy`,`Dune buggy`,`Sand in everything`,`roadster`,{L:3.5,W:1.66,H:1.5,wb:2.3,fo:.62,R:.38,rim:15,tw:.28,sill:.34,belt:.72,cage:!0,cab:{fb:.3,ft:.37,rt:.66,rb:.72,inset:.13},flare:.06,wide:.26,mid:!0,mass:720,looks:{lights:`round`,grille:`none`,tail:`round`,rim:`beadlock`,tire:`mud`,lightbar:!1},engine:`i4`,gearbox:`man5`}),G(`Off-road`,`crawler`,`Rock crawler`,`Climbs walls, slowly`,`offroad`,{L:3.9,W:1.8,H:2.02,wb:2.75,fo:.52,R:.5,rim:17,tw:.33,sill:.64,belt:.86,wide:.2,doors:2,cab:{fb:.33,ft:.38,rt:.8,rb:.84,pillars:[.55]},mass:1850,looks:{rack:!1,spare:!1},engine:`v8`}),G(`Off-road`,`expedition`,`Expedition 4x4`,`Next fuel: 400 miles`,`offroad`,{L:4.95,W:1.96,H:1.96,wb:2.9,fo:.82,R:.42,rim:18,cab:{fb:.29,ft:.35,rt:.955,rb:.985,pillars:[.32,.62]},rows:3,mass:2480,looks:{grille:`bars`,lights:`block`,tire:`allterrain`,rim:`six`,lightbar:!1},engine:`i6d`}),G(`Off-road`,`trophy`,`Desert racer`,`Eats sand dunes flat out`,`pickup`,{L:5.4,W:1.95,H:1.86,wb:3.25,fo:.82,R:.48,rim:17,tw:.32,sill:.52,belt:.86,wide:.3,doors:2,rows:1,cab:{fb:.3,ft:.385,rt:.55,rb:.6,pillars:[]},bed:[.66,.96],mass:2050,flare:.08,looks:{tire:`mud`,rim:`beadlock`,grille:`none`,lights:`slim`,lightbar:!0,trimFinish:`black`,spare:!1,stripes:`side`,bullbar:!0},engine:`v8sc`,drive:`rwd`,gearbox:`seq7`}),G(`Off-road`,`monster`,`Monster truck`,`Parks on other cars`,`pickup`,{L:5.3,W:2.05,H:2.95,wb:3.3,fo:.95,R:.84,rim:24,tw:.6,sill:1.42,belt:.98,wide:.95,doors:2,rows:1,cab:{fb:.26,ft:.35,rt:.5,rb:.545,pillars:[]},bed:[.6,.97],mass:4600,flare:.05,looks:{tire:`mud`,rim:`beadlock`,hood:`scoop`,stripes:`side`,flares:!1,lightbar:!0},engine:`drag`,gearbox:`auto8`}),G(`Work`,`highvan`,`High-roof van`,`Stand up inside`,`van`,{L:5.95,W:2.02,H:2.55,wb:3.7,fo:.98,R:.35,belt:1.04,cab:{fb:.11,ft:.235,rt:.965,rb:.99,inset:.12,pillars:[.18,.55],solidFrom:.2},mass:2380,engine:`i4d`,drive:`rwd`}),G(`Work`,`minibus`,`Minibus`,`Team transport`,`van`,{L:5.95,W:2.02,H:2.45,wb:3.7,fo:.98,R:.35,belt:1.02,rows:5,cab:{fb:.11,ft:.235,rt:.965,rb:.99,pillars:[.18,.38,.58,.78],solidFrom:void 0},mass:2650,engine:`i4d`,drive:`rwd`}),G(`Work`,`keivan`,`Micro van`,`A shoebox with doors`,`van`,{L:3.4,W:1.48,H:1.88,wb:2.4,fo:.5,R:.275,rim:14,tw:.155,sill:.19,belt:.86,rows:2,cab:{fb:.07,ft:.2,rt:.96,rb:.99,inset:.08,pillars:[.33,.68],solidFrom:void 0},sweepF:.1,mass:890,looks:{lights:`round`,grille:`none`,tail:`vertical`},engine:`i3`,drive:`fwd`}),G(`Work`,`boxtruck`,`Box truck`,`Moving day, every day`,`van`,{L:6.9,W:2.14,H:2.28,wb:4,fo:1.05,R:.4,rim:17,tw:.24,sill:.42,belt:.98,cab:{fb:.1,ft:.195,rt:.3,rb:.32,pillars:[],solidFrom:void 0},box:{f0:.345,f1:.985,z:3.05},mass:3900,looks:{lights:`block`,rim:`steel`},engine:`d67`,drive:`rwd`,gearbox:`auto8`}),G(`Work`,`camper`,`Motorhome`,`Take the house with you`,`van`,{L:6.6,W:2.16,H:2.3,wb:3.9,fo:1,R:.37,rim:16,tw:.235,sill:.34,cab:{fb:.1,ft:.21,rt:.315,rb:.335,pillars:[],solidFrom:void 0},box:{f0:.35,f1:.985,z:2.95,windows:!0},mass:3500,looks:{stripes:`side`},engine:`i6d`,drive:`rwd`,gearbox:`auto8`}),G(`Work`,`bus`,`City bus`,`Next stop: a ramp`,`van`,{L:9.8,W:2.4,H:2.95,wb:5.2,fo:2.1,R:.47,rim:22,tw:.3,sill:.3,belt:1.02,rows:8,cab:{fb:.022,ft:.04,rt:.98,rb:.992,inset:.06,pillars:[.1,.22,.34,.46,.58,.7,.82],solidFrom:void 0},taperF:.02,taperR:.01,sweepF:.1,mid:!0,mass:7400,looks:{lights:`block`,tail:`vertical`,rim:`steel`,grille:`none`},engine:`d67`,drive:`rwd`,gearbox:`auto8`}),G(`Racing`,`stockcar`,`Stock car`,`Turns left at 200 mph`,`muscle`,{L:4.95,W:2,H:1.28,wb:2.79,fo:1.02,R:.355,rim:18,tw:.3,sill:.13,belt:.95,cab:{fb:.36,ft:.49,rt:.62,rb:.82,inset:.24,pillars:[]},cd:.33,mass:1500,sweepF:.25,looks:{grille:`wide`,lights:`slim`,tail:`slim`,hood:`plain`,spoiler:`duck`,tire:`slick`,trimFinish:`body`,stripes:`side`,rim:`steel`},engine:`v8race`,gearbox:`seq7`}),G(`Racing`,`rallycar`,`Rally car`,`Sideways through the trees`,`hatch`,{L:4.1,W:1.88,H:1.42,sill:.2,R:.325,rim:16,tw:.24,rows:1,flare:.05,mass:1230,looks:{spoiler:`wing`,tire:`allterrain`,flares:!0,lightbar:!0,hood:`vents`,rim:`six`,stripes:`offset`},engine:`i4t`,drive:`awd`,gearbox:`seq7`}),G(`Racing`,`prototype`,`Endurance prototype`,`Built for 24 hours`,`supercar`,{L:4.75,W:2.02,H:1.06,wb:2.9,fo:1,R:.335,rim:18,tw:.33,sill:.09,belt:1.02,cab:{fb:.28,ft:.43,rt:.52,rb:.94,inset:.38},lean:.55,sweepF:.4,flare:.06,mass:960,looks:{spoiler:`wing`,lights:`slim`,tail:`slim`,tire:`slick`,rim:`aero`,stripes:`single`,hood:`vents`},engine:`v8tt`,gearbox:`seq7`}),G(`Racing`,`touring`,`Touring car`,`Door handles optional`,`sedan`,{L:4.7,W:1.96,H:1.34,sill:.12,belt:1.05,R:.325,rim:18,tw:.29,rows:1,flare:.045,mass:1180,looks:{spoiler:`wing`,tire:`slick`,trimFinish:`carbon`,grille:`wide`,skirts:!0,flares:!0,stripes:`offset`,rim:`ten`},engine:`i4t`,drive:`fwd`,gearbox:`seq7`}),G(`Racing`,`dragster`,`Drag coupe`,`A quarter mile at a time`,`muscle`,{L:5,W:1.84,H:1.34,wb:3.1,fo:.95,R:.39,rim:16,tw:.38,sill:.15,cab:{fb:.42,ft:.52,rt:.66,rb:.84,pillars:[]},mass:1180,flare:.05,looks:{hood:`scoop`,spoiler:`wing`,tire:`slick`,rim:`dish`,stripes:`single`,trimFinish:`black`},engine:`drag`,gearbox:`auto8`})],Tt=[...xt,...wt].sort((e,t)=>_t.indexOf(e.group)-_t.indexOf(t.group)),Et=new Map(Tt.map(e=>[e.id,e])),en=e=>Et.get(e)??Tt[0],tn=(e,t)=>t===1?e:dt(e*t,.17,1.15),nn=[[0,0],[.08,.5],[.2,.75],[.4,.92],[.65,1],[.85,.93],[1,.78]],rn=[[0,0],[.08,.38],[.2,.68],[.32,1],[.65,1],[.85,.86],[1,.66]],an=[[0,0],[.08,.6],[.2,.88],[.4,.98],[.65,1],[.85,.95],[1,.83]],on=[[0,1],[.1,1],[.35,1],[.5,.7],[.7,.5],[.85,.41],[1,.33]],sn=[`I4_2_engine`,`I4_2_exhaust`],cn=[`V8_cross_engine`,`V8_cross_exhaust`],ln=[{id:`i3`,name:`1.0 three-cylinder`,note:`Tiny and thrifty`,kind:`gas`,cyl:3,litres:1,torque:95,curve:nn,idle:900,redline:6500,mass:85,inertia:.06,sound:sn},{id:`i4`,name:`2.0 four-cylinder`,note:`Revvy all-rounder`,kind:`gas`,cyl:4,litres:2,torque:205,curve:nn,idle:850,redline:7400,mass:120,inertia:.09,sound:sn},{id:`i4t`,name:`2.0 turbo four`,note:`Punchy midrange`,kind:`gas`,cyl:4,litres:2,torque:400,curve:rn,idle:850,redline:6900,mass:140,inertia:.1,sound:sn},{id:`i4d`,name:`2.2 diesel four`,note:`Torque down low`,kind:`diesel`,cyl:4,litres:2.2,torque:400,curve:rn,idle:800,redline:4600,mass:175,inertia:.16,sound:sn},{id:`i6t`,name:`3.0 turbo straight-six`,note:`Silky and quick`,kind:`gas`,cyl:6,litres:3,torque:550,curve:rn,idle:750,redline:7e3,mass:190,inertia:.14,sound:sn},{id:`v6`,name:`3.5 V6`,note:`Smooth power`,kind:`gas`,cyl:6,litres:3.5,torque:370,curve:nn,idle:750,redline:6800,mass:175,inertia:.13,sound:cn},{id:`i6d`,name:`3.0 turbo-diesel six`,note:`Tow a house`,kind:`diesel`,cyl:6,litres:3,torque:680,curve:rn,idle:700,redline:4800,mass:235,inertia:.22,sound:cn},{id:`v8`,name:`5.0 V8`,note:`The classic rumble`,kind:`gas`,cyl:8,litres:5,torque:560,curve:nn,idle:750,redline:7200,mass:215,inertia:.17,sound:cn},{id:`v8tt`,name:`4.0 twin-turbo V8`,note:`Autobahn missile`,kind:`gas`,cyl:8,litres:4,torque:830,curve:rn,idle:750,redline:7e3,mass:225,inertia:.17,sound:cn},{id:`v8sc`,name:`6.2 supercharged V8`,note:`Tire smoke included`,kind:`gas`,cyl:8,litres:6.2,torque:890,curve:an,idle:800,redline:6500,mass:255,inertia:.21,sound:cn},{id:`v10`,name:`5.2 V10`,note:`Screams to 8,700`,kind:`gas`,cyl:10,litres:5.2,torque:575,curve:nn,idle:900,redline:8700,mass:230,inertia:.14,sound:cn},{id:`v12`,name:`6.5 V12`,note:`An orchestra`,kind:`gas`,cyl:12,litres:6.5,torque:730,curve:nn,idle:900,redline:9e3,mass:265,inertia:.18,sound:cn},{id:`rotary`,name:`1.3 twin rotary`,note:`Spins like a blender`,kind:`gas`,cyl:4,litres:1.3,torque:270,curve:rn,idle:950,redline:8800,mass:120,inertia:.07,sound:sn},{id:`flat6`,name:`4.0 flat-six`,note:`Howls behind you`,kind:`gas`,cyl:6,litres:4,torque:460,curve:nn,idle:850,redline:9e3,mass:185,inertia:.11,sound:cn},{id:`v8race`,name:`5.9 race V8`,note:`Flat out all day`,kind:`gas`,cyl:8,litres:5.9,torque:690,curve:nn,idle:1e3,redline:9e3,mass:220,inertia:.13,sound:cn},{id:`w16`,name:`8.0 quad-turbo W16`,note:`Four turbos, no manners`,kind:`gas`,cyl:16,litres:8,torque:1600,curve:rn,idle:800,redline:6900,mass:400,inertia:.3,sound:cn},{id:`drag`,name:`8.9 blown drag V8`,note:`Please wear earplugs`,kind:`gas`,cyl:8,litres:8.9,torque:1900,curve:an,idle:1100,redline:7200,mass:300,inertia:.24,sound:cn},{id:`d67`,name:`6.7 turbo-diesel`,note:`Pulls anything`,kind:`diesel`,cyl:6,litres:6.7,torque:1250,curve:rn,idle:650,redline:3400,mass:480,inertia:.5,sound:cn},{id:`ev1`,name:`Single electric motor`,note:`Silent and instant`,kind:`electric`,cyl:0,litres:0,torque:190,curve:on,idle:0,redline:15e3,mass:75,inertia:.03},{id:`ev2`,name:`Performance electric`,note:`Warp speed`,kind:`electric`,cyl:0,litres:0,torque:840,curve:on,idle:0,redline:17e3,mass:150,inertia:.05},{id:`ev3`,name:`Triple electric`,note:`Bends time slightly`,kind:`electric`,cyl:0,litres:0,torque:1400,curve:on,idle:0,redline:18e3,mass:220,inertia:.07}],un=[{id:`man5`,name:`5-speed manual`,type:`manual`,ratios:[3.45,1.95,1.33,1,.78],shift:.35},{id:`man6`,name:`6-speed manual`,type:`manual`,ratios:[3.5,2.1,1.45,1.12,.9,.74],shift:.35},{id:`auto8`,name:`8-speed automatic`,type:`auto`,ratios:[4.7,3.13,2.1,1.67,1.29,1,.84,.67],shift:.15},{id:`seq7`,name:`7-speed race sequential`,type:`seq`,ratios:[3.2,2.25,1.7,1.35,1.1,.92,.78],shift:.06},{id:`ev`,name:`Single speed`,note:`Electric only`,type:`ev`,ratios:[1],shift:0}],dn=[{id:`fwd`,name:`Front`},{id:`rwd`,name:`Rear`},{id:`awd`,name:`All four`}],fn=[{id:`street`,name:`Street`,mu:1,slide:.95,tread:.5,soft:.6,sidewall:1},{id:`sport`,name:`Sport`,mu:1.12,slide:1.03,tread:.35,soft:.7,sidewall:1},{id:`slick`,name:`Slick`,mu:1.3,slide:1.15,tread:.05,soft:.85,sidewall:1},{id:`drift`,name:`Drift`,mu:.92,slide:.86,tread:.4,soft:.45,sidewall:1},{id:`allterrain`,name:`All-terrain`,mu:.95,slide:.92,tread:.75,soft:.6,sidewall:1},{id:`mud`,name:`Mud`,mu:.9,slide:.9,tread:.95,soft:.65,sidewall:1}],pn=[{id:`five`,name:`Five spoke`},{id:`split5`,name:`Split five`},{id:`six`,name:`Six spoke`},{id:`ten`,name:`Ten spoke`},{id:`multi`,name:`Mesh`},{id:`turbine`,name:`Turbine`},{id:`dish`,name:`Deep dish`},{id:`beadlock`,name:`Beadlock`},{id:`steel`,name:`Steelie`},{id:`aero`,name:`Aero disc`}],mn=[{id:`gloss`,name:`Gloss`,metallic:0,roughness:.42,clearcoat:1,ccRough:.03},{id:`metallic`,name:`Metallic`,metallic:.72,roughness:.38,clearcoat:1,ccRough:.03},{id:`satin`,name:`Satin`,metallic:.45,roughness:.46,clearcoat:.25,ccRough:.4},{id:`matte`,name:`Matte`,metallic:0,roughness:.78,clearcoat:0,ccRough:.8},{id:`chrome`,name:`Chrome`,metallic:1,roughness:.06,clearcoat:1,ccRough:.02}],hn=[[`Race red`,`#c8102e`],[`Tangerine`,`#f05a14`],[`Taxi yellow`,`#f7c600`],[`Lime`,`#8fd014`],[`British green`,`#0f4a32`],[`Teal`,`#0a8f8c`],[`Sky`,`#4fb0e8`],[`Electric blue`,`#1146d6`],[`Midnight`,`#111c3d`],[`Violet`,`#5b2a9d`],[`Hot pink`,`#ec3a8b`],[`Bronze`,`#8a5a33`],[`Arctic white`,`#f2f3f2`],[`Silver`,`#b4b8bc`],[`Gunmetal`,`#4a4f55`],[`Jet black`,`#0c0d0e`]],gn=[{id:`chrome`,name:`Chrome`},{id:`black`,name:`Blackout`},{id:`body`,name:`Body color`},{id:`gold`,name:`Gold`},{id:`carbon`,name:`Carbon`}],_n=[{id:`none`,name:`None`},{id:`dual`,name:`Dual racing`},{id:`single`,name:`Single wide`},{id:`offset`,name:`Offset`},{id:`side`,name:`Side stripe`},{id:`rocker`,name:`Rocker`},{id:`doors`,name:`Color doors`},{id:`hood`,name:`Color hood`},{id:`checker`,name:`Checkers`}],vn=[{id:`wide`,name:`Wide mouth`},{id:`bars`,name:`Classic bars`},{id:`full`,name:`Full width`},{id:`slots`,name:`Seven slots`},{id:`none`,name:`Smooth`}],yn=[{id:`angular`,name:`Angular`},{id:`slim`,name:`Slim`},{id:`round`,name:`Round`},{id:`block`,name:`Block`}],bn=[{id:`bar`,name:`Light bar`},{id:`slim`,name:`Slim`},{id:`round`,name:`Round`},{id:`block`,name:`Block`},{id:`vertical`,name:`Vertical`}],xn=[{id:`none`,name:`None`},{id:`lip`,name:`Lip`},{id:`duck`,name:`Ducktail`},{id:`wing`,name:`Big wing`},{id:`roof`,name:`Roof`}],Sn=[{id:`none`,name:`None`},{id:`police`,name:`Police lights`},{id:`rescue`,name:`Rescue lights`},{id:`taxi`,name:`Taxi sign`},{id:`board`,name:`Surfboard`}],Cn=[{id:`plain`,name:`Plain`},{id:`scoop`,name:`Scoop`},{id:`vents`,name:`Vents`},{id:`bulge`,name:`Power bulge`}],wn=[{id:`dual`,name:`Dual`},{id:`quad`,name:`Quad`},{id:`center`,name:`Center`},{id:`single`,name:`Single`}],Tn=[{id:`std`,name:`Standard`,k:1},{id:`sport`,name:`Sport`,k:1.3},{id:`race`,name:`Race`,k:1.6}],En=(e,t)=>e.find(e=>e.id===t)??e[0],er=1.2,tr=9.81;function nr(e,t){return e.curve.map(([n,r])=>[Math.round(n*e.redline),+(r*e.torque*t).toFixed(1)])}function rr(e,t){for(let n=1;n<e.length;n++)if(t<=e[n][0]){let[r,i]=e[n-1],[a,o]=e[n];return i+(o-i)*(t-r)/(a-r)}return 0}function ir(e){let t=en(e.body),n=En(ln,e.engine),r=e.length*e.width*(.5+.5*e.height),i=n.kind===`electric`?320:0,a=(t.mass-En(ln,t.engine).mass-(En(ln,t.engine).kind===`electric`?220:0))*r*e.weight*En(be,Se(e).heft).k;return Math.round(Math.max(420,Se(e).on?Math.min(a,16e3):a)+n.mass+i+(e.drive===`awd`?60:0))}var ar=e=>{let t=en(e.body);return Math.max(t.R*e.tireSize,e.rimSize*.0254/2+.05)},or=e=>tn(ar(e),e.drive===`fwd`?Se(e).front:Se(e).rear),sr=e=>{let t=e.tune*Se(e).power;return Se(e).on?Math.max(e.tune,Math.min(t,12e3/En(ln,e.engine).torque)):t},cr=e=>e.finalDrive*(En(ln,e.engine).kind===`electric`?2.5:1);function lr(e){let t=en(e.body),n=En(ln,e.engine),r=En(un,e.gearbox),i=En(fn,e.tire),a=ir(e),o=or(e),s=nr(n,sr(e)),c=cr(e),l=0;for(let e=0;e<=n.redline;e+=100)l=Math.max(l,rr(s,e)*e/7121);let u=t.W*e.width*t.H*e.height*.84,d=.5*er*t.cd*u,f=e.drive===`awd`?1:e.drive===`rwd`?.6:.5,p=i.mu*En(B,Se(e).grip).k*f*a*tr,m=0,h=0,g=0,_=0,v=0,y=NaN,b=NaN,x=60/(2*Math.PI*o);for(;h<90;){let e=m*x*r.ratios[_]*c;e>n.redline*.97&&_<r.ratios.length-1&&(_++,v=r.shift,e=m*x*r.ratios[_]*c);let t=n.kind===`electric`?e:Math.max(e,n.redline*.35),i=v>0||e>=n.redline?0:Math.min(p,rr(s,t)*r.ratios[_]*c*.87/o);v-=.01;let l=(i-d*m*m-.013*a*tr)/a;if(m=Math.max(0,m+l*.01),g+=m*.01,h+=.01,Number.isNaN(y)&&m>=26.82&&(y=h),Number.isNaN(b)&&g>=402.3&&(b=h),h>8&&l>0&&l<.004&&v<=0)break}let S=n.redline/(x*r.ratios[r.ratios.length-1]*c);return{hp:Math.round(l),nm:Math.round(n.torque*sr(e)),mass:a,zero60:y,top:m*2.23694,quarter:b,limited:m>S*.97?`gearing`:`power`}}var ur=e=>{let t=1.25*ir(e)*tr*ar(e)*En(Tn,e.brakes).k,n=ar(e),r=Se(e);return{f:Math.round(t*.62/2*1.35*(tn(n,r.front)/n)),r:Math.round(t*.38/2*1.2*(tn(n,r.rear)/n))}};function dr(e){let t=en(e.body),n=t.W*e.width,r=t.wb*e.wheelbase*e.length,i=t.fo*e.length,a=(t.L-t.wb-t.fo)*e.length,o=i+r+a,s=i+r,c=e=>{let n=e*t.L;return n<=t.fo?n/t.fo*i:n<=t.fo+t.wb?i+(n-t.fo)/t.wb*r:s+(n-t.fo-t.wb)/(t.L-t.fo-t.wb)*a},l=t.sill,u=t=>l+(t-l)*e.height,d=e=>function(e){let t=e.length,n=[],r=[];for(let r=0;r+1<t;r++)n.push((e[r+1][1]-e[r][1])/(e[r+1][0]-e[r][0]));for(let e=0;e<t;e++)r.push(e===0?n[0]:e===t-1?n[t-2]:n[e-1]*n[e]<=0?0:2*n[e-1]*n[e]/(n[e-1]+n[e]));return n=>{if(n<=e[0][0])return e[0][1];if(n>=e[t-1][0])return e[t-1][1];let i=0;for(;n>e[i+1][0];)i++;let a=e[i+1][0]-e[i][0],o=(n-e[i][0])/a,s=o*o,c=s*o;return(2*c-3*s+1)*e[i][1]+(c-2*s+o)*a*r[i]+(3*s-2*c)*e[i+1][1]+(c-s)*a*r[i+1]}}(e.map(([e,t])=>[c(e),u(t)])),f=d(t.top),p=d(t.shoulder),m=u(t.H),h=e=>{let r=Math.min(c(.2),1),i=1-ft(0,r,e),a=ft(o-r,o,e);return n/2*(1-t.taperF*i*i-t.taperR*a*a)},g=e=>l+.05*(1-ft(0,.35,e))+.09*ft(o-.5,o,e),_=ar(e),v=t.tw*e.tireWidth,y=t.R,b=Math.max(t.R+.045,_+.035)+(e.flares?.02:0),x=(e,t)=>{let n=dt((t-l)/(p(e)-l),0,1),r=n<.5?W(.945,1,Math.sin(n/.5*(Math.PI/2))):n<.74?W(1,.988,(n-.5)/.24):W(.988,.94,(n-.74)/.26);return h(e)*r},S=(e,t)=>{let n=h(t)*.94,r=p(t),i=f(t),a=n-.07,o=Math.min(r+.03,Math.max(i,r+.012)),s=Math.abs(e);if(s>=n)return r;if(s>=a){let e=(n-s)/.07;return r+(o-r)*Math.sqrt(1-(1-e)**2)}return o+(i-o)*(1-(s/a)**2.4)},C=Math.max(.3,i-b-.02),w=Math.max(.3,o-s-b-.02),T=(l+p(0))/2,E=([e,r,i])=>{let a=1-ft(0,C,r),s=ft(o-w,o,r),c=(Math.abs(e)/(n/2))**2.4,l=Math.min(t.sweepF,C*.55),u=Math.min(t.sweepR,w*.55);return[e,r+a*(l*c+t.lean*(i-T)*.5)-s*(u*c+.06*(i-T)),i]},D=t.cab,O={fb:c(D.fb),ft:c(D.ft),rt:c(D.rt),rb:c(D.rb),zF:m,zR:l+(m-l)*(D.zR??1)},k={y0:O.fb+.3,y1:Math.max(O.rb-(D.open?.02:.24),O.fb+.9),z:l+.14,wall:.13},A={p:t,L:o,W:n,H:m,wb:r,yF:i,yR:s,y0:(i+s)/2,lift:e.ride+(_-t.R),R:_,tw:v,track:n-v-.05+(e.flares?.05:0)+(t.wide??0),archR:b,archZ:y,sill:l,fy:c,hw:h,zs:p,zt:f,zb:g,topZ:S,sideX:x,warp:E,cab:O,tub:k};return{...A,...function(e,t){let n=Se(e),{p:r,L:i,W:a,yF:o,yR:s,y0:c,cab:l,archR:u}=t;if(!n.on){let e=e=>({R:t.R,tw:t.tw,track:t.track,x:0,y:e-c,k:1,kw:1});return{place:([e,n,r])=>[e,n-c,r+t.lift],axles:{F:e(o),R:e(s)}}}let d=o+u+.05,f=Math.max(d+.2,s-u-.05),p=f-d,m=Math.min(n.long,Math.max(1,1+(11-i)/p)),h=e=>e<=d?e:e>=f?e+p*(m-1):d+(e-d)*m,g=i+p*(m-1),_=h(o),v=h(s),y=(_+v)/2,b=e=>(e-g/2)/(g/2),x=n.bend===`none`?0:n.bendAmt,S=e=>n.bend===e,C=e=>S(`balloon`)?x*Math.sqrt(Math.max(0,1-Math.min(1,Math.abs(b(e)))**2)):0,w=e=>S(`snake`)?x*Math.min(.9,g*.12)*Math.sin(b(e)*Math.PI*1.5):0,T=e=>n.fat*(1+.45*C(e)),E=e=>{let t=b(e),n=x*Math.min(1,g/5);return S(`banana`)?n*.85*t*t:S(`camel`)?n*.75*(1-t*t):S(`bumpy`)?n*.14*Math.sin(t*Math.PI*4):0},D=tn(t.R,n.front),O=tn(t.R,n.rear),k=e=>(e-_)/(v-_),A=t=>e.ride+W(D,O,k(t))-r.R+E(t)-W(E(_),E(v),k(t)),j=Math.max(r.R,t.sill),M=t.zs((l.fb+l.rb)/2),N=(l.fb+l.rb)/2,ee=(l.rb-l.fb)/2,P=9;for(let e=0;e<=40;e++)P=Math.min(P,t.sill+A(e/40*g));let te=dt(Math.min(.1,t.sill)-P,0,.5),F=([e,t,r])=>{if(n.head!==1){let i=ft(0,.22,r-M)*(1-ft(ee*.95,ee*1.25,Math.abs(t-N))),a=n.head-1;r>M&&(r=M+(r-M)*(1+a*i)),e*=1+a*.85*i,t=N+(t-N)*(1+a*.4*i)}let i=h(t),a=C(i),o=r>j?j+(r-j)*n.tall*(1+.55*a):r;return S(`wedge`)&&r>j&&(o=j+(o-j)*W(1-.6*x,1+.9*x,dt(i/g,0,1))),[e*T(i)+w(i),i-y,Math.max(.05,o+A(i)+te)]},I=(e,n)=>{let r=tn(t.R,n),i=r/t.R,o=dt(Math.sqrt(i),.75,1.5),s=t.tw*o,c=t.track*T(e)+(t.tw-s),l=a*T(e)+s+.05;return{R:r,tw:s,k:i,kw:o,x:w(e),y:e-y,track:Math.max(c,W(c,l,dt((r-u)/.12,0,1)))}};return{place:F,axles:{F:I(_,n.front),R:I(v,n.rear)}}}(e,A)}}function fr(e,t,n,r,i=0,a=18){let o=Math.max(6,Math.round(a*.6)),s=Math.cos(i),c=Math.sin(i),l=(e,t)=>{let i=e/a*Math.PI*2,l=t/o*Math.PI,u=Math.sin(l)*Math.cos(i)*r[0],d=Math.sin(l)*Math.sin(i)*r[1],f=Math.cos(l)*r[2];return[n[0]+u,n[1]+d*s+f*c,n[2]+f*s-d*c]};for(let n=0;n<a;n++)for(let r=0;r<o;r++)e.quad(t,l(n,r),l(n,r+1),l(n+1,r+1),l(n+1,r))}function pr(e,t,n,r,i=14){let a=n.map((e,t)=>{let a=ut(at(n[Math.min(t+1,n.length-1)],n[Math.max(t-1,0)])),o=ut(st(a,Math.abs(a[0])>.8?[0,0,1]:[1,0,0])),s=st(a,o);return Array.from({length:i},(n,a)=>{let c=a/i*Math.PI*2;return ot(ot(e,o,Math.cos(c)*r[t]),s,Math.sin(c)*r[t])})}),o=e=>typeof t==`function`?t(e):t;for(let t=0;t+1<a.length;t++)for(let n=0;n<i;n++){let r=(n+1)%i;e.quad(o(t),a[t][n],a[t][r],a[t+1][r],a[t+1][n])}let s=a[0],c=a[a.length-1];for(let t=1;t+1<i;t++)e.tri(o(0),s[0],s[t+1],s[t]),e.tri(o(a.length-2),c[0],c[t],c[t+1])}var mr=(e,t)=>Array.from({length:e+1},(n,r)=>t(r/e));function hr(e,t,n,r,i,a=1){let o=new mt,s=new mt,c=new mt,l=Math.round(56*a),u=e.rimSize*.0254/2,d=r/2,f=e.tire===`mud`?.016:e.tire===`allterrain`?.008:0;o.lathe(`tire`,t,[[-d*.82,u-.004],[-d*.97,W(u,n,.3)],[-d,W(u,n,.6)],[-d*.93,W(u,n,.88)],[-d*.8,n-.004],[-d*.3,n],[d*.3,n],[d*.8,n-.004],[d*.93,W(u,n,.88)],[d,W(u,n,.6)],[d*.97,W(u,n,.3)],[d*.82,u-.004]],l,i,f?(e,t,r)=>r>n*.93&&(e+ +(t>0))%2?r-f:r:void 0);let p=e.rim,m=d*.86,h=p===`dish`?.09:p===`steel`||p===`beadlock`?.05:.018;s.lathe(`rim`,t,[[m-.004,u+.006],[m+.004,u],[m,u-.012],[m-.02,u-.02],[-d*.8,u-.03]],l,i),s.lathe(`rim`,t,[[-d*.82,u-.034],[-d*.82,u+.004]],l,i);let g=m-h,_=g-(p===`dish`?0:.02),v=u-.016,y=(e,n,r)=>ot(t,[e*i,Math.cos(r)*n,Math.sin(r)*n]),b=(e,t,n,r,a,o=0,c=_,l=g-.004,u=`rim`)=>{let d=[];for(let i=0;i<=4;i++){let s=i/4,u=W(t,n,s),f=W(r,a,s)/2/u,p=e+o*s,m=W(c,l,s)+.01*Math.sin(Math.PI*s);d.push([y(m-.03,u,p-f),y(m-.005,u,p-f),y(m,u,p-f*.6),y(m,u,p+f*.6),y(m-.005,u,p+f),y(m-.03,u,p+f)])}for(let e=0;e<4;e++)for(let t=0;t<5;t++){let[n,r,a,o]=[d[e][t],d[e+1][t],d[e+1][t+1],d[e][t+1]];i>0?s.quad(u,n,r,a,o):s.quad(u,n,o,a,r)}},x=(e,t)=>{for(let n=0;n<e;n++)t(n/e*Math.PI*2+Math.PI/2)},S=.062;switch(p){case`split5`:x(5,e=>{b(e-.13,S*.8,v,.03,.026,-.05),b(e+.13,S*.8,v,.03,.026,.05)});break;case`six`:x(6,e=>b(e,S*.8,v,.055,.075));break;case`ten`:x(10,e=>b(e,S*.8,v,.026,.024));break;case`multi`:x(12,e=>{b(e,S*.9,v,.014,.012,.26),b(e,S*.9,v,.014,.012,-.26)});break;case`turbine`:x(16,e=>b(e,S*.9,v,.018,.034,.42));break;case`dish`:x(5,e=>b(e,S*.8,v,.06,.085));break;case`beadlock`:x(8,e=>b(e,S*.8,v,.04,.055)),s.lathe(`black`,t,[[m,u+.02],[m+.016,u+.016],[m+.016,u-.018],[m,u-.022]],l,i),x(16,e=>s.lathe(`rim`,y(m+.016,u,e),[[0,.007],[.007,.006],[.007,1e-4]],6,i));break;case`steel`:s.lathe(`rim`,t,[[g,v],[g-.02,v*.86],[g+.005,v*.62],[g-.012,v*.4],[g-.012,.03]],l,i),x(8,e=>s.lathe(`black`,y(g-.006,v*.75,e),[[0,.022],[.001,1e-4]],10,i));break;case`aero`:s.lathe(`rim`,t,[[g,v],[g+.006,v*.8],[g+.004,v*.45],[g,.03]],l,i),x(5,e=>b(e,v*.5,v*.95,.02,.05,.12,g+.01,g+.008,`accent`));break;default:x(5,e=>b(e,S*.8,v,.062,.05))}s.lathe(`rim`,t,[[_-.06,S],[_+.002,S],[_+.008,S*.9],[_+.006,.034]],28,i),s.lathe(`black`,t,[[_+.004,.034],[_+.016,.03],[_+.018,1e-4]],20,i),x(5,e=>s.lathe(`disc`,y(_+.006,.047,e+.3),[[0,.008],[.01,.007],[.01,1e-4]],6,i));let C=u*.8,w=-d*.1;c.lathe(`disc`,t,[[w-.014,.05],[w-.014,C],[w+.014,C],[w+.014,.05]],40,i);let T=[];for(let e=0;e<=6;e++)T.push(y(w,C*.86,Math.PI*(.82+.06*e)-Math.PI));return c.tube(`caliper`,T,.036,8),{tire:o,rim:s,brake:c}}var gr=9,_r=4,vr=7,yr=class{g;pr;sh;constructor(e,t,n){this.g=e,this.pr=t,this.sh=n}hit(e,t,n){if(e!==`side`&&t<0){let r=this.pr.cast(e,-t,n);return r&&{p:[-r.p[0],r.p[1],r.p[2]],n:[-r.n[0],r.n[1],r.n[2]],mat:r.mat}}return this.pr.cast(e,t,n)}patch(e,t,n,r,i,a=.004,o={}){let{mirror:s=!0,skipGlass:c=!1,jump:l=.14,straight:u=!1}=o,d=e===`front`?[0,-1,0]:e===`rear`?[0,1,0]:e===`side`?[1,0,0]:[0,0,1],f=[];for(let t=0;t<=r;t++){f.push([]);for(let o=0;o<=i;o++){let s=t/r,l=o/i,[p,m]=n(s,l),h=this.hit(e,p,m);if(!h||c&&(h.mat===`glass`||h.mat===`black`||h.mat===`interior`||h.mat===`trim`)){f[t].push(null);continue}let g=typeof a==`number`?a:a(s,l),_=u?d:h.n;f[t].push([h.p[0]+_[0]*g,h.p[1]+_[1]*g,h.p[2]+_[2]*g])}}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let i=f[n][r],a=f[n+1][r],o=f[n+1][r+1],c=f[n][r+1];if(!i||!a||!o||!c)continue;let u=e===`side`?0:e===`top`?2:1,p=[i[u],a[u],o[u],c[u]];Math.max(...p)-Math.min(...p)>l||(ct(st(at(a,i),at(c,i)),d)>0?this.g.quad(t,i,a,o,c,s):this.g.quad(t,i,c,o,a,s))}}quadMap(e){return(t,n)=>[W(W(e[0][0],e[1][0],t),W(e[3][0],e[2][0],t),n),W(W(e[0][1],e[1][1],t),W(e[3][1],e[2][1],t),n)]}disc(e,t,n,r,i=1){return(a,o)=>{let s=W(n,r,o),c=a*Math.PI*2;return[e+Math.cos(c)*s*i,t+Math.sin(c)*s]}}seam(e,t,n=.006){for(let r=0;r+1<t.length;r++){let[i,a]=[t[r],t[r+1]],o=a[0]-i[0],s=a[1]-i[1],c=Math.hypot(o,s),l=-s/c*(n/2),u=o/c*(n/2);this.patch(e,`black`,this.quadMap([[i[0]-l,i[1]-u],[a[0]-l,a[1]-u],[a[0]+l,a[1]+u],[i[0]+l,i[1]+u]]),Math.max(2,Math.ceil(c/.07)),1,.0015)}}get shape(){return this.sh}},br=new Map;function xr(e,t,n,r,i){let a=Se(e).wheel,o=[a,e.rim,e.rimSize,e.tire,t,n,i].join(),s=br.get(r);if(s?.key===o)return s.w;let c=hr(e,[0,0,0],t,n,r,i),l=a===`normal`?c:{...c,...function(e,t,n,r,i,a){let o=[0,0,0],s=new mt,c=new mt,l=n/2,u=(e,t,n)=>[e*r,Math.cos(n)*t,Math.sin(n)*t],d=(e,t,n,i,a,o=.012)=>s.lathe(e,u(t,n,i),[[0,a],[o*.7,a*.85],[o,5e-4]],12,r),f=(e,n,i,a=.86)=>{s.lathe(e,o,[[-l,.01],[-l,t*.94],[-l*.75,t],[l*.75,t],[l*(1-n),t*.97],[l,t*(a+.05)],[l*.97,t*a]],48,r),s.lathe(i,o,[[l*.97,t*a],[l*.97,t*.5],[l*.97,.001]],48,r)},p=e=>e*2.39996;if(c.lathe(`rim`,o,[[l*.9,t*.09],[l+.02,t*.085],[l+.03,t*.05],[l+.03,.001]],20,r),e===`square`){for(let[e,n]of[[a.tire,s]])for(let[r,a]of e.tris)for(let e=0;e<a.length;e+=9){let o=n=>{let[r,o,s]=[a[e+n],a[e+n+1],a[e+n+2]],c=Math.hypot(o,s)||1,l=Math.max(Math.abs(o),Math.abs(s))/c,u=W(1,Math.min(1.22,.87/l),Math.max(0,Math.min(1,(c-i)/(t-i))));return[r,o*u,s*u]};n.tri(r,o(0),o(3),o(6))}return{tire:s,rim:a.rim}}if(e===`donut`){let e=t*.655,n=t*.345,i=(t,r,i,a)=>Array.from({length:a+1},(o,s)=>{let c=W(t,r,s/a);return[-l*i*Math.cos(c),e+n*(i>1?1.03:1)*Math.sin(c)]});s.lathe(`fun_dough`,o,i(0,Math.PI*2,1,22),48,r),s.lathe(`fun_pink`,o,i(Math.PI*.62,Math.PI*1.3,1.06,12),48,r);let a=[`fun_white`,`fun_yellow`,`fun_blue`,`fun_green`,`fun_red`];for(let r=0;r<44;r++){let i=Math.PI*W(.76,1.2,r*.618%1),o=p(r),c=-l*1.09*Math.cos(i),d=e+n*1.05*Math.sin(i),f=r*1.7,m=t*.045,h=u(c,d,o);s.tube(a[r%5],[ot(h,[0,Math.cos(f),Math.sin(f)],-m),ot(h,[0,Math.cos(f),Math.sin(f)],m)],t*.014,6)}let c=new mt;return c.lathe(`rim`,o,[[-l*.1,t*.33],[l*.1,t*.33],[l*.14,t*.08],[l*.14,.001]],24,r),{tire:s,rim:c}}if(e===`pizza`){f(`fun_dough`,.1,`fun_yellow`,.84);for(let e=0;e<11;e++)d(`fun_red`,l*.97,t*(.2+.56*Math.sqrt((e+.4)/11)),p(e),t*.105);for(let e=0;e<12;e++)d(`fun_green`,l*.97,t*(.15+.6*Math.sqrt((e+.5)/12)),p(e)+1.1,t*.035,.018)}if(e===`melon`){f(`fun_green`,.1,`fun_white`,.9),s.lathe(`fun_red`,o,[[l*.97,t*.82],[l*.99,t*.81],[l*.99,.001]],48,r);for(let e=0;e<22;e++)d(`fun_black`,l*.99,t*(.2+.52*Math.sqrt((e+.5)/22)),p(e),t*.03,.01)}if(e===`cookie`){f(`fun_dough`,.2,`fun_dough`,.88);for(let e=0;e<20;e++)d(`fun_brown`,l*.97,t*(.14+.68*Math.sqrt((e+.5)/20)),p(e),t*(.05+.03*(e*7%3)),.022)}if(e===`cheese`){f(`fun_yellow`,.04,`fun_yellow`,.94);for(let e=0;e<15;e++)d(`fun_orange`,l*.965,t*(.18+.65*Math.sqrt((e+.5)/15)),p(e),t*(.045+.04*(e*5%3)),.006)}return{tire:s,rim:c}}(a,t,n,r,e.rimSize*.0254/2,c)},u={tire:l.tire.build(50),rim:l.rim.build(32),brake:l.brake.build(40)};return br.set(r,{key:o,w:u}),u}function Sr(e,t,n){let r=new Float32Array(e.position.length);for(let i=0;i<r.length;i++)r[i]=e.position[i]*(i%3?n.k:n.kw)+t[i%3];return{...e,position:r}}function Cr(e,t=1){let n=dr(e),r=new mt;(function(e,t,n){let{L:r,yF:i,yR:a,archR:o,archZ:s,p:c}=t,l=c.bed?[t.fy(c.bed[0]),t.fy(c.bed[1])]:null,u=[{y0:t.tub.y0,y1:t.tub.y1,z:t.tub.z,wall:t.tub.wall,mat:`interior`}];l&&u.push({y0:l[0],y1:l[1],z:t.sill+.34,wall:.07,mat:`black`});let d=[],f=c.noseR;for(let e of[12,35,60,90]){let t=e*Math.PI/180;d.push({y:f*(1-Math.cos(Math.PI/2-t)**.5*(e===90?0:1)),arch:null,tub:null,shrink:1-Math.sin(t)})}d[0].y=0;for(let[e,t]of[f*.12,f*.42].entries())d[e+1].y=t;d[3].y=f;let p=d.map(e=>({...e,y:r-e.y*.8})),m=new Set;for(let e=1;e<44;e++)m.add(f+(r-f*1.8)*e/44);let h=(e,t)=>Math.abs(e-t)<o-1e-6,g=[...m].filter(e=>!h(e,i)&&!h(e,a)&&e>f+.02&&e<r-f*.8-.02);for(let e of g)d.push({y:e,arch:null,tub:null,shrink:0});for(let e of[i,a]){d.push({y:e-o,arch:null,tub:null,shrink:0},{y:e+o,arch:null,tub:null,shrink:0});for(let t=0;t<=20;t++)d.push({y:e-o*Math.cos(t/20*Math.PI),arch:e,tub:null,shrink:0})}d.push(...p);for(let e of u)for(let t of[e.y0,e.y1]){let e=h(t,i)?i:h(t,a)?a:null;d.push({y:t,arch:e,tub:null,shrink:0})}let _=e=>e.arch!==null&&Math.abs(e.y-(e.arch-o))<1e-6?1:e.arch!==null&&Math.abs(e.y-(e.arch+o))<1e-6?-1:0;d.sort((e,t)=>Math.abs(e.y-t.y)<1e-6?_(e)-_(t):e.y-t.y);let v=[];for(let e of d){let t=v[v.length-1];if(t&&Math.abs(t.y-e.y)<1e-6&&t.arch===e.arch)continue;let n=u.findIndex(t=>e.y>t.y0+1e-6&&e.y<t.y1-1e-6),r=u.findIndex(t=>Math.abs(e.y-t.y0)<1e-6),i=u.findIndex(t=>Math.abs(e.y-t.y1)<1e-6);r>=0?v.push(e,{...e,tub:r}):i>=0?v.push({...e,tub:i},e):v.push({...e,tub:n>=0?n:null})}let y=c.flare+(e.flares?.05:0),b=v.map(n=>{let{y:c}=n,l=t.zb(c),d=n.arch===null?l:Math.max(l,s+Math.sqrt(Math.max(0,o*o-(c-n.arch)**2))),f=t.zs(c),p=Math.min(d,f-.05),m=c<r/2?i:a,h=n=>{let r=Math.hypot(c-m,Math.max(n,s)-s)-o;return y*(1-ft(-.01,e.flares?.1:.17,Math.max(0,r)))*(Math.abs(r)<.3)*ft(t.sill-.02,t.sill+.12,n)},g=[];for(let e=0;e<gr;e++){let n=W(p,f,(e/8)**.9);g.push([t.sideX(c,n)+h(n),c,n])}let _=g[8][0],v=t.hw(c)*.94;for(let e=1;e<=_r;e++){let n=v-.07*(1-Math.cos(e/_r*(Math.PI/2)));g.push([n+(_-v)*(1-e/_r),c,t.topZ(n,c)])}let b=v-.07;if(n.tub===null)for(let e=1;e<=vr;e++){let n=b*(1-e/vr);g.push([n,c,t.topZ(n,c)])}else{let e=u[n.tub],r=v-Math.max(e.wall,.072);g.push([r,c,t.topZ(r,c)],[r-.01,c,e.z]);for(let t=1;t<=5;t++)g.push([(r-.01)*(1-t/5),c,e.z])}if(n.shrink>0){let e=(l+t.zt(c))/2,r=n.shrink;for(let t of g)t[0]*=1-.045*r,t[2]=e+(t[2]-e)*(1-.1*r)}let x=g[0],S=Math.max(.3,t.track/2-t.tw/2-.1);return{pts:g,edge:[x[0],c,x[2]],inner:[Math.min(S,x[0]-.05),c,x[2]],floorIn:[Math.min(S,x[0]-.05),c,l],floorC:[0,c,l]}}),x=t.warp;for(let e of b)e.pts=e.pts.map(x),e.edge=x(e.edge),e.inner=x(e.inner),e.floorIn=x(e.floorIn),e.floorC=x(e.floorC);let S=e=>e<t.sill+.075;for(let t=0;t+1<b.length;t++){let r=b[t],i=b[t+1],a=v[t].tub!==null&&v[t+1].tub!==null?u[v[t].tub].mat:null,o=v[t].tub===null==(v[t+1].tub===null)?null:u[v[t].tub??v[t+1].tub].mat;for(let t=0;t+1<r.pts.length;t++){let s=`paint`;t>=13?s=a??o??`paint`:t>=12&&(a||o)&&(s=`paint`),t<8&&S((r.pts[t][2]+i.pts[t+1][2])/2)&&e.trimFinish!==`body`&&(s=`black`),n.quad(s,r.pts[t],i.pts[t],i.pts[t+1],r.pts[t+1],!0)}n.quad(`under`,r.inner,i.inner,i.edge,r.edge,!0),n.quad(`under`,r.floorIn,i.floorIn,i.inner,r.inner,!0),n.quad(`under`,r.floorC,i.floorC,i.floorIn,r.floorIn,!0)}for(let[e,i]of[[b[0],-1],[b[b.length-1],1]])for(let a=0;a+1<e.pts.length;a++)for(let o=0;o<10;o++){let s=(e,n)=>{let a=e[0]*(1-n),o=i<0?0:r;return t.warp([a,o,e[2]])},c=s(e.pts[a],o/10),l=s(e.pts[a],(o+1)/10),u=s(e.pts[a+1],(o+1)/10),d=s(e.pts[a+1],o/10);i<0?n.quad(`paint`,l,c,d,u,!0):n.quad(`paint`,c,l,u,d,!0)}})(e,n,r),function(e,t,n){let{cab:r,p:i}=t,a=e.twoTone?`roof`:`paint`,o=[],s=[0],c=[...i.cab.pillars].sort((e,t)=>e-t),l=[{f:.02,c:`A`}];for(let e of c)l.push({f:e-.018,c:`side`},{f:e+.018,c:`B`});l.push({f:.965,c:`side`},{f:1,c:`C`});let u=[],d=0;for(let e of l){let t=Math.max(1,Math.round((e.f-d)/.1));for(let n=1;n<=t;n++){let r=W(d,e.f,n/t);s.push(r),u.push(e.c===`side`&&i.cab.solidFrom&&r>i.cab.solidFrom?`solid`:e.c)}d=e.f}for(let e=0;e<7;e++)o.push(e===6?`A`:`front`);for(let e=0;e<4;e++)o.push(`A`);o.push(...u);for(let e=0;e<4;e++)o.push(`C`);for(let e=0;e<7;e++)o.push(e===0?`C`:`rear`);let f=(e,t,n,r,i,a)=>{let o=[],c=n(e+r),l=n(t-i),u=c-a,d=l-a,f=t=>e+r*(t/c)**2,p=e=>t-i*(e/l)**2;for(let e=0;e<=7;e++){let t=(e===7?1:e/6*.94)*u;o.push([t,f(t)])}let m=a*1.1,h=f(u)+m,g=p(d)-m;for(let e=1;e<=4;e++){let t=e/4*Math.PI/2;o.push([u+(n(h)-u)*Math.sin(t),h-m*Math.cos(t)])}for(let e=1;e<s.length;e++){let t=W(h,g,s[e]);o.push([n(t),t])}for(let e=1;e<=4;e++){let t=e/4*Math.PI/2;o.push([d+(n(g)-d)*Math.cos(t),g+m*Math.sin(t)])}for(let e=1;e<=7;e++){let t=(e===1?.94:1-(e-1)/6)*d*(e===1?1:.94);o.push([e===7?0:t,p(t)])}return o},p=e=>t.hw(e)*.94-.055,m=e=>Math.min(p(e),t.W/2*.94-.055)-i.cab.inset*W(1,1.12,ft(r.ft,r.rt,e)),h=f(r.fb,r.rb,p,.2,.1,.075),g=f(r.ft,r.rt,m,.09,.06,.075),_=e=>{let t=dt((e-r.ft)/(r.rt-r.ft),0,1);return W(r.zF,r.zR,t*t)-.045},v=[0,.05,.28,.52,.76,.945,1].map(e=>h.map(([n,r],i)=>{let[a,o]=g[i],s=Math.sin(Math.PI*e),c=t.topZ(Math.min(n,t.hw(r)*.94),r)-.02,l=i<=7?1-i/7:i>=h.length-7-1?(i-(h.length-7-1))/7:0,u=i<=7?-1:1;return t.warp([W(n,a,e)+.028*s*(n/(t.W/2)),W(r,o,e)+u*l*.018*s,W(c,_(o),e)])})),y=!!i.cab.open,b=e.trimFinish===`black`||e.trimFinish===`carbon`;for(let e=0;e+1<v.length;e++)for(let t=0;t<o.length;t++){let r=o[t],c=e===0||e===v.length-2;if(y&&!(r===`front`||r===`A`&&t<=11))continue;let l=`glass`;r===`A`&&(l=b?`black`:a),r===`B`&&(l=i.cab.solidFrom&&s[t-7-4]>i.cab.solidFrom?a:`black`),(r===`C`||r===`solid`)&&(l=a),c&&(l=e===0?r===`solid`?a:`trim`:y?`trim`:a),(r===`front`||r===`rear`)&&(l=c?e===0||y?`black`:a:`glass`);let u=v[e][t],d=v[e][t+1],f=v[e+1][t],p=v[e+1][t+1];n.quad(l,u,d,p,f,!0),y&&n.quad(l===`glass`?`glass`:`black`,u,f,p,d,!0)}if(y)return;let x=v[v.length-1];for(let e=0;e<o.length;e++)for(let t=0;t<7;t++){let i=(e,t)=>{let n=Math.max(.05,m(dt(e[1],r.ft,r.rt))),i=e[0]*(1-t),a=(i/n)**2,o=Math.min(1,(e[1]-r.ft-.09*a)/.18,(r.rt-e[1]-.06*a)/.18);if(t===0)return e;let s=Math.sqrt(dt(o,0,1)),c=1-Math.min(1,i/n)**3;return[i,e[1],e[2]+.045*Math.max(0,c)*s]};n.quad(a,i(x[e],t/7),i(x[e+1],t/7),i(x[e+1],(t+1)/7),i(x[e],(t+1)/7),!0)}}(e,n,r),function(e,t,n){let r=t.p.box;if(!r)return;let i=t.fy(r.f0),a=t.fy(r.f1),o=t.zs((i+a)/2)-.03,s=t.W/2*.97,c=e.twoTone?`roof`:`paint`,l=(e,t)=>[[s-t,e,o],[s-t,e,r.z-.06-t],[s-.06-t,e,r.z-t],[0,e,r.z-t]],u=[l(i,.04),l(i+.05,0),l(a-.05,0),l(a,.04)];for(let e=0;e<3;e++)for(let t=0;t<3;t++)n.quad(c,u[e][t],u[e+1][t],u[e+1][t+1],u[e][t+1],!0);for(let[e,t]of[[u[0],!1],[u[3],!0]])for(let r=0;r<2;r++){let i=[0,e[r][1],e[r][2]],a=[0,e[r+1][1],e[r+1][2]];t?n.quad(c,e[r],i,a,e[r+1],!0):n.quad(c,i,e[r],e[r+1],a,!0)}}(e,n,r);let i=new yr(r,new gt(r),n);(function(e,t){let n=t.shape,r=n.hw(0)*.94,i=n.zb(0),a=n.zs(0)-i,o=e=>i+a*e,s=n.p.kind===`offroad`?.72:.77;if(e.lights===`round`){let e=Math.min(.105,a*.2),n=r-e-.07;t.patch(`front`,`trim`,t.disc(n,o(s),e*.96,e*1.2),28,2,(e,t)=>.006+.014*Math.sin(Math.PI*t),{jump:.3}),t.patch(`front`,`headlight`,t.disc(n,o(s),5e-4,e),28,4,(e,t)=>.006+.016*(1-t*t),{jump:.3})}else{let n=e.lights===`slim`?[[r*.56,o(.76)],[r*.965,o(.84)],[r*.965,o(.91)],[r*.52,o(.82)]]:e.lights===`block`?[[r*.68,o(.58)],[r*.965,o(.58)],[r*.965,o(.88)],[r*.68,o(.88)]]:[[r*.6,o(.66)],[r*.965,o(.76)],[r*.965,o(.92)],[r*.52,o(.8)]],i=n.reduce((e,t)=>e+t[0],0)/4,s=n.reduce((e,t)=>e+t[1],0)/4,c=n.map(([e,t])=>[e+Math.sign(e-i)*.012,t+Math.sign(t-s)*.012]);if(t.patch(`front`,`black`,t.quadMap(c),12,4,.003,{jump:.4}),t.patch(`front`,`headlight`,t.quadMap(n),12,4,(e,t)=>.005+.008*Math.sin(Math.PI*e)*Math.sin(Math.PI*t),{jump:.4}),e.lights===`block`)for(let e of[.3,.7])t.patch(`front`,`disc`,t.disc(W(n[0][0],n[1][0],e),s,5e-4,Math.min((n[1][0]-n[0][0])*.17,a*.1)),20,2,.015,{jump:.4})}let c=(e,n,r,i,a=.004,s=e)=>t.patch(`front`,i,t.quadMap([[0,o(n)],[e,o(n)],[s,o(r)],[0,o(r)]]),10,4,a,{jump:.4}),l=(e,t,n,r,i,a=e)=>{for(let o=0;o<r;o++){let s=W(t,n,(o+.5)/r),l=W(e,a,(o+.5)/r)-.01;c(l,s-.011,s+.011,i,.01)}},u=e.lights===`round`?r-.36:e.lights===`block`?r*.64:r*.48;if(e.grille===`bars`&&(c(u*.84,.5,.88,`trim`,.004,u*.95),c(u*.84-.015,.515,.865,`black`,.007,u*.95-.015),l(u*.82,.52,.86,5,`trim`,u*.92)),e.grille===`full`){let e=Math.max(u,.4);c(e,.5,.92,`trim`),c(e-.018,.525,.895,`black`,.007),l(e-.02,.53,.89,3,`trim`),t.patch(`front`,`trim`,t.disc(0,o(.71),5e-4,.055),24,2,.022,{mirror:!1})}if(e.grille===`wide`&&(c(r*.5,.2,.66,`black`,.004,r*.42),l(r*.49,.24,.62,5,`black`,r*.42),t.patch(`front`,`trim`,t.disc(0,o(.78),5e-4,.04),24,2,.008,{mirror:!1})),e.grille===`slots`)for(let e of[0,1,2,3]){let n=u*2/7.4,r=e*n;t.patch(`front`,`black`,t.quadMap([[r-n*.3,o(.52)],[r+n*.3,o(.52)],[r+n*.3,o(.9)],[r-n*.3,o(.9)]]),2,4,.004,{mirror:e>0})}e.grille===`none`&&t.patch(`front`,`trim`,t.disc(0,o(.8),5e-4,.045),24,2,.008,{mirror:!1}),e.grille!==`wide`&&(c(r*.52,.08,.3,`black`,.004,r*.48),l(r*.5,.1,.28,2,`black`)),t.patch(`front`,`black`,t.quadMap([[r*.66,o(.12)],[r*.93,o(.14)],[r*.93,o(.4)],[r*.74,o(.34)]]),6,3,.004,{jump:.4}),t.patch(`front`,`signal`,t.quadMap([[r*.78,o(.43)],[r*.95,o(.45)],[r*.95,o(.49)],[r*.78,o(.46)]]),5,1,.005,{jump:.4}),[`pickup`,`offroad`,`van`].includes(n.p.kind)||n.p.group===`Classic`?t.patch(`front`,e.trimFinish===`body`?`paint`:`trim`,(e,t)=>[e*r*.985,o(W(.3,.47,t))],16,6,(e,t)=>.012+.05*Math.sin(Math.PI*dt(t,.02,.98))**.5,{jump:.4,straight:!0}):t.patch(`front`,e.trimFinish===`body`?`paint`:`black`,(e,t)=>[e*r*.96,o(W(.015,.07,t))],16,3,(e,t)=>.005+.045*(1-t),{jump:.4,straight:!0})})(e,i),function(e,t){let n=t.shape,r=n.L,i=n.hw(r)*.94,a=n.zb(r),o=n.zs(r)-a,s=e=>a+o*e,c=(e,n=`taillight`)=>{let r=e.reduce((e,t)=>e+t[0],0)/4,i=e.reduce((e,t)=>e+t[1],0)/4;t.patch(`rear`,`black`,t.quadMap(e.map(([e,t])=>[Math.max(0,e+Math.sign(e-r)*.01),t+Math.sign(t-i)*.01])),10,4,.003,{jump:.4}),t.patch(`rear`,n,t.quadMap(e),10,4,(e,t)=>.005+.008*Math.sin(Math.PI*e)*Math.sin(Math.PI*t),{jump:.4})},l=(e,t,n,r)=>[[e,s(n)],[t,s(n)],[t,s(r)],[e,s(r)]];switch(e.tail){case`bar`:c(l(0,i*.965,.8,.87));break;case`slim`:c([[i*.52,s(.76)],[i*.965,s(.72)],[i*.965,s(.88)],[i*.48,s(.84)]]);break;case`block`:c(l(i*.58,i*.7,.62,.86)),c(l(i*.73,i*.95,.62,.86));break;case`vertical`:c(l(i*.83,i*.965,.5,.93));break;default:{let e=Math.min(.065,o*.15);for(let n of[i-e-.05,i-e*3.5-.05])t.patch(`rear`,`trim`,t.disc(n,s(.75),e*.95,e*1.18),24,2,.008,{jump:.4}),t.patch(`rear`,`taillight`,t.disc(n,s(.75),5e-4,e),24,3,(e,t)=>.007+.012*(1-t*t),{jump:.4})}}t.patch(`rear`,`black`,t.quadMap([[0,s(.02)],[i*.8,s(.02)],[i*.72,s(.25)],[0,s(.25)]]),12,3,.004,{jump:.4}),t.patch(`rear`,`black`,t.quadMap([[0,s(.38)],[.3,s(.38)],[.3,s(.62)],[0,s(.62)]]),4,2,.003),t.patch(`rear`,`plate`,t.quadMap([[0,s(.5)-.055],[.26,s(.5)-.055],[.26,s(.5)+.055],[0,s(.5)+.055]]),4,1,.008)}(e,i),function(e,t,n){let r=t.shape,{cab:i,yF:a,yR:o,archR:s,p:c}=r,l=e=>r.zs(e)-.012,u=r.sill+.085,d=Math.max(a+s+.06,i.fb+.16),f=o-s-.04,p=[],m=c.cab.pillars,h=i.rb-.05;if(c.id===`bus`)p.push([.5,Math.min(1.45,a-s-.05)],[a+s+1.1,a+s+2.4]);else if(c.doors===4&&m.length){let e=c.bed?W(d,h,.5):(e=>W(i.fb+.33,i.rb-.23,e))(m[0]);p.push([d,e]),c.id===`limo`?p.push([f-1,f-.02]):p.push([e+.008,c.bed?h-.01:Math.max(e+.7,Math.min(f+.28,i.rb-.1))])}else p.push([d,Math.min(c.kind===`van`?d+1:f,d+1.35,c.cab.open?r.tub.y1:h)]);if(c.kind===`van`&&c.doors===2&&!c.box&&!c.bed&&c.id!==`bus`&&p[0][1]+1.05<f&&p.push([p[0][1]+.02,p[0][1]+1.05]),e.stripes===`doors`)for(let[e,n]of p)t.patch(`side`,`accent`,(t,i)=>{let a=W(e+.006,n-.006,t);return[a,W(Math.abs(a-o)<s+.06?r.archZ+s+.07:u,l(a)-.01,i)]},24,20,.0025);if(e.stripes===`checker`){let e=a+s+.06,n=Math.floor((r.L-e-.3)/.085);for(let r=0;r<n;r++)for(let n of[0,1])(r+n)%2&&t.patch(`side`,`accent`,(t,i)=>{let a=e+(r+t)*.085;return[a,l(a)-.24+(n+i)*.085]},1,1,.003)}for(let[n,i]of p){let a=i>o-s&&n<o-s,c=a?[o-s-.05,u]:[i,u],d=a?[c,[o-s-.04,r.archZ+.02],[i-.02,Math.min(l(i)-.08,r.archZ+s+.04)]]:[c];if(t.seam(`side`,[[n,l(n)],[n+.01,u],...d,[i,l(i)]]),i-n<.3)continue;let f=i-.2,p=l(f)-.1;t.patch(`side`,e.trimFinish===`body`?`paint`:`trim`,t.quadMap([[f-.1,p],[f+.09,p],[f+.09,p+.022],[f-.1,p+.022]]),6,4,(e,t)=>.004+.028*Math.sin(Math.PI*e)**.4*Math.sin(Math.PI*t)**.5)}if(e.skirts&&t.patch(`side`,e.trimFinish===`body`?`paint`:`black`,t.quadMap([[a+s+.02,r.sill+.005],[f+.02,r.sill+.005],[f+.02,r.sill+.08],[a+s+.02,r.sill+.08]]),20,4,(e,t)=>.004+.05*(1-t)**.7),e.flares)for(let n of[a,o])t.patch(`side`,e.trimFinish===`body`?`paint`:`black`,(e,t)=>{let i=Math.PI*W(0,1,e),a=s+W(.006,.085,t);return[n-Math.cos(i)*a,r.archZ+Math.sin(i)*a]},30,4,(e,t)=>.006+.032*Math.sin(Math.PI*dt(t,.02,.98))**.5,{jump:.3,straight:!0});if(e.stripes===`side`&&t.patch(`side`,`accent`,(e,t)=>{let n=W(.3,r.L-.25,e);return[n,l(n)-W(.2,.13,t)]},70,2,.003),e.stripes===`rocker`)for(let[e,n]of[[.09,.15],[.17,.185]])t.patch(`side`,`accent`,(t,i)=>[W(a+s+.03,f+.01,t),r.sill+W(e,n,i)],40,1,.003);t.seam(`side`,Array.from({length:13},(e,t)=>[o+.16+.062*Math.cos(t/12*Math.PI*2),l(o)-.13+.062*Math.sin(t/12*Math.PI*2)]),.005);let g=i.fb+.42,_=r.zs(g)+.1,v=r.hw(g)*.94+.07,y=r.H>1.6?1.3:1,b=[v+.02,g,_],x=[];for(let e=0;e<=6;e++){let t=e/6,n=Math.sqrt(1-(1-t*.999)**2.4);x.push(Array.from({length:16},(e,r)=>{let i=r/16*Math.PI*2;return[b[0]+Math.cos(i)*.1*y*n,b[1]-.07+.1*t,b[2]+Math.sin(i)*.062*y*n]}))}for(let t=0;t<6;t++)for(let r=0;r<16;r++){let i=(r+1)%16;n.quad(e.twoTone?`roof`:`paint`,x[t][r],x[t][i],x[t+1][i],x[t+1][r],!0)}for(let e=1;e<15;e++)n.tri(`disc`,x[6][0],x[6][e+1],x[6][e],!0),n.tri(`black`,x[0][0],x[0][e],x[0][e+1],!0);let S=x[6];for(let e=1;e<15;e++)n.tri(`disc`,S[0],S[e],S[e+1],!0);n.tube(`black`,[[v-.03,g-.01,_-.03],[v-.17,g+.02,_-.11]],.016,8,!0)}(e,i,r),function(e,t,n){let r=t.shape,{cab:i,L:a,p:o}=r,s=i.fb-.02,c=e=>r.hw(e)*.94-.1,l=Math.min(.3,s*.3);s>.7&&t.seam(`top`,[[.001,l],[c(l)*.55,l+.02],[c(l)-.04,l+.11],[c(s*.6),s*.6],[c(s)-.02,s+.14]]),!o.bed&&!o.box&&a-i.rb>.28&&t.seam(`top`,[[c(i.rb)-.03,i.rb-.1],[c(a-.25)-.03,a-.2]]);let u=(e,n,r)=>t.patch(`top`,`accent`,(t,r)=>[W(e,n,r),W(.02,a-.02,t)],120,2,.003,{mirror:r,skipGlass:!0,jump:.1});e.stripes===`dual`&&u(.06,.25,!0),e.stripes===`single`&&u(-.24,.24,!1),e.stripes===`offset`&&(u(.18,.42,!1),u(.45,.475,!1));for(let n of[`front`,`rear`]){let i=n===`front`?0:a,o=r.zs(i)-.02,s=r.zt(i)+.02,c=(e,r,i)=>t.patch(n,`accent`,(t,n)=>[W(e,r,t),W(o-.06,s,n)],3,6,.0025,{mirror:i,jump:.3});e.stripes===`dual`?c(.06,.25,!0):e.stripes===`single`?c(-.24,.24,!1):e.stripes===`offset`&&c(.18,.42,!1)}let d=s>.75;e.stripes===`hood`&&d&&t.patch(`top`,`accent`,(e,t)=>{let n=W(l+.02,s+.16,t);return[e*(c(n)-.03-.1*(1-ft(0,.25,t))),n]},14,24,.0012,{skipGlass:!0});let f=s*.62,p=Math.min(.62,s*.5),m=e.stripes===`single`||e.stripes===`dual`?`accent`:`paint`;if(e.hood===`scoop`&&d){let e=f-p/2;t.patch(`top`,m===`accent`?`paint`:m,(t,n)=>[t*.25,e+n*p],8,12,(e,t)=>.002+.085*(1-e**6)*(1-t)**.8);for(let r=0;r<8;r++){let i=e=>e/8*.25,a=t.hit(`top`,i(r),e),o=t.hit(`top`,i(r+1),e);if(a&&o){let t=e=>.002+.085*(1-(e/8)**6);n.quad(`black`,[o.p[0],e,o.p[2]],[a.p[0],e,a.p[2]],[a.p[0],e,a.p[2]+t(r)],[o.p[0],e,o.p[2]+t(r+1)],!0)}}}if(e.hood===`bulge`&&d&&t.patch(`top`,`paint`,(e,t)=>[e*.34,W(l+.08,s+.05,t)],10,14,(e,t)=>.001+.045*(1-ft(.5,1,e))*ft(0,.3,t)),e.hood===`vents`&&d)for(let e=0;e<4;e++){let n=f-.05+e*.065;t.patch(`top`,`black`,t.quadMap([[.3,n],[.5,n+.03],[.5,n+.065],[.3,n+.035]]),5,2,(e,t)=>.003+.008*t)}let h=e.trimFinish===`carbon`||e.trimFinish===`black`?`black`:`paint`,g=r.hw(a-.1)*.94,_=!o.cab.open&&a-i.rt<.75,v=o.box||o.bed&&e.spoiler!==`wing`?`none`:e.spoiler===`roof`&&!_?`duck`:(e.spoiler===`duck`||e.spoiler===`lip`)&&_?`roof`:e.spoiler;if(v===`lip`||v===`duck`){let e=v===`lip`?.03:.085,r=v===`lip`?.12:.24;t.patch(`top`,`paint`,(e,t)=>[e*(g-.05),a-.09-o.sweepR*e**2.4*.9-r*(1-t)],14,8,(t,n)=>.002+e*n**1.6*(1-t**8),{jump:.3,straight:!0});for(let r=0;r<14;r++){let i=(n,r)=>{let i=n/14,s=a-.09-o.sweepR*i**2.4*.9,c=t.hit(`top`,i*(g-.05),s);return c&&[c.p[0],s,c.p[2]+(r?.002+e*(1-i**8):-.01)]},s=i(r,!1),c=i(r+1,!1),l=i(r+1,!0),u=i(r,!0);s&&c&&l&&u&&n.quad(`black`,c,s,u,l,!0)}}if(v===`roof`){let t=i.rt,r=i.zR-.005,a=g-o.cab.inset-.12;n.box(h===`black`&&e.twoTone?`roof`:h,[0,t+.035,r-.03],[a*2,.23,.03],{rotX:-.08,taper:.97})}if(v===`wing`){let e=o.bed?a-.25:a-.14,t=_?i.zR:r.zt(e),s=_?i.rt-.02:e,c=t+(_?.14:.27),l=r.W*(_?.68:.86),u=[[-.13,0],[-.1,.016],[-.02,.022],[.13,.045],[.14,.04],[.02,.004],[-.1,-.01]];for(let e=0;e<u.length;e++){let t=u[e],r=u[(e+1)%u.length];n.quad(h,[-l/2,s+t[0],c+t[1]],[l/2,s+t[0],c+t[1]],[l/2,s+r[0],c+r[1]],[-l/2,s+r[0],c+r[1]])}n.box(h===`black`?`accent`:`black`,[l/2,s+.01,c+.005],[.012,.32,.13],{mirror:!0}),n.box(`black`,[l*.3,s,(t+c)/2-.02],[.016,.13,c-t+.05],{mirror:!0,taper:.7})}if(e.rack&&!o.cab.open){let e=i.ft+.22,t=i.rt-.16,a=r.hw((e+t)/2)*.94-.055-o.cab.inset-.07,s=e=>W(i.zF,i.zR,e*e)+.045,c=(e+t)/2;n.tube(`trim`,[[a,e,s(0)-.05],[a,e+.07,s(.05)],[a,c,s(.5)],[a,t-.07,s(.95)],[a,t,s(1)-.05]],.014,8,!0);for(let r of t-e>.6?[.2,.8]:[.5])n.tube(`black`,[[-a,W(e,t,r),s(r)+.008],[a,W(e,t,r),s(r)+.008]],.013,8)}if(e.lightbar&&!o.cab.open){let e=i.ft+.13,t=i.zF+.035;n.box(`black`,[0,e+.02,t],[1.04,.05,.062]);for(let r=0;r<6;r++)n.box(`headlight`,[-.425+r*.17,e-.008,t],[.14,.012,.042]);n.box(`black`,[.44,e+.02,t-.035],[.03,.03,.05],{mirror:!0})}}(e,i,r),function(e,t,n){let r=t.shape,{L:i,p:a}=r;if(a.cage){let{cab:e,tub:t}=r,o=e=>r.hw(e)*.94-.1,s=e.zF+.08,c=e.rt-.05,l=e=>o(e)-a.cab.inset*.8,u=e=>r.zs(e)-.05,d=.026;n.tube(`black`,[[o(t.y0),t.y0,u(t.y0)],[l(e.ft),e.ft+.1,s],[l(c),c,s],[o(c),c+.06,u(c)]],d,8,!0),n.tube(`black`,[[l(c),c,s],[o(e.rb+.1)-.02,Math.min(e.rb+.28,i-.15),u(e.rb)]],d*.85,8,!0);for(let t of[e.ft+.1,c])n.tube(`black`,[[-l(t),t,s],[l(t),t,s]],d,8);n.tube(`black`,[[-l(c),c,s],[o(c),c+.06,u(c)]],d*.75,8)}if(e.bullbar){let e=e=>W(r.zb(0),r.zs(0),e),t=Math.min(0,r.warp([0,0,r.zb(0)])[1])-.085;n.tube(`black`,[[-.42,t+.1,e(.2)],[-.42,t,e(.34)],[-.378,t,e(.98)],[.378,t,e(.98)],[.42,t,e(.34)],[.42,t+.1,e(.2)]],.026,10);for(let r of[.45,.7])n.tube(`black`,[[-.4074,t,e(r)],[.4074,t,e(r)]],.018,8)}if(e.spare&&!a.bed&&!a.box&&i-r.cab.rb<.5){let t=hr(e,[0,0,0],r.R*.96,r.tw*.85,1,.6),a=W(r.sill,r.zs(i),.86),o=i+r.tw*.45;for(let e of[t.tire,t.rim])for(let[t,r]of e.tris)for(let e=0;e<r.length;e+=9){let i=t=>[-r[e+t+1],o+r[e+t],a+r[e+t+2]];n.tri(t,i(0),i(3),i(6))}n.box(`black`,[0,i+.02,a],[.2,.1,.2])}if(!e.engine.startsWith(`ev`)){let t=r.zb(i)+.05,a=r.hw(i)*.94,o=e.exhaust===`quad`?[a*.55,a*.55+.1]:e.exhaust===`center`?[.055]:e.exhaust===`single`?[-a*.55]:[a*.58];for(let a of o){let o=r.warp([a,i,t])[1]+.025,s=e.exhaust!==`single`,c=(e,n)=>Array.from({length:18},(r,i)=>{let o=i/18*Math.PI*2;return[a+Math.cos(o)*n,e,t+Math.sin(o)*n]}),l=[c(o-.16,.045),c(o,.045),c(o+.003,.04),c(o-.07,.037)];for(let e=0;e<3;e++)for(let t=0;t<18;t++){let r=(t+1)%18;n.quad(e===2?`black`:`exhaust`,l[e][r],l[e][t],l[e+1][t],l[e+1][r],s)}for(let e=1;e+1<18;e++)n.tri(`black`,l[3][0],l[3][e+1],l[3][e],s)}}}(e,i,r),function(e,t){let n=t.shape,r=n.p.box;if(!r)return;let i=n.fy(r.f0),a=n.fy(r.f1),o=n.zs((i+a)/2),s=(o+r.z)/2,c=n.W/2*.97;if(t.seam(`rear`,[[.002,o+.08],[.002,r.z-.12]],.01),t.seam(`rear`,[[.002,o+.08],[c-.12,o+.08],[c-.12,r.z-.12],[.002,r.z-.12]],.01),r.windows)for(let[e,n]of[[.16,.42],[.66,.9]]){let r=t=>[[W(i,a,e)-t,s-.1-t],[W(i,a,n)+t,s-.1-t],[W(i,a,n)+t,s+.42+t],[W(i,a,e)-t,s+.42+t]];t.patch(`side`,`black`,t.quadMap(r(.03)),4,3,.004),t.patch(`side`,`glass`,t.quadMap(r(0)),4,3,.009)}if(r.windows&&t.seam(`side`,[[W(i,a,.46),o+.03],[W(i,a,.46),r.z-.22],[W(i,a,.6),r.z-.22],[W(i,a,.6),o+.03]],.01),(e.stripes===`side`||e.stripes===`checker`)&&t.patch(`side`,`accent`,(e,t)=>[W(i+.06,a-.06,e),o+W(.12,.24,t)],20,1,.003),e.topper===`rescue`&&!r.windows&&!e.twoTone){let e=(i+a)/2;t.patch(`side`,`accent`,(t,n)=>[e+W(-.42,.42,t),s+.1+W(-.14,.14,n)],4,1,.004),t.patch(`side`,`accent`,(t,n)=>[e+W(-.14,.14,t),s+.1+W(-.42,.42,n)],1,4,.0045)}}(e,i),function(e,t,n){let{cab:r,p:i}=t;if(i.cab.open&&!i.cage)return;let a=i.cage?r.ft+.05:W(r.ft,r.rt,i.rows>2?.12:.4),o=r.zF+(i.cage?.11:.008),s=Math.min(.56,t.hw(a)*.94-.055-i.cab.inset);if(e.topper===`police`||e.topper===`rescue`){n.box(`black`,[0,a,o+.012],[s*2,.24,.026]);for(let[t,r]of[[1,e.topper===`police`?`beacon`:`taillight`],[-1,`taillight`]])n.box(r,[t*s*.56,a,o+.06],[s*.84,.2,.07],{taper:.9});n.box(`headlight`,[0,a,o+.055],[s*.24,.19,.06],{taper:.9})}if(e.topper===`taxi`&&(n.box(`black`,[0,a,o+.012],[.46,.17,.024]),n.box(`headlight`,[0,a,o+.085],[.42,.13,.125],{taper:.9}),n.box(`black`,[0,a,o+.08],[.27,.145,.045])),e.topper===`board`){let e=W(r.ft,r.rt,.5),t=Math.max(r.zF,r.zR)+.1,i=e=>.27*Math.sin(Math.PI*dt(e,.001,.999))**.55,a=(n,r)=>[.2+i(n)*r,e+(n-.5)*2.1,t+.1*(1-n)**4];for(let e=0;e<20;e++)for(let[t,r]of[[-1,-.12],[-.12,.12],[.12,1]]){let i=[a(e/20,t),a(e/20,r),a((e+1)/20,r),a((e+1)/20,t)],o=e=>[e[0],e[1],e[2]+.045],s=Math.abs(t)<.2&&r<.2?`accent`:`plate`;n.quad(s,o(i[0]),o(i[1]),o(i[2]),o(i[3])),n.quad(`plate`,i[3],i[2],i[1],i[0]),t===-1&&n.quad(`plate`,i[3],i[0],o(i[0]),o(i[3])),r===1&&n.quad(`plate`,i[1],i[2],o(i[2]),o(i[1]))}for(let r of[-.45,.45])n.box(`black`,[.2,e+r,t-.045],[.5,.04,.09])}}(e,n,r),function(e,t){let{tub:n,cab:r,p:i}=e,a=e.hw(n.y0)*.94-n.wall-.02,o=Math.min(e.zs(n.y0),e.zs(n.y1));t.box(`interior`,[0,n.y0+.16,(n.z+o)/2+.03],[a*2,.34,o-n.z-.02],{taper:.94}),t.box(`black`,[a*.45,n.y0+.24,o+.03],[.34,.14,.07],{taper:.8});let s=dt(a*.5,.28,.42),c=Math.min(n.z+.17,o-.42),l=n.y1-n.y0;(i.rows===2&&l>1.75?[.95,l-.34]:i.rows>2?Array.from({length:i.rows},(e,t)=>W(.95,l-.34,t/(i.rows-1))):[Math.min(.95,l-.25)]).forEach((e,a)=>{let l=n.y0+e,u=Math.min((i.cab.open?o+.3:(e=>e<r.rt?r.zR:W(r.zR,o,dt((e-r.rt)/(r.rb-r.rt),0,1)))(l+.25))-.2,c+.62),d=(e,n,r)=>{t.box(`seat`,[e,l-.22,c],[n,.5,.15],{mirror:r,taper:.92,rotX:-.08}),t.box(`seat`,[e,l+.08,(c+u)/2],[n,.13,u-c],{mirror:r,taper:.85,rotX:-.2}),t.box(`seat`,[e,l+.15,u+.05],[.24,.08,.14],{mirror:r,taper:.8,rotX:-.12}),i.kind!==`van`&&t.box(`accent`,[e,l+.008,(c+u)/2+.01],[.05,.13,(u-c)*.9],{mirror:r,rotX:-.2})};a===0?d(s,.46,!0):d(s,.52,!0)}),t.box(`interior`,[0,n.y0+.7,n.z+.12],[.2,.9,.24],{taper:.9});let u=[s,n.y0+.46,o-.02],d=[];for(let e=0;e<=24;e++){let t=e/24*Math.PI*2;d.push([u[0]+Math.cos(t)*.17,u[1]+Math.sin(t)*.17*.36,u[2]+Math.sin(t)*.17*.93])}t.tube(`black`,d,.015,8),t.tube(`black`,[[u[0]-.16,u[1],u[2]],[u[0]+.16,u[1],u[2]]],.014,6),t.tube(`black`,[u,[u[0],u[1]-.25,u[2]-.08]],.028,8)}(n,r);for(let e of r.tris.values())for(let t=0;t<e.length;t+=3){let r=n.place([e[t],e[t+1],e[t+2]]);e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2]}(function(e,t,n){let r=Se(e);if(!r.stuff.length)return;let i=e=>r.stuff.includes(e),a=new mt,o=new gt(n),{cab:s,L:c}=t,l=r.stuffSize,u=(e,n)=>{let r=t.place(n),i=e===`top`?o.cast(e,r[0],r[1]):e===`side`?o.cast(e,r[1],r[2]):o.cast(e,r[0],r[2]);return i?i.p:r},d=e=>t.hw(e)*.94,f=[`prop`,`hat`,`duck`,`fin`].filter(i),p=!!t.p.cab.open;if(f.forEach((e,n)=>{let r=f.length===1?.5:(n+.5)/f.length,i=p?Math.min(s.rb+.2,c-.15):W(s.ft+.05,s.rt-.05,r),o=u(`top`,[p&&f.length>1?W(-.85,.85,r)*d(i):0,i,t.H]),m=l*(f.length>2?.7:1),h=(e,t,n)=>[o[0]+e*m,o[1]+t*m,o[2]+n*m],g=(e,t,n)=>[e*m,t*m,n*m];if(e===`duck`){fr(a,`fun_yellow`,h(0,.02,.2),g(.27,.36,.23)),fr(a,`fun_yellow`,h(0,-.2,.54),g(.19,.19,.18)),pr(a,`fun_yellow`,[h(0,.22,.26),h(0,.42,.4),h(0,.48,.5)],[.17*m,.09*m,.01*m]),fr(a,`fun_orange`,h(0,-.4,.5),g(.1,.12,.035));for(let e of[-1,1])fr(a,`fun_black`,h(e*.09,-.35,.61),g(.03,.03,.035),0,10),fr(a,`fun_yellow`,h(e*.26,.05,.24),g(.06,.2,.12),.35)}if(e===`hat`&&(pr(a,`fun_black`,[h(0,0,-.05),h(0,0,.035)],[.4*m,.4*m],28),pr(a,e=>e===0?`fun_red`:`fun_black`,[h(0,0,.03),h(0,0,.13),h(0,0,.5)],[.245*m,.25*m,.28*m],28)),e===`prop`){let e=[`fun_red`,`fun_yellow`,`fun_blue`,`fun_green`];for(let t=0;t<16;t++)for(let n=0;n<6;n++){let r=(e,t)=>{let n=e/16*Math.PI*2,r=t/6*(Math.PI/2);return h(Math.sin(r)*Math.cos(n)*.28,Math.sin(r)*Math.sin(n)*.28,Math.cos(r)*.22-.02)};a.quad(e[Math.floor(t/4)],r(t,n),r(t,n+1),r(t+1,n+1),r(t+1,n))}pr(a,`fun_black`,[h(0,0,.18),h(0,0,.36)],[.018*m,.018*m],8),fr(a,`fun_red`,h(.19,.05,.36),g(.19,.055,.016),.3),fr(a,`fun_blue`,h(-.19,-.05,.36),g(.19,.055,.016),-.3),fr(a,`fun_yellow`,h(0,0,.37),g(.035,.035,.035),0,10)}e===`fin`&&function(e,t,n,r,i,a){let o=(e,t)=>[n+t*r/2,e[0],e[1]];for(let s=0;s<i.length;s++){let c=i[s],l=i[(s+1)%i.length];e.tri(t,[n+r,...a],o(c,1),o(l,1)),e.tri(t,[n-r,...a],o(l,-1),o(c,-1)),e.quad(t,o(c,1),o(c,-1),o(l,-1),o(l,1))}}(a,`fun_grey`,o[0],.05*m,[[-.38,-.06],[-.2,.2],[.02,.42],[.22,.52],[.17,.34],[.18,.16],[.26,-.06]].map(([e,t])=>[o[1]+e*m,o[2]+t*m]),[o[1]+.02*m,o[2]+.12*m])}),i(`eyes`))for(let e of[-1,1]){let n=s.fb-.02,r=u(`top`,[e*d(n)*.42,n,t.zt(n)]),i=.2*l,o=[r[0],r[1],r[2]+i*.75];fr(a,`fun_white`,o,[i,i,i],0,24);let c=ut([-e*.28,-1,e*.22]);fr(a,`fun_black`,ot(o,c,i*.66),[i*.46,i*.42,i*.46]),fr(a,`fun_white`,ot(ot(o,c,i*1.04),[.3,0,.5],i*.3),[i*.1,i*.06,i*.1],0,8)}if(i(`ears`))for(let e of[-1,1]){let n=p?s.ft:W(s.ft,s.rt,.12),r=u(`top`,[e*.3,n,t.H]),i=.36*l,o=[r[0]+e*.05*l,r[1]+.06*l,r[2]+i*.85];fr(a,`fun_white`,o,[.12*l,.055*l,i],.2),fr(a,`fun_pink`,[o[0],o[1]-.032*l,o[2]],[.07*l,.04*l,i*.8],.2)}if(i(`horn`)){let e=Math.min(s.fb*.45,.6),n=u(`top`,[0,e,t.zt(e)]),r=ut([0,-.62,.78]),i=.75*l;pr(a,`fun_gold`,mr(18,e=>ot([n[0],n[1],n[2]-.04],r,i*e)),Array.from({length:19},(e,t)=>l*.085*(1-t/18)*(t%3==0?.82:1)+.003))}let m=(e,n)=>u(`front`,[e,0,W(t.zb(0),t.zs(0),n)]);if(i(`stache`)){let e=m(0,.58),t=e[1]-.05*l,n=.62*l;for(let r of[-1,1])pr(a,`fun_brown`,mr(14,i=>[e[0]+r*n*(i*.95+.015),t+.05*i,e[2]+l*(-.1*Math.sin(i*Math.PI*.9)+.2*i**3)]),Array.from({length:15},(e,t)=>l*(.012+.085*Math.sin(Math.PI*Math.min(1,.22+t/14*.8))**1.2)))}if(i(`teeth`)){let e=d(0)*.74;for(let[n,r]of[[.56,-1],[.1,1]])for(let i=0;i<(r<0?7:6);i++){let o=m(W(-e,e,(i+(r<0?.5:1))/7),n),s=(t.zs(0)-t.zb(0))*.22*Math.min(1.5,l),c=e/7*.97,u=o[1],d=[o[0]-c,u-.03,o[2]],f=[o[0]+c,u-.03,o[2]],p=[o[0],u-.09,o[2]],h=[o[0],u+.05,o[2]],g=[o[0],u-.05,o[2]+r*s];for(let[e,t]of[[d,p],[p,f],[f,h],[h,d]])r<0?a.tri(`fun_white`,e,g,t):a.tri(`fun_white`,e,t,g);r<0?a.quad(`fun_white`,d,p,f,h):a.quad(`fun_white`,h,f,p,d)}}let h=e=>u(`rear`,[0,c,W(t.zb(c),t.zs(c),e)]);if(i(`pigtail`)){let e=h(.8);pr(a,`fun_pink`,mr(46,t=>[e[0]+Math.sin(t*15)*.11*l*Math.min(1,t*4),e[1]-.03+t*.42*l,e[2]+(.1*t+(1-Math.cos(t*15))*.1*Math.min(1,t*4))*l]),Array.from({length:47},(e,t)=>l*.04*(1.1-t/46)),10)}if(i(`key`)){let e=h(.62),t=e[1]+.34*l;pr(a,`fun_gold`,[[e[0],e[1]-.05,e[2]],[e[0],t,e[2]]],[.04*l,.04*l]);for(let n of[-1,1])a.tube(`fun_gold`,mr(24,r=>[e[0]+n*l*(.18-.16*Math.cos(r*Math.PI*2)),t+.02*l,e[2]+Math.sin(r*Math.PI*2)*.13*l]),.036*l,10)}let g=(e,n,r)=>{let i=W(t.sill,t.zs(e),r),a=t.place([n*t.hw(e),e,i]),o=u(`side`,[t.hw(e),e,i]),s=t.place([0,e,i])[0];return[n>0?o[0]:2*s-o[0],a[1],a[2]]};if(i(`rockets`))for(let e of[1,-1]){let t=g(W(s.fb,s.rb,.55),e,.9),n=.13*l,r=.55*l,i=t[0]+e*n*1.15,o=t[2]+.02,c=e=>[i,t[1]+e,o];pr(a,e=>e<4||e===5?`fun_red`:`fun_white`,[c(-r-.3*l),c(-r-.2*l),c(-r-.1*l),c(-r-.03*l),c(-r),c(r*.5),c(r*.65),c(r)],[.004,n*.5,n*.8,n*.96,n,n,n,n*.95],20),pr(a,`fun_grey`,[c(r),c(r+.1*l)],[n*.55,n*.9],20),pr(a,`fun_flame`,mr(8,e=>c(r+.08*l+e*.5*l)),Array.from({length:9},(e,t)=>n*.75*(1-(t/8)**1.5)+.004),14),a.box(`black`,[i-e*n*1.1,t[1],o],[n*1.1,r,.05])}if(i(`wings`))for(let e of[1,-1]){let t=g(W(s.fb,s.rb,.72),e,.97);for(let n=0;n<6;n++){let r=W(.12,1.15,n/5),i=(.95-Math.abs(n-3)*.1)*l,o=[t[0]+e*Math.cos(r)*i,t[1]+.34*l*(1-n/6),t[2]+Math.sin(r)*i];pr(a,`fun_white`,mr(8,e=>{let n=ot(t,at(o,t),e);return[n[0],n[1],n[2]+.12*l*Math.sin(e*Math.PI)]}),[.03,.07,.09,.1,.1,.095,.08,.055,.008].map(e=>e*l),8)}}for(let[e,t]of a.tris){let r=n.tris.get(e);if(r)for(let e of t)r.push(e);else n.tris.set(e,t)}})(e,n,r);let a=(e,t)=>{let r=n.axles[e];return[r.x+t*r.track/2,r.y,r.R]},o={FL:a(`F`,1),FR:a(`F`,-1),RL:a(`R`,1),RR:a(`R`,-1)},s=[{id:`body`,meshes:r.build()}];for(let r of[`FL`,`FR`,`RL`,`RR`]){let i=xr(e,n.R,n.tw,r[1]===`L`?1:-1,t);for(let e of[`tire`,`rim`,`brake`])s.push({id:`${e}_${r}`,meshes:i[e].map(e=>Sr(e,o[r],n.axles[r[0]]))})}return{shape:n,parts:s,wheels:o}}function wr(e){let t=[9,9,9],n=[-9,-9,-9];for(let r of e.parts)for(let e of r.meshes)for(let r=0;r<e.position.length;r++){let i=r%3,a=e.position[r];a<t[i]&&(t[i]=a),a>n[i]&&(n[i]=a)}return{lo:t,hi:n}}var Tr=e=>{let{lo:t,hi:n}=wr(e);return Math.max(n[0]-t[0],n[1]-t[1],(n[2]-t[2])*1.5)},Er=Array.from({length:256},(e,t)=>{let n=t;for(let e=0;e<8;e++)n=n&1?0xedb88320^n>>>1:n>>>1;return n>>>0}),ei=e=>{let t=0xffffffff;for(let n of e)t=Er[(t^n)&255]^t>>>8;return(t^0xffffffff)>>>0},ti=(e,t,n,r=255,i=16)=>ri(i,Uint8Array.from({length:i*i*4},(i,a)=>[e,t,n,r][a%4])),ni=e=>ri(256,rt(e));function ri(e,t){let n=new Uint8Array(e*(e*4+1));for(let r=0;r<e;r++)n.set(t.subarray(r*e*4,(r+1)*e*4),r*(e*4+1)+1);let r=(e,t)=>{let n=new Uint8Array(12+t.length),r=new DataView(n.buffer);return r.setUint32(0,t.length),n.set([...e].map(e=>e.charCodeAt(0)),4),n.set(t,8),r.setUint32(8+t.length,ei(n.subarray(4,8+t.length))),n},i=new Uint8Array(13),a=new DataView(i.buffer);a.setUint32(0,e),a.setUint32(4,e),i.set([8,6,0,0,0],8);let o=[new Uint8Array([137,80,78,71,13,10,26,10]),r(`IHDR`,i),r(`IDAT`,function(e,t){t||={};var n=F();n.p(e);var r=I(e,t,t.dictionary?6:2,4);return z(r,t),L(r,r.length-4,n.d()),r}(n)),r(`IEND`,new Uint8Array)],s=new Uint8Array(o.reduce((e,t)=>e+t.length,0)),c=0;for(let e of o)s.set(e,c),c+=e.length;return s}var ii=(e,t)=>{let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=String(+e[r].toFixed(t));return n.join(` `)},ai=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),oi=e=>ai(e).map(e=>+(e<=.04045?e/12.92:((e+.055)/1.055)**2.4).toFixed(4)),si=e=>Math.round(255*(.3+e.tint*.62)),ci=e=>{let t=En(mn,e.finish);return{baseColor:[...ai(e.color).map(e=>+e.toFixed(4)),1],metallic:t.metallic,roughness:t.roughness,clearcoat:t.clearcoat,clearcoatRoughness:t.ccRough}},li=7e6,ui=34*Math.PI/180,di=[`FR`,`FL`,`RR`,`RL`],fi=e=>`cardesigner_${e.name.toLowerCase().normalize(`NFKD`).replace(/[^a-z0-9]+/g,`_`).replace(/^_+|_+$/g,``)||`car`}`;function pi(e,t){let{slug:n,files:r}=function(e,t){let n=fi(e),r=`vehicles/${n}`,i=Cr(e),a=lr(e),o=en(e.body),s=i.parts.flatMap(e=>e.meshes.map(t=>({name:`${n}_${e.id}_${t.mat}`,part:e.id,mesh:t}))),c=e=>se(JSON.stringify(e,null,1)),l=[e.paint,e.twoTone?e.roof:e.paint,e.accent].map(ci),u={fwd:`FWD`,rwd:`RWD`,awd:`AWD`}[e.drive],d=En(un,e.gearbox),f={Body:l[0],Roof:l[1],Accent:l[2],...Object.fromEntries(hn.map(([e,t])=>[e,ci({color:t,finish:`metallic`})]))},p={[`${r}/${n}.jbeam`]:c(function(e,t,n,r){let i=function(e,t){let n=t.shape,r=ir(e),i=r/1400,a=En(ln,e.engine),o=En(fn,e.tire),s=[],c=[],l=[],u=Se(e),d=new Map,f=new Map,p=new Set,m=(e,t,r,i)=>{let a={id:e,p:i===`body`||i===`engine`?n.place(t):t,w:r,group:i};return d.set(e,t),s.push(a),f.set(e,a),e},h=(e,t,n)=>{let r=e<t?`${e}|${t}`:`${t}|${e}`;e===t||p.has(r)||(p.add(r),c.push({a:e,b:t,c:0,strength:n.deform*4,kind:`body`,...n}))},g=[.06,n.yF,n.yF+n.archR+.12,0,n.yR-n.archR-.1,n.yR,n.L-.06];g[3]=(g[2]+g[4])/2;let _=n.sill+.03,v=g.length,y=[`fl`,`fc`,`fr`,`sl`,`sr`,`tc`];g.forEach((e,t)=>{let r=t===1||t===5?Math.max(.28,n.track/2-n.tw/2-.16):n.hw(e)*.88,i=n.hw(e)*.92,a=n.zs(e)-.02,o=Math.max(a+.02,n.zt(e)-.02);m(`fl${t}`,[r,e,_],1,`body`),m(`fc${t}`,[0,e,_],1,`body`),m(`fr${t}`,[-r,e,_],1,`body`),m(`sl${t}`,[i,e,a],.6,`body`),m(`sr${t}`,[-i,e,a],.6,`body`),m(`tc${t}`,[0,e,o],.5,`body`)});let b=24e5*i,x=[11e3,24e3,46e3,46e3,26e3,13e3].map(e=>e*i),S=(e,t,n)=>{for(let r of e)for(let e of t)h(r,e,{k:b,deform:n})},C=e=>y.map(t=>`${t}${e}`);for(let e=0;e<v;e++)S(C(e),C(e),Math.max(x[e-1]??0,x[e]??0)*.8),e+1<v&&S(C(e),C(e+1),x[e]);let w=!n.p.cab.open,T=e=>n.hw(e)*.94-.055-n.p.cab.inset,E=(e,t)=>g.map((t,n)=>[Math.abs(t-e),n]).sort((e,t)=>e[0]-t[0]).slice(0,t).map(e=>e[1]),D=[n.cab.ft+.03,(n.cab.ft+n.cab.rt)/2,n.cab.rt-.03];if(w){D.forEach((e,t)=>{for(let[r,i]of[[`rl`,1],[`rr`,-1]])m(`${r}${t}`,[i*T(e),e,W(n.cab.zF,n.cab.zR,(t/2)**2)-.05],.45,`body`)});let e=e=>E([n.cab.fb+.1,D[1],n.cab.rb-.1][e],3),t=[0,1,2].flatMap(e=>[`rl${e}`,`rr${e}`]);S(t,t,22e3*i);for(let t=0;t<3;t++)for(let n of e(t))S([`rl${t}`,`rr${t}`],[`sl${n}`,`sr${n}`,`tc${n}`],2e4*i)}let O=[],k=n.p.box;if(k)for(let e of[k.f0,(k.f0+k.f1)/2,k.f1])O.push([n.fy(e),n.W/2*.9,k.z-.05]);else if(n.p.cage)for(let e of[n.cab.ft,n.cab.rt-.05])O.push([e,T(e),n.H+.08]);if(O.length){O.forEach(([e,t,n],r)=>{m(`xl${r}`,[t,e,n],.4,`body`),m(`xr${r}`,[-t,e,n],.4,`body`)});let e=O.flatMap((e,t)=>[`xl${t}`,`xr${t}`]);S(e,e,2e4*i),O.forEach(([e],t)=>{for(let n of E(e,3))S([`xl${t}`,`xr${t}`],[`sl${n}`,`sr${n}`,`tc${n}`],2e4*i)})}let A=!!n.p.mid,j=a.kind===`electric`?e.drive===`fwd`?n.yF:n.yR:A?n.yR-.42:n.yF+.08,M=Math.max(9,a.mass/5),N=_+.1,ee=[m(`e1l`,[.2,j-.2,N],M,`engine`),m(`e1r`,[-.2,j-.2,N],M,`engine`),m(`e2l`,[.2,j+.2,N],M,`engine`),m(`e2r`,[-.2,j+.2,N],M,`engine`),m(`e3`,[0,j,N+.3],M,`engine`)];S(ee,ee,9e4*i);let P=E(j,2);for(let e of P)for(let t of ee)for(let n of[`fl`,`fc`,`fr`,`sl`,`sr`])h(t,`${n}${e}`,{k:5e5*i,deform:45e3*i});let te={},F=24*Math.max(Math.sqrt(i),i)/5,I=En(ye,u.steer),ne=[];for(let[t,r,a]of[[`FL`,1,!0],[`FR`,-1,!0],[`RL`,1,!1],[`RR`,-1,!1]]){let o=n.axles[a?`F`:`R`],s=o.R,l=e.rimSize*.0254/2*o.k,u=Math.min(.17,l*.72),d=a?I.f:I.r,f=t.toLowerCase(),p=o.track/2,g=p-.09,_=Math.min(.36,g-.2),v=g-_,y=o.y,x=(e,t,n,i,a,s)=>m(`${f}_${e}`,[r*t+o.x,n,i],a,s),S=a?.018:0,C=x(`hl`,g,y-S,s-u,F*1.1,`hub_${t}`),w=x(`hu`,g,y+S,s+u,+F,`hub_${t}`),T=x(`ht`,g,y+.14,s,F*.7,`hub_${t}`),E=x(`wi`,p-.1,y,s,F*1.1,`hub_${t}`),D=x(`wo`,p+.1,y,s,F*1.1,`hub_${t}`);te[t]={outer:D,inner:E,arm:w,group:`hub_${t}`};let O=[C,w,T,E,D];for(let e of O)for(let t of O)h(e,t,{k:32e5*i,deform:16e4*i,kind:`arm`});let k=[x(`a1`,v,y-.2,s-u,1,`mount`),x(`a2`,v,y+.2,s-u,1,`mount`),x(`b1`,v,y-.2,s+u,1,`mount`),x(`b2`,v,y+.2,s+u,1,`mount`),x(`ti`,v,y+.14,s,.8,`mount`),x(`st`,g-.1,y,s+u+.3,1,`mount`)],A=(e,t)=>h(e,t,{k:26e5*i,deform:11e4*i,strength:26e4*i,kind:`arm`});A(C,k[0]),A(C,k[1]),A(w,k[2]),A(w,k[3]),d?h(T,k[4],{k:22e5*i,deform:9e4*i,strength:22e4*i,kind:`steer`,factor:+(r*d*.14*Math.sin(ui)/_).toFixed(4)}):A(T,k[4]);for(let e of k)for(let t of k)h(e,t,{k:b,deform:9e4*i});let j=a?1:5;for(let e of k)for(let t of[j-1,j,j+1])for(let n of[`fl`,`fr`,`fc`,`sl`,`sr`,`tc`])(n===`fl`||n===`sl`)&&r<0||(n===`fr`||n===`sr`)&&r>0||h(e,`${n}${t}`,{k:15e5*i,deform:5e4*i});h(C,k[5],{k:1,deform:6e4*i,strength:25e4*i,kind:`shock`}),ne.push({corner:t,beam:c[c.length-1]})}let L=+(.55*Math.sqrt(i)).toFixed(3),R=[n.axles.F,n.axles.R].map(e=>+(Math.max(.19,.19*e.tw*e.R/.0884)*(o.id===`mud`?1.25:1)).toFixed(3)),z=128*(L+(R[0]+R[1])/2),re=s.filter(e=>e.group===`engine`||e.group.startsWith(`hub_`)).reduce((e,t)=>e+t.w,0),ie=4.5*i,ae=s.filter(e=>e.group===`mount`);for(let e of ae)e.w*=ie;let oe=s.filter(e=>e.group===`body`),se=a.kind===`electric`?0:38;for(let e of oe){let t=Number(e.id.slice(2));e.id[0]===`f`&&a.kind===`electric`&&t>=2&&t<=4&&(e.w*=2),e.id[0]!==`r`&&e.id[0]!==`x`&&(t===0||t===6)&&(e.w*=.55)}let ce=r-re-z-se-ae.reduce((e,t)=>e+t.w,0),le=oe.reduce((e,t)=>e+t.w,0);for(let e of oe)e.w*=ce/le;for(let e of[`fl5`,`fr5`])se&&(f.get(e).fuel=!0);let ue=e=>f.get(e).group===`body`;for(let e of c)e.kind===`body`&&(u.made===`jelly`&&ue(e.a)&&ue(e.b)&&(e.k*=.04),(u.made===`jelly`||u.made===`tough`)&&(e.deform=1e9,e.strength=1e9),u.made===`cookie`&&(e.deform*=.6,e.strength=e.deform*1.2));let de=new Map;for(let e of c)if(e.kind!==`shock`)for(let t of[e.a,e.b])de.set(t,(de.get(t)??0)+e.k);let fe=e=>Math.min(1,li*f.get(e).w/(de.get(e)??1));for(let e of c)e.kind!==`shock`&&(e.k=Math.round(e.k*Math.min(fe(e.a),fe(e.b))),e.c=+(e.k*6e-5).toFixed(1));let pe=s.filter(e=>!e.group.startsWith(`hub_`)),me=n.axles.F.y,he=n.axles.R.y,ge=0,_e=0;for(let e of pe){let t=e.w+(e.fuel?se/2:0);ge+=t,_e+=t*e.p[1]}let ve=(_e/ge-me)/(he-me),B=n.p.kind===`offroad`||n.p.kind===`pickup`?1.45:n.p.kind===`supercar`?2.1:1.75;for(let{corner:t,beam:n}of ne){let r=ge*(t[0]===`F`?1-ve:ve)/2,i=f.get(n.a).p,a=f.get(n.b).p,o=Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2]),s=Math.abs(i[2]-a[2])/o,c=B*Math.sqrt(e.stiffness)*(t[0]===`F`?1:1.08),l=(2*Math.PI*c)**2*r/(s*s),d=2*Math.sqrt(l*r);n.k=Math.round(l),n.c=Math.round(d*.28),n.cRebound=Math.round(d*.55),u.bouncy&&(n.k=Math.round(l*.7),n.c=Math.round(d*.05),n.cRebound=Math.round(d*.07)),n.pre=+(r*9.81/s/(u.bouncy?n.k:l)).toFixed(4)}if(u.on){let[e,t,n,r]=[`fc3`,`fc4`,`fl3`,`tc3`].map(e=>f.get(e));t.p=[e.p[0],t.p[1],e.p[2]],n.p=[n.p[0],e.p[1],e.p[2]],r.p=[e.p[0],e.p[1],r.p[2]]}let be=[0,n.y0,(n.sill+n.zs(n.L/2))/2],xe=(e,t,n)=>{let[r,i,a]=[e,t,n].map(e=>d.get(e)),o=i.map((e,t)=>e-r[t]),s=a.map((e,t)=>e-r[t]),c=[o[1]*s[2]-o[2]*s[1],o[2]*s[0]-o[0]*s[2],o[0]*s[1]-o[1]*s[0]],u=r.map((e,t)=>(e+i[t]+a[t])/3-be[t]);l.push(c[0]*u[0]+c[1]*u[1]+c[2]*u[2]>=0?[e,t,n]:[e,n,t])},V=(e,t,n,r)=>{xe(e,t,n),xe(e,n,r)};for(let e=0;e+1<v;e++){let t=e+1;for(let n of[`l`,`r`])V(`f${n}${e}`,`f${n}${t}`,`s${n}${t}`,`s${n}${e}`),V(`s${n}${e}`,`s${n}${t}`,`tc${t}`,`tc${e}`),V(`f${n}${e}`,`f${n}${t}`,`fc${t}`,`fc${e}`)}for(let e of[0,v-1])for(let t of[`l`,`r`])V(`f${t}${e}`,`s${t}${e}`,`tc${e}`,`fc${e}`);if(w){let e=E(n.cab.fb+.1,1)[0],t=Math.max(E(n.cab.rb-.1,1)[0],e+1),r=Math.min(Math.max(e,3),t);V(`rl0`,`rr0`,`rr1`,`rl1`),V(`rl1`,`rr1`,`rr2`,`rl2`),V(`sl${e}`,`sr${e}`,`rr0`,`rl0`),V(`sl${t}`,`sr${t}`,`rr2`,`rl2`);for(let n of[`l`,`r`])xe(`s${n}${e}`,`r${n}0`,`r${n}1`),r!==e&&xe(`s${n}${e}`,`s${n}${r}`,`r${n}1`),r!==t&&xe(`s${n}${r}`,`s${n}${t}`,`r${n}1`),xe(`s${n}${t}`,`r${n}1`,`r${n}2`)}if(k){let e=E(n.fy(k.f0),1)[0],t=v-1;for(let n of[0,1]){V(`xl${n}`,`xr${n}`,`xr${n+1}`,`xl${n+1}`);for(let r of[`l`,`r`])xe(`x${r}${n}`,`x${r}${n+1}`,`s${r}${n?t:e}`)}for(let n of[`l`,`r`])xe(`s${n}${e}`,`s${n}${t}`,`x${n}1`);V(`xl2`,`xr2`,`sr${t}`,`sl${t}`),V(`xl0`,`xr0`,`sr${e}`,`sl${e}`)}for(let e of s)e.p=e.p.map(e=>+e.toFixed(4)),e.w=+e.w.toFixed(3);let H=Math.min(n.cab.zF-.16,n.zs(n.tub.y0)+.26),U=n.place([Math.min(.4,n.hw(n.tub.y0)*.42),n.tub.y0+.82,H]);return{nodes:s,beams:c,tris:l,ref:[`fc3`,`fc4`,`fl3`,`tc3`],engine:ee,corners:te,hubNodeWeight:L,tireNodeWeight:R,rays:16,mass:r,driver:[U[0],+U[1].toFixed(3),+U[2].toFixed(3)],cameraNodes:[`sl2`,`sr2`,`sl3`,`sr3`,`fl3`,`fr3`]}}(e,t),a=t.shape,o=En(ln,e.engine),s=En(un,e.gearbox),c=En(fn,e.tire),l=ur(e),u=o.kind===`electric`,d=i.mass/1400,f=+cr(e).toFixed(3),p=sr(e),m=Se(e),{F:h,R:g}=a.axles,_=En(B,m.grip).k,v=h.R!==g.R||h.tw!==g.tw,y=e.drive===`awd`&&v?+(f*h.R/g.R).toFixed(3):f,b=Math.sqrt(d),x=[[`id`,`posX`,`posY`,`posZ`],{frictionCoef:.5},{nodeMaterial:`|NM_METAL`},{selfCollision:!1},{collision:!0}],S=``;for(let e of[...i.nodes].sort((e,t)=>e.group.localeCompare(t.group)))e.group!==S&&(S=e.group,x.push({group:`${n}_${S}`},{selfCollision:S===`body`})),x.push([e.id,...e.p,{nodeWeight:e.w,...e.fuel?{engineGroup:`fuel`}:{}}]);x.push({group:``},{selfCollision:!1});let C=[[`id1:`,`id2:`]],w=e=>JSON.stringify([e.k,e.c,Math.round(e.deform),Math.round(e.strength)]),T=i.beams.filter(e=>e.kind===`body`||e.kind===`arm`).sort((e,t)=>w(e).localeCompare(w(t))),E=``;for(let e of T)w(e)!==E&&(E=w(e),C.push({beamSpring:e.k,beamDamp:e.c},{beamDeform:Math.round(e.deform),beamStrength:Math.round(e.strength)})),C.push([e.a,e.b]);let D=Math.round(7e4*d);for(let t of i.beams.filter(e=>e.kind===`shock`))C.push([t.a,t.b,{beamType:`|BOUNDED`,beamSpring:t.k,beamDamp:t.c,beamDampRebound:t.cRebound,beamDampVelocitySplit:.25,beamDampFast:Math.round(t.c*.6),beamDampReboundFast:Math.round(t.cRebound*.6),beamDeform:Math.round(t.deform),beamStrength:Math.round(t.strength),precompressionRange:t.pre,longBoundRange:.1,shortBoundRange:Math.min(.12,Math.max(.05,.09+e.ride*.4)),boundZone:.04,beamLimitSpring:D,beamLimitDamp:Math.round(1200*d)}]);C.push({beamType:`|NORMAL`},{beamSpring:0,beamDamp:0},{beamDeform:`FLT_MAX`,beamStrength:`FLT_MAX`});let O=[[`id1:`,`id2:`]];for(let e of i.beams.filter(e=>e.kind===`steer`))O.push({beamSpring:e.k,beamDamp:e.c},{beamDeform:Math.round(e.deform),beamStrength:Math.round(e.strength)},[e.a,e.b,{factor:e.factor,steeringWheelLock:450,inRate:2,outRate:2,autoCenterRate:2}]);let k=[[`id1:`,`id2:`,`id3:`],{group:`${n}_body`},{groundModel:`plastic`},{dragCoef:Math.round(a.p.cd*32)},...i.tris,{group:``}],A=Math.round(Math.min(95,Math.max(22,29+(i.mass-1400)/70))),j=t=>[{hubRadius:+(e.rimSize*.0254/2*t.k-.005).toFixed(3)},{hubWidth:+(t.tw*.82).toFixed(3)}],M=e=>[{radius:+e.R.toFixed(3)},{tireWidth:+(e.tw*.96).toFixed(3)}],N=[[`name`,`hubGroup`,`group`,`node1:`,`node2:`,`nodeS`,`nodeArm:`,`wheelDir`],{selfCollision:!1},{collision:!0},j(h)[0],{wheelOffset:0},j(h)[1],{numRays:i.rays},{hubTreadBeamSpring:Math.round(5e5*b),hubTreadBeamDamp:6},{hubPeripheryBeamSpring:Math.round(5e5*b),hubPeripheryBeamDamp:6},{hubSideBeamSpring:Math.round(8e5*b),hubSideBeamDamp:6},{hubNodeWeight:i.hubNodeWeight},{hubNodeMaterial:`|NM_METAL`},{hubFrictionCoef:.5},{hubBeamDeform:Math.round(6e4*d),hubBeamStrength:Math.round(16e4*d)},{hasTire:!0},...M(h),{wheelSideBeamSpring:A*550,wheelSideBeamDamp:10},{wheelSideBeamSpringExpansion:281e3,wheelSideBeamDampExpansion:14},{wheelSideTransitionZone:.09,wheelSideBeamPrecompression:.98},{wheelReinfBeamSpring:15e3,wheelReinfBeamDamp:45},{wheelReinfBeamDampCutoffHz:250,wheelReinfBeamPrecompression:.98},{wheelTreadBeamSpring:5e4,wheelTreadBeamDamp:20},{wheelTreadBeamDampCutoffHz:500,wheelTreadBeamPrecompression:.98},{wheelTreadReinfBeamSpring:12e4,wheelTreadReinfBeamDamp:16},{wheelTreadReinfBeamDampCutoffHz:500,wheelTreadReinfBeamPrecompression:.98},{wheelPeripheryBeamSpring:35e3,wheelPeripheryBeamDamp:10},{wheelPeripheryBeamDampCutoffHz:500,wheelPeripheryBeamPrecompression:.98},{wheelPeripheryReinfBeamSpring:95e3,wheelPeripheryReinfBeamDamp:10},{wheelPeripheryReinfBeamDampCutoffHz:500,wheelPeripheryReinfBeamPrecompression:.98},{wheelSideBeamDeform:15e3,wheelSideBeamStrength:22e3},{wheelTreadBeamDeform:12e3,wheelTreadBeamStrength:18e3},{wheelPeripheryBeamDeform:4e4,wheelPeripheryBeamStrength:45e3},{nodeWeight:i.tireNodeWeight[0]},{nodeMaterial:`|NM_RUBBER`},{triangleCollision:!1},{pressurePSI:A},{dragCoef:5},{frictionCoef:+(c.mu*_).toFixed(3),slidingFrictionCoef:+(c.slide*_).toFixed(3),stribeckExponent:1.75,treadCoef:c.tread},{noLoadCoef:1.36,loadSensitivitySlope:+(16e-5/d).toFixed(6),fullLoadCoef:.5,softnessCoef:c.soft},{enableBrakeThermals:!1},{enableABS:e.abs},{brakeSpring:Math.round(110*En(Tn,e.brakes).k)}];for(let e of di){let t=i.corners[e],r=e[0]===`F`;e===`RR`&&v&&N.push(...j(g),...M(g),{nodeWeight:i.tireNodeWeight[1]}),N.push([e,`${n}_wheel_${e}`,`${n}_tire_${e}`,t.outer,t.inner,9999,t.arm,e[1]===`R`?1:-1,{brakeTorque:r?l.f:l.r,parkingTorque:r?0:Math.round(l.r*1.3)}])}let ee=[[`mesh`,`[group]:`,`nonFlexMaterials`]];for(let{name:e,part:t}of r){let[r,i]=t.split(`_`);ee.push([e,[r===`body`?`${n}_body`:r===`tire`?`${n}_tire_${i}`:r===`rim`?`${n}_wheel_${i}`:`${n}_hub_${i}`]])}let P=[[`type`,`name`,`inputName`,`inputIndex`]],te=i.engine.slice(0,3),F=e=>({diffType:`lsd`,lsdPreload:60,lsdLockCoef:.18,lsdRevLockCoef:.05,gearRatio:1,friction:4,...e}),I=(e,t,n,r)=>{P.push([`differential`,`differential_${e}`,t,n,F({gearRatio:r,lsdLockCoef:e===`F`?.1:.2,uiName:e===`F`?`Front Differential`:`Rear Differential`})]),P.push([`shaft`,`wheelaxle${e}L`,`differential_${e}`,1,{connectedWheel:`${e}L`,friction:1,uiName:`${e===`F`?`Front`:`Rear`} Left Axle`}],[`shaft`,`wheelaxle${e}R`,`differential_${e}`,2,{connectedWheel:`${e}R`,friction:1,uiName:`${e===`F`?`Front`:`Rear`} Right Axle`}])},ne={},L=u&&e.drive===`awd`;if(u){let t=e.drive===`fwd`?[`F`]:e.drive===`rwd`?[`R`]:[`F`,`R`];for(let e of t){let t=e===`F`?`frontMotor`:`rearMotor`;P.push([`electricMotor`,t,`dummy`,0,{uiName:e===`F`?`Front Motor`:`Rear Motor`}]),I(e,t,1,e===`F`?y:f),ne[t]={torque:[[`rpm`,`torque`],...nr(o,p*(L?.5:1)),[o.redline+800,0]],maxRPM:o.redline,inertia:o.inertia,friction:2,dynamicFriction:4e-4,electricalEfficiency:.94,"torqueReactionNodes:":te,energyStorage:`mainBattery`}}ne.vehicleController={shiftLogicName:`electricMotor`,motorNames:t.map(e=>e===`F`?`frontMotor`:`rearMotor`),automaticModes:`PRND`,defaultAutomaticMode:`N`,defaultRegen:.15,brakeRegenCoef:.3,topSpeedLimitReverse:15},ne.energyStorage=[[`type`,`name`],[`electricBattery`,`mainBattery`]],ne.mainBattery={energyType:`electricEnergy`,batteryCapacity:75,startingCapacity:75}}else{P.push([`combustionEngine`,`mainEngine`,`dummy`,0]),s.type===`auto`?P.push([`torqueConverter`,`torqueConverter`,`mainEngine`,1],[`automaticGearbox`,`gearbox`,`torqueConverter`,1]):P.push([`frictionClutch`,`clutch`,`mainEngine`,1],[s.type===`seq`?`sequentialGearbox`:`manualGearbox`,`gearbox`,`clutch`,1]),e.drive===`fwd`&&I(`F`,`gearbox`,1,f),e.drive===`rwd`&&(P.push([`shaft`,`driveshaft`,`gearbox`,1,{friction:1,uiName:`Driveshaft`}]),I(`R`,`driveshaft`,1,f)),e.drive===`awd`&&(P.push([`differential`,`transfercase`,`gearbox`,1,F({diffTorqueSplit:.55,uiName:`Center Differential`})]),P.push([`shaft`,`driveshaft`,`transfercase`,1,{friction:1,uiName:`Rear Driveshaft`}],[`shaft`,`driveshaft_F`,`transfercase`,2,{friction:1,uiName:`Front Driveshaft`}]),I(`R`,`driveshaft`,1,f),I(`F`,`driveshaft_F`,1,y));let t=o.torque*p,n=o.redline;if(ne.mainEngine={torque:[[`rpm`,`torque`],...nr(o,p),[n+1e3,+(t*.3).toFixed(1)]],idleRPM:o.idle,maxRPM:n,revLimiterRPMDrop:150,inertia:o.inertia,friction:Math.round(8+o.litres*3.2),dynamicFriction:+(.016+o.litres*.0026).toFixed(4),engineBrakeTorque:Math.round(18+o.litres*11),burnEfficiency:o.kind===`diesel`?.42:.34,energyStorage:`mainTank`,requiredEnergyType:o.kind===`diesel`?`diesel`:`gasoline`,"torqueReactionNodes:":te,thermalsEnabled:!1,...o.sound?{soundConfig:`soundConfig`,soundConfigExhaust:`soundConfigExhaust`}:{}},o.sound){let e={onLoadGain:1,offLoadGain:.6,maxLoadMix:.8,minLoadMix:0,fundamentalFrequencyCylinderCount:o.cyl};ne.soundConfig={sampleName:o.sound[0],intakeMuffling:.7,mainGain:-6,...e},ne.soundConfigExhaust={sampleName:o.sound[1],mainGain:1,...e}}ne.energyStorage=[[`type`,`name`],[`fuelTank`,`mainTank`]],ne.mainTank={energyType:o.kind===`diesel`?`diesel`:`gasoline`,fuel:{"[engineGroup]:":[`fuel`]},fuelCapacity:55,startingFuelCapacity:50},ne.gearbox={gearRatios:[+(-s.ratios[0]*.95).toFixed(2),0,...s.ratios],friction:3,"gearboxNode:":[`e2l`],...s.type===`auto`?{parkLockTorque:Math.round(2200*d)}:{}},s.type===`auto`?ne.torqueConverter={converterDiameter:+Math.min(.75,.2+t*14e-5).toFixed(3),converterStiffness:12,couplingAVRatio:.9,stallTorqueRatio:1.9,lockupClutchTorque:Math.round(t*1.5+150),additionalEngineInertia:.08}:ne.clutch={clutchTorque:Math.round(t*1.8+80)},ne.vehicleController={calculateOptimalLoadShiftPoints:!0,lowShiftDownRPM:Math.round(n*.2),lowShiftUpRPM:Math.round(n*.36),highShiftDownRPM:Math.round(n*.5),highShiftUpRPM:Math.round(n*.94),...s.type===`auto`?{automaticModes:`PRNDS`,transmissionGearChangeDelay:.6}:{clutchLaunchStartRPM:Math.round(n*.2),clutchLaunchTargetRPM:Math.round(n*.38),transmissionShiftDelay:s.shift}}}let R=(e,t,r)=>({simpleFunction:r,off:`${n}_${e}`,on:`${n}_${t}`}),z=i.cameraNodes,re=a.place([0,a.cab.fb-.1,a.zt(a.cab.fb)+.2]),ie=Math.max(4.2,m.on?Tr(t):a.L);return{[n]:{information:{authors:`Owen's Car Designer`,name:e.name},slotType:`main`,refNodes:[[`ref:`,`back:`,`left:`,`up:`],i.ref],cameraExternal:{distance:+(ie*1.15).toFixed(2),distanceMin:+(ie*.6).toFixed(2),offset:{x:0,y:0,z:.4},fov:65},cameraChase:{distance:+(ie*1.15).toFixed(2),distanceMin:+(ie*.6).toFixed(2),defaultRotation:{x:0,y:-12,z:0},offset:{x:0,y:0,z:.6},fov:65},camerasInternal:[[`type`,`x`,`y`,`z`,`fov`,`id1:`,`id2:`,`id3:`,`id4:`,`id5:`,`id6:`],{nodeWeight:1.24},{selfCollision:!1},{collision:!1},{beamSpring:46e3,beamDamp:300},{beamDeform:5001e3,beamStrength:`FLT_MAX`},[`driver`,...i.driver,65,...z],[`hood`,+re[0].toFixed(3),+re[1].toFixed(3),+re[2].toFixed(3),65,...z]],controller:[[`fileName`],[`vehicleController`,{}]],powertrain:P,...ne,glowMap:{[`${n}_headlight`]:R(`headlight`,`headlight_on`,{lowhighbeam:1}),[`${n}_taillight`]:R(`taillight`,`taillight_on`,{lowhighbeam:.4,brake:1})},flexbodies:ee,nodes:x,beams:C,hydros:O,triangles:k,pressureWheels:N}}}(e,i,n,s)),[`${r}/${n}.dae`]:se(function(e,t){let n=[...new Set(t.map(e=>e.mesh.mat))].map(t=>`${e}_${t}`),r=t.map(({name:t,mesh:n})=>{let r=n.position.length/3,i=(e,n,r,i)=>`<source id="${t}-${e}"><float_array id="${t}-${e}-array" count="${r*i.length}">${n}</float_array><technique_common><accessor source="#${t}-${e}-array" count="${r}" stride="${i.length}">${i.map(e=>`<param name="${e}" type="float"/>`).join(``)}</accessor></technique_common></source>`;return`<geometry id="${t}-mesh" name="${t}"><mesh>${i(`positions`,ii(n.position,4),r,[`X`,`Y`,`Z`])}${i(`normals`,ii(n.normal,3),r,[`X`,`Y`,`Z`])}${i(`map0`,ii(n.uv,4),r,[`S`,`T`])}<vertices id="${t}-vertices"><input semantic="POSITION" source="#${t}-positions"/></vertices><triangles material="${e}_${n.mat}-material" count="${n.index.length/3}"><input semantic="VERTEX" source="#${t}-vertices" offset="0"/><input semantic="NORMAL" source="#${t}-normals" offset="0"/><input semantic="TEXCOORD" source="#${t}-map0" offset="0" set="0"/><p>${n.index.join(` `)}</p></triangles></mesh></geometry>`}).join(`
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
`}(n,s)),[`${r}/main.materials.json`]:c(function(e,t){let n={},r=`/vehicles/${t}/${t}`,i=(e,r,i={})=>{let a=`${t}_${e}`;n[a]={name:a,mapTo:a,class:`Material`,Stages:[r,{},{},{}],activeLayers:1,dynamicCubemap:!0,translucentBlendOp:`None`,version:1.5,...i}};[`paint`,`roof`,`accent`].forEach((e,t)=>i(e,{baseColorFactor:[1,1,1,1],metallicFactor:1,roughnessFactor:1,clearCoatFactor:1,clearCoatRoughnessFactor:1,instanceDiffuse:!0,colorPaletteMap:`${r}_palette${t+1}.color.png`,colorPaletteMapUseUV:0}));let a=Se(e);if(a.skin!==`none`){let t=En(mn,e.paint.finish);i(`paint`,{baseColorFactor:[1,1,1,1],baseColorMap:`${r}_skin.color.png`,metallicFactor:t.metallic*.5,roughnessFactor:t.roughness,clearCoatFactor:t.clearcoat,clearCoatRoughnessFactor:t.ccRough})}let o=(e,t,n,r,a={})=>i(e,{baseColorFactor:[...oi(t),1],metallicFactor:n,roughnessFactor:r,...a}),s={chrome:[`#e8eaec`,1,.08],black:[`#101113`,.3,.35],body:[e.paint.color,.3,.3],gold:[`#d6a23c`,1,.2],carbon:[`#1b1d20`,.5,.28]};if(o(`trim`,...s[e.trimFinish]??s.black),o(`black`,`#131416`,0,.55),o(`under`,`#0b0b0c`,0,.95),o(`interior`,`#1d1e21`,0,.85),o(`seat`,`#2a2b2f`,0,.75),o(`tire`,`#17181a`,0,.9),o(`rim`,e.rimColor,.75,.3),o(`disc`,`#9a9da1`,1,.35),o(`caliper`,e.caliper,0,.35,{clearCoatFactor:1}),o(`exhaust`,`#d6d8da`,1,.15),o(`plate`,`#e9ebe6`,0,.5),o(`signal`,`#e98a1c`,0,.25),o(`beacon`,`#1446ff`,0,.2,{emissiveFactor:[.05,.15,1],emissiveIntensityNits:1500}),o(`headlight`,`#e9eef2`,.5,.12),o(`taillight`,`#b00d14`,0,.16),o(`headlight_on`,`#ffffff`,0,.2,{emissiveFactor:[1,.98,.94],emissiveIntensityNits:15e3}),o(`taillight_on`,`#ff1420`,0,.2,{emissiveFactor:[1,.02,.03],emissiveIntensityNits:4e3}),a.on)for(let[e,[t,n,r,i]]of Object.entries(it))o(e,t,n,r,i?{emissiveFactor:oi(t),emissiveIntensityNits:i}:{});return i(`glass`,{baseColorFactor:[.01,.015,.017,1],metallicFactor:.1,roughnessFactor:0,opacityMap:`${r}_glass_o.data.png`},{translucent:!0,translucentBlendOp:`PreMulAlpha`,translucentRecvShadows:!0,castShadows:!1,doubleSided:!0}),n}(e,n)),[`${r}/${n}_palette1.color.png`]:ti(255,0,0),[`${r}/${n}_palette2.color.png`]:ti(0,255,0),[`${r}/${n}_palette3.color.png`]:ti(0,0,255),[`${r}/${n}_glass_o.data.png`]:ti(si(e),si(e),si(e)),[`${r}/base.pc`]:c({format:2,model:n,mainPartName:n,parts:{},vars:{},paints:l}),[`${r}/info.json`]:c({Name:e.name,Brand:`Owen's Car Designer`,Author:`Owen's Car Designer`,Type:`Car`,"Body Style":o.name,Description:`${o.name} built in Owen's Car Designer`,default_pc:`base`,defaultPaintName1:`Body`,defaultPaintName2:`Roof`,defaultPaintName3:`Accent`,paints:f}),[`${r}/info_base.json`]:c({Configuration:En(ln,e.engine).name,"Config Type":`Factory`,Drivetrain:u,Transmission:d.type===`auto`||d.type===`ev`?`Automatic`:d.type===`seq`?`Sequential`:`Manual`,Power:a.hp,Torque:a.nm,Weight:a.mass,"Top Speed":+(a.top*.44704).toFixed(1),...Number.isFinite(a.zero60)?{"0-60 mph":+a.zero60.toFixed(1)}:{},Value:15e3+a.hp*90,defaultPaintName1:`Body`,defaultPaintName2:`Roof`,defaultPaintName3:`Accent`})},m=Se(e);if(m.skin!==`none`&&(p[`${r}/${n}_skin.color.png`]=ni(m.skin)),m.boost){let e=(e,t)=>`if thrusters and thrusters.applyAccel then thrusters.applyAccel(${e}, ${t}) end`;p[`${r}/input_actions_crazy.json`]=c({crazyBoost:{order:1,onDown:e(`vec3(obj:getDirectionVector()) * 35`,.5),title:`Rocket boost`,desc:`Shoves the car forward`},crazyJump:{order:2,onDown:e(`vec3(0, 0, 50)`,.18),title:`Jump`,desc:`Pops the car into the air`}}),p[`${r}/inputmaps/keyboard_crazy.json`]=c({name:`Keyboard`,version:1,devicetype:`keyboard`,vidpid:`6F1D2B61`,guid:`{6F1D2B61-D5A0-11CF-BFC7-444553540000}`,bindings:[{control:`y`,action:`crazyBoost`},{control:`u`,action:`crazyJump`}]})}return t&&(p[`${r}/default.jpg`]=t,p[`${r}/base.jpg`]=t),{slug:n,files:p}}(e,t);return{filename:`${n}.zip`,data:function(e,t){t||={};var n=Object.create(null),r=[];ie(e,``,n,t);var i=0,a=0;for(var s in n){var c=n[s],l=c[0],u=c[1],d=u.level==0?0:8,f=se(s),p=f.length,m=u.comment,h=m&&se(m),g=h?h.length:0,_=ce(u.extra);p>65535&&C(11),g>65535&&C(15);var v=d?re(l,u):l,y=v.length,b=te();b.p(l),r.push(ne(u,{size:l.length,crc:b.d(),c:v,f,m:h,u:p!=s.length||h&&m.length!=g,o:i,compression:d}));var x=30+p+_+le(l.length,y,-1)+y;a+=x+46+p+_+le(l.length,y,i)+g,i+=x}for(var S=new o(a+de(r.length,i)),w=i,T=a-i,E=0;E<r.length;++E){var f=r[E];S.set(f.c,ue(S,f.o,f,f.f,f.u,f.c.length,-1)),i=ue(S,i,f,f.f,f.u,f.c.length,f.o,f.m)}return fe(S,i,0,r.length,T,w),S}(r,{level:6})}}var mi={length:[.85,1.2],width:[.9,1.15],height:[.85,1.2],wheelbase:[.9,1.15],tint:[0,1],rimSize:[14,24],tireSize:[.85,1.35],tireWidth:[.8,1.35],tune:[.5,3],finalDrive:[2.4,7],ride:[-.08,.3],stiffness:[.5,2.2],weight:[.7,1.4]};function hi(e){let t=e.looks;return{v:1,name:e.name,body:e.id,variant:`standard`,length:1,width:1,height:1,wheelbase:1,paint:{color:`#c8102e`,finish:`gloss`},roof:{color:`#0c0d0e`,finish:`gloss`},accent:{color:`#f2f3f2`,finish:`gloss`},twoTone:!1,stripes:t.stripes??`none`,trimFinish:t.trimFinish??`black`,grille:t.grille??`wide`,lights:t.lights??`angular`,tail:t.tail??`slim`,spoiler:t.spoiler??`none`,hood:t.hood??`plain`,exhaust:`dual`,topper:`none`,skirts:!!t.skirts,flares:!!t.flares,rack:!!t.rack,bullbar:!!t.bullbar,lightbar:!!t.lightbar,spare:!!t.spare,tint:.45,rim:t.rim??`five`,rimColor:`#b4b8bc`,rimSize:e.rim,tireSize:1,tireWidth:1,tire:t.tire??`street`,caliper:`#c8102e`,engine:e.engine,tune:1,drive:e.drive,gearbox:e.gearbox,finalDrive:+Math.min(6.6,Math.max(3.6,3.6*(e.R/.35)*(e.mass>2800?1.25:1))).toFixed(2),ride:0,stiffness:1,brakes:`std`,abs:!0,weight:1,crazy:V()}}function gi(e){let t=En(ln,e.engine).kind===`electric`;return t&&e.gearbox!==`ev`?{...e,gearbox:`ev`}:!t&&e.gearbox===`ev`?{...e,gearbox:`auto8`}:e}var _i=e=>typeof e==`string`&&/^#[0-9a-f]{6}$/i.test(e);function vi(e){let t=e&&typeof e==`object`?e:{},n=hi(en(String(t.body))),r=n;for(let[e,[n,i]]of Object.entries(mi)){let a=Number(t[e]);t[e]!=null&&Number.isFinite(a)&&(r[e]=Math.min(i,Math.max(n,a)))}let i=(e,n)=>{n.some(n=>n.id===t[e])&&(r[e]=t[e])};i(`stripes`,_n),i(`trimFinish`,gn),i(`grille`,vn),i(`lights`,yn),i(`tail`,bn),i(`spoiler`,xn),i(`hood`,Cn),i(`exhaust`,wn),i(`topper`,Sn),i(`rim`,pn),i(`tire`,fn),i(`engine`,ln),i(`drive`,dn),i(`gearbox`,un),i(`brakes`,Tn);for(let e of[`twoTone`,`skirts`,`flares`,`rack`,`bullbar`,`lightbar`,`spare`,`abs`])typeof t[e]==`boolean`&&(r[e]=t[e]);for(let e of[`rimColor`,`caliper`])_i(t[e])&&(r[e]=t[e]);for(let e of[`paint`,`roof`,`accent`]){let n=t[e];n&&_i(n.color)&&mn.some(e=>e.id===n.finish)&&(r[e]={color:n.color,finish:n.finish})}return typeof t.variant==`string`&&/^[a-z0-9]{1,16}$/.test(t.variant)&&(r.variant=t.variant),typeof t.name==`string`&&t.name.trim()&&(r.name=t.name.trim().slice(0,32)),n.crazy=function(e){let t=e&&typeof e==`object`?e:{},n=V(),r=n;for(let e of[`on`,`bouncy`,`boost`])typeof t[e]==`boolean`&&(r[e]=t[e]);for(let[e,[n,i]]of Object.entries(pe)){let a=Number(t[e]);t[e]!=null&&Number.isFinite(a)&&(r[e]=Math.min(i,Math.max(n,a)))}for(let[e,n]of Object.entries({bend:me,wheel:he,skin:ge,made:ve,grip:B,steer:ye,heft:be}))n.some(n=>n.id===t[e])&&(r[e]=t[e]);return Array.isArray(t.stuff)&&(n.stuff=_e.map(e=>e.id).filter(e=>t.stuff.includes(e))),n}(t.crazy),gi(n)}var yi=[`Turbo`,`Midnight`,`Thunder`,`Rocket`,`Shadow`,`Blaze`,`Nitro`,`Cosmic`,`Savage`,`Electric`,`Golden`,`Ghost`],bi=[`Falcon`,`Viking`,`Comet`,`Panther`,`Bandit`,`Hornet`,`Mammoth`,`Cobalt`,`Wolf`,`Raptor`,`Bolt`,`Badger`];function xi(e=Math.random){let t=t=>t[Math.floor(e()*t.length)],n=(t,n)=>t+e()*(n-t),r=hi(t(Tt)),i=()=>t(hn)[1];r.name=`${t(yi)} ${t(bi)}`,r.paint={color:i(),finish:t([`gloss`,`gloss`,`metallic`,`metallic`,`satin`,`matte`,`chrome`])},r.roof={color:t([`#0c0d0e`,`#f2f3f2`,i()]),finish:`gloss`};do r.accent={color:i(),finish:`gloss`};while(r.accent.color===r.paint.color);return r.twoTone=e()<.35,r.stripes=e()<.45?t(_n).id:`none`,r.length=n(.94,1.08),r.width=n(.97,1.07),r.height=n(.93,1.07),r.trimFinish=t(gn).id,r.grille=t(vn).id,r.lights=t(yn).id,r.tail=t(bn).id,r.spoiler=t(xn).id,r.hood=t(Cn).id,r.exhaust=t(wn).id,r.rim=t(pn).id,r.rimColor=t([`#b4b8bc`,`#0c0d0e`,`#4a4f55`,`#b8862f`,`#f2f3f2`,i()]),r.caliper=i(),r.tireSize=n(.97,1.1),r.tint=e(),r.engine=t(ln).id,r.gearbox=t(un.slice(0,4)).id,r.drive=t([`fwd`,`rwd`,`awd`]),r.tune=n(.9,1.7),r.stiffness=n(.8,1.6),r.ride=n(-.04,.06),gi(r)}var Si=(e,t=Math.random)=>({...e,name:we(t),crazy:H(t)}),Ci=e=>{let t=new TextEncoder().encode(JSON.stringify(e));return btoa(String.fromCharCode(...t)).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)},wi=e=>{try{let t=atob(e.replace(/-/g,`+`).replace(/_/g,`/`));return vi(JSON.parse(new TextDecoder().decode(Uint8Array.from(t,e=>e.charCodeAt(0)))))}catch{return null}},Ti={i3:`i4`,i4:`i4t`,i4t:`i6t`,flat6:`v8tt`,rotary:`i6t`,i6t:`v8tt`,v6:`v8tt`,v8:`v8sc`,v8tt:`v8sc`,v8race:`drag`,v10:`v12`,v12:`w16`,i4d:`i6d`,i6d:`d67`,d67:`v8sc`,v8sc:`drag`,w16:`drag`,drag:`drag`,ev1:`ev2`,ev2:`ev3`},Ei={i4:`i3`,i4t:`i4`,i6t:`i4t`,v6:`i4t`,v8:`v6`,v8tt:`i6t`,v8sc:`v8`,v10:`v8`,v12:`v8tt`,w16:`v12`,drag:`v8`,i6d:`i4d`,d67:`i6d`,flat6:`i4`,v8race:`v8`,ev1:`i3`},ea=e=>({color:e,finish:`gloss`}),ta=e=>({color:e,finish:`metallic`}),na=e=>({color:e,finish:`matte`}),ra=(e,t)=>Math.max(14,Math.min(24,e.rim+t)),ia=e=>t=>`${e} ${t}`,aa=e=>t=>`${t} ${e}`,oa=e=>Ti[e.engine]??e.engine,sa=e=>e.engine===`d67`?`auto8`:`seq7`,ca=[{id:`standard`,label:`Standard`,name:e=>e,make:()=>({})},{id:`base`,label:`Budget`,name:ia(`Budget`),make:e=>({engine:Ei[e.engine]??e.engine,rim:`steel`,rimSize:ra(e,-2),trimFinish:`black`,spoiler:`none`,skirts:!1,rack:!1,tint:.15,stripes:`none`,exhaust:`single`,tire:`street`})},{id:`sport`,label:`Sport`,name:aa(`Sport`),make:e=>({engine:oa(e),tire:`sport`,ride:-.02,stiffness:1.35,brakes:`sport`,skirts:!0,trimFinish:`black`,rim:`split5`,rimSize:ra(e,1),exhaust:`quad`,spoiler:e.bed||e.box?`none`:`duck`,caliper:`#f7c600`})},{id:`track`,label:`Track`,name:aa(`Track Pack`),make:e=>({engine:oa(e),tune:1.2,gearbox:sa(e),tire:`slick`,ride:-.04,stiffness:1.8,brakes:`race`,weight:.85,spoiler:`wing`,hood:`vents`,skirts:!0,trimFinish:`carbon`,rim:`ten`,rimColor:`#b8862f`,rack:!1})},{id:`luxury`,label:`Luxury`,name:ia(`Executive`),make:e=>({paint:ta(`#111c3d`),trimFinish:`chrome`,rim:`multi`,rimSize:ra(e,1),tint:.75,stiffness:.75,gearbox:`auto8`,grille:`full`,stripes:`none`,spoiler:`none`,caliper:`#4a4f55`,weight:1.08})},{id:`electric`,label:`Electric`,name:ia(`Electric`),make:e=>({engine:e.mass>1900||e.group===`Sports`?`ev2`:`ev1`,tune:e.mass>3e3?1.6:1.1,grille:`none`,tail:`bar`,lights:`slim`,rim:`aero`,accent:ea(`#4fb0e8`),hood:`plain`})},{id:`plaid`,label:`Triple motor`,name:ia(`Lightning`),make:()=>({engine:`ev3`,drive:`awd`,grille:`none`,tail:`bar`,rim:`turbine`,tire:`sport`,brakes:`race`,paint:ta(`#5b2a9d`),stiffness:1.4})},{id:`wide`,label:`Widebody`,name:ia(`Widebody`),make:e=>({width:1.07,tireWidth:1.28,flares:!0,rim:`dish`,rimSize:ra(e,1),ride:-.05,spoiler:`wing`,skirts:!0,tune:1.3,stiffness:1.5,tire:`sport`})},{id:`drift`,label:`Drift`,name:ia(`Drift`),make:e=>({drive:`rwd`,engine:[`i3`,`i4`,`ev1`].includes(e.engine)?`i4t`:oa(e),tune:1.4,gearbox:`man6`,tire:`drift`,rim:`dish`,rimColor:`#f2f3f2`,ride:-.045,stiffness:1.6,spoiler:`wing`,hood:`vents`,finalDrive:4.2,stripes:`rocker`,accent:ea(`#ec3a8b`),skirts:!0})},{id:`drag`,label:`Drag`,name:ia(`Drag`),make:()=>({engine:`drag`,drive:`rwd`,gearbox:`auto8`,tire:`slick`,tireWidth:1.3,hood:`scoop`,rim:`dish`,stripes:`single`,finalDrive:3.6,weight:.85,spoiler:`wing`,exhaust:`quad`})},{id:`rally`,label:`Rally`,name:ia(`Rally`),make:e=>({engine:e.mass>1700?e.engine:`i4t`,tune:1.3,drive:`awd`,gearbox:sa(e),tire:`allterrain`,tireSize:1.05,ride:.05,lightbar:!e.cab.open,flares:!0,rim:`six`,rimColor:`#f2f3f2`,paint:ea(`#1146d6`),accent:ea(`#f7c600`),stripes:`side`,brakes:`sport`,abs:!1})},{id:`trail`,label:`Trail`,name:aa(`Trail`),make:()=>({drive:`awd`,tire:`allterrain`,tireSize:1.1,ride:.07,flares:!0,rack:!0,bullbar:!0,trimFinish:`black`,rim:`beadlock`,rimColor:`#4a4f55`,finalDrive:4.2,skirts:!1,spoiler:`none`})},{id:`lifted`,label:`Lifted`,name:ia(`Lifted`),make:()=>({drive:`awd`,tire:`mud`,tireSize:1.25,ride:.2,flares:!0,bullbar:!0,lightbar:!0,rim:`beadlock`,rimColor:`#0c0d0e`,finalDrive:4.8,stiffness:.9,skirts:!1})},{id:`safari`,label:`Safari`,name:ia(`Safari`),make:()=>({drive:`awd`,paint:na(`#a08a5f`),twoTone:!0,roof:ea(`#f2f3f2`),tire:`allterrain`,tireSize:1.08,ride:.09,rack:!0,bullbar:!0,lightbar:!0,spare:!0,flares:!0,rim:`steel`,rimColor:`#f2f3f2`,skirts:!1})},{id:`lowrider`,label:`Lowrider`,name:aa(`Lowrider`),make:()=>({paint:ta(`#5b2a9d`),twoTone:!0,roof:ta(`#b4b8bc`),trimFinish:`gold`,rim:`multi`,rimColor:`#d6a23c`,rimSize:14,ride:-.08,stiffness:.5,tint:.3,spoiler:`none`,tireWidth:.85})},{id:`police`,label:`Police`,name:ia(`Police`),livery:!0,make:()=>({topper:`police`,paint:ea(`#0c0d0e`),accent:ea(`#f2f3f2`),stripes:`doors`,tune:1.25,brakes:`sport`,bullbar:!0,rim:`steel`,rimColor:`#4a4f55`,trimFinish:`black`,twoTone:!1,spoiler:`none`,rack:!1,lightbar:!1})},{id:`sheriff`,label:`Sheriff`,name:ia(`Sheriff`),livery:!0,make:()=>({topper:`police`,paint:ea(`#f2f3f2`),accent:ea(`#8a5a33`),stripes:`side`,tune:1.15,bullbar:!0,rim:`steel`,rimColor:`#b8862f`,trimFinish:`black`,twoTone:!1,rack:!1,lightbar:!1})},{id:`fire`,label:`Fire chief`,name:ia(`Fire`),livery:!0,make:()=>({topper:`rescue`,paint:ea(`#c8102e`),accent:ea(`#f7c600`),stripes:`side`,trimFinish:`chrome`,twoTone:!0,roof:ea(`#f2f3f2`),rack:!1,lightbar:!1})},{id:`rescue`,label:`Ambulance`,name:()=>`Ambulance`,livery:!0,make:()=>({topper:`rescue`,paint:ea(`#f2f3f2`),accent:ea(`#1146d6`),stripes:`side`,tune:1.3,twoTone:!1,stiffness:.85,rack:!1,lightbar:!1})},{id:`taxi`,label:`Taxi`,name:aa(`Taxi`),livery:!0,make:()=>({topper:`taxi`,paint:ea(`#f7c600`),accent:ea(`#0c0d0e`),stripes:`checker`,rim:`steel`,twoTone:!1,spoiler:`none`,rack:!1,lightbar:!1,tint:.1})},{id:`delivery`,label:`Delivery`,name:ia(`Delivery`),livery:!0,make:()=>({paint:ea(`#6b4423`),accent:ea(`#f7c600`),stripes:`side`,rim:`steel`,rimColor:`#4a4f55`,trimFinish:`black`})},{id:`service`,label:`Service`,name:ia(`Service`),livery:!0,make:()=>({paint:ea(`#f05a14`),accent:ea(`#f2f3f2`),stripes:`checker`,topper:`rescue`,rack:!1,lightbar:!1,rim:`steel`})},{id:`school`,label:`School`,name:e=>e===`City bus`?`School bus`:`School ${e}`,livery:!0,make:()=>({paint:ea(`#f2a900`),accent:ea(`#0c0d0e`),stripes:`side`,rim:`steel`,rimColor:`#0c0d0e`,trimFinish:`black`})},{id:`party`,label:`Party`,name:ia(`Party`),make:()=>({paint:ta(`#ec3a8b`),accent:ta(`#5b2a9d`),stripes:`side`,rim:`dish`,rimColor:`#d6a23c`,trimFinish:`chrome`,tint:.9,tune:1.5})},{id:`surf`,label:`Surf`,name:ia(`Surf`),make:()=>({paint:ea(`#0a8f8c`),twoTone:!0,roof:ea(`#f2f3f2`),topper:`board`,rack:!0,trimFinish:`chrome`,rim:`steel`,rimColor:`#f2f3f2`,lightbar:!1,spoiler:`none`})},{id:`vintage`,label:`Concours`,name:ia(`Concours`),make:()=>({paint:ea(`#0f4a32`),trimFinish:`chrome`,rim:`multi`,rimColor:`#e8eaec`,twoTone:!0,roof:ea(`#e9e2cf`),stripes:`none`,spoiler:`none`,tint:.1})},{id:`restomod`,label:`Restomod`,name:aa(`Restomod`),make:e=>({engine:oa(e),paint:ta(`#4a4f55`),rim:`split5`,rimSize:ra(e,3),tire:`sport`,tireWidth:1.15,ride:-.04,stiffness:1.4,brakes:`race`,gearbox:`man6`,trimFinish:`black`})},{id:`rat`,label:`Rat rod`,name:ia(`Rusty`),make:e=>({paint:na(`#6e4128`),accent:na(`#0c0d0e`),rim:`steel`,rimColor:`#7c1f14`,trimFinish:`black`,ride:-.06,engine:oa(e),exhaust:`quad`,tint:.1})},{id:`stealth`,label:`Stealth`,name:ia(`Stealth`),make:e=>({paint:na(`#15171a`),accent:na(`#0c0d0e`),rimColor:`#0c0d0e`,trimFinish:`black`,tint:1,twoTone:!1,engine:oa(e),caliper:`#c8102e`})},{id:`sleeper`,label:`Sleeper`,name:aa(`Sleeper`),make:()=>({paint:ea(`#a89f8c`),engine:`v8sc`,tune:1.5,drive:`awd`,rim:`steel`,spoiler:`none`,stripes:`none`,skirts:!1,hood:`plain`,exhaust:`single`,brakes:`sport`,tire:`sport`,tint:.1})},{id:`chrome`,label:`Show car`,name:aa(`Show Car`),make:e=>({paint:{color:`#4fb0e8`,finish:`chrome`},trimFinish:`gold`,rim:`turbine`,rimSize:ra(e,2),rimColor:`#d6a23c`,ride:-.05,tint:.8})},{id:`racer`,label:`Race livery`,name:aa(`Racer`),make:()=>({paint:ea(`#4fb0e8`),accent:ea(`#f05a14`),stripes:`dual`,tune:1.2,tire:`slick`,rimColor:`#0c0d0e`})},{id:`checkers`,label:`Checkers`,name:ia(`Checkered`),make:()=>({paint:ea(`#c8102e`),accent:ea(`#f2f3f2`),stripes:`checker`,twoTone:!0,roof:ea(`#f2f3f2`),rimColor:`#f2f3f2`})},{id:`army`,label:`Army`,name:ia(`Army`),make:()=>({paint:na(`#4b5135`),accent:na(`#2c3020`),trimFinish:`black`,rim:`steel`,rimColor:`#4b5135`,tire:`mud`,bullbar:!0,drive:`awd`,ride:.06,flares:!0})},{id:`tow`,label:`Tow rig`,name:aa(`Tow Rig`),make:()=>({engine:`d67`,topper:`rescue`,paint:ea(`#f05a14`),accent:ea(`#0c0d0e`),stripes:`doors`,bullbar:!0,lightbar:!1,tire:`allterrain`,finalDrive:4.4})},{id:`baja`,label:`Baja`,name:ia(`Baja`),make:e=>({engine:oa(e),tire:`mud`,tireSize:1.14,ride:.13,stiffness:.8,flares:!0,lightbar:!e.cab.open,bullbar:!0,stripes:`side`,paint:ea(`#f2f3f2`),accent:ea(`#c8102e`),rim:`beadlock`,drive:`awd`})},{id:`flame`,label:`Hot hood`,name:ia(`Blazing`),make:e=>({paint:ea(`#0c0d0e`),accent:ea(`#f05a14`),stripes:`hood`,engine:oa(e),rimColor:`#f05a14`,trimFinish:`black`})},{id:`grave`,label:`Night crusher`,name:()=>`Night Crusher`,make:()=>({paint:ea(`#111c3d`),accent:ea(`#8fd014`),stripes:`side`,rimColor:`#8fd014`,twoTone:!0,roof:ea(`#8fd014`)})}],la={Sports:[`standard`,`base`,`sport`,`track`,`wide`,`drift`,`plaid`,`stealth`,`chrome`,`safari`,`racer`],Everyday:[`standard`,`base`,`sport`,`luxury`,`electric`,`police`,`taxi`,`rally`,`wide`,`drift`,`trail`,`sleeper`,`lowrider`],Classic:[`standard`,`vintage`,`restomod`,`lowrider`,`rat`,`drag`,`flame`,`racer`,`surf`,`electric`],Trucks:[`standard`,`base`,`sport`,`trail`,`lifted`,`baja`,`lowrider`,`tow`,`sheriff`,`fire`,`army`,`electric`],"Off-road":[`standard`,`trail`,`lifted`,`safari`,`baja`,`army`,`stealth`,`flame`,`electric`,`checkers`],Work:[`standard`,`delivery`,`service`,`electric`,`sleeper`,`lowrider`,`trail`,`chrome`],Racing:[`standard`,`racer`,`checkers`,`flame`,`stealth`,`wide`,`drift`,`plaid`]},ua={suv:[`safari`,`lifted`,`sheriff`,`fire`],expedition:[`police`,`fire`,`surf`,`luxury`],offroad:[`surf`,`sheriff`],open4x4:[`surf`],buggy:[`rat`,`racer`],monster:[`grave`],muscle:[`police`,`drift`,`track`,`stealth`],van:[`surf`,`police`,`rescue`,`taxi`,`party`],highvan:[`rescue`,`police`,`party`],minibus:[`school`,`party`,`police`],bus:[`school`,`party`,`police`],boxtruck:[`rescue`,`fire`,`army`,`party`],camper:[`safari`,`surf`,`party`],keivan:[`surf`,`taxi`],woody:[`police`],landyacht:[`police`,`taxi`,`luxury`],boxy80s:[`rally`,`drift`,`police`,`wide`],minicar:[`rally`,`checkers`],bubble:[`baja`,`rally`],hatch:[`track`,`checkers`],limo:[`party`,`stealth`],luxury:[`stealth`],wagon:[`surf`,`track`],micro:[`checkers`],convertible:[`lowrider`,`luxury`],gt:[`luxury`]},da={monster:[`trail`,`lifted`,`baja`,`base`,`lowrider`,`tow`],crawler:[`lifted`],rallycar:[`plaid`],minivan:[`drift`],limo:[`rally`,`trail`,`drift`],kart:[`safari`,`plaid`],prototype:[`drift`],dragster:[`drift`]},fa=new Map(ca.map(e=>[e.id,e]));function pa(e){let t=en(e),n=new Set(da[t.id]);return[...new Set([...la[t.group],...ua[t.id]??[]])].filter(e=>!n.has(e)).map(e=>fa.get(e))}Tt.reduce((e,t)=>e+pa(t.id).length,0);function ma(e,t){let n=en(e),r=pa(e).find(e=>e.id===t)??ca[0];return gi({...hi(n),...r.make(n),variant:r.id,name:r.name(n.name)})}var ha=new Set(Tt.flatMap(e=>ca.map(t=>t.name(e.name)))),ga=(e,t)=>ha.has(e.name)?t:e.name;function _a(e,t){let n=hi(en(t));return fa.get(e.variant)?.livery?{...n,name:ga(e,n.name),crazy:e.crazy}:{...n,crazy:e.crazy,name:ga(e,n.name),paint:e.paint,roof:e.roof,accent:e.accent,twoTone:e.twoTone,rimColor:e.rimColor,caliper:e.caliper,tint:e.tint}}function va(e=Math.random){if(e()<.5)return{...xi(e),variant:`custom`};let t=t=>t[Math.floor(e()*t.length)],n=t(Tt),r=t(pa(n.id)),i=ma(n.id,r.id);return r.make(n).paint?i:{...i,paint:{...i.paint,color:t(hn)[1]}}}var K=(e,t={},...n)=>{let r=document.createElement(e),{cls:i,...a}=t;return Object.assign(r,a),i&&(r.className=i),r.append(...n),r};function ya(e,t){return e.setAttribute(`role`,`radiogroup`),e.setAttribute(`aria-label`,t),e.addEventListener(`keydown`,t=>{let n={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[t.key];if(!n)return;let r=[...e.querySelectorAll(`button`)],i=r.indexOf(document.activeElement);if(i<0)return;t.preventDefault();let a=r[(i+n+r.length)%r.length];a.focus(),a.click()}),e}var ba=(e,t)=>(e.type=`button`,e.setAttribute(`role`,`radio`),e.setAttribute(`aria-checked`,String(t)),e),xa=(e,t)=>{e.querySelectorAll(`[aria-checked=true]`).forEach(e=>e.setAttribute(`aria-checked`,`false`)),t.setAttribute(`aria-checked`,`true`)},Sa=(e,...t)=>K(`section`,{cls:`group`},K(`div`,{cls:`head`},K(`h2`,{textContent:e})),...t);function Ca(e,t,n,r){let i=ya(K(`div`,{cls:`chips`}),e);for(let e of t){let t=ba(K(`button`,{textContent:e.name}),e.id===n);t.onclick=()=>{xa(i,t),r(e.id)},i.append(t)}return i}function wa(e,t,n){let r=ya(K(`div`,{cls:`swatches`}),e),i=hn.some(([,e])=>e===t);for(let[e,i]of hn.slice(0,15)){let a=ba(K(`button`,{title:e,ariaLabel:e}),i===t);a.style.background=i,a.onclick=()=>{xa(r,a),n(i)},r.append(a)}let a=K(`input`,{type:`color`,value:t,ariaLabel:`${e}: any color`}),o=K(`label`,{cls:`any`,title:`Any color`},a);return i&&t!==hn[15][1]||o.setAttribute(`aria-checked`,`true`),a.oninput=()=>{xa(r,o),n(a.value)},r.append(o),r}function Ta(e,[t,n],r,i,a){let o=K(`output`,{textContent:i(r)}),s=K(`input`,{type:`range`,min:String(t),max:String(n),step:String((n-t)/200),value:String(r),ariaLabel:e}),c=()=>s.style.setProperty(`--p`,`${(Number(s.value)-t)/(n-t)*100}%`);return s.oninput=()=>{let e=Number(s.value);o.textContent=i(e),s.ariaValueText=i(e),c(),a(e)},s.ariaValueText=i(r),c(),K(`label`,{cls:`slide`},e,o,s)}function Ea(e,t,n){let r=K(`button`,{cls:`switch`,type:`button`},e,K(`i`));return r.setAttribute(`role`,`switch`),r.setAttribute(`aria-checked`,String(t)),r.onclick=()=>{let e=r.getAttribute(`aria-checked`)!==`true`;r.setAttribute(`aria-checked`,String(e)),n(e)},r}var eo=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,to={body:eo(`<path d="M2.500 16v-2.500c0-1.500 1-2.300 2.700-2.600L8 7h7l3.500 4c2 .2 3 1.200 3 2.800V16h-2M9.500 16h5"/><circle cx="7" cy="16" r="2.300"/><circle cx="17" cy="16" r="2.300"/>`),paint:eo(`<path d="M12 3s6.500 6.800 6.500 11.200a6.500 6.500 0 0 1-13 0C5.500 9.800 12 3 12 3z"/><path d="M9 14.500a3 3 0 0 0 3 3"/>`),trim:eo(`<path d="M3 9h18l-1.500 7h-15z"/><path d="M7.500 9l.7 7M12 9v7M16.500 9l-.7 7"/>`),wheels:eo(`<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.800"/><path d="M12 6.200V12m0 0l5.500-1.800M12 12l3.400 4.700M12 12l-3.400 4.700M12 12L6.500 10.200"/>`),engine:eo(`<path d="M4 10v6M4 13h2.500M6.500 9.500h3L11 8h4v2.500h2.500L19 12h1.500v5H19l-1.500 2H10l-2-2H6.500zM11 8V5.500M8.800 5.500h4.700"/>`),handling:eo(`<path d="M8 3h8M8 21h8M8.500 6l7 2.300-7 2.700 7 2.700-7 2.700L15 18.500M12 3v2M12 19v2"/>`),crazy:eo(`<circle cx="12" cy="12" r="9"/><circle cx="8.800" cy="9.500" r="1.700"/><circle cx="15.200" cy="8.800" r="2.400"/><path d="M7 14.200c2.800 1.600 7.200 1.600 10 0-.3 3-2.200 4.600-5 4.600s-4.700-1.600-5-4.600z"/>`),undo:eo(`<path d="M8 5L4 9l4 4"/><path d="M4 9h10a5.500 5.500 0 0 1 0 11h-3"/>`),redo:eo(`<path d="M16 5l4 4-4 4"/><path d="M20 9H10a5.500 5.500 0 0 0 0 11h3"/>`),light:eo(`<path d="M11 6c5.500 0 9 2.500 9 6s-3.500 6-9 6c-2 0-2-12 0-12z"/><path d="M7 7.500L3 6.500M6.500 12H2.500M7 16.500l-4 1"/>`),sound:eo(`<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18.300 6.300a8 8 0 0 1 0 11.400"/>`),garage:eo(`<path d="M3 20V9l9-5 9 5v11"/><path d="M7 20v-8h10v8M7 15h10"/>`),dice:eo(`<rect x="4" y="4" width="16" height="16" rx="3.500"/><path d="M8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01" stroke-width="2.600"/>`),send:eo(`<path d="M12 3v12M7.500 10.500L12 15l4.500-4.500M4 20h16"/>`),install:eo(`<rect x="6" y="2.500" width="12" height="19" rx="2.500"/><path d="M12 7v7M9 11.500l3 3 3-3M10.500 18.200h3"/>`),x:eo(`<path d="M6 6l12 12M18 6L6 18"/>`)},no=()=>matchMedia(`(display-mode: standalone)`).matches||navigator.standalone===!0,ro=/iPhone|iPad/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,io=null,ao=null,oo=null,so=!1,co=!1,lo=0,uo=`https://github.com/brianfietsam/OwensCarDesigner/releases/latest/download/Owens-Car-Designer-Setup.exe`,fo=/Windows NT/.test(navigator.userAgent),po=()=>!io||window.desktop?null:fo?`windows`:no()?null:ao?`prompt`:ro?`share`:null;async function mo(){let e=ao;ao=null,await e?.prompt(),io?.changed()}var ho=()=>!!oo||!!window.desktop;function go(){io?.save(),window.desktop?window.desktop.installUpdate():location.reload()}async function _o(){if(window.desktop)return window.desktop.checkForUpdate();if(so)return`ready`;try{await oo.update();let e=oo.installing;return e?await new Promise(t=>{e.addEventListener(`statechange`,()=>{e.state===`activated`?t(`ready`):e.state===`redundant`&&t(`offline`)})}):so?`ready`:`current`}catch{return`offline`}}function vo(e){let t=dr(hi(e)),n=Math.min(20,112/t.L,38/(e.box?.z??t.H)),r=(116/n-t.L)/2,i=e=>((e+r)*n).toFixed(1),a=e=>(42-e*n).toFixed(1),o=[],s=t.sill+.03;for(let e=0;e<=24;e++){let n=e/24*t.L;o.push(`${i(n)} ${a(Math.max(t.zs(n),t.zt(n)))}`)}let c=t.cab,l=e.cab.open?`M${i(c.fb)} ${a(t.zt(c.fb))}L${i(c.ft)} ${a(c.zF)}`:`M${i(c.fb)} ${a(t.zt(c.fb))}Q${i(c.ft-.1)} ${a(c.zF)} ${i(c.ft+.2)} ${a(c.zF)}L${i(c.rt-.1)} ${a(c.zR)}Q${i(c.rt)} ${a(c.zR)} ${i(c.rb)} ${a(t.zt(c.rb))}z`,u=[t.yF,t.yR].map(e=>`<circle cx="${i(e)}" cy="${a(t.R)}" r="${(t.R*n).toFixed(1)}" fill="#15171a"/><circle cx="${i(e)}" cy="${a(t.R)}" r="${(t.R*.55*n).toFixed(1)}" fill="#d5d8db"/>`).join(``),d=e.box?`<path d="M${i(t.fy(e.box.f0))} ${a(t.zs(t.L*.6))}V${a(e.box.z)}H${i(t.fy(e.box.f1))}V${a(t.zs(t.L*.9))}z" fill="#aab0b6"/>`:``,f=e.cage?`<path d="M${i(c.ft)} ${a(c.zF)}L${i(c.rt-.05)} ${a(c.zF+.05)}L${i(c.rb)} ${a(t.zs(c.rb))}" fill="none" stroke="#3a4047" stroke-width="1.6"/>`:``;return`<svg viewBox="0 0 116 44" aria-hidden="true"><path d="${l}" fill="${e.cab.open?`none`:`#3a4047`}" stroke="#3a4047" stroke-width="${e.cab.open?1.6:0}"/>${d}${f}<path d="M${i(.03)} ${a(s)}L${o.join(`L`)}L${i(t.L-.03)} ${a(s)}z" fill="#8b9299"/>${u}</svg>`}var yo=null;function bo(e){(yo??=new AudioContext).resume();let t=yo.currentTime,n=t+2.6,r=yo.createGain(),i=yo.createBiquadFilter();r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(.16,t+.08),r.gain.setValueAtTime(.16,t+1.9),r.gain.linearRampToValueAtTime(0,n),i.type=`lowpass`,i.Q.value=2,i.connect(r).connect(yo.destination);let a=e.kind===`electric`,o=t=>a?90+t/11:t/60*(e.cyl/2),s=(n,r)=>{let i=Math.max(e.idle,300),a=e.redline*.96;n.setValueAtTime(o(i)*r,t),n.setValueAtTime(o(i)*r,t+.25),n.exponentialRampToValueAtTime(o(a)*r,t+1.15),n.setValueAtTime(o(a)*r,t+1.35),n.exponentialRampToValueAtTime(o(i)*r,t+2.2)};s(i.frequency,a?6:4.5);let c=a?[[`sine`,1,.5],[`triangle`,2.02,.2]]:[[`sawtooth`,1,.5],[`sawtooth`,.5,e.cyl>=8?.5:.25],[`square`,.25,e.cyl>=8?.3:.08],[`sawtooth`,1.503,.12]];for(let[e,r,a]of c){let o=yo.createOscillator(),c=yo.createGain();o.type=e,c.gain.value=a,s(o.frequency,r),o.connect(c).connect(i),o.start(t),o.stop(n)}}var xo={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},So={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Co=1e3,wo=1001,To=1002,Eo=1003,es=1004,ts=1005,ns=1006,rs=1007,is=1008,as=1009,os=1010,ss=1011,cs=1012,ls=1013,us=1014,ds=1015,fs=1016,ps=1017,ms=1018,hs=1020,gs=35902,_s=35899,vs=1021,ys=1022,bs=1023,xs=1026,Ss=1027,Cs=1028,ws=1029,Ts=1030,Es=1031,ec=1033,tc=33776,nc=33777,rc=33778,ic=33779,ac=35840,oc=35841,sc=35842,cc=35843,lc=36196,uc=37492,dc=37496,fc=37488,pc=37489,mc=37490,hc=37491,gc=37808,_c=37809,vc=37810,yc=37811,bc=37812,xc=37813,Sc=37814,Cc=37815,wc=37816,Tc=37817,Ec=37818,el=37819,tl=37820,nl=37821,rl=36492,il=36494,al=36495,ol=36283,sl=36284,cl=36285,ll=36286,ul=2300,dl=2301,fl=2302,pl=2303,ml=2400,hl=2401,gl=2402,_l=3200,vl=`srgb`,yl=`srgb-linear`,bl=`linear`,xl=`srgb`,Sl=7680,Cl=35044,wl=2e3;function Tl(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var El={};function eu(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function tu(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function q(...e){e=tu(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function J(...e){e=tu(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function nu(...e){let t=e.join(` `);t in El||(El[t]=!0,q(...e))}var ru={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},iu=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},au=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ou=1234567,su=Math.PI/180,cu=180/Math.PI;function lu(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(au[e&255]+au[e>>8&255]+au[e>>16&255]+au[e>>24&255]+`-`+au[t&255]+au[t>>8&255]+`-`+au[t>>16&15|64]+au[t>>24&255]+`-`+au[n&63|128]+au[n>>8&255]+`-`+au[n>>16&255]+au[n>>24&255]+au[r&255]+au[r>>8&255]+au[r>>16&255]+au[r>>24&255]).toLowerCase()}function uu(e,t,n){return Math.max(t,Math.min(n,e))}function du(e,t){return(e%t+t)%t}function fu(e,t,n){return(1-n)*e+n*t}function pu(e){return 2**Math.floor(Math.log2(e))}function mu(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function hu(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mu(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function gu(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mu(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var _u={DEG2RAD:su,RAD2DEG:cu,generateUUID:lu,clamp:uu,euclideanModulo:du,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:fu,damp:function(e,t,n,r){return fu(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(du(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ou=e);let t=ou+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*su},radToDeg:function(e){return e*cu},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:pu,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:q(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:gu,denormalize:hu},Y=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=uu(this.x,e.x,t.x),this.y=uu(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=uu(this.x,e,t),this.y=uu(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(uu(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(uu(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vu=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:q(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(uu(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=uu(this.x,e.x,t.x),this.y=uu(this.y,e.y,t.y),this.z=uu(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=uu(this.x,e,t),this.y=uu(this.y,e,t),this.z=uu(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(uu(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yu.copy(this).projectOnVector(e),this.sub(yu)}reflect(e){return this.sub(yu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(uu(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yu=new X,bu=new vu,Z=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return nu(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(xu.makeScale(e,t)),this}rotate(e){return nu(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(xu.makeRotation(-e)),this}translate(e,t){return nu(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(xu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xu=new Z,Su=new Z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cu=new Z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),wu=function(){let e={enabled:!0,workingColorSpace:yl,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Tu(e.r),e.g=Tu(e.g),e.b=Tu(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Eu(e.r),e.g=Eu(e.g),e.b=Eu(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?bl:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[yl]:{primaries:t,whitePoint:r,transfer:bl,toXYZ:Su,fromXYZ:Cu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:vl},outputColorSpaceConfig:{drawingBufferColorSpace:vl}},[vl]:{primaries:t,whitePoint:r,transfer:xl,toXYZ:Su,fromXYZ:Cu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:vl}}}),e}();function Tu(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Eu(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ed,td=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ed===void 0&&(ed=Tl(`canvas`)),ed.width=e.width,ed.height=e.height;let t=ed.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ed}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Tl(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Tu(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Tu(t[e]/255)*255):t[e]=Tu(t[e]);return{data:t,width:e.width,height:e.height}}return q(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},nd=0,rd=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=lu(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(id(r[t].image)):e.push(id(r[t]))}else e=id(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function id(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?td.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(q(`Texture: Unable to serialize Texture.`),{})}var ad=0,od=new X,sd=class e extends iu{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=wo,i=wo,a=ns,o=is,s=bs,c=as,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=lu(),this.name=``,this.source=new rd(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new Y(0,0),this.repeat=new Y(1,1),this.center=new Y(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Z,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(od).x}get height(){return this.source.getSize(od).y}get depth(){return this.source.getSize(od).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){q(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?q(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Co:e.x-=Math.floor(e.x);break;case wo:e.x=e.x<0?0:1;break;case To:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Co:e.y-=Math.floor(e.y);break;case wo:e.y=e.y<0?0:1;break;case To:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sd.DEFAULT_IMAGE=null,sd.DEFAULT_MAPPING=300,sd.DEFAULT_ANISOTROPY=1;var cd=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=uu(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=uu(this.x,e.x,t.x),this.y=uu(this.y,e.y,t.y),this.z=uu(this.z,e.z,t.z),this.w=uu(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=uu(this.x,e,t),this.y=uu(this.y,e,t),this.z=uu(this.z,e,t),this.w=uu(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(uu(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ld=class extends iu{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ns,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new cd(0,0,e,t),this.scissorTest=!1,this.viewport=new cd(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new sd({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ns,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new rd(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ud=class extends ld{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},dd=class extends sd{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Eo,this.minFilter=Eo,this.wrapR=wo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},fd=class extends sd{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Eo,this.minFilter=Eo,this.wrapR=wo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},pd=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/md.setFromMatrixColumn(e,0).length(),i=1/md.setFromMatrixColumn(e,1).length(),a=1/md.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gd,e,_d)}lookAt(e,t,n){let r=this.elements;return bd.subVectors(e,t),bd.lengthSq()===0&&(bd.z=1),bd.normalize(),vd.crossVectors(n,bd),vd.lengthSq()===0&&(Math.abs(n.z)===1?bd.x+=1e-4:bd.z+=1e-4,bd.normalize(),vd.crossVectors(n,bd)),vd.normalize(),yd.crossVectors(bd,vd),r[0]=vd.x,r[4]=yd.x,r[8]=bd.x,r[1]=vd.y,r[5]=yd.y,r[9]=bd.y,r[2]=vd.z,r[6]=yd.z,r[10]=bd.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=md.set(r[0],r[1],r[2]).length(),o=md.set(r[4],r[5],r[6]).length(),s=md.set(r[8],r[9],r[10]).length();i<0&&(a=-a),hd.copy(this);let c=1/a,l=1/o,u=1/s;return hd.elements[0]*=c,hd.elements[1]*=c,hd.elements[2]*=c,hd.elements[4]*=l,hd.elements[5]*=l,hd.elements[6]*=l,hd.elements[8]*=u,hd.elements[9]*=u,hd.elements[10]*=u,t.setFromRotationMatrix(hd),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=wl,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=wl,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},md=new X,hd=new pd,gd=new X(0,0,0),_d=new X(1,1,1),vd=new X,yd=new X,bd=new X,xd=new pd,Sd=new vu,Cd=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(uu(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-uu(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(uu(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-uu(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(uu(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-uu(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:q(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cd.DEFAULT_ORDER=`XYZ`;var wd=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Td=0,Ed=new X,ef=new vu,tf=new pd,nf=new X,rf=new X,af=new X,of=new vu,sf=new X(1,0,0),cf=new X(0,1,0),lf=new X(0,0,1),uf={type:`added`},df={type:`removed`},ff={type:`childadded`,child:null},pf={type:`childremoved`,child:null},mf=!0,hf=!0,gf=class e extends iu{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=lu(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new X,n=new Cd,r=new vu,i=new X(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pd},normalMatrix:{value:new Z}}),this.matrix=new pd,this.matrixWorld=new pd,this.matrixAutoUpdate=mf,this.matrixWorldAutoUpdate=hf,this.matrixWorldNeedsUpdate=!1,this.layers=new wd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ef.setFromAxisAngle(e,t),this.quaternion.multiply(ef),this}rotateOnWorldAxis(e,t){return ef.setFromAxisAngle(e,t),this.quaternion.premultiply(ef),this}rotateX(e){return this.rotateOnAxis(sf,e)}rotateY(e){return this.rotateOnAxis(cf,e)}rotateZ(e){return this.rotateOnAxis(lf,e)}translateOnAxis(e,t){return Ed.copy(e).applyQuaternion(this.quaternion),this.position.add(Ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sf,e)}translateY(e){return this.translateOnAxis(cf,e)}translateZ(e){return this.translateOnAxis(lf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tf.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nf.copy(e):nf.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),rf.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tf.lookAt(rf,nf,this.up):tf.lookAt(nf,rf,this.up),this.quaternion.setFromRotationMatrix(tf),r&&(tf.extractRotation(r.matrixWorld),ef.setFromRotationMatrix(tf),this.quaternion.premultiply(ef.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?J(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uf),ff.child=e,this.dispatchEvent(ff),ff.child=null):J(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(df),pf.child=e,this.dispatchEvent(pf),pf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tf.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tf.multiply(e.parent.matrixWorld)),e.applyMatrix4(tf),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uf),ff.child=e,this.dispatchEvent(ff),ff.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rf,e,af),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rf,of,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return nu(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){nu(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return nu(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){nu(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hf=e}};gf.DEFAULT_UP=new X(0,1,0);var _f=class extends gf{constructor(){super(),this.isGroup=!0,this.type=`Group`}},vf={type:`move`},yf=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _f,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _f,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _f,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vf)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _f;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bf={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},xf={h:0,s:0,l:0},Sf={h:0,s:0,l:0};function Cf(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var wf=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vl){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wu.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=wu.workingColorSpace){return this.r=e,this.g=t,this.b=n,wu.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=wu.workingColorSpace){if(e=du(e,1),t=uu(t,0,1),n=uu(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Cf(i,r,e+1/3),this.g=Cf(i,r,e),this.b=Cf(i,r,e-1/3)}return wu.colorSpaceToWorking(this,r),this}setStyle(e,t=vl){function n(t){t!==void 0&&parseFloat(t)<1&&q(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:q(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);q(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vl){let n=bf[e.toLowerCase()];return n===void 0?q(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tu(e.r),this.g=Tu(e.g),this.b=Tu(e.b),this}copyLinearToSRGB(e){return this.r=Eu(e.r),this.g=Eu(e.g),this.b=Eu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vl){return wu.workingToColorSpace(Tf.copy(this),e),Math.round(uu(Tf.r*255,0,255))*65536+Math.round(uu(Tf.g*255,0,255))*256+Math.round(uu(Tf.b*255,0,255))}getHexString(e=vl){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wu.workingColorSpace){wu.workingToColorSpace(Tf.copy(this),t);let n=Tf.r,r=Tf.g,i=Tf.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=wu.workingColorSpace){return wu.workingToColorSpace(Tf.copy(this),t),e.r=Tf.r,e.g=Tf.g,e.b=Tf.b,e}getStyle(e=vl){wu.workingToColorSpace(Tf.copy(this),e);let t=Tf.r,n=Tf.g,r=Tf.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(xf),this.setHSL(xf.h+e,xf.s+t,xf.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xf),e.getHSL(Sf),xf.s===0&&(xf.h=Sf.h),Sf.s===0&&(Sf.h=xf.h);let n=fu(xf.h,Sf.h,t),r=fu(xf.s,Sf.s,t),i=fu(xf.l,Sf.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tf=new wf;wf.NAMES=bf;var Ef=class extends gf{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cd,this.environmentIntensity=1,this.environmentRotation=new Cd,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ep=new X,tp=new X,np=new X,rp=new X,ip=new X,ap=new X,op=new X,sp=new X,cp=new X,lp=new X,up=new cd,dp=new cd,fp=new cd,pp=class e{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ep.subVectors(e,t),r.cross(ep);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ep.subVectors(r,t),tp.subVectors(n,t),np.subVectors(e,t);let a=ep.dot(ep),o=ep.dot(tp),s=ep.dot(np),c=tp.dot(tp),l=tp.dot(np),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,rp)!==null&&rp.x>=0&&rp.y>=0&&rp.x+rp.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,rp)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,rp.x),s.addScaledVector(a,rp.y),s.addScaledVector(o,rp.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return up.setScalar(0),dp.setScalar(0),fp.setScalar(0),up.fromBufferAttribute(e,t),dp.fromBufferAttribute(e,n),fp.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(up,i.x),a.addScaledVector(dp,i.y),a.addScaledVector(fp,i.z),a}static isFrontFacing(e,t,n,r){return ep.subVectors(n,t),tp.subVectors(e,t),ep.cross(tp).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ep.subVectors(this.c,this.b),tp.subVectors(this.a,this.b),ep.cross(tp).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ip.subVectors(r,n),ap.subVectors(i,n),sp.subVectors(e,n);let s=ip.dot(sp),c=ap.dot(sp);if(s<=0&&c<=0)return t.copy(n);cp.subVectors(e,r);let l=ip.dot(cp),u=ap.dot(cp);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ip,a);lp.subVectors(e,i);let f=ip.dot(lp),p=ap.dot(lp);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ap,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return op.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(op,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ip,a).addScaledVector(ap,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mp=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gp.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gp.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gp.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,gp):gp.fromBufferAttribute(r,t),gp.applyMatrix4(e.matrixWorld),this.expandByPoint(gp);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),_p.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),_p.copy(e.boundingBox)),_p.applyMatrix4(e.matrixWorld),this.union(_p)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,gp),gp.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(wp),Tp.subVectors(this.max,wp),vp.subVectors(e.a,wp),yp.subVectors(e.b,wp),bp.subVectors(e.c,wp),!nm(tm,vp,yp,bp,Tp)))return!1;xp.subVectors(yp,vp),Sp.subVectors(bp,yp),Cp.subVectors(vp,bp);let t=[0,-xp.z,xp.y,0,-Sp.z,Sp.y,0,-Cp.z,Cp.y,xp.z,0,-xp.x,Sp.z,0,-Sp.x,Cp.z,0,-Cp.x,-xp.y,xp.x,0,-Sp.y,Sp.x,0,-Cp.y,Cp.x,0];return nm(t,vp,yp,bp,Tp)?(Ep.crossVectors(xp,Sp),t=[Ep.x,Ep.y,Ep.z],nm(t,vp,yp,bp,Tp)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gp).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gp).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(hp[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hp[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hp[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hp[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hp[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hp[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hp[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hp[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hp)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hp=[new X,new X,new X,new X,new X,new X,new X,new X],gp=new X,_p=new mp,vp=new X,yp=new X,bp=new X,xp=new X,Sp=new X,Cp=new X,wp=new X,Tp=new X,Ep=new X,em=new X,tm=[1,0,0,0,1,0,0,0,1];function nm(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){em.fromArray(e,a);let o=i.x*Math.abs(em.x)+i.y*Math.abs(em.y)+i.z*Math.abs(em.z),s=t.dot(em),c=n.dot(em),l=r.dot(em);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var rm=new X,im=new Y,am=0,om=class extends iu{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:am++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Cl,this.updateRanges=[],this.gpuType=ds,this.version=0,this._normalizationScale=e===void 0?void 0:mu(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)im.fromBufferAttribute(this,t),im.applyMatrix3(e),this.setXY(t,im.x,im.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rm.fromBufferAttribute(this,t),rm.applyMatrix3(e),this.setXYZ(t,rm.x,rm.y,rm.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rm.fromBufferAttribute(this,t),rm.applyMatrix4(e),this.setXYZ(t,rm.x,rm.y,rm.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rm.fromBufferAttribute(this,t),rm.applyNormalMatrix(e),this.setXYZ(t,rm.x,rm.y,rm.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rm.fromBufferAttribute(this,t),rm.transformDirection(e),this.setXYZ(t,rm.x,rm.y,rm.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?hu(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?gu(e,this.array):Math.round(e*t)}},sm=class extends om{constructor(e,t,n){super(new Uint16Array(e),t,n)}},cm=class extends om{constructor(e,t,n){super(new Uint32Array(e),t,n)}},lm=class extends om{constructor(e,t,n){super(new Float32Array(e),t,n)}},um=new mp,dm=new X,fm=new X,pm=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?um.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dm.subVectors(e,this.center);let t=dm.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(dm,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dm.copy(e.center).add(fm)),this.expandByPoint(dm.copy(e.center).sub(fm)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mm=0,hm=new pd,gm=new gf,_m=new X,vm=new mp,ym=new mp,bm=new X,xm=new X,Sm=new X,Cm=class e extends iu{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=lu(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?cm:sm)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Z().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hm.makeRotationFromQuaternion(e),this.applyMatrix4(hm),this}rotateX(e){return hm.makeRotationX(e),this.applyMatrix4(hm),this}rotateY(e){return hm.makeRotationY(e),this.applyMatrix4(hm),this}rotateZ(e){return hm.makeRotationZ(e),this.applyMatrix4(hm),this}translate(e,t,n){return hm.makeTranslation(e,t,n),this.applyMatrix4(hm),this}scale(e,t,n){return hm.makeScale(e,t,n),this.applyMatrix4(hm),this}lookAt(e){return gm.lookAt(e),gm.updateMatrix(),this.applyMatrix4(gm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_m).negate(),this.translate(_m.x,_m.y,_m.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new lm(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&q(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mp);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)J(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vm.setFromBufferAttribute(n),this.morphTargetsRelative?(xm.addVectors(this.boundingBox.min,vm.min),Sm.addVectors(this.boundingBox.max,vm.max),this.boundingBox.expandByPoint(xm),this.boundingBox.expandByPoint(Sm)):(this.boundingBox.expandByPoint(vm.min),this.boundingBox.expandByPoint(vm.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&J(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pm);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)J(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new X,1/0);else if(e){let n=this.boundingSphere.center;if(vm.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ym.setFromBufferAttribute(n),this.morphTargetsRelative?(xm.addVectors(vm.min,ym.min),Sm.addVectors(vm.max,ym.max),vm.expandByPoint(xm),vm.expandByPoint(Sm)):(vm.expandByPoint(ym.min),vm.expandByPoint(ym.max))}vm.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bm.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bm));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bm.fromBufferAttribute(a,t),o&&(_m.fromBufferAttribute(e,t),bm.add(_m)),r=Math.max(r,n.distanceToSquared(bm))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&J(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){J(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new om(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new X,s[e]=new X;let l=new X,u=new X,d=new X,f=new Y,p=new Y,m=new Y,h=new X,g=new X;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new X,b=new X,x=new X,S=new X;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new om(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new X,i=new X,a=new X,o=new X,s=new X,c=new X,l=new X,u=new X;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bm.fromBufferAttribute(e,t),bm.normalize(),e.setXYZ(t,bm.x,bm.y,bm.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new om(a,r,i)}if(this.index===null)return q(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},wm=new X,Tm=new X,Em=new Z,eh=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wm.subVectors(n,t).cross(Tm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(wm),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Em.getNormalMatrix(e),r=this.coplanarPoint(wm).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},th=0,nh=class extends iu{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=lu(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wf(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sl,this.stencilZFail=Sl,this.stencilZPass=Sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){q(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?q(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new wf().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new eh().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Y().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Y().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},rh=new X,ih=new X,ah=new X,oh=new X,sh=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rh)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rh.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rh.copy(this.origin).addScaledVector(this.direction,t),rh.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ih.copy(e).add(t).multiplyScalar(.5),ah.copy(t).sub(e).normalize(),oh.copy(this.origin).sub(ih);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ah),o=oh.dot(this.direction),s=-oh.dot(ah),c=oh.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ih).addScaledVector(ah,d),f}intersectSphere(e,t){if(e.radius<0)return null;rh.subVectors(e.center,this.origin);let n=rh.dot(this.direction),r=rh.dot(rh)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,rh)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,te=1/w,F=T-ee*D,I=E-P*D,ne=O-ee*A,L=k-P*A,R=j-ee*N,z=M-P*N,re=R*L-z*ne,ie=F*z-I*R,ae=ne*I-L*F;if(r){if(re<0||ie<0||ae<0)return null}else if((re<0||ie<0||ae<0)&&(re>0||ie>0||ae>0))return null;let oe=re+ie+ae;if(oe===0)return null;let se=te*(re*D+ie*A+ae*N);return(oe>0?se<0:se>0)?null:this.at(se/oe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ch=class extends nh{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new wf(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cd,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lh=new pd,uh=new sh,dh=new pm,fh=new X,ph=new X,mh=new X,hh=new X,gh=new X,_h=new X,vh=new X,yh=new Y,bh=new Y,xh=new Y,Sh=new cd,Ch=new cd,wh=new X,Th=new X,Eh=class extends gf{constructor(e=new Cm,t=new ch){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Ch.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Sh.fromBufferAttribute(a[e],t),o?Ch.addScaledVector(Sh,r):Ch.addScaledVector(Sh.sub(n),r))}n.add(Ch)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dh.copy(n.boundingSphere),dh.applyMatrix4(i),uh.copy(e.ray).recast(e.near),dh.containsPoint(uh.origin)===!1&&(uh.intersectSphere(dh,fh)===null||uh.origin.distanceToSquared(fh)>(e.far-e.near)**2)||(lh.copy(i).invert(),uh.copy(e.ray).applyMatrix4(lh),(n.boundingBox===null||uh.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,uh)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=eg(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=eg(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=eg(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=eg(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function eg(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ph),e.getVertexAttribute(`position`,c,mh),e.getVertexAttribute(`position`,l,hh);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Th.copy(s),Th.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Th);return c<n.near||c>n.far?null:{distance:c,point:Th.clone(),object:e}}(e,t,n,r,ph,mh,hh,wh);if(u){let t=new X;pp.getBarycoord(wh,ph,mh,hh,t),i&&(e.getVertexAttribute(`uv`,s,yh),e.getVertexAttribute(`uv`,c,bh),e.getVertexAttribute(`uv`,l,xh),u.uv=new Y().addScaledVector(yh,t.x).addScaledVector(bh,t.y).addScaledVector(xh,t.z)),a&&(e.getVertexAttribute(`uv1`,s,yh),e.getVertexAttribute(`uv1`,c,bh),e.getVertexAttribute(`uv1`,l,xh),u.uv1=new Y().addScaledVector(yh,t.x).addScaledVector(bh,t.y).addScaledVector(xh,t.z)),o&&(e.getVertexAttribute(`normal`,s,gh),e.getVertexAttribute(`normal`,c,_h),e.getVertexAttribute(`normal`,l,vh),u.normal=new X().addScaledVector(gh,t.x).addScaledVector(_h,t.y).addScaledVector(vh,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new X,materialIndex:0};pp.getNormal(ph,mh,hh,n.normal),u.face=n,u.barycoord=t}return u}var tg=class extends sd{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Eo,l=Eo,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ng=new pm,rg=new Y(.5,.5),ig=new X,ag=class{constructor(e=new eh,t=new eh,n=new eh,r=new eh,i=new eh,a=new eh){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wl,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ng.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ng.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ng)}intersectsSprite(e){return ng.center.set(0,0,0),ng.radius=.7071067811865476+rg.distanceTo(e.center),ng.applyMatrix4(e.matrixWorld),this.intersectsSphere(ng)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ig.x=r.normal.x>0?e.max.x:e.min.x,ig.y=r.normal.y>0?e.max.y:e.min.y,ig.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ig)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},og=new pd,sg=class e{constructor(){this.coordinateSystem=wl,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];og.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ag),n[e].setFromProjectionMatrix(og,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ag),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},cg=class extends sd{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lg=class extends sd{constructor(e,t,n=us,r,i,a,o=Eo,s=Eo,c,l=xs,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ug=class extends lg{constructor(e,t=us,n=301,r,i,a=Eo,o=Eo,s,c=xs){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},dg=class extends sd{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fg=class e extends Cm{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new lm(c,3)),this.setAttribute(`normal`,new lm(l,3)),this.setAttribute(`uv`,new lm(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new X;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pg=class e extends Cm{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new X,l=new Y;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new lm(a,3)),this.setAttribute(`normal`,new lm(o,3)),this.setAttribute(`uv`,new lm(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mg=class e extends Cm{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new lm(p,3)),this.setAttribute(`normal`,new lm(m,3)),this.setAttribute(`uv`,new lm(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hg=class e extends Cm{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new X,d=new X,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new lm(p,3)),this.setAttribute(`normal`,new lm(m,3)),this.setAttribute(`uv`,new lm(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},gg=class extends nh{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new wf(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function _g(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(yg(i))i.isRenderTargetTexture?(q(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(yg(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function vg(e){let t={};for(let n=0;n<e.length;n++){let r=_g(e[n]);for(let e in r)t[e]=r[e]}return t}function yg(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function bg(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:wu.workingColorSpace}var xg={clone:_g,merge:vg},Sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wg=class extends nh{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sg,this.fragmentShader=Cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_g(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new wf().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new X().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new cd().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Z().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new pd().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Tg=class extends wg{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Eg=class extends nh{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new wf(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wf(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cd,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},e_=class extends Eg{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Y(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new wf(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wf(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wf(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return uu(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return nu(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){nu(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},t_=class extends nh{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=_l,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},n_=class extends nh{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function r_(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function i_(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var a_=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},o_=class extends a_{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ml,endingEnd:ml}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case hl:i=e,o=2*t-n;break;case gl:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case hl:a=e,s=2*n-t;break;case gl:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},s_=class extends a_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},c_=class extends a_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},l_=class extends a_{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=f_(n,t,g,y,r);i[p]=u_(x,o,_,b,m)}return i}};function u_(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function d_(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function f_(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=u_(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=d_(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var p_=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=r_(t,this.TimeBufferType),this.values=r_(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:r_(e.times,Array),values:r_(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),i_(e.settings)&&(n.settings={inTangents:r_(e.settings.inTangents,Array),outTangents:r_(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new c_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new s_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new o_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new l_(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ul:t=this.InterpolantFactoryMethodDiscrete;break;case dl:t=this.InterpolantFactoryMethodLinear;break;case fl:t=this.InterpolantFactoryMethodSmooth;break;case pl:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return q(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ul;case this.InterpolantFactoryMethodLinear:return dl;case this.InterpolantFactoryMethodSmooth:return fl;case this.InterpolantFactoryMethodBezier:return pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;i_(this.settings)&&(m_(this.settings.inTangents,e),m_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;i_(this.settings)&&(h_(this.settings.inTangents,e),h_(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(J(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(J(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){J(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){J(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){J(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===fl,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,i_(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function m_(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function h_(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}p_.prototype.ValueTypeName=``,p_.prototype.TimeBufferType=Float32Array,p_.prototype.ValueBufferType=Float32Array,p_.prototype.DefaultInterpolation=dl;var g_=class extends p_{constructor(e,t,n){super(e,t,n)}};g_.prototype.ValueTypeName=`bool`,g_.prototype.ValueBufferType=Array,g_.prototype.DefaultInterpolation=ul,g_.prototype.InterpolantFactoryMethodLinear=void 0,g_.prototype.InterpolantFactoryMethodSmooth=void 0;var __=class extends p_{constructor(e,t,n,r){super(e,t,n,r)}};__.prototype.ValueTypeName=`color`;var v_=class extends p_{constructor(e,t,n,r){super(e,t,n,r)}};v_.prototype.ValueTypeName=`number`;var y_=class extends a_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)vu.slerpFlat(i,0,a,c-o,a,c,s);return i}},b_=class extends p_{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new y_(this.times,this.values,this.getValueSize(),e)}};b_.prototype.ValueTypeName=`quaternion`,b_.prototype.InterpolantFactoryMethodSmooth=void 0;var x_=class extends p_{constructor(e,t,n){super(e,t,n)}};x_.prototype.ValueTypeName=`string`,x_.prototype.ValueBufferType=Array,x_.prototype.DefaultInterpolation=ul,x_.prototype.InterpolantFactoryMethodLinear=void 0,x_.prototype.InterpolantFactoryMethodSmooth=void 0;var S_=class extends p_{constructor(e,t,n,r){super(e,t,n,r)}};S_.prototype.ValueTypeName=`vector`;var C_=class extends gf{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new wf(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},w_=new pd,T_=new X,E_=new X,e1=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Y(512,512),this.mapType=as,this.map=null,this.mapPass=null,this.matrix=new pd,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ag,this._frameExtents=new Y(1,1),this._viewportCount=1,this._viewports=[new cd(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;T_.setFromMatrixPosition(e.matrixWorld),t.position.copy(T_),E_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(E_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){w_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(w_,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(w_)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},t1=new X,n1=new vu,r1=new X,i1=class extends gf{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new pd,this.projectionMatrix=new pd,this.projectionMatrixInverse=new pd,this.coordinateSystem=wl,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(t1,n1,r1),r1.x===1&&r1.y===1&&r1.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(t1,n1,r1.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(t1,n1,r1),r1.x===1&&r1.y===1&&r1.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(t1,n1,r1.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},a1=new X,o1=new Y,s1=new Y,c1=class extends i1{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(su*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cu*2*Math.atan(Math.tan(su*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){a1.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(a1.x,a1.y).multiplyScalar(-e/a1.z),a1.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(a1.x,a1.y).multiplyScalar(-e/a1.z)}getViewSize(e,t){return this.getViewBounds(e,o1,s1),t.subVectors(s1,o1)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(su*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},l1=class extends i1{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},u1=class extends e1{constructor(){super(new l1(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},d1=class extends C_{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(gf.DEFAULT_UP),this.updateMatrix(),this.target=new gf,this.shadow=new u1}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},f1=-90,p1=1,m1=class extends gf{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new c1(f1,p1,e,t);r.layers=this.layers,this.add(r);let i=new c1(f1,p1,e,t);i.layers=this.layers,this.add(i);let a=new c1(f1,p1,e,t);a.layers=this.layers,this.add(a);let o=new c1(f1,p1,e,t);o.layers=this.layers,this.add(o);let s=new c1(f1,p1,e,t);s.layers=this.layers,this.add(s);let c=new c1(f1,p1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},h1=class extends c1{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},g1=RegExp(`[\\[\\]\\.:\\/]`,`g`),_1=`[^\\[\\]\\.:\\/]`,v1=`((?:WC+[\\/:])*)`.replace(`WC`,_1),y1=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,_1),b1=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,_1),x1=RegExp(`^`+v1+`([^\\[\\]:\\/]+)?`+y1+b1+`$`),S1=[`material`,`materials`,`bones`,`map`],C1=[`__proto__`,`constructor`,`prototype`],w1=class{constructor(e,t,n){let r=n||T1.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},T1=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(g1,``)}static parseTrackName(e){let t=x1.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);S1.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){q(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(C1.includes(r)||C1.includes(n.objectIndex)||C1.includes(i)||C1.includes(a)){J(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){J(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){J(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){J(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){J(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){J(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){J(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){J(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){J(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){J(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){J(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){J(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};T1.Composite=w1,T1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},T1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},T1.prototype.GetterByBindingType=[T1.prototype._getValue_direct,T1.prototype._getValue_array,T1.prototype._getValue_arrayElement,T1.prototype._getValue_toArray],T1.prototype.SetterByBindingTypeAndVersioning=[[T1.prototype._setValue_direct,T1.prototype._setValue_direct_setNeedsUpdate,T1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[T1.prototype._setValue_array,T1.prototype._setValue_array_setNeedsUpdate,T1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[T1.prototype._setValue_arrayElement,T1.prototype._setValue_arrayElement_setNeedsUpdate,T1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[T1.prototype._setValue_fromArray,T1.prototype._setValue_fromArray_setNeedsUpdate,T1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E1=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=uu(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(uu(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var e0=class extends iu{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function t0(e,t,n,r){let i=function(e){switch(e){case as:case os:return{byteLength:1,components:1};case cs:case ss:case fs:return{byteLength:2,components:1};case ps:case ms:return{byteLength:2,components:4};case us:case ls:case ds:return{byteLength:4,components:1};case gs:case _s:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case vs:return e*t;case Cs:case ws:return e*t/i.components*i.byteLength;case Ts:case Es:return e*t*2/i.components*i.byteLength;case ys:return e*t*3/i.components*i.byteLength;case bs:case ec:return e*t*4/i.components*i.byteLength;case tc:case nc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case rc:case ic:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oc:case cc:return Math.max(e,16)*Math.max(t,8)/4;case ac:case sc:return Math.max(e,8)*Math.max(t,8)/2;case lc:case uc:case fc:case pc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case dc:case mc:case hc:case gc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case vc:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case yc:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case bc:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case xc:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case wc:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case el:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case tl:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case nl:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case rl:case il:case al:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ol:case sl:return Math.ceil(e/4)*Math.ceil(t/4)*8;case cl:case ll:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?q(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function n0(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function r0(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var i0={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},a0=class extends ud{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new cg(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fg(5,5,5),i=new wg({name:`CubemapFromEquirect`,uniforms:_g(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Eh(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ns),new m1(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},o0=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new m1(1,10,null),this._boxMesh=new Eh(new fg(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=u0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=l0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=l0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function s0(e,t,n){return new a0(e,{minFilter:is,generateMipmaps:t,type:fs,colorSpace:yl,depthBuffer:n})}function c0(e,t,n){return new wg({name:e,uniforms:t,vertexShader:i0.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function l0(e){return c0(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function u0(e){return c0(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var d0=256,f0=256,p0=512,m0=class{constructor(e){this._cubeMapGenerator=new o0(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(pu(6/i),16),d0),o=Math.min(2*a,f0),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=s0(a,!1,!1),n.texture.minFilter=ns);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=c0(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(pu(n),f0),p0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=s0(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Q={common:{diffuse:{value:new wf(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Z},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Z}},envmap:{envMap:{value:null},envMapRotation:{value:new Z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Z},normalScale:{value:new Y(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wf(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new wf(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0},uvTransform:{value:new Z}},sprite:{diffuse:{value:new wf(0xffffff)},opacity:{value:1},center:{value:new Y(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Z},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0}}},h0={basic:{uniforms:vg([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:i0.meshbasic_vert,fragmentShader:i0.meshbasic_frag},lambert:{uniforms:vg([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new wf(0)},envMapIntensity:{value:1}}]),vertexShader:i0.meshlambert_vert,fragmentShader:i0.meshlambert_frag},phong:{uniforms:vg([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new wf(0)},specular:{value:new wf(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:i0.meshphong_vert,fragmentShader:i0.meshphong_frag},standard:{uniforms:vg([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new wf(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:i0.meshphysical_vert,fragmentShader:i0.meshphysical_frag},toon:{uniforms:vg([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new wf(0)}}]),vertexShader:i0.meshtoon_vert,fragmentShader:i0.meshtoon_frag},matcap:{uniforms:vg([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:i0.meshmatcap_vert,fragmentShader:i0.meshmatcap_frag},points:{uniforms:vg([Q.points,Q.fog]),vertexShader:i0.points_vert,fragmentShader:i0.points_frag},dashed:{uniforms:vg([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:i0.linedashed_vert,fragmentShader:i0.linedashed_frag},depth:{uniforms:vg([Q.common,Q.displacementmap]),vertexShader:i0.depth_vert,fragmentShader:i0.depth_frag},normal:{uniforms:vg([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:i0.meshnormal_vert,fragmentShader:i0.meshnormal_frag},sprite:{uniforms:vg([Q.sprite,Q.fog]),vertexShader:i0.sprite_vert,fragmentShader:i0.sprite_frag},background:{uniforms:{uvTransform:{value:new Z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:i0.background_vert,fragmentShader:i0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Z}},vertexShader:i0.backgroundCube_vert,fragmentShader:i0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:i0.cube_vert,fragmentShader:i0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:i0.equirect_vert,fragmentShader:i0.equirect_frag},distance:{uniforms:vg([Q.common,Q.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:i0.distance_vert,fragmentShader:i0.distance_frag},shadow:{uniforms:vg([Q.lights,Q.fog,{color:{value:new wf(0)},opacity:{value:1}}]),vertexShader:i0.shadow_vert,fragmentShader:i0.shadow_frag}};h0.physical={uniforms:vg([h0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Z},clearcoatNormalScale:{value:new Y(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Z},sheen:{value:0},sheenColor:{value:new wf(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Z},transmissionSamplerSize:{value:new Y},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Z},attenuationDistance:{value:0},attenuationColor:{value:new wf(0)},specularColor:{value:new wf(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Z},anisotropyVector:{value:new Y},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Z}}]),vertexShader:i0.meshphysical_vert,fragmentShader:i0.meshphysical_frag};var g0={r:0,b:0,g:0},_0=new pd,v0=new Z;v0.set(-1,0,0,0,1,0,0,0,1);function y0(e,t,n,r,i,a){let o=new wf(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new m0(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(g0,bg(e)),n.buffers.color.setClear(g0.r,g0.g,g0.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Eh(new fg(1,1,1),new wg({name:`BackgroundCubeMaterial`,uniforms:_g(h0.backgroundCube.uniforms),vertexShader:h0.backgroundCube.vertexShader,fragmentShader:h0.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(v0),l.material.toneMapped=wu.getTransfer(i.colorSpace)!==xl,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Eh(new mg(2,2),new wg({name:`BackgroundMaterial`,uniforms:_g(h0.background.uniforms),vertexShader:h0.background.vertexShader,fragmentShader:h0.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=wu.getTransfer(i.colorSpace)!==xl,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function b0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function x0(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function S0(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(q(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&q(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&q(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function C0(e){let t=this,n=null,r=0,i=!1,a=!1,o=new eh,s=new Z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var w0=256,T0=3,E0=20,ev=256,tv=16,nv=3,rv=new X,iv=new wf,av=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new o0(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=rv}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(iv));let h=new m1(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(w0,pu(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?w0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=s0(e,!1,!1),n=Math.log2(e)-T0;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=s0(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=c0(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ev}u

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
	`),this._integrationMaterial=c0(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tv}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/tv);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-nv)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ev*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=c0(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E0}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ov(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new av(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new av(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new a0(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function sv(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nu(`WebGLRenderer: `+e+` extension not supported.`),t}}}function cv(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?cm:sm)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function lv(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function uv(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:J(`WebGLInfo: Unknown draw mode:`,r)}}}}function dv(e,t,n){let r=new WeakMap,i=new cd;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new dd(h,p,m,u);g.type=ds,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new Y(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function fv(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var pv={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function mv(e,t,n,r,i,a){let o=new ud(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Cm;u.setAttribute(`position`,new lm([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new lm([0,2,0,0,2,0],2));let d=new Tg({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Eh(u,d),p=new l1(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ud(t,n,{type:fs,depthBuffer:!1,stencilBuffer:!1}),c=new ud(t,n,{type:fs,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new lg(t,n),a===!0&&(l.format=Ss,l.type=hs)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},wu.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=pv[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var hv=new sd,gv=new lg(1,1),_v=new ug(1),vv=new dd,yv=new fd,bv=new cg,xv=[],Sv=[],Cv=new Float32Array(16),wv=new Float32Array(9),Tv=new Float32Array(4);function Ev(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=xv[i];if(a===void 0&&(a=new Float32Array(i),xv[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ey(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ty(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ny(e,t){let n=Sv[t];n===void 0&&(n=new Int32Array(t),Sv[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ry(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function iy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ey(n,t))return;e.uniform2fv(this.addr,t),ty(n,t)}}function ay(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ey(n,t))return;e.uniform3fv(this.addr,t),ty(n,t)}}function oy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ey(n,t))return;e.uniform4fv(this.addr,t),ty(n,t)}}function sy(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ey(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ty(n,t)}else{if(ey(n,r))return;Tv.set(r),e.uniformMatrix2fv(this.addr,!1,Tv),ty(n,r)}}function cy(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ey(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ty(n,t)}else{if(ey(n,r))return;wv.set(r),e.uniformMatrix3fv(this.addr,!1,wv),ty(n,r)}}function ly(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ey(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ty(n,t)}else{if(ey(n,r))return;Cv.set(r),e.uniformMatrix4fv(this.addr,!1,Cv),ty(n,r)}}function uy(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function dy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ey(n,t))return;e.uniform2iv(this.addr,t),ty(n,t)}}function fy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ey(n,t))return;e.uniform3iv(this.addr,t),ty(n,t)}}function py(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ey(n,t))return;e.uniform4iv(this.addr,t),ty(n,t)}}function my(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ey(n,t))return;e.uniform2uiv(this.addr,t),ty(n,t)}}function gy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ey(n,t))return;e.uniform3uiv(this.addr,t),ty(n,t)}}function _y(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ey(n,t))return;e.uniform4uiv(this.addr,t),ty(n,t)}}function vy(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function yy(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?vy(gv):hv,n.setTexture2D(t||a,i)}function by(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||yv,i)}function xy(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?vy(_v):bv,n.setTextureCube(t||a,i)}function Sy(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||vv,i)}function Cy(e,t){e.uniform1fv(this.addr,t)}function wy(e,t){let n=Ev(t,this.size,2);e.uniform2fv(this.addr,n)}function Ty(e,t){let n=Ev(t,this.size,3);e.uniform3fv(this.addr,n)}function Ey(e,t){let n=Ev(t,this.size,4);e.uniform4fv(this.addr,n)}function e2(e,t){let n=Ev(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function t2(e,t){let n=Ev(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function n2(e,t){let n=Ev(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function r2(e,t){e.uniform1iv(this.addr,t)}function i2(e,t){e.uniform2iv(this.addr,t)}function a2(e,t){e.uniform3iv(this.addr,t)}function o2(e,t){e.uniform4iv(this.addr,t)}function s2(e,t){e.uniform1uiv(this.addr,t)}function c2(e,t){e.uniform2uiv(this.addr,t)}function l2(e,t){e.uniform3uiv(this.addr,t)}function u2(e,t){e.uniform4uiv(this.addr,t)}function d2(e,t,n){let r=this.cache,i=t.length,a=ny(n,i),o;ey(r,a)||(e.uniform1iv(this.addr,a),ty(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?vy(gv):hv;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function f2(e,t,n){let r=this.cache,i=t.length,a=ny(n,i);ey(r,a)||(e.uniform1iv(this.addr,a),ty(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||yv,a[e])}function p2(e,t,n){let r=this.cache,i=t.length,a=ny(n,i),o;ey(r,a)||(e.uniform1iv(this.addr,a),ty(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?vy(_v):bv;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function m2(e,t,n){let r=this.cache,i=t.length,a=ny(n,i);ey(r,a)||(e.uniform1iv(this.addr,a),ty(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||vv,a[e])}var h2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return ry;case 35664:return iy;case 35665:return ay;case 35666:return oy;case 35674:return sy;case 35675:return cy;case 35676:return ly;case 5124:case 35670:return uy;case 35667:case 35671:return dy;case 35668:case 35672:return fy;case 35669:case 35673:return py;case 5125:return my;case 36294:return hy;case 36295:return gy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return yy;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return xy;case 36289:case 36303:case 36311:case 36292:return Sy}}(t.type)}},g2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Cy;case 35664:return wy;case 35665:return Ty;case 35666:return Ey;case 35674:return e2;case 35675:return t2;case 35676:return n2;case 5124:case 35670:return r2;case 35667:case 35671:return i2;case 35668:case 35672:return a2;case 35669:case 35673:return o2;case 5125:return s2;case 36294:return c2;case 36295:return l2;case 36296:return u2;case 35678:case 36198:case 36298:case 36306:case 35682:return d2;case 35679:case 36299:case 36307:return f2;case 35680:case 36300:case 36308:case 36293:return p2;case 36289:case 36303:case 36311:case 36292:return m2}}(t.type)}},_2=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},v2=/(\w+)(\])?(\[|\.)?/g;function y2(e,t){e.seq.push(t),e.map[t.id]=t}function b2(e,t,n){let r=e.name,i=r.length;for(v2.lastIndex=0;;){let a=v2.exec(r),o=v2.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){y2(n,l===void 0?new h2(s,e,t):new g2(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new _2(s),y2(n,e)),n=e}}}var x2=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);b2(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function S2(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var C2=37297,w2=0,T2=new Z;function E2(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var e4={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},t4=new X;function n4(e){return e!==``}function r4(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function i4(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a4=/^[ \t]*#include +<([\w\d./]+)>/gm;function o4(e){return e.replace(a4,s4)}function s4(e,t){let n=i0[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return o4(n)}var c4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l4(e){return e.replace(c4,u4)}function u4(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function d4(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var f4={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},p4={302:`ENVMAP_MODE_REFRACTION`},m4={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function h4(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return f4[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:p4[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:m4[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(n4).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n4).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n4).join(`
`)).length>0&&(g+=`
`)):(h=[d4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(n4).join(`
`),g=[d4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:i0.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=e4[t];return n===void 0?(q(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,i0.colorspace_pars_fragment,function(e,t){let n=function(e){wu._getMatrix(T2,wu.workingColorSpace,e);let t=`mat3( ${T2.elements.map(e=>e.toFixed(4))} )`;switch(wu.getTransfer(e)){case bl:return[t,`LinearTransferOETF`];case xl:return[t,`sRGBTransferOETF`];default:return q(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(wu.getLuminanceCoefficients(t4),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${t4.x.toFixed(4)}, ${t4.y.toFixed(4)}, ${t4.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(n4).join(`
`)),o=o4(o),o=r4(o,n),o=i4(o,n),s=o4(s),s=r4(s,n),s=i4(s,n),o=l4(o),s=l4(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=S2(i,i.VERTEX_SHADER,v),x=S2(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=E2(i,b,`vertex`),n=E2(i,x,`fragment`);J(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):q(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new x2(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,C2)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=w2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var g4=0,_4=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new v4(e),t.set(e,n)),n}},v4=class{constructor(e){this.id=g4++,this.code=e,this.usedTimes=0}};function y4(e,t,n,r,i,a){let o=new wd,s=new _4,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&q(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=h0[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,F=!!x,I=F&&x.isPMREMTexture===!0,ne=!!i.aoMap,L=!!i.lightMap,R=!!i.bumpMap&&i.wireframe===!1,z=!!i.normalMap,re=!!i.displacementMap,ie=!!i.emissiveMap,ae=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=se&&!!i.anisotropyMap,ge=ce&&!!i.clearcoatMap,_e=ce&&!!i.clearcoatNormalMap,ve=ce&&!!i.clearcoatRoughnessMap,B=le&&!!i.diffuseRoughnessMap,ye=fe&&!!i.iridescenceMap,be=fe&&!!i.iridescenceThicknessMap,xe=pe&&!!i.sheenColorMap,V=pe&&!!i.sheenRoughnessMap,Se=!!i.specularMap,H=!!i.specularColorMap,U=!!i.specularIntensityMap,Ce=me&&!!i.transmissionMap,we=me&&!!i.thicknessMap,Te=!!i.gradientMap,Ee=!!i.alphaMap,et=i.alphaTest>0,tt=!!i.alphaHash,nt=!!i.extensions,rt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(rt=e.toneMapping);let it=I?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,at={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:wu.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:F,envMapMode:F&&x.mapping,envMapPMREM:I,envMapMaxLod:I?it.length-1:null,envMapSize:I?it[0].width:null,aoMap:ne,lightMap:L,bumpMap:R,normalMap:z,displacementMap:re,emissiveMap:ie,normalMapObjectSpace:z&&i.normalMapType===1,normalMapTangentSpace:z&&i.normalMapType===0,packedNormalMap:z&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ae,roughnessMap:oe,anisotropy:se,anisotropyMap:he,clearcoat:ce,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:B,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:pe,sheenColorMap:xe,sheenRoughnessMap:V,specularMap:Se,specularColorMap:H,specularIntensityMap:U,transmission:me,transmissionMap:Ce,thicknessMap:we,gradientMap:Te,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ee,alphaTest:et,alphaHash:tt,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:L&&p(i.lightMap.channel),bumpMapUv:R&&p(i.bumpMap.channel),normalMapUv:z&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:ie&&p(i.emissiveMap.channel),metalnessMapUv:ae&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:B&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:V&&p(i.sheenRoughnessMap.channel),specularMapUv:Se&&p(i.specularMap.channel),specularColorMapUv:H&&p(i.specularColorMap.channel),specularIntensityMapUv:U&&p(i.specularIntensityMap.channel),transmissionMapUv:Ce&&p(i.transmissionMap.channel),thicknessMapUv:we&&p(i.thicknessMap.channel),alphaMapUv:Ee&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(z||se),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||Ee),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&z===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:rt,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&wu.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&i.emissiveMap.isVideoTexture===!0&&wu.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:nt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(nt&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=h0[t];n=xg.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new h4(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function b4(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function x4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function S4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function C4(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||x4),r.length>1&&r.sort(t||S4),i.length>1&&i.sort(t||S4)}}}function w4(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new C4,e.set(t,[i])):n>=r.length?(i=new C4,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function T4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new X,color:new wf};break;case`SpotLight`:n={position:new X,direction:new X,color:new wf,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new X,color:new wf,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new X,skyColor:new wf,groundColor:new wf};break;case`RectAreaLight`:n={color:new wf,position:new X,halfWidth:new X,halfHeight:new X}}return e[t.id]=n,n}}}var E4=0;function e3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function t3(e){let t=new T4,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new X,a=new pd,o=new pd;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(e3);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=E4++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function n3(e){let t=new t3(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function r3(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new n3(e),t.set(n,[a])):r>=i.length?(a=new n3(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var i3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a3=`uniform sampler2D shadow_pass;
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
}`,o3=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],s3=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],c3=new pd,l3=new X,u3=new X;function d3(e,t,n){let r=new ag,i=new Y,a=new Y,o=new cd,s=new t_,c=new n_,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new wg({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Y},radius:{value:4}},vertexShader:i3,fragmentShader:a3}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Cm;m.setAttribute(`position`,new om(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Eh(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(q(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){q(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){q(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ud(i.x,i.y,{format:Ts,type:fs,minFilter:ns,magFilter:ns,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new lg(i.x,i.y,ds),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=xs,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Eo,d.map.depthTexture.magFilter=Eo}else l.isPointLight?(d.map=new a0(i.x),d.map.depthTexture=new ug(i.x,us)):(d.map=new ud(i.x,i.y),d.map.depthTexture=new lg(i.x,i.y,us)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=xs,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ns,d.map.depthTexture.magFilter=ns):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Eo,d.map.depthTexture.magFilter=Eo);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),l3.setFromMatrixPosition(l.matrixWorld),e.position.copy(l3),u3.copy(e.position),u3.add(o3[t]),e.up.copy(s3[t]),e.lookAt(u3),e.updateMatrixWorld(),n.makeTranslation(-l3.x,-l3.y,-l3.z),c3.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(c3,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ud(i.x,i.y,{format:Ts,type:fs}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function f3(e,t){let n=new function(){let t=!1,n=new cd,r=null,i=new cd(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?R(e.DEPTH_TEST):z(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ru[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?R(e.STENCIL_TEST):z(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new wf(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),F=new cd().fromArray(P),I=new cd().fromArray(te);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let L={};L[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),L[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),L[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),R(e.DEPTH_TEST),r.setFunc(3),oe(!1),se(1),R(e.CULL_FACE),ae(0);function R(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function z(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let re={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};re[103]=e.MIN,re[104]=e.MAX;let ie={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ae(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(z(e.BLEND),p=!1);else if(p===!1&&(R(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:J(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:J(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:J(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:J(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(re[n],re[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ie[r],ie[i],ie[o],ie[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function oe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function se(t){t===0?z(e.CULL_FACE):(R(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ce(t,n,i){t?(R(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):z(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:R,disable:z,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ae,setMaterial:function(t,a){t.side===2?z(e.CULL_FACE):R(e.CULL_FACE);let o=t.side===1;a&&(o=!o),oe(o),t.blending===1&&t.transparent===!1?ae(0):ae(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?R(e.SAMPLE_ALPHA_TO_COVERAGE):z(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:oe,setCullFace:se,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ce,setScissorTest:function(t){t?R(e.SCISSOR_TEST):z(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||L[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new wf(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,F.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function p3(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Y,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Tl(`canvas`)}function v(e,t,n){let r=1,i=ue(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),q(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&q(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];q(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||q(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?bl:wu.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,q(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)q(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)q(`WebGLRenderer: Texture marked for update but image is incomplete`);else{R(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ne(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=wu.getPrimaries(wu.workingColorSpace),r=o.colorSpace===``?null:wu.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=le(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(I(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===Ss,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ue(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let P={[Co]:e.REPEAT,[wo]:e.CLAMP_TO_EDGE,[To]:e.MIRRORED_REPEAT},te={[Eo]:e.NEAREST,[es]:e.NEAREST_MIPMAP_NEAREST,[ts]:e.NEAREST_MIPMAP_LINEAR,[ns]:e.LINEAR,[rs]:e.LINEAR_MIPMAP_NEAREST,[is]:e.LINEAR_MIPMAP_LINEAR},F={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function I(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&nu(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Eo,s=s!==1003&&s!==1006&&a.mipmaps.length>0?es:Eo),e.texParameteri(n,e.TEXTURE_WRAP_S,P[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,P[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,P[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,te[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,te[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,F[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ne(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function L(e,t,n){return Math.floor(Math.floor(e/n)/t)}function R(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ne(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=wu.getPrimaries(wu.workingColorSpace),r=o.colorSpace===``?null:wu.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=le(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);I(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===Ss,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=L(n.start,r.width,4),c=L(t.start,r.width,4);n.start<=i+1&&a===c&&L(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=t0(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=t0(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ue(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ue(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function z(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function re(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ie(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=se(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ae(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ie(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ie(i.__webglFramebuffer[0],t,0):ie(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),re(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),re(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let oe=[];function se(e){return Math.min(i.maxSamples,e.samples)}function ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function le(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(wu.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&q(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):J(`WebGLTextures: Unsupported texture color space:`,n)),t}function ue(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&q(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?R(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?R(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&z(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ae(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),re(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),I(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)z(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else z(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),I(c,a),z(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),I(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)z(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else z(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ae(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(oe.length=0,oe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&oe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,oe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=z,this.useMultisampledRTT=ce,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function m3(e,t){return{convert:function(n,r=``){let i,a=wu.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var h3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g3=`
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

}`,_3=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new dg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wg({vertexShader:h3,fragmentShader:g3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Eh(new mg(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},v3=class extends iu{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new _3,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new Y,C=null,w=null,T=new c1;T.viewport=new cd;let E=new c1;E.viewport=new cd;let D=[T,E],O=new h1,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new yf,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new yf,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new yf,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&q(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&q(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Ss:xs,a=_.stencil?hs:us);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ud(d.textureWidth,d.textureHeight,{format:bs,type:as,depthTexture:new lg(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ud(f.framebufferWidth,f.framebufferHeight,{format:bs,type:as,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=cu*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let P=null,te=new n0;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new c1,o.layers.enable(n),o.viewport=new cd,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new dg,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},y3=new pd,b3=new Z;b3.set(-1,0,0,0,1,0,0,0,1);function x3(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(y3.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(b3),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,bg(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function S3(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?q(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):q(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var C3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),w3=null,T3=class{constructor(e={}){let{canvas:t=function(){let e=Tl(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=as}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ec,Es,ws]),g=new Set([as,us,cs,hs,ps,ms]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=vl;let j=0,M=0,N=null,ee=-1,P=null,te=new cd,F=new cd,I=null,ne=new wf(0),L=0,R=t.width,z=t.height,re=1,ie=null,ae=null,oe=new cd(0,0,R,z),se=new cd(0,0,R,z),ce=!1,le=new ag,ue=new sg,de=!1,fe=!1,pe=new pd,me=new X,he=new cd,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function ve(){return N===null?re:1}let B=n;function ye(e,n){return t.getContext(e,n)}let be,xe,V,Se,H,U,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,W,dt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,mt,!1),t.addEventListener(`webglcontextrestored`,ht,!1),t.addEventListener(`webglcontextcreationerror`,gt,!1),B===null){let t=`webgl2`;if((B=ye(t,e))===null)throw ye(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ft()}catch(e){throw t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),J(`WebGLRenderer: `+e.message),e}function ft(){be=new sv(B),be.init(),ut=new m3(B,be),xe=new S0(B,be,e,ut),V=new f3(B,be),xe.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),O=B.createFramebuffer(),k=B.createFramebuffer(),A=B.createFramebuffer(),Se=new uv(B),H=new b4,U=new p3(B,be,V,H,xe,ut,Se),Ce=new ov(T),we=new r0(B),W=new b0(B,we),Te=new cv(B,we,Se,W),Ee=new fv(B,Te,we,W,Se),st=new dv(B,xe,U),it=new C0(H),et=new y4(T,Ce,be,xe,W,it),tt=new x3(T,H),nt=new w4,rt=new r3(be),ot=new y0(T,Ce,V,Ee,p,s),at=new d3(T,Ee,xe),dt=new S3(B,Se,xe,V),ct=new x0(B,be,Se),lt=new lv(B,be,Se),Se.programs=et.programs,T.capabilities=xe,T.extensions=be,T.properties=H,T.renderLists=nt,T.shadowMap=at,T.state=V,T.info=Se}m!==1009&&(w=new mv(m,t.width,t.height,o,r,i));let pt=new v3(T,B);function mt(e){e.preventDefault(),eu(`WebGLRenderer: Context Lost.`),E=!0}function ht(){eu(`WebGLRenderer: Context Restored.`),E=!1;let e=Se.autoReset,t=at.enabled,n=at.autoUpdate,r=at.needsUpdate,i=at.type;ft(),Se.autoReset=e,at.enabled=t,at.autoUpdate=n,at.needsUpdate=r,at.type=i}function gt(e){J(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _t(e){let t=e.target;t.removeEventListener(`dispose`,_t),function(e){(function(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){et.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&et.releaseShaderCache(e)})(e),H.remove(e)}(t)}function vt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),de===!0&&it.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,tn(e,t,r),e.side=0,e.needsUpdate=!0,tn(e,t,r),e.side=2):tn(e,t,r)}this.xr=pt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=be.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=be.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(e){e!==void 0&&e!==re&&(re=e,this.setSize(R,z,!1))},this.getSize=function(e){return e.set(R,z)},this.setSize=function(e,n,r=!0){pt.isPresenting?q(`WebGLRenderer: Can't change size while VR device is presenting.`):(R=e,z=n,t.width=Math.floor(e*re),t.height=Math.floor(n*re),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(R*re,z*re).floor()},this.setDrawingBufferSize=function(e,n,r){R=e,z=n,re=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)J(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){q(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(oe)},this.setViewport=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),V.viewport(te.copy(oe).multiplyScalar(ve()).round())},this.getScissor=function(e){return e.copy(se)},this.setScissor=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),V.scissor(F.copy(se).multiplyScalar(ve()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(e){V.setScissorTest(ce=e)},this.setOpaqueSort=function(e){ie=e},this.setTransparentSort=function(e){ae=e},this.getClearColor=function(e){return e.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ot.getClearColor(),r=ot.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,B.clearBufferuiv(B.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,B.clearBufferiv(B.COLOR,0,v))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),w!==null&&w.dispose(),ot.dispose(),nt.dispose(),rt.dispose(),U.dispose(),H.dispose(),Ce.dispose(),Ee.dispose(),Te.dispose(),W.dispose(),dt.dispose(),et.dispose(),pt.dispose(),pt.removeEventListener(`sessionstart`,bt),pt.removeEventListener(`sessionend`,xt),G.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ge);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ge),U.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:wu.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ce.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),b=x.state.lights;if(de===!0&&(fe===!0||e!==P)){let t=e===P&&r.id===ee;it.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==it.numPlanes||v.numIntersection!==it.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===en(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):tn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(V.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||P!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(B,`projectionMatrix`,e.projectionMatrix),A.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(B,me.setFromMatrixPosition(e.matrixWorld)),xe.logarithmicDepthBuffer&&A.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(B,`sunShadowMap`,b.state.sunShadowMap,U),b.state.directionalShadowMap.length>0&&A.setValue(B,`directionalShadowMap`,b.state.directionalShadowMap,U),b.state.spotShadowMap.length>0&&A.setValue(B,`spotShadowMap`,b.state.spotShadowMap,U),b.state.pointShadowMap.length>0&&A.setValue(B,`pointShadowMap`,b.state.pointShadowMap,U)),i.isSkinnedMesh){A.setOptional(B,i,`bindMatrix`),A.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(B,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(A.setOptional(B,i,`batchingTexture`),A.setValue(B,`batchingTexture`,i._matricesTexture,U),A.setOptional(B,i,`batchingIdTexture`),A.setValue(B,`batchingIdTexture`,i._indirectTexture,U),A.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(B,`batchingColorTexture`,i._colorsTexture,U));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&st.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(w3===null&&(w3=new tg(C3,16,16,Ts,fs),w3.name=`DFG_LUT`,w3.minFilter=ns,w3.magFilter=ns,w3.wrapS=wo,w3.wrapT=wo,w3.generateMipmaps=!1,w3.needsUpdate=!0),w3)),O){if(A.setValue(B,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&tt.refreshFogUniforms(j,a),tt.refreshMaterialUniforms(j,r,re,z,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}x2.upload(B,nn(v),j,U)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(x2.upload(B,nn(v),j,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(B,`center`,i.center),A.setValue(B,`modelViewMatrix`,i.modelViewMatrix),A.setValue(B,`normalMatrix`,i.normalMatrix),A.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dt.update(n,w),dt.bind(n,w)}}return w}(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Te.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;W.setup(i,r,s,n,c);let h,g=ct;if(c!==null&&(h=we.get(c),(g=lt).setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*ve()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*ve()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(be.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?we.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=rt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),fe=this.localClippingEnabled,(de=it.init(this.clippingPlanes,fe))===!0&&it.setGlobalState(this.clippingPlanes,t),D!==null&&at.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vt(o,n,t,e),r.add(o)}else vt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}be.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yt=null;function bt(){G.stop()}function xt(){G.start()}let G=new n0;function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ue:le;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&he.setFromMatrixPosition(e.matrixWorld).applyMatrix4(pe);let i=Ee.update(e),a=e.material;a.visible&&b.push(e,i,a,n,he.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ue:le;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ee.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),he.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),he.copy(e.boundingSphere.center)),he.applyMatrix4(e.matrixWorld).applyMatrix4(pe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,he.z,s,t)}}else a.visible&&b.push(e,i,a,n,he.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),de===!0&&it.setGlobalState(T.clippingPlanes,n),r&&V.viewport(te.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=be.has(`EXT_color_buffer_half_float`)||be.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ud(1,1,{generateMipmaps:!0,type:e?fs:as,minFilter:is,samples:Math.max(4,xe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wu.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ne),(L=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),_e&&ot.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),de===!0&&it.setGlobalState(T.clippingPlanes,r),Tt(e,n,r),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),be.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Et(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ne,L),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Et(o,t,n,s,l,c)}}function Et(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function en(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function tn(e,t,n){t.isScene!==!0&&(t=ge);let r=H.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=et.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=et.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ce.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_t),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rn(e,s),d}else s.uniforms=et.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=et.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=it.uniform),rn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=en(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function nn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=x2.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rn(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function an(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=xe.textureFormatReadable(e.format),t.__typeReadable=xe.textureTypeReadable(e.type)),t}G.setAnimationLoop(function(e){yt&&yt(e)}),typeof self<`u`&&G.setContext(self),this.setAnimationLoop=function(e){yt=e,pt.setAnimationLoop(e),e===null?G.stop():G.start()},pt.addEventListener(`sessionstart`,bt),pt.addEventListener(`sessionend`,xt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){J(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=pt.enabled===!0&&pt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(t),t=pt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=rt.get(e,C.length),x.init(t),x.state.textureUnits=U.getTextureUnits(),C.push(x),pe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ue.setFromArrayCamera(t):le.setFromProjectionMatrix(pe,wl,t.reversedDepth),fe=this.localClippingEnabled,de=it.init(this.clippingPlanes,fe),b=nt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,T.sortObjects)}St(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ie,ae),(_e=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1)&&ot.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),de===!0&&it.beginShadows();let i=x.state.shadowsArray;if(at.render(i,e,t),de===!0&&it.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wt(n,r,e,i[t]);_e&&ot.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(b,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),_e&&ot.render(e),Ct(b,e,t)}N!==null&&M===0&&(U.updateMultisampleRenderTarget(N),U.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),W.resetDefaultState(),ee=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],U.setTextureUnits(x.state.textureUnits),de===!0&&it.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),F.copy(e.scissor),I=e.scissorTest,V.viewport(te),V.scissor(F),V.setScissorTest(I),ee=-1;return}if(o.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(o.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),F.copy(e.scissor),I=e.scissorTest}else te.copy(oe).multiplyScalar(re).round(),F.copy(se).multiplyScalar(re).round(),I=ce;if(n!==0&&(r=O),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(te),V.scissor(F),V.setScissorTest(I),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=H.get(e.textures[r]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){J(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=an(o);if(u.__formatReadable===!1){J(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){J(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,ut.convert(c),ut.convert(l),a)}finally{V.bindFramebuffer(B.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let f=an(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,ut.convert(u),ut.convert(d),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(B.READ_FRAMEBUFFER,o);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(p),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),V.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ut.convert(t.format),_=ut.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,k),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,V.reset(),W.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return wl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wu._getDrawingBufferColorSpace(e),t.unpackColorSpace=wu._getUnpackColorSpace()}},E3={type:`change`},e6={type:`start`},t6={type:`end`},n6=new sh,r6=new eh,i6=Math.cos(70*_u.DEG2RAD),a6=new X,o6=2*Math.PI,s6={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},c6=1e-6,l6=class extends e0{constructor(e,t=null){super(e,t),this.state=s6.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:xo.ROTATE,MIDDLE:xo.DOLLY,RIGHT:xo.PAN},this.touches={ONE:So.ROTATE,TWO:So.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new vu,this._lastTargetPosition=new X,this._quat=new vu().setFromUnitVectors(e.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new E1,this._sphericalDelta=new E1,this._scale=1,this._panOffset=new X,this._rotateStart=new Y,this._rotateEnd=new Y,this._rotateDelta=new Y,this._panStart=new Y,this._panEnd=new Y,this._panDelta=new Y,this._dollyStart=new Y,this._dollyEnd=new Y,this._dollyDelta=new Y,this._dollyDirection=new X,this._mouse=new Y,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=d6.bind(this),this._onPointerDown=u6.bind(this),this._onPointerUp=f6.bind(this),this._onContextMenu=y6.bind(this),this._onMouseWheel=h6.bind(this),this._onKeyDown=g6.bind(this),this._onTouchStart=_6.bind(this),this._onTouchMove=v6.bind(this),this._onMouseDown=p6.bind(this),this._onMouseMove=m6.bind(this),this._interceptControlDown=b6.bind(this),this._interceptControlUp=x6.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=s6.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(E3),this.update(),this.state=s6.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;a6.copy(t).sub(this.target),a6.applyQuaternion(this._quat),this._spherical.setFromVector3(a6),this.autoRotate&&this.state===s6.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=o6:n>Math.PI&&(n-=o6),r<-Math.PI?r+=o6:r>Math.PI&&(r-=o6),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(a6.setFromSpherical(this._spherical),a6.applyQuaternion(this._quatInverse),t.copy(this.target).add(a6),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=a6.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new X(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new X(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=a6.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(n6.origin.copy(this.object.position),n6.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(n6.direction))<i6?this.object.lookAt(this.target):(r6.setFromNormalAndCoplanarPoint(this.object.up,this.target),n6.intersectPlane(r6,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>c6||8*(1-this._lastQuaternion.dot(this.object.quaternion))>c6||this._lastTargetPosition.distanceToSquared(this.target)>c6?(this.dispatchEvent(E3),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?o6/60/60*this.autoRotateSpeed:o6/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){a6.setFromMatrixColumn(t,0),a6.multiplyScalar(-e),this._panOffset.add(a6)}_panUp(e,t){this.screenSpacePanning===!0?a6.setFromMatrixColumn(t,1):(a6.setFromMatrixColumn(t,0),a6.crossVectors(this.object.up,a6)),a6.multiplyScalar(e),this._panOffset.add(a6)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;a6.copy(r).sub(this.target);let i=a6.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(o6*this._rotateDelta.x/t.clientHeight),this._rotateUp(o6*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(o6*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-o6*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(o6*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-o6*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(o6*this._rotateDelta.x/t.clientHeight),this._rotateUp(o6*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Y,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function u6(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function d6(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function f6(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(t6),this.state=s6.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function p6(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case xo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=s6.DOLLY;break;case xo.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=s6.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=s6.ROTATE}break;case xo.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=s6.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=s6.PAN}break;default:this.state=s6.NONE}this.state!==s6.NONE&&this.dispatchEvent(e6)}function m6(e){switch(this.state){case s6.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case s6.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case s6.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function h6(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===s6.NONE&&(e.preventDefault(),this.dispatchEvent(e6),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(t6))}function g6(e){this.enabled!==!1&&this._handleKeyDown(e)}function _6(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case So.ROTATE:if(this.enableRotate===!1){this.state=s6.NONE;break}this._handleTouchStartRotate(e),this.state=s6.TOUCH_ROTATE;break;case So.PAN:if(this.enablePan===!1){this.state=s6.NONE;break}this._handleTouchStartPan(e),this.state=s6.TOUCH_PAN;break;default:this.state=s6.NONE}break;case 2:switch(this.touches.TWO){case So.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=s6.TOUCH_DOLLY_PAN;break;case So.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=s6.TOUCH_DOLLY_ROTATE;break;default:this.state=s6.NONE}break;default:this.state=s6.NONE}this.state!==s6.NONE&&this.dispatchEvent(e6)}function v6(e){switch(this._trackPointer(e),this.state){case s6.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case s6.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case s6.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case s6.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=s6.NONE}}function y6(e){this.enabled!==!1&&e.preventDefault()}function b6(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function x6(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var S6={chrome:[`#e8eaec`,1,.08],black:[`#101113`,.3,.35],body:[`#15171a`,.3,.4],gold:[`#d6a23c`,1,.2],carbon:[`#1b1d20`,.5,.28]},C6={hero:[-38,11,1],front:[-18,8,.88],side:[-90,6,1],rear:[-146,13,.98],wheel:[-68,4,.72],top:[-40,38,1.08]};function w6(e){let t=new Ef;t.add(new Eh(new hg(20,32,16),new wg({side:1,vertexShader:`varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec3 p; void main(){ float h = p.y; vec3 c = mix(vec3(.24), vec3(.34), smoothstep(-.05,.5,h)); c = mix(vec3(.16), c, smoothstep(-.12,.02,h)); gl_FragColor = vec4(c,1.); }`})));let n=(e,n,r,i)=>{let a=new Eh(new mg(e,n),new ch({color:new wf(i,i,i),side:2}));a.position.set(...r),a.lookAt(0,0,0),t.add(a)};n(2.2,16,[0,9,0],4.5),n(16,2.2,[11,4.5,0],5),n(16,2.2,[-11,4.5,0],4),n(9,3,[0,4,13],3.5),n(9,2,[0,5,-13],3);let r=new av(e),i=r.fromScene(t,.015).texture;return r.dispose(),i}var T6=class{host;renderer;scene=new Ef;cam=new c1(28,1,.1,80);ctl;car=new _f;mats=new Map;floor;size=4.6;tall=1.4;sun=new d1(`#fff`,1.1);midZ=.6;midY=0;goal=null;dirty=!0;bump=0;boing=!1;skins=new Map;bg=new wf(`#d9d9d6`);bgGoal=new wf(`#d9d9d6`);beams=new _f;lightsOn=!1;model=null;calm=matchMedia(`(prefers-reduced-motion: reduce)`).matches;constructor(e){this.host=e,this.renderer=new T3({antialias:!0,preserveDrawingBuffer:!1}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,2)),this.renderer.toneMapping=7,this.renderer.toneMappingExposure=1,this.renderer.shadowMap.enabled=!0,e.append(this.renderer.domElement),this.scene.environment=w6(this.renderer),this.scene.background=this.bg;let t=this.sun;t.position.set(4,11.2,4.8),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.radius=9,Object.assign(t.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:24}),t.shadow.bias=-6e-4,t.shadow.normalBias=.03,this.scene.add(t);let n=new Eh(new pg(12,48),new gg({opacity:.22}));n.rotation.x=-Math.PI/2,n.position.y=.002,n.receiveShadow=!0,this.scene.add(n),this.floor=new Eh(new pg(12,48),new wg({transparent:!0,depthWrite:!1,uniforms:{s:{value:new Y(1,2)}},vertexShader:`varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 p; uniform vec2 s; void main(){ vec2 d = max(abs(p) - s + .35, 0.); float k = smoothstep(.75, 0., length(d)); gl_FragColor = vec4(0.,0.,0., k*k*.62); }`})),this.floor.rotation.x=-Math.PI/2,this.floor.position.y=.001,this.scene.add(this.floor),this.car.rotation.x=-Math.PI/2,this.scene.add(this.car),this.car.add(this.beams),this.ctl=new l6(this.cam,this.renderer.domElement),Object.assign(this.ctl,{enableDamping:!0,dampingFactor:.08,enablePan:!1,minPolarAngle:.25,maxPolarAngle:1.54,rotateSpeed:.7}),this.ctl.addEventListener(`start`,()=>{this.goal=null}),this.ctl.addEventListener(`change`,()=>{this.dirty=!0}),new ResizeObserver(()=>this.resize()).observe(e),this.resize(),this.renderer.domElement.addEventListener(`webglcontextlost`,()=>console.warn(`Graphics context lost`)),this.renderer.domElement.addEventListener(`webglcontextrestored`,()=>{console.warn(`Graphics context restored`),this.scene.environment=w6(this.renderer),this.dirty=!0});let r=()=>{requestAnimationFrame(r),this.frame()};r()}material(e){let t=this.mats.get(e);return t||(t=new e_,t.name=e,this.mats.set(e,t)),t}update(e,t){t&&this.rebuild(e),this.paint(e),this.dirty=!0}rebuild(e){let t=!this.model,n=this.size,r=this.tall;this.model=Cr(e);for(let e of[...this.car.children])e!==this.beams&&(this.car.remove(e),e.geometry.dispose());for(let e of this.model.parts)for(let t of e.meshes)this.car.add(this.mesh(t));let i=this.model.shape;this.size=Math.max(i.L,3.9),this.tall=(i.p.box?.z??i.H)+i.lift+.15;let a=Math.max(4,i.L*.62);Object.assign(this.sun.shadow.camera,{left:-a,right:a,top:a,bottom:-a}),this.sun.shadow.camera.updateProjectionMatrix(),this.midZ=this.tall*.44,this.midY=i.L/2-i.y0;let o=this.floor.material.uniforms.s.value;if(o.set(i.W/2+.05,i.L/2+.05),this.boing=Se(e).on,this.boing){let{lo:e,hi:t}=wr(this.model),n=t[1]-e[1],r=Math.max(4,n*.62,t[2]);this.size=Math.max(3.9,n,(t[0]-e[0])*1.15)*1.07,this.tall=t[2]+.1,this.midZ=this.tall*.46,this.midY=-(e[1]+t[1])/2,o.set((t[0]-e[0])/2,n/2),Object.assign(this.sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r}),this.sun.shadow.camera.updateProjectionMatrix()}t?this.look(`hero`,!0):(Math.abs(n-this.size)>.25||this.boing&&Math.abs(r-this.tall)>.2)&&this.look(`hero`),!t&&!this.calm&&(this.bump=1)}mesh(e){let t=new Cm;t.setAttribute(`position`,new om(e.position,3)),t.setAttribute(`normal`,new om(e.normal,3)),t.setAttribute(`uv`,new om(e.uv,2)),t.setIndex(new om(e.index,1));let n=new Eh(t,this.material(e.mat));return n.castShadow=e.mat!==`glass`,e.mat===`glass`&&(n.renderOrder=2),n}skin(e){if(e===`none`)return null;let t=this.skins.get(e);return t||(t=new tg(rt(e),256,256),this.skins.set(e,t),Object.assign(t,{wrapS:Co,wrapT:Co,colorSpace:vl,magFilter:ns,minFilter:is,generateMipmaps:!0,anisotropy:8,needsUpdate:!0})),t}paint(e){let t=(e,t,n,r,i={})=>{let a=this.material(e);a.color.set(t),Object.assign(a,{metalness:n,roughness:r,...i}),a.needsUpdate=!0},n=(e,n)=>{let r=En(mn,n.finish);t(e,n.color,r.metallic,r.roughness,{clearcoat:r.clearcoat,clearcoatRoughness:r.ccRough})};n(`paint`,e.paint),n(`roof`,e.roof),n(`accent`,e.accent);let r=Se(e),i=this.skin(r.skin);if(i){let n=En(mn,e.paint.finish);t(`paint`,`#ffffff`,n.metallic*.5,n.roughness,{clearcoat:n.clearcoat,clearcoatRoughness:n.ccRough})}if(this.material(`paint`).map=i,r.on)for(let[e,[n,r,i,a]]of Object.entries(it))t(e,n,r,i,{clearcoat:a?0:.5}),a&&(this.material(e).emissive.set(n),this.material(e).emissiveIntensity=1.6);let a=S6[e.trimFinish]??S6.black;t(`trim`,e.trimFinish===`body`?e.paint.color:a[0],a[1],a[2],{clearcoat:.6}),t(`black`,`#131416`,.1,.5),t(`under`,`#0b0b0c`,0,.95),t(`interior`,`#1d1e21`,0,.85),t(`seat`,`#2a2b2f`,0,.75),t(`tire`,`#17181a`,0,.86),t(`rim`,e.rimColor,.75,.3,{clearcoat:.7}),t(`disc`,`#9a9da1`,.95,.32),t(`caliper`,e.caliper,.1,.4,{clearcoat:1}),t(`exhaust`,`#d6d8da`,1,.15),t(`plate`,`#e9ebe6`,0,.5),t(`signal`,`#e98a1c`,0,.25,{clearcoat:1}),t(`beacon`,`#1446ff`,0,.2,{clearcoat:1}),this.material(`beacon`).emissive.set(`#0a2cff`);let o=this.material(`glass`);Object.assign(o,{transparent:!0,opacity:.38+e.tint*.57,metalness:.1,roughness:.03,side:2,depthWrite:!1,envMapIntensity:1.1}),o.color.set(`#0c1114`),this.glow();let s={h:0,s:0,l:0};new wf(e.paint.color).getHSL(s);let c=s.s<.12;this.bgGoal.setHSL(c?.1:(s.h+.47)%1,r.on?.55:c?.3:.24,s.l>.8?.5:.64),this.calm&&this.bg.copy(this.bgGoal)}glow(){let e=this.lightsOn,t=this.material(`headlight`),n=this.material(`taillight`);Object.assign(t,{metalness:.5,roughness:.12,clearcoat:1,emissiveIntensity:e?3.5:.25}),t.color.set(`#e9eef2`),t.emissive.set(`#f4f8ff`),Object.assign(n,{metalness:.1,roughness:.16,clearcoat:1,emissiveIntensity:e?2.4:.15}),n.color.set(`#b00d14`),n.emissive.set(`#ff1420`)}setLights(e){this.lightsOn=e,this.glow(),this.dirty=!0}look(e,t=!1){let[n,r,i]=C6[e],a=n*Math.PI/180,o=r*Math.PI/180,s=this.cam.aspect,c=Math.tan(this.cam.fov*Math.PI/360),l=Math.max(this.size*.52/(c*s),this.size*.27/c,this.tall*.82/c)+.8,u=l*i,d=new X(0,this.midZ,this.midY),f=new X(Math.sin(a)*Math.cos(o)*-u,d.y+Math.sin(o)*u,d.z+Math.cos(a)*Math.cos(o)*u);t||this.calm?(this.cam.position.copy(f),this.ctl.target.copy(d),this.ctl.update()):this.goal={pos:f,target:d},this.ctl.minDistance=2.2,this.ctl.maxDistance=l*1.7,this.dirty=!0}resize(){let e=this.host.clientWidth,t=this.host.clientHeight;e&&t&&(this.renderer.setSize(e,t),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.model&&this.look(`hero`,!0),this.dirty=!0)}frame(){if(this.goal){let e=this.cam.position,t=new E1().setFromVector3(e.clone().sub(this.ctl.target)),n=new E1().setFromVector3(this.goal.pos.clone().sub(this.goal.target)),r=n.theta-t.theta;r>Math.PI&&(r-=2*Math.PI),r<-Math.PI&&(r+=2*Math.PI),t.theta+=r*.09,t.phi+=(n.phi-t.phi)*.09,t.radius+=(n.radius-t.radius)*.09,this.ctl.target.lerp(this.goal.target,.09),e.setFromSpherical(t).add(this.ctl.target),Math.abs(r)<.002&&e.distanceTo(this.goal.pos)<.02&&(this.goal=null),this.dirty=!0}if(this.bump>0){this.bump=Math.max(0,this.bump-(this.boing?.03:.06));let e=Math.sin(this.bump*Math.PI*(this.boing?6:2))*this.bump;this.car.position.y=this.boing?0:Math.max(-.008,e*.012),this.car.scale.set(1-e*(this.boing?.05:0),1,1+e*(this.boing?.1:0)),this.dirty=!0}Math.abs(this.bg.r-this.bgGoal.r)+Math.abs(this.bg.g-this.bgGoal.g)+Math.abs(this.bg.b-this.bgGoal.b)>.004&&(this.bg.lerp(this.bgGoal,.08),this.dirty=!0),this.ctl.update()&&(this.dirty=!0),this.dirty&&(this.dirty=!1,this.renderer.render(this.scene,this.cam))}snapshot(e,t){let n=this.renderer,r=n.getSize(new Y),i=n.getPixelRatio(),a=this.cam.position.clone(),o=this.ctl.target.clone(),s=this.cam.aspect,c=this.goal;n.setPixelRatio(1),n.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.look(`hero`,!0),this.cam.lookAt(this.ctl.target),n.render(this.scene,this.cam);let l=n.domElement.toDataURL(`image/jpeg`,.9);return n.setPixelRatio(i),n.setSize(r.x,r.y),this.cam.aspect=s,this.cam.updateProjectionMatrix(),this.cam.position.copy(a),this.ctl.target.copy(o),this.ctl.update(),this.goal=c,this.dirty=!0,this.frame(),l}},E6=e=>document.getElementById(e),eb={get(e,t){try{return JSON.parse(localStorage.getItem(e)??`null`)??t}catch{return t}},set(e,t){try{return localStorage.setItem(e,JSON.stringify(t)),!0}catch{return!1}}},tb=!!window.claude,nb=`https://brianfietsam.github.io/OwensCarDesigner/`,rb=location.hash.startsWith(`#car=`)?wi(location.hash.slice(5)):null,$=rb??vi(eb.get(`car`,hi(Tt[0])));rb&&history.replaceState(null,``,location.pathname+location.search);var ib=[],ab=[],ob=$,sb=0,cb=!1,lb=!1,ub=null;try{ub=new T6(E6(`view`))}catch(e){console.error(`3D view unavailable`,e),E6(`view`).append(K(`p`,{cls:`note`,textContent:`This browser cannot show 3D graphics. You can still design and export your car.`,style:`padding:110px 24px`}))}var db=new Set([`paint`,`roof`,`accent`,`tint`,`rimColor`,`caliper`,`name`,`engine`,`tune`,`drive`,`gearbox`,`finalDrive`,`stiffness`,`brakes`,`abs`,`weight`]);function fb(e,t=!1){let n=$.engine.startsWith(`ev`),r=Object.keys(e).some(e=>!db.has(e));$=gi({...$,...e}),pb(r||n!==$.engine.startsWith(`ev`)),t&&t8()}function pb(e){lb||=e,cb||(cb=!0,requestAnimationFrame(()=>{cb=!1,ub?.update($,lb),lb=!1})),yb(),clearTimeout(sb),sb=window.setTimeout(mb,350)}function mb(){clearTimeout(sb),JSON.stringify(ob)!==JSON.stringify($)&&(ib=[...ib.slice(-60),ob],ab=[],ob=$,eb.set(`car`,$),vb())}function hb(e){mb(),$=e,pb(!0),mb(),r8()}function gb(e){mb();let t=e?ib:ab,n=e?ab:ib,r=t.pop();r&&(n.push($),$=ob=r,eb.set(`car`,$),lb=!0,ub?.update($,!0),lb=!1,r8())}var _b=E6(`name`);_b.oninput=()=>fb({name:_b.value.slice(0,32)}),_b.onchange=()=>{_b.value.trim()||fb({name:`My car`}),_b.value=$.name},_b.onkeydown=e=>{e.key===`Enter`&&_b.blur()};function vb(){let e=(e,t,n,r={})=>{let i=K(`button`,{cls:`icon`,type:`button`,title:t,ariaLabel:t,innerHTML:to[e],onclick:n,disabled:!!r.off});return r.on!==void 0&&i.setAttribute(`aria-pressed`,String(r.on)),i};E6(`tools`).replaceChildren(...po()?[e(`install`,`Install the app`,p8)]:[],e(`undo`,`Undo`,()=>gb(!0),{off:!ib.length}),e(`redo`,`Redo`,()=>gb(!1),{off:!ab.length}),e(`light`,`Headlights`,()=>{ub?.setLights(!ub.lightsOn),vb()},{on:!!ub?.lightsOn}),e(`sound`,`Rev the engine`,()=>{try{bo(En(ln,$.engine))}catch{a8(`Sound is not available here`)}}),e(`garage`,`Garage`,h8))}function yb(){let e=lr($),t=(e,t,n)=>K(`div`,{},K(`dt`,{textContent:e}),K(`dd`,{},t,K(`small`,{textContent:n})));E6(`specs`).replaceChildren(t(`Power`,String(e.hp),`hp`),t(`0 to 60`,Number.isFinite(e.zero60)?e.zero60.toFixed(1):`–`,`s`),t(`Top speed`,String(Math.round(e.top)),`mph`),t(`Weight`,e.mass.toLocaleString(`en-US`),`kg`))}var bb=[[`body`,`Body`,`hero`],[`paint`,`Paint`,`hero`],[`trim`,`Trim`,`front`],[`wheels`,`Wheels`,`wheel`],[`engine`,`Engine`,`rear`],[`handling`,`Handling`,`side`],[`crazy`,`Crazy`,`hero`]],xb=`body`,Sb=e=>`${Math.round(e*100)}%`,Cb=e=>`${e>=0?`+`:`−`}${Math.abs(Math.round(e*100))} cm`,wb=null,Tb=new Set([`skin`,`made`,`grip`,`steer`,`heft`,`bouncy`,`boost`,`power`]);function Eb(e,t=!1){let n=Object.keys(e).every(e=>Tb.has(e));$={...$,crazy:{...$.crazy,...e}},pb(!n),t&&t8()}var e8={body(){let e=en($.body),t=wb??e.group,n=K(`div`,{cls:`bodies`}),r=e=>{$=e,pb(!0),mb();let t=E6(`panel`).scrollTop;r8(),E6(`panel`).scrollTop=t};n.setAttribute(`role`,`radiogroup`),n.setAttribute(`aria-label`,`Body style`);for(let e of Tt.filter(e=>e.group===t)){let t=K(`button`,{type:`button`,innerHTML:vo(e)},K(`b`,{textContent:e.name}),K(`span`,{textContent:e.blurb}));t.setAttribute(`role`,`radio`),t.setAttribute(`aria-checked`,String(e.id===$.body)),t.onclick=()=>r(_a($,e.id)),n.append(t)}let i=Ca(`Kind of vehicle`,_t.map(e=>({id:e,name:e})),t,e=>{wb=e;let t=E6(`panel`).scrollTop;t8(),E6(`panel`).scrollTop=t});i.classList.add(`small`);let a=Ca(`${e.name} version`,pa(e.id).map(e=>({id:e.id,name:e.label})),$.variant,e=>r(function(e,t){let n=ma(e.body,t),r=fa.get(t)?.make(en(e.body))??{},i=fa.get(e.variant)?.make(en(e.body))??{};return{...n,crazy:e.crazy,name:ga(e,n.name),paint:r.paint||i.paint?n.paint:e.paint}}($,e)));a.classList.add(`small`);let o=dr(hi(e)),s=e=>t=>`${(e*t).toFixed(2)} m`;return[Sa(`${e.name} versions`,a),Sa(`All bodies`,i,n),Sa(`Proportions`,Ta(`Length`,mi.length,$.length,s(o.L),e=>fb({length:e})),Ta(`Width`,mi.width,$.width,s(o.W),e=>fb({width:e})),Ta(`Roof height`,mi.height,$.height,e=>`${(o.sill+(o.H-o.sill)*e).toFixed(2)} m`,e=>fb({height:e})),Ta(`Wheelbase`,mi.wheelbase,$.wheelbase,Sb,e=>fb({wheelbase:e})))]},paint(){let e=(e,t)=>[wa(t,$[e].color,t=>fb({[e]:{...$[e],color:t}})),Ca(`${t} finish`,mn,$[e].finish,t=>fb({[e]:{...$[e],finish:t}}))];return[Sa(`Body`,...e(`paint`,`Body color`)),Sa(`Roof`,Ea(`Contrast roof`,$.twoTone,e=>fb({twoTone:e},!0)),...$.twoTone?e(`roof`,`Roof color`):[]),Sa(`Stripes`,Ca(`Stripes`,_n,$.stripes,e=>fb({stripes:e},!0)),...$.stripes===`none`?[]:e(`accent`,`Stripe color`)),Sa(`Glass`,Ta(`Window tint`,mi.tint,$.tint,Sb,e=>fb({tint:e})))]},trim(){let e=(e,t,n)=>Sa(e,Ca(e,n,String($[t]),e=>fb({[t]:e}))),t=(e,t)=>Ea(e,!!$[t],e=>fb({[t]:e}));return[e(`Trim finish`,`trimFinish`,gn),e(`Grille`,`grille`,vn),e(`Headlights`,`lights`,yn),e(`Taillights`,`tail`,bn),e(`Spoiler`,`spoiler`,xn),e(`Hood`,`hood`,Cn),e(`On the roof`,`topper`,Sn),...$.engine.startsWith(`ev`)?[]:[e(`Exhaust`,`exhaust`,wn)],Sa(`Add-ons`,K(`div`,{cls:`switches`},t(`Side skirts`,`skirts`),t(`Fender flares`,`flares`),t(`Roof rack`,`rack`),t(`Bull bar`,`bullbar`),t(`Roof light bar`,`lightbar`),t(`Rear spare wheel`,`spare`)))]},wheels(){return[Sa(`Wheel design`,Ca(`Wheel design`,pn,$.rim,e=>fb({rim:e}))),Sa(`Wheel color`,wa(`Wheel color`,$.rimColor,e=>fb({rimColor:e}))),Sa(`Tires`,Ca(`Tires`,fn,$.tire,e=>fb({tire:e}))),Sa(`Size`,Ta(`Wheel size`,mi.rimSize,$.rimSize,e=>`${Math.round(e)} in`,e=>fb({rimSize:Math.round(e)})),Ta(`Tire height`,mi.tireSize,$.tireSize,e=>`${Math.round(ar({...$,tireSize:e})*200/2.54)} in`,e=>fb({tireSize:e})),Ta(`Tire width`,mi.tireWidth,$.tireWidth,e=>`${Math.round(dr({...$,tireWidth:e}).tw*1e3/5)*5} mm`,e=>fb({tireWidth:e}))),Sa(`Brake calipers`,wa(`Caliper color`,$.caliper,e=>fb({caliper:e})))]},engine(){let e=En(ln,$.engine).kind===`electric`;return[Sa(`Engine`,function(e,t,n,r){let i=ya(K(`div`,{cls:`list`}),e);for(let e of t){let t=ba(K(`button`,{},K(`b`,{textContent:e.name}),K(`em`,{textContent:e.value??``}),K(`span`,{textContent:e.note??``})),e.id===n);t.onclick=()=>{xa(i,t),r(e.id)},i.append(t)}return i}(`Engine`,ln.map(e=>({...e,value:(e=>`${lr({...gi({...$,engine:e}),tune:1}).hp} hp`)(e.id)})),$.engine,t=>fb({engine:t},e!==t.startsWith(`ev`)))),Sa(`Tuning`,Ta(`Power`,mi.tune,$.tune,Sb,e=>fb({tune:e})),Ta(`Gearing`,mi.finalDrive,$.finalDrive,e=>`${cr({...$,finalDrive:e}).toFixed(2)}, ${e<3.3?`top speed`:e>4.1?`acceleration`:`balanced`}`,e=>fb({finalDrive:e}))),Sa(`Driven wheels`,Ca(`Driven wheels`,dn,$.drive,e=>fb({drive:e}))),e?Sa(`Gearbox`,K(`p`,{cls:`note`,textContent:`Electric cars run one gear, so there is nothing to shift.`})):Sa(`Gearbox`,Ca(`Gearbox`,un.filter(e=>e.id!==`ev`),$.gearbox,e=>fb({gearbox:e})))]},crazy(){let e=$.crazy,t=pe,n=e=>`${e.toFixed(1)}×`,r=Ea(`Crazy mode`,e.on,t=>{t&&JSON.stringify({...e,on:!1})===JSON.stringify(V())?hb({...Si($),name:$.name}):Eb({on:t},!0),ub?.look(`hero`)});if(r.classList.add(`crazy-on`),!e.on)return[r,K(`p`,{cls:`note`,textContent:`Bend it, put it on donuts, give it googly eyes and a rocket. It all goes to BeamNG with you, and your normal car is safe when you switch this off.`})];let i=(t,n,r,i=!1)=>Ca(t,r,e[n],e=>Eb({[n]:e},i)),a=(r,i)=>Ta(r,t[i],e[i],n,e=>Eb({[i]:Math.abs(e-1)<.04?1:e}));return[K(`div`,{cls:`group`},r,K(`div`,{cls:`row`,style:`margin:0`},K(`button`,{cls:`btn`,type:`button`,innerHTML:to.dice,onclick:()=>{let e=E6(`panel`).scrollTop;hb(Si($)),E6(`panel`).scrollTop=e}},`Crazier!`),K(`button`,{cls:`btn`,type:`button`,onclick:()=>hb({...$,crazy:{...V(),on:!0}})},`Start over`))),Sa(`Stick things on`,function(e,t,n,r){let i=K(`div`,{cls:`chips`}),a=new Set(n);i.setAttribute(`role`,`group`),i.setAttribute(`aria-label`,e);for(let e of t){let n=K(`button`,{type:`button`,textContent:e.name});n.setAttribute(`aria-pressed`,String(a.has(e.id))),n.onclick=()=>{a.delete(e.id)||a.add(e.id),n.setAttribute(`aria-pressed`,String(a.has(e.id))),r(t.map(e=>e.id).filter(e=>a.has(e)))},i.append(n)}return i}(`Stick things on`,_e,e.stuff,e=>Eb({stuff:e})),Ta(`How big`,t.stuffSize,e.stuffSize,n,e=>Eb({stuffSize:e}))),Sa(`Bend it`,i(`Bend it`,`bend`,me,!0),...e.bend===`none`?[]:[Ta(`How much`,t.bendAmt,e.bendAmt,Sb,e=>Eb({bendAmt:e}))]),Sa(`Stretch it`,a(`Long`,`long`),a(`Wide`,`fat`),a(`Tall`,`tall`),a(`Big head`,`head`)),Sa(`Silly wheels`,i(`Silly wheels`,`wheel`,he),a(`Front wheels`,`front`),a(`Back wheels`,`rear`),K(`p`,{cls:`note`,textContent:`Square wheels look square but still roll round in BeamNG.`})),Sa(`Crazy paint`,i(`Crazy paint`,`skin`,ge)),Sa(`Made of`,i(`Made of`,`made`,ve)),Sa(`Steering`,i(`Steering`,`steer`,ye)),Sa(`Tires like`,i(`Tires like`,`grip`,B)),Sa(`Heavy as`,i(`Heavy as`,`heft`,be)),Sa(`Too much power`,Ta(`Extra power`,t.power,e.power,n,e=>Eb({power:e})),K(`div`,{cls:`switches`},Ea(`Pogo suspension`,e.bouncy,e=>Eb({bouncy:e})),Ea(`Rocket boost and jump`,e.boost,e=>Eb({boost:e}))),K(`p`,{cls:`note`,textContent:`In BeamNG, press Y to blast forward and U to jump.`}))]},handling(){return[Sa(`Suspension`,Ta(`Ride height`,mi.ride,$.ride,Cb,e=>fb({ride:e})),Ta(`Stiffness`,mi.stiffness,$.stiffness,e=>`${Sb(e)}, ${e<.85?`soft`:e>1.4?`race`:`firm`}`,e=>fb({stiffness:e}))),Sa(`Brakes`,Ca(`Brakes`,Tn,$.brakes,e=>fb({brakes:e})),Ea(`Anti-lock brakes`,$.abs,e=>fb({abs:e}))),Sa(`Weight`,Ta(`Body weight`,mi.weight,$.weight,Sb,e=>fb({weight:e})))]}};function t8(){E6(`panel`).replaceChildren(...e8[xb]());for(let e of E6(`panel`).querySelectorAll(`.chips.small`)){let t=e.querySelector(`[aria-checked=true]`);t&&(e.scrollLeft=t.offsetLeft-e.offsetLeft-(e.clientWidth-t.offsetWidth)/2)}}function n8(){E6(`tabs`).replaceChildren(...bb.map(([e,t,n])=>{let r=K(`button`,{type:`button`,innerHTML:to[e]},t);return r.setAttribute(`role`,`tab`),r.setAttribute(`aria-selected`,String(e===xb)),r.onclick=()=>{xb=e,n8(),t8(),E6(`panel`).scrollTop=0,ub?.look(n)},r}))}function r8(){wb=null,_b.value=$.name,vb(),yb(),n8(),t8()}var i8=0;function a8(e,t){let n=E6(`toast`);n.replaceChildren(e),t&&n.append(K(`button`,{type:`button`,textContent:t[0],onclick:()=>{t[1](),n.classList.remove(`on`)}})),(document.querySelector(`dialog[open]`)??document.body).append(n),n.classList.add(`on`),clearTimeout(i8),i8=window.setTimeout(()=>n.classList.remove(`on`),4200)}function o8(...e){let t=K(`dialog`,{},...e),n=K(`button`,{cls:`icon x`,type:`button`,ariaLabel:`Close`,innerHTML:to.x,onclick:()=>t.close()});return t.append(n),t.onclick=e=>{e.target===t&&t.close()},t.onclose=()=>{document.body.append(E6(`toast`)),t.remove()},document.body.append(t),t.showModal(),t}async function s8(){let e=Ci($),t=tb?e:`${window.desktop?nb:location.origin+location.pathname}#car=${e}`;try{await navigator.clipboard.writeText(t),a8(tb?`Car code copied`:`Link copied`)}catch{let e=K(`input`,{value:t,readOnly:!0});o8(K(`h1`,{textContent:`Copy this`}),K(`div`,{cls:`paste`},e)),e.select()}}var c8=e=>Uint8Array.from(atob(e.split(`,`)[1]),e=>e.charCodeAt(0));async function l8(e){e.disabled=!0;let t=e.innerHTML;e.textContent=`Building your mod…`,await new Promise(e=>setTimeout(e,30));try{let{filename:e,data:t}=pi($,ub?c8(ub.snapshot(640,360)):void 0),n=new Blob([t],{type:`application/zip`});if(tb){let t=await window.claude.use(`downloads`);if(!t)throw Error(`Downloads are not available in this view`);await t.save({filename:e,data:n})}else{let t=K(`a`,{href:URL.createObjectURL(n),download:e});t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),2e4)}a8(`${e} is ready`)}catch(e){console.error(`Export failed`,e),a8(e instanceof Error&&e.message?e.message:`The download did not finish. Try again.`)}e.disabled=!1,e.innerHTML=t}var u8=e=>K(`b`,{textContent:e}),d8=()=>$.crazy.on&&$.crazy.boost?[K(`p`,{},`While driving, press `,u8(`Y`),` for rocket boost and `,u8(`U`),` to jump.`)]:[];async function f8(e){let t=window.desktop;mb(),e.disabled=!0,await new Promise(e=>setTimeout(e,30));try{let{filename:n,data:r}=pi($,ub?c8(ub.snapshot(640,360)):void 0),i=await t.sendMod(n,r),a=K(`button`,{cls:`btn`,type:`button`,textContent:`Open mods folder`,onclick:()=>void t.openMods()});if(i.ok){let e=K(`button`,{cls:`btn go`,type:`button`,textContent:`Start BeamNG.drive`});e.onclick=async()=>{a8(await t.startGame()?`Starting BeamNG.drive`:`Could not start it. Open BeamNG.drive yourself.`)},o8(K(`h1`,{textContent:`${$.name} is in BeamNG.drive`}),K(`p`,{},`In the game, open `,u8(`Vehicles`),` and search for `,u8($.name),`. If the game was already running and the car is not there, restart the game.`),...d8(),K(`p`,{cls:`note`,textContent:`Sending a car with the same name again replaces the old version.`}),K(`div`,{cls:`row`},e,a))}else if(i.reason===`no-game`){let n=K(`button`,{cls:`btn go`,type:`button`,textContent:`Choose folder`}),r=o8(K(`h1`,{textContent:`Where is BeamNG.drive?`}),K(`p`,{textContent:`Its folder was not found on this PC. If the game is new here, start it once and try again.`}),K(`p`,{},`If you moved the folder, open the BeamNG launcher and choose `,u8(`Manage User Folder`),` to see where it is, then pick that folder here.`),K(`div`,{cls:`row`},n));n.onclick=async()=>{let n=await t.chooseFolder();n===`ok`?(r.close(),f8(e)):n===`wrong`&&a8(`That does not look like a BeamNG folder`)}}else i.reason===`busy`?a8(`BeamNG.drive is using this car. Close the game and send it again.`):a8(`Could not save the car: ${i.message}`)}catch(e){console.error(`Export failed`,e),a8(`Could not send the car. Try again.`)}e.disabled=!1}function p8(){po()===`prompt`?mo():po()===`windows`?o8(K(`h1`,{textContent:`Get Owen's Car Designer for Windows`}),K(`p`,{textContent:`It puts your cars straight into BeamNG.drive, works without internet and updates itself.`}),K(`ol`,{},K(`li`,{textContent:`Download the installer and open it.`}),K(`li`,{},`If Windows says it protected your PC, choose `,u8(`More info`),`, then `,u8(`Run anyway`),`. It says that because the app has no paid certificate.`)),K(`p`,{cls:`note`,textContent:`To move a saved car over, use Copy link in the Garage here and paste it in the Garage there.`}),K(`div`,{cls:`row`},K(`a`,{cls:`btn go`,href:uo,textContent:`Download for Windows`}))):o8(K(`h1`,{textContent:`Install Owen's Car Designer`}),K(`p`,{textContent:`It gets its own icon, works without internet and updates itself.`}),K(`ol`,{},K(`li`,{},`Tap the `,K(`b`,{textContent:`Share`}),` button in your browser.`),K(`li`,{},`Choose `,K(`b`,{textContent:`Add to Home Screen`}),`.`)))}async function m8(){let e=await window.desktop.saveReport().catch(()=>`failed`);e===`saved`?a8(`Report saved`):e===`failed`&&a8(`Could not save the report`)}function h8(){mb();let e=()=>eb.get(`garage`,[]).map(e=>({spec:vi(e.spec),pic:/^data:image\/jpeg;base64,/.test(e.pic)?e.pic:``})),t=K(`div`,{cls:`cars`}),n=()=>{let r=e();t.replaceChildren(...r.map((e,t)=>K(`article`,{},K(`button`,{cls:`load`,type:`button`,onclick:()=>{hb(e.spec),u.close()}},K(`img`,{src:e.pic,alt:``}),e.spec.name),K(`button`,{cls:`icon del`,type:`button`,ariaLabel:`Remove ${e.spec.name}`,innerHTML:to.x,onclick:()=>{eb.set(`garage`,r.filter((e,n)=>n!==t)),n(),a8(`${e.spec.name} removed`,[`Undo`,()=>{eb.set(`garage`,r),n()}])}})))),r.length||t.replaceChildren(K(`p`,{cls:`note`,textContent:`No saved cars yet. Save this one to start your collection.`}))},r=K(`button`,{cls:`btn go`,type:`button`,textContent:`Save ${$.name}`});r.onclick=()=>{let t={spec:$,pic:ub?.snapshot(320,200)??``};eb.set(`garage`,[t,...e().filter(e=>e.spec.name!==$.name)])?(n(),a8(`${$.name} saved`)):a8(`This browser is out of storage space`)};let i=K(`input`,{placeholder:`Paste a car link or code`,ariaLabel:`Car link or code`,autocomplete:`off`}),a=()=>{let e=wi(i.value.trim().split(`#car=`).pop());e?(hb(e),u.close()):a8(`That is not a car code`)};i.onkeydown=e=>{e.key===`Enter`&&a()};let o=window.desktop?`Windows app`:tb?`Preview`:/^(localhost|127\.)/.test(location.hostname)?`Local`:`Production`,s=K(`dl`,{cls:`about`});for(let[e,t]of[[`Version`,`1.5.0`],[`Commit`,`867c733`],[`Environment`,o],[`Build date`,`2027-01-01`]])s.append(K(`dt`,{textContent:e}),K(`dd`,{textContent:t}));let c=K(`button`,{cls:`btn`,type:`button`,textContent:`Check for updates`});c.onclick=async()=>{c.disabled=!0,c.textContent=`Checking…`;let e=await _o();c.disabled=!1,c.textContent=e===`ready`?`Restart to update`:`Check for updates`,e===`ready`?c.onclick=go:a8(e===`current`?`You have the newest version`:`Could not check. Are you online?`)};let l=K(`button`,{cls:`btn`,type:`button`,textContent:`Save problem report`,onclick:()=>void m8()}),u=o8(K(`h1`,{textContent:`Garage`}),t,K(`div`,{cls:`row`,style:`margin:0 0 16px`},r,K(`button`,{cls:`btn`,type:`button`,textContent:tb?`Copy car code`:`Copy link`,onclick:()=>void s8()})),K(`div`,{cls:`paste`},i,K(`button`,{cls:`btn`,type:`button`,textContent:`Open`,onclick:a})),K(`details`,{},K(`summary`,{textContent:`About Owen's Car Designer 1.5.0`}),s,...ho()?[K(`div`,{cls:`row`},c,...window.desktop?[l]:[])]:[]));n()}E6(`go`).append(K(`button`,{cls:`btn`,type:`button`,innerHTML:to.dice,onclick:()=>{let e=va();hb($.crazy.on?Si(e):e),ub?.look(`hero`)}},`Surprise me`),K(`button`,{cls:`btn go`,type:`button`,innerHTML:to.send,onclick:e=>{window.desktop?f8(e.currentTarget):function(){mb();let e=K(`button`,{cls:`btn go`,type:`button`,innerHTML:to.send},`Download the mod`);e.onclick=()=>void l8(e);let t=(...e)=>K(`li`,{},...e);o8(K(`h1`,{textContent:`Drive the ${$.name}`}),K(`p`,{textContent:`You get one zip file. BeamNG.drive loads it as a new car.`}),K(`ol`,{},t(`Download the zip on the PC that runs BeamNG.drive. Do not unzip it.`),t(`Open the BeamNG launcher, choose `,u8(`Manage User Folder`),`, then `,u8(`Open in Explorer`),`.`),t(`Put the zip in the `,u8(`mods`),` folder there. Create the folder if it is missing.`),t(`Start the game, pick any map, open `,u8(`Vehicles`),` and search for `,u8($.name),`.`)),...d8(),K(`p`,{cls:`note`,textContent:`Exporting again with the same name replaces the old version of this car.`}),K(`div`,{cls:`row`},e,K(`button`,{cls:`btn`,type:`button`,textContent:tb?`Copy car code`:`Copy link to this car`,onclick:()=>void s8()})))}()}},`Send to BeamNG`)),addEventListener(`keydown`,e=>{if(!(e.ctrlKey||e.metaKey)||e.target instanceof HTMLInputElement&&e.target.type===`text`||document.querySelector(`dialog[open]`))return;let t=e.key.toLowerCase();(t===`z`||t===`y`)&&(e.preventDefault(),gb(t===`z`&&!e.shiftKey))}),addEventListener(`pagehide`,mb),addEventListener(`hashchange`,()=>{let e=location.hash.startsWith(`#car=`)?wi(location.hash.slice(5)):null;e&&(history.replaceState(null,``,location.pathname+location.search),document.querySelector(`dialog[open]`)?.close(),hb(e))}),ub?.update($,!0),r8(),function(e){if(window.desktop){io=e,window.desktop.onUpdateReady(e.ready);return}if(window.claude||!(`serviceWorker`in navigator))return;io=e,e.changed(),addEventListener(`beforeinstallprompt`,t=>{t.preventDefault(),ao=t,e.changed()}),addEventListener(`appinstalled`,()=>{ao=null,e.changed()});for(let e of[`pointerdown`,`keydown`])addEventListener(e,()=>{co=!0},{capture:!0,once:!0});let t=navigator.serviceWorker,n=new URL(`sw.js`,document.baseURI).href,r=t.controller?.scriptURL===n;t.addEventListener(`controllerchange`,()=>{let i=r;r=t.controller?.scriptURL===n,i&&(so=!0,co?e.ready():go())});let i=()=>{oo&&!so&&oo.update().catch(()=>void 0)};document.addEventListener(`visibilitychange`,()=>{document.hidden?lo=Date.now():so&&Date.now()-lo>3e5&&!document.querySelector(`dialog[open]`)?go():i()}),setInterval(i,36e5),t.register(`./sw.js`,{updateViaCache:`none`}).then(e=>{oo=e,i()},e=>console.warn(`Offline use and updates are off`,e)),no()&&navigator.storage?.persist?.()}({changed:vb,ready:()=>a8(`An update is ready`,[`Restart`,go]),save:()=>{mb(),eb.set(`car`,$)}});var g8=`version`,_8=eb.get(g8,``);_8&&_8!==`1.5.0`&&a8(`Updated to version 1.5.0`),eb.set(g8,`1.5.0`),window.desktop?.diedLastTime().then(e=>{e&&function(){let e=K(`button`,{cls:`btn go`,type:`button`,textContent:`Save problem report`}),t=o8(K(`h1`,{textContent:`The app closed by itself last time`}),K(`p`,{textContent:`Your car is still here. You can save a report and send it along, so this can be fixed.`}),K(`p`,{cls:`note`,textContent:`The zip has the app log, crash files and details of this PC such as its graphics card. It stays on this PC until you share it.`}),K(`div`,{cls:`row`},e,K(`button`,{cls:`btn`,type:`button`,textContent:`Not now`,onclick:()=>t.close()})));e.onclick=()=>{t.close(),m8()}}()});