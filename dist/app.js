(()=>{var ao=Object.defineProperty;var oo=(s,e,t)=>e in s?ao(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var fe=(s,e,t)=>oo(s,typeof e!="symbol"?e+"":e,t);function lo(s){return s!==null?{comment:s,variations:[]}:{variations:[]}}function co(s,e,t,n,i){let r={move:s,variations:i};return e&&(r.suffix=e),t&&(r.nag=t),n!==null&&(r.comment=n),r}function fo(...s){let[e,...t]=s,n=e;for(let i of t)i!==null&&(n.variations=[i,...i.variations],i.variations=[],n=i);return e}function uo(s,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){let n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:s,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function ho(s,e){function t(){this.constructor=s}t.prototype=e.prototype,s.prototype=new t}function Vt(s,e,t,n){var i=Error.call(this,s);return Object.setPrototypeOf&&Object.setPrototypeOf(i,Vt.prototype),i.expected=e,i.found=t,i.location=n,i.name="SyntaxError",i}ho(Vt,Error);function di(s,e,t){return t=t||" ",s.length>e?s:(e-=s.length,t+=t.repeat(e),s+t.slice(0,e))}Vt.prototype.format=function(s){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<s.length;n++)if(s[n].source===this.location.source){t=s[n].text.split(/\r\n|\n|\r/g);break}var i=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(i):i,o=this.location.source+":"+r.line+":"+r.column;if(t){var a=this.location.end,l=di("",r.line.toString().length," "),c=t[i.line-1],f=i.line===a.line?a.column:c.length+1,h=f-i.column||1;e+=`
 --> `+o+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+di("",i.column-1," ")+di("",h,"^")}else e+=`
 at `+o}return e};Vt.buildMessage=function(s,e){var t={literal:function(c){return'"'+i(c.text)+'"'},class:function(c){var f=c.parts.map(function(h){return Array.isArray(h)?r(h[0])+"-"+r(h[1]):r(h)});return"["+(c.inverted?"^":"")+f.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function i(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(f){return"\\x0"+n(f)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(f){return"\\x"+n(f)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(f){return"\\x0"+n(f)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(f){return"\\x"+n(f)})}function o(c){return t[c.type](c)}function a(c){var f=c.map(o),h,u;if(f.sort(),f.length>0){for(h=1,u=1;h<f.length;h++)f[h-1]!==f[h]&&(f[u]=f[h],u++);f.length=u}switch(f.length){case 1:return f[0];case 2:return f[0]+" or "+f[1];default:return f.slice(0,-1).join(", ")+", or "+f[f.length-1]}}function l(c){return c?'"'+i(c)+'"':"end of input"}return"Expected "+a(s)+" but "+l(e)+" found."};function po(s,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,i={pgn:es},r=es,o="[",a='"',l="]",c=".",f="O-O-O",h="O-O",u="0-0-0",d="0-0",p="$",m="{",_="}",x=";",b="(",T=")",E="1-0",R="0-1",P="1/2-1/2",D="*",k=/^[a-zA-Z]/,$=/^[^"]/,J=/^[0-9]/,oe=/^[.]/,C=/^[a-zA-Z1-8\-=]/,q=/^[+#]/,Q=/^[!?]/,ce=/^[^}]/,N=/^[^\r\n]/,G=/^[ \t\r\n]/,W=ze("tag pair"),se=ge("[",!1),ee=ge('"',!1),te=ge("]",!1),be=ze("tag name"),me=et([["a","z"],["A","Z"]],!1,!1),we=ze("tag value"),dt=et(['"'],!0,!1),Et=ze("move number"),ot=et([["0","9"]],!1,!1),da=ge(".",!1),Xr=et(["."],!1,!1),pa=ze("standard algebraic notation"),ma=ge("O-O-O",!1),ga=ge("O-O",!1),xa=ge("0-0-0",!1),_a=ge("0-0",!1),Yr=et([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),va=et(["+","#"],!1,!1),ya=ze("suffix annotation"),$r=et(["!","?"],!1,!1),Ma=ze("NAG"),Sa=ge("$",!1),ba=ze("brace comment"),wa=ge("{",!1),Zr=et(["}"],!0,!1),Ta=ge("}",!1),Aa=ze("rest of line comment"),Ea=ge(";",!1),Kr=et(["\r",`
`],!0,!1),Ca=ze("variation"),Ra=ge("(",!1),Pa=ge(")",!1),Ia=ze("game termination marker"),La=ge("1-0",!1),Da=ge("0-1",!1),Ua=ge("1/2-1/2",!1),Fa=ge("*",!1),Na=ze("whitespace"),Jr=et([" ","	","\r",`
`],!1,!1),Oa=function(g,y){return uo(g,y)},Ba=function(g){return Object.fromEntries(g)},ka=function(g,y){return[g,y]},za=function(g,y){return{root:g,marker:y}},Va=function(g,y){return fo(lo(g),...y.flat())},Ha=function(g,y,M,L,U){return co(g,y,M,L,U)},Ga=function(g){return g},Wa=function(g){return g.replace(/[\r\n]+/g," ")},qa=function(g){return g.trim()},Xa=function(g){return g},Ya=function(g,y){return{result:g,comment:y}},v=e.peg$currPos|0,kt=[{line:1,column:1}],$e=v,vn=e.peg$maxFailExpected||[],w=e.peg$silentFails|0,en;if(e.startRule){if(!(e.startRule in i))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');r=i[e.startRule]}function ge(g,y){return{type:"literal",text:g,ignoreCase:y}}function et(g,y,M){return{type:"class",parts:g,inverted:y,ignoreCase:M}}function $a(){return{type:"end"}}function ze(g){return{type:"other",description:g}}function Qr(g){var y=kt[g],M;if(y)return y;if(g>=kt.length)M=kt.length-1;else for(M=g;!kt[--M];);for(y=kt[M],y={line:y.line,column:y.column};M<g;)s.charCodeAt(M)===10?(y.line++,y.column=1):y.column++,M++;return kt[g]=y,y}function jr(g,y,M){var L=Qr(g),U=Qr(y),ie={source:n,start:{offset:g,line:L.line,column:L.column},end:{offset:y,line:U.line,column:U.column}};return ie}function I(g){v<$e||(v>$e&&($e=v,vn=[]),vn.push(g))}function Za(g,y,M){return new Vt(Vt.buildMessage(g,y),g,y,M)}function es(){var g,y,M;return g=v,y=Ka(),M=ja(),g=Oa(y,M),g}function Ka(){var g,y,M;for(g=v,y=[],M=ts();M!==t;)y.push(M),M=ts();return M=Ce(),g=Ba(y),g}function ts(){var g,y,M,L,U,ie,Ct;return w++,g=v,Ce(),s.charCodeAt(v)===91?(y=o,v++):(y=t,w===0&&I(se)),y!==t?(Ce(),M=Ja(),M!==t?(Ce(),s.charCodeAt(v)===34?(L=a,v++):(L=t,w===0&&I(ee)),L!==t?(U=Qa(),s.charCodeAt(v)===34?(ie=a,v++):(ie=t,w===0&&I(ee)),ie!==t?(Ce(),s.charCodeAt(v)===93?(Ct=l,v++):(Ct=t,w===0&&I(te)),Ct!==t?g=ka(M,U):(v=g,g=t)):(v=g,g=t)):(v=g,g=t)):(v=g,g=t)):(v=g,g=t),w--,g===t&&w===0&&I(W),g}function Ja(){var g,y,M;if(w++,g=v,y=[],M=s.charAt(v),k.test(M)?v++:(M=t,w===0&&I(me)),M!==t)for(;M!==t;)y.push(M),M=s.charAt(v),k.test(M)?v++:(M=t,w===0&&I(me));else y=t;return y!==t?g=s.substring(g,v):g=y,w--,g===t&&(y=t,w===0&&I(be)),g}function Qa(){var g,y,M;for(w++,g=v,y=[],M=s.charAt(v),$.test(M)?v++:(M=t,w===0&&I(dt));M!==t;)y.push(M),M=s.charAt(v),$.test(M)?v++:(M=t,w===0&&I(dt));return g=s.substring(g,v),w--,y=t,w===0&&I(we),g}function ja(){var g,y,M;return g=v,y=ns(),Ce(),M=so(),M===t&&(M=null),Ce(),g=za(y,M),g}function ns(){var g,y,M,L;for(g=v,y=hi(),y===t&&(y=null),M=[],L=is();L!==t;)M.push(L),L=is();return g=Va(y,M),g}function is(){var g,y,M,L,U,ie,Ct,yn;if(g=v,Ce(),eo(),Ce(),y=to(),y!==t){for(M=no(),M===t&&(M=null),L=[],U=rs();U!==t;)L.push(U),U=rs();for(U=Ce(),ie=hi(),ie===t&&(ie=null),Ct=[],yn=ss();yn!==t;)Ct.push(yn),yn=ss();g=Ha(y,M,L,ie,Ct)}else v=g,g=t;return g}function eo(){var g,y,M,L,U,ie;for(w++,g=v,y=[],M=s.charAt(v),J.test(M)?v++:(M=t,w===0&&I(ot));M!==t;)y.push(M),M=s.charAt(v),J.test(M)?v++:(M=t,w===0&&I(ot));if(s.charCodeAt(v)===46?(M=c,v++):(M=t,w===0&&I(da)),M!==t){for(L=Ce(),U=[],ie=s.charAt(v),oe.test(ie)?v++:(ie=t,w===0&&I(Xr));ie!==t;)U.push(ie),ie=s.charAt(v),oe.test(ie)?v++:(ie=t,w===0&&I(Xr));y=[y,M,L,U],g=y}else v=g,g=t;return w--,g===t&&(y=t,w===0&&I(Et)),g}function to(){var g,y,M,L,U,ie;if(w++,g=v,y=v,s.substr(v,5)===f?(M=f,v+=5):(M=t,w===0&&I(ma)),M===t&&(s.substr(v,3)===h?(M=h,v+=3):(M=t,w===0&&I(ga)),M===t&&(s.substr(v,5)===u?(M=u,v+=5):(M=t,w===0&&I(xa)),M===t&&(s.substr(v,3)===d?(M=d,v+=3):(M=t,w===0&&I(_a)),M===t))))if(M=v,L=s.charAt(v),k.test(L)?v++:(L=t,w===0&&I(me)),L!==t){if(U=[],ie=s.charAt(v),C.test(ie)?v++:(ie=t,w===0&&I(Yr)),ie!==t)for(;ie!==t;)U.push(ie),ie=s.charAt(v),C.test(ie)?v++:(ie=t,w===0&&I(Yr));else U=t;U!==t?(L=[L,U],M=L):(v=M,M=t)}else v=M,M=t;return M!==t?(L=s.charAt(v),q.test(L)?v++:(L=t,w===0&&I(va)),L===t&&(L=null),M=[M,L],y=M):(v=y,y=t),y!==t?g=s.substring(g,v):g=y,w--,g===t&&(y=t,w===0&&I(pa)),g}function no(){var g,y,M;for(w++,g=v,y=[],M=s.charAt(v),Q.test(M)?v++:(M=t,w===0&&I($r));M!==t;)y.push(M),y.length>=2?M=t:(M=s.charAt(v),Q.test(M)?v++:(M=t,w===0&&I($r)));return y.length<1?(v=g,g=t):g=y,w--,g===t&&(y=t,w===0&&I(ya)),g}function rs(){var g,y,M,L,U;if(w++,g=v,Ce(),s.charCodeAt(v)===36?(y=p,v++):(y=t,w===0&&I(Sa)),y!==t){if(M=v,L=[],U=s.charAt(v),J.test(U)?v++:(U=t,w===0&&I(ot)),U!==t)for(;U!==t;)L.push(U),U=s.charAt(v),J.test(U)?v++:(U=t,w===0&&I(ot));else L=t;L!==t?M=s.substring(M,v):M=L,M!==t?g=Ga(M):(v=g,g=t)}else v=g,g=t;return w--,g===t&&w===0&&I(Ma),g}function hi(){var g;return g=io(),g===t&&(g=ro()),g}function io(){var g,y,M,L,U;if(w++,g=v,s.charCodeAt(v)===123?(y=m,v++):(y=t,w===0&&I(wa)),y!==t){for(M=v,L=[],U=s.charAt(v),ce.test(U)?v++:(U=t,w===0&&I(Zr));U!==t;)L.push(U),U=s.charAt(v),ce.test(U)?v++:(U=t,w===0&&I(Zr));M=s.substring(M,v),s.charCodeAt(v)===125?(L=_,v++):(L=t,w===0&&I(Ta)),L!==t?g=Wa(M):(v=g,g=t)}else v=g,g=t;return w--,g===t&&(y=t,w===0&&I(ba)),g}function ro(){var g,y,M,L,U;if(w++,g=v,s.charCodeAt(v)===59?(y=x,v++):(y=t,w===0&&I(Ea)),y!==t){for(M=v,L=[],U=s.charAt(v),N.test(U)?v++:(U=t,w===0&&I(Kr));U!==t;)L.push(U),U=s.charAt(v),N.test(U)?v++:(U=t,w===0&&I(Kr));M=s.substring(M,v),g=qa(M)}else v=g,g=t;return w--,g===t&&(y=t,w===0&&I(Aa)),g}function ss(){var g,y,M,L;return w++,g=v,Ce(),s.charCodeAt(v)===40?(y=b,v++):(y=t,w===0&&I(Ra)),y!==t?(M=ns(),M!==t?(Ce(),s.charCodeAt(v)===41?(L=T,v++):(L=t,w===0&&I(Pa)),L!==t?g=Xa(M):(v=g,g=t)):(v=g,g=t)):(v=g,g=t),w--,g===t&&w===0&&I(Ca),g}function so(){var g,y,M;return w++,g=v,s.substr(v,3)===E?(y=E,v+=3):(y=t,w===0&&I(La)),y===t&&(s.substr(v,3)===R?(y=R,v+=3):(y=t,w===0&&I(Da)),y===t&&(s.substr(v,7)===P?(y=P,v+=7):(y=t,w===0&&I(Ua)),y===t&&(s.charCodeAt(v)===42?(y=D,v++):(y=t,w===0&&I(Fa))))),y!==t?(Ce(),M=hi(),M===t&&(M=null),g=Ya(y,M)):(v=g,g=t),w--,g===t&&(y=t,w===0&&I(Ia)),g}function Ce(){var g,y;for(w++,g=[],y=s.charAt(v),G.test(y)?v++:(y=t,w===0&&I(Jr));y!==t;)g.push(y),y=s.charAt(v),G.test(y)?v++:(y=t,w===0&&I(Jr));return w--,y=t,w===0&&I(Na),g}if(en=r(),e.peg$library)return{peg$result:en,peg$currPos:v,peg$FAILED:t,peg$maxFailExpected:vn,peg$maxFailPos:$e};if(en!==t&&v===s.length)return en;throw en!==t&&v<s.length&&I($a()),Za(vn,$e<s.length?s.charAt($e):null,$e<s.length?jr($e,$e+1):jr($e,$e))}var Sn=0xffffffffffffffffn;function pi(s,e){return(s<<e|s>>64n-e)&0xffffffffffffffffn}function as(s,e){return s*e&Sn}function mo(s){return function(){let e=BigInt(s&Sn),t=BigInt(s>>64n&Sn),n=as(pi(as(e,5n),7n),9n);return t^=e,e=(pi(e,24n)^t^t<<16n)&Sn,t=pi(t,37n),s=t<<64n|e,n}}var Tn=mo(0xa187eb39cdcaed8f31c4b365b102e01en),go=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Tn()))),xo=Array.from({length:8},()=>Tn()),_o=Array.from({length:16},()=>Tn()),mi=Tn(),Te="w",Oe="b",de="p",yi="n",bn="b",nn="r",gt="q",pe="k",gi="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",zt=class{constructor(e,t){fe(this,"color");fe(this,"from");fe(this,"to");fe(this,"piece");fe(this,"captured");fe(this,"promotion");fe(this,"flags");fe(this,"san");fe(this,"lan");fe(this,"before");fe(this,"after");let{color:n,piece:i,from:r,to:o,flags:a,captured:l,promotion:c}=t,f=xe(r),h=xe(o);this.color=n,this.piece=i,this.from=f,this.to=h,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=f+h,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(let u in B)B[u]&a&&(this.flags+=Rt[u]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(Rt.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Rt.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Rt.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Rt.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Rt.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Rt.BIG_PAWN)>-1}},ye=-1,Rt={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var B={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},Mi={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},vo={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},yo={...Mi,...vo},O={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},xi={b:[16,32,17,15],w:[-16,-32,-17,-15]},os={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},Mo=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],So=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],bo={p:1,n:2,b:4,r:8,q:16,k:32},wo="pnbrqkPNBRQK",ls=[yi,bn,nn,gt],To=7,Ao=6,Eo=1,Co=0,Mn={[pe]:B.KSIDE_CASTLE,[gt]:B.QSIDE_CASTLE},pt={w:[{square:O.a1,flag:B.QSIDE_CASTLE},{square:O.h1,flag:B.KSIDE_CASTLE}],b:[{square:O.a8,flag:B.QSIDE_CASTLE},{square:O.h8,flag:B.KSIDE_CASTLE}]},Ro={b:Eo,w:Ao},_i="--";function Pt(s){return s>>4}function rn(s){return s&15}function fs(s){return"0123456789".indexOf(s)!==-1}function xe(s){let e=rn(s),t=Pt(s);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function tn(s){return s===Te?Oe:Te}function Po(s){let e=s.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let i=e[0].split("/");if(i.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<i.length;o++){let a=0,l=!1;for(let c=0;c<i[o].length;c++)if(fs(i[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(i[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(i[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,l=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:o,regex:a}of r){if(!a.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((e[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(i[0]+i[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function Io(s,e){let t=s.from,n=s.to,i=s.piece,r=0,o=0,a=0;for(let l=0,c=e.length;l<c;l++){let f=e[l].from,h=e[l].to,u=e[l].piece;i===u&&t!==f&&n===h&&(r++,Pt(t)===Pt(f)&&o++,rn(t)===rn(f)&&a++)}return r>0?o>0&&a>0?xe(t):a>0?xe(t).charAt(1):xe(t).charAt(0):""}function mt(s,e,t,n,i,r=void 0,o=B.NORMAL){let a=Pt(n);if(i===de&&(a===To||a===Co))for(let l=0;l<ls.length;l++){let c=ls[l];s.push({color:e,from:t,to:n,piece:i,captured:r,promotion:c,flags:o|B.PROMOTION})}else s.push({color:e,from:t,to:n,piece:i,captured:r,flags:o})}function cs(s){let e=s.charAt(0);return e>="a"&&e<="h"?s.match(/[a-h]\d.*[a-h]\d/)?void 0:de:(e=e.toLowerCase(),e==="o"?pe:e)}function vi(s){return s.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var wn=class{constructor(e=gi,{skipValidation:t=!1}={}){fe(this,"_board",new Array(128));fe(this,"_turn",Te);fe(this,"_header",{});fe(this,"_kings",{w:ye,b:ye});fe(this,"_epSquare",-1);fe(this,"_halfMoves",0);fe(this,"_moveNumber",0);fe(this,"_history",[]);fe(this,"_comments",{});fe(this,"_castling",{w:0,b:0});fe(this,"_hash",0n);fe(this,"_positionCount",new Map);this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:ye,b:ye},this._turn=Te,this._castling={w:0,b:0},this._epSquare=ye,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...yo},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let i=e.split(/\s+/);if(i.length>=2&&i.length<6){let a=["-","-","0","1"];e=i.concat(a.slice(-(6-i.length))).join(" ")}if(i=e.split(/\s+/),!t){let{ok:a,error:l}=Po(e);if(!a)throw new Error(l)}let r=i[0],o=0;this.clear({preserveHeaders:n});for(let a=0;a<r.length;a++){let l=r.charAt(a);if(l==="/")o+=8;else if(fs(l))o+=parseInt(l,10);else{let c=l<"a"?Te:Oe;this._put({type:l.toLowerCase(),color:c},xe(o)),o++}}this._turn=i[1],i[2].indexOf("K")>-1&&(this._castling.w|=B.KSIDE_CASTLE),i[2].indexOf("Q")>-1&&(this._castling.w|=B.QSIDE_CASTLE),i[2].indexOf("k")>-1&&(this._castling.b|=B.KSIDE_CASTLE),i[2].indexOf("q")>-1&&(this._castling.b|=B.QSIDE_CASTLE),this._epSquare=i[3]==="-"?ye:O[i[3]],this._halfMoves=parseInt(i[4],10),this._moveNumber=parseInt(i[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let o=O.a8;o<=O.h1;o++){if(this._board[o]){t>0&&(n+=t,t=0);let{color:a,type:l}=this._board[o];n+=a===Te?l.toUpperCase():l.toLowerCase()}else t++;o+1&136&&(t>0&&(n+=t),o!==O.h1&&(n+="/"),t=0,o+=8)}let i="";this._castling[Te]&B.KSIDE_CASTLE&&(i+="K"),this._castling[Te]&B.QSIDE_CASTLE&&(i+="Q"),this._castling[Oe]&B.KSIDE_CASTLE&&(i+="k"),this._castling[Oe]&B.QSIDE_CASTLE&&(i+="q"),i=i||"-";let r="-";if(this._epSquare!==ye)if(e)r=xe(this._epSquare);else{let o=this._epSquare+(this._turn===Te?16:-16),a=[o+1,o-1];for(let l of a){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===de){this._makeMove({color:c,from:l,to:this._epSquare,piece:de,captured:de,flags:B.EP_CAPTURE});let f=!this._isKingAttacked(c);if(this._undoMove(),f){r=xe(this._epSquare);break}}}}return[n,this._turn,i,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;let{color:t,type:n}=this._board[e],i={w:0,b:1}[t],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return go[i][r][e]}_epKey(){return this._epSquare===ye?0n:xo[this._epSquare&7]}_castlingKey(){let e=this._castling.w>>5|this._castling.b>>3;return _o[e]}_computeHash(){let e=0n;for(let t=O.a8;t<=O.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=mi),e}_updateSetup(e){this._history.length>0||(e!==gi?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(gi)}get(e){return this._board[O[e]]}findPiece(e){let t=[];for(let n=O.a8;n<=O.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(xe(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(wo.indexOf(e.toLowerCase())===-1||!(n in O))return!1;let i=O[n];if(e==pe&&!(this._kings[t]==ye||this._kings[t]==i))return!1;let r=this._board[i];return r&&r.type===pe&&(this._kings[r.color]=ye),this._set(i,{type:e,color:t}),e===pe&&(this._kings[t]=i),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let t=this.get(e);return this._clear(O[e]),t&&t.type===pe&&(this._kings[t.color]=ye),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[O.e1]?.type===pe&&this._board[O.e1]?.color===Te,t=this._board[O.e8]?.type===pe&&this._board[O.e8]?.color===Oe;(!e||this._board[O.a1]?.type!==nn||this._board[O.a1]?.color!==Te)&&(this._castling.w&=-65),(!e||this._board[O.h1]?.type!==nn||this._board[O.h1]?.color!==Te)&&(this._castling.w&=-33),(!t||this._board[O.a8]?.type!==nn||this._board[O.a8]?.color!==Oe)&&(this._castling.b&=-65),(!t||this._board[O.h8]?.type!==nn||this._board[O.h8]?.color!==Oe)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===ye)return;let e=this._epSquare+(this._turn===Te?-16:16),t=this._epSquare+(this._turn===Te?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==tn(this._turn)||this._board[t]?.type!==de){this._hash^=this._epKey(),this._epSquare=ye;return}let i=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===de;n.some(i)||(this._hash^=this._epKey(),this._epSquare=ye)}_attacked(e,t,n){let i=[];for(let r=O.a8;r<=O.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==e)continue;let o=this._board[r],a=r-t;if(a===0)continue;let l=a+119;if(Mo[l]&bo[o.type]){if(o.type===de){if(a>0&&o.color===Te||a<=0&&o.color===Oe)if(n)i.push(xe(r));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){i.push(xe(r));continue}else return!0;let c=So[l],f=r+c,h=!1;for(;f!==t;){if(this._board[f]!=null){h=!0;break}f+=c}if(!h)if(n){i.push(xe(r));continue}else return!0}}return n?i:!1}attackers(e,t){return t?this._attacked(t,O[e],!0):this._attacked(this._turn,O[e],!0)}_isKingAttacked(e){let t=this._kings[e];return t===-1?!1:this._attacked(tn(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,O[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},t=[],n=0,i=0;for(let r=O.a8;r<=O.h1;r++){if(i=(i+1)%2,r&136){r+=7;continue}let o=this._board[r];o&&(e[o.type]=o.type in e?e[o.type]+1:1,o.type===bn&&t.push(i),n++)}if(n===2)return!0;if(n===3&&(e[bn]===1||e[yi]===1))return!0;if(n===e[bn]+2){let r=0,o=t.length;for(let a=0;a<o;a++)r+=t[a];if(r===0||r===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){let i=this._moves({square:t,piece:n});return e?i.map(r=>new zt(this,r)):i.map(r=>this._moveToSan(r,i))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){let i=n?n.toLowerCase():void 0,r=t?.toLowerCase(),o=[],a=this._turn,l=tn(a),c=O.a8,f=O.h1,h=!1;if(i)if(i in O)c=f=O[i],h=!0;else return[];for(let d=c;d<=f;d++){if(d&136){d+=7;continue}if(!this._board[d]||this._board[d].color===l)continue;let{type:p}=this._board[d],m;if(p===de){if(r&&r!==p)continue;m=d+xi[a][0],this._board[m]||(mt(o,a,d,m,de),m=d+xi[a][1],Ro[a]===Pt(d)&&!this._board[m]&&mt(o,a,d,m,de,void 0,B.BIG_PAWN));for(let _=2;_<4;_++)m=d+xi[a][_],!(m&136)&&(this._board[m]?.color===l?mt(o,a,d,m,de,this._board[m].type,B.CAPTURE):m===this._epSquare&&mt(o,a,d,m,de,de,B.EP_CAPTURE))}else{if(r&&r!==p)continue;for(let _=0,x=os[p].length;_<x;_++){let b=os[p][_];for(m=d;m+=b,!(m&136);){if(!this._board[m])mt(o,a,d,m,p);else{if(this._board[m].color===a)break;mt(o,a,d,m,p,this._board[m].type,B.CAPTURE);break}if(p===yi||p===pe)break}}}}if((r===void 0||r===pe)&&(!h||f===this._kings[a])){if(this._castling[a]&B.KSIDE_CASTLE){let d=this._kings[a],p=d+2;!this._board[d+1]&&!this._board[p]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,d+1)&&!this._attacked(l,p)&&mt(o,a,this._kings[a],p,pe,void 0,B.KSIDE_CASTLE)}if(this._castling[a]&B.QSIDE_CASTLE){let d=this._kings[a],p=d-2;!this._board[d-1]&&!this._board[d-2]&&!this._board[d-3]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,d-1)&&!this._attacked(l,p)&&mt(o,a,this._kings[a],p,pe,void 0,B.QSIDE_CASTLE)}}if(!e||this._kings[a]===-1)return o;let u=[];for(let d=0,p=o.length;d<p;d++)this._makeMove(o[d]),this._isKingAttacked(a)||u.push(o[d]),this._undoMove();return u}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(_i,t);else if(typeof e=="object"){let r=this._moves();for(let o=0,a=r.length;o<a;o++)if(e.from===xe(r[o].from)&&e.to===xe(r[o].to)&&(!("promotion"in r[o])||e.promotion===r[o].promotion)){n=r[o];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&B.NULL_MOVE)throw new Error("Null move not allowed when in check");let i=new zt(this,n);return this._makeMove(n),this._incPositionCount(),i}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){let t=this._turn,n=tn(t);if(this._push(e),e.flags&B.NULL_MOVE){t===Oe&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=ye;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&B.EP_CAPTURE&&(this._turn===Oe?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===pe){if(this._kings[t]=e.to,e.flags&B.KSIDE_CASTLE){let i=e.to-1,r=e.to+1;this._movePiece(r,i)}else if(e.flags&B.QSIDE_CASTLE){let i=e.to+1,r=e.to-2;this._movePiece(r,i)}this._castling[t]=0}if(this._castling[t]){for(let i=0,r=pt[t].length;i<r;i++)if(e.from===pt[t][i].square&&this._castling[t]&pt[t][i].flag){this._castling[t]^=pt[t][i].flag;break}}if(this._castling[n]){for(let i=0,r=pt[n].length;i<r;i++)if(e.to===pt[n][i].square&&this._castling[n]&pt[n][i].flag){this._castling[n]^=pt[n][i].flag;break}}if(this._hash^=this._castlingKey(),e.flags&B.BIG_PAWN){let i;t===Oe?i=e.to-16:i=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===de&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===de&&this._board[e.to+1]?.color===n?(this._epSquare=i,this._hash^=this._epKey()):this._epSquare=ye}else this._epSquare=ye;e.piece===de?this._halfMoves=0:e.flags&(B.CAPTURE|B.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===Oe&&this._moveNumber++,this._turn=n,this._hash^=mi}undo(){let e=this._hash,t=this._undoMove();if(t){let n=new zt(this,t);return this._decPositionCount(e),n}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=mi;let n=this._turn,i=tn(n);if(t.flags&B.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&B.EP_CAPTURE){let r;n===Oe?r=t.to-16:r=t.to+16,this._set(r,{type:de,color:i})}else this._set(t.to,{type:t.captured,color:i});if(t.flags&(B.KSIDE_CASTLE|B.QSIDE_CASTLE)){let r,o;t.flags&B.KSIDE_CASTLE?(r=t.to+1,o=t.to-1):(r=t.to-2,o=t.to+1),this._movePiece(o,r)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){let n=[],i=!1;for(let u in this._header)this._header[u]&&n.push(`[${u} "${this._header[u]}"]`+e),i=!0;i&&this._history.length&&n.push(e);let r=u=>{let d=this._comments[this.fen()];if(typeof d<"u"){let p=u.length>0?" ":"";u=`${u}${p}{${d}}`}return u},o=[];for(;this._history.length>0;)o.push(this._undoMove());let a=[],l="";for(o.length===0&&a.push(r(""));o.length>0;){l=r(l);let u=o.pop();if(!u)break;if(!this._history.length&&u.color==="b"){let d=`${this._moveNumber}. ...`;l=l?`${l} ${d}`:d}else u.color==="w"&&(l.length&&a.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(u,this._moves({legal:!0})),this._makeMove(u)}if(l.length&&a.push(r(l)),a.push(this._header.Result||"*"),t===0)return n.join("")+a.join(" ");let c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},f=function(u,d){for(let p of d.split(" "))if(p){if(u+p.length>t){for(;c();)u--;n.push(e),u=0}n.push(p),u+=p.length,n.push(" "),u++}return c()&&u--,u},h=0;for(let u=0;u<a.length;u++){if(h+a[u].length>t&&a[u].includes("{")){h=f(h,a[u]);continue}h+a[u].length>t&&u!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),h=0):u!==0&&(n.push(" "),h++),n.push(a[u]),h+=a[u].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??Mi[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=Mi[e]||null,!0):!1}getHeaders(){let e={};for(let[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));let i=po(e);this.reset();let r=i.headers,o="";for(let c in r)c.toLowerCase()==="fen"&&(o=r[c]),this.header(c,r[c]);if(!t)o&&this.load(o,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let a=i.root;for(;a;){if(a.move){let c=this._moveFromSan(a.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(c),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}let l=i.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&B.KSIDE_CASTLE)n="O-O";else if(e.flags&B.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&B.NULL_MOVE)return _i;if(e.piece!==de){let i=Io(e,t);n+=e.piece.toUpperCase()+i}e.flags&(B.CAPTURE|B.EP_CAPTURE)&&(e.piece===de&&(n+=xe(e.from)[0]),n+="x"),n+=xe(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=vi(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==_i)return{color:this._turn,from:0,to:0,piece:"k",flags:B.NULL_MOVE};let i=cs(n),r=this._moves({legal:!0,piece:i});for(let u=0,d=r.length;u<d;u++)if(n===vi(this._moveToSan(r[u],r)))return r[u];if(t)return null;let o,a,l,c,f,h=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],l=a[2],c=a[3],f=a[4],l.length==1&&(h=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],l=a[2],c=a[3],f=a[4],l.length==1&&(h=!0))),i=cs(n),r=this._moves({legal:!0,piece:o||i}),!c)return null;for(let u=0,d=r.length;u<d;u++)if(l){if((!o||o.toLowerCase()==r[u].piece)&&O[l]==r[u].from&&O[c]==r[u].to&&(!f||f.toLowerCase()==r[u].promotion))return r[u];if(h){let p=xe(r[u].from);if((!o||o.toLowerCase()==r[u].piece)&&O[c]==r[u].to&&(l==p[0]||l==p[1])&&(!f||f.toLowerCase()==r[u].promotion))return r[u]}}else if(n===vi(this._moveToSan(r[u],r)).replace("x",""))return r[u];return null}ascii(){let e=`   +------------------------+
`;for(let t=O.a8;t<=O.h1;t++){if(rn(t)===0&&(e+=" "+"87654321"[Pt(t)]+" |"),this._board[t]){let n=this._board[t].type,r=this._board[t].color===Te?n.toUpperCase():n.toLowerCase();e+=" "+r+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){let t=this._moves({legal:!1}),n=0,i=this._turn;for(let r=0,o=t.length;r<o;r++)this._makeMove(t[r]),this._isKingAttacked(i)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let e=[],t=[];for(let n=O.a8;n<=O.h1;n++)this._board[n]==null?t.push(null):t.push({square:xe(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in O){let t=O[e];return(Pt(t)+rn(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){let t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){let i=t.pop();if(!i)break;e?n.push(new zt(this,i)):n.push(this._moveToSan(i,this._moves())),this._makeMove(i)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){let e=[],t={},n=i=>{i in this._comments&&(t[i]=this._comments[i])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){let i=e.pop();if(!i)break;this._makeMove(i),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(let i of[pe,gt])t[i]!==void 0&&(t[i]?this._castling[e]|=Mn[i]:this._castling[e]&=~Mn[i]);this._updateCastlingRights();let n=this.getCastlingRights(e);return(t[pe]===void 0||t[pe]===n[pe])&&(t[gt]===void 0||t[gt]===n[gt])}getCastlingRights(e){return{[pe]:(this._castling[e]&Mn[pe])!==0,[gt]:(this._castling[e]&Mn[gt])!==0}}moveNumber(){return this._moveNumber}};var Bi="175";var ki=0,zi=1,Vi=2,Hi=3,Gi=4,Wi=5,qi=6,Xi=7;var Yi=300;var Ci=1e3,an=1001,Ri=1002;var Ms=1006;var Ss=1008;var bs=1009;var ws=1023;var ln=2300,Ln=2301,Pn=2302,Pi=2400,Ii=2401,Li=2402;var $i="",He="srgb",Di="srgb-linear",Ui="linear",In="srgb";var on=2e3,Fi=2001;var cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qf=Math.PI/180,Lo=180/Math.PI;function Zi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[s&255]+Ae[s>>8&255]+Ae[s>>16&255]+Ae[s>>24&255]+"-"+Ae[e&255]+Ae[e>>8&255]+"-"+Ae[e>>16&15|64]+Ae[e>>24&255]+"-"+Ae[t&63|128]+Ae[t>>8&255]+"-"+Ae[t>>16&255]+Ae[t>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function ae(s,e,t){return Math.max(e,Math.min(t,s))}function Do(s,e){return(s%e+e)%e}function Si(s,e,t){return(1-t)*s+t*e}var Ke=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ae(this.x,e.x,t.x),this.y=ae(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ae(this.x,e,t),this.y=ae(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ae(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Y=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let f=this.elements;return f[0]=e,f[1]=i,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],h=n[7],u=n[2],d=n[5],p=n[8],m=i[0],_=i[3],x=i[6],b=i[1],T=i[4],E=i[7],R=i[2],P=i[5],D=i[8];return r[0]=o*m+a*b+l*R,r[3]=o*_+a*T+l*P,r[6]=o*x+a*E+l*D,r[1]=c*m+f*b+h*R,r[4]=c*_+f*T+h*P,r[7]=c*x+f*E+h*D,r[2]=u*m+d*b+p*R,r[5]=u*_+d*T+p*P,r[8]=u*x+d*E+p*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-n*r*f+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=f*o-a*c,u=a*l-f*r,d=c*r-o*l,p=t*h+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=h*m,e[1]=(i*c-f*n)*m,e[2]=(a*n-i*o)*m,e[3]=u*m,e[4]=(f*t-i*l)*m,e[5]=(i*r-a*t)*m,e[6]=d*m,e[7]=(n*l-c*t)*m,e[8]=(o*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(bi.makeScale(e,t)),this}rotate(e){return this.premultiply(bi.makeRotation(-e)),this}translate(e,t){return this.premultiply(bi.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bi=new Y;function Ni(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var us=new Y().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hs=new Y().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uo(){let s={enabled:!0,workingColorSpace:Di,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===In&&(i.r=ct(i.r),i.g=ct(i.g),i.b=ct(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===In&&(i.r=Xt(i.r),i.g=Xt(i.g),i.b=Xt(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$i?Ui:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Di]:{primaries:e,whitePoint:n,transfer:Ui,toXYZ:us,fromXYZ:hs,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:e,whitePoint:n,transfer:In,toXYZ:us,fromXYZ:hs,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),s}var Ve=Uo();function ct(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Xt(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ht,Dn=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ht===void 0&&(Ht=Ni("canvas")),Ht.width=e.width,Ht.height=e.height;let i=Ht.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ht}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ni("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ct(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ct(t[n]/255)*255):t[n]=ct(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fo=0,Un=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fo++}),this.uuid=Zi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(wi(i[o].image)):r.push(wi(i[o]))}else r=wi(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function wi(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Dn.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var No=0,Yt=class s extends cn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=an,i=an,r=Ms,o=Ss,a=ws,l=bs,c=s.DEFAULT_ANISOTROPY,f=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:No++}),this.uuid=Zi(),this.name="",this.source=new Un(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yi)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ci:e.x=e.x-Math.floor(e.x);break;case an:e.x=e.x<0?0:1;break;case Ri:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ci:e.y=e.y-Math.floor(e.y);break;case an:e.y=e.y<0?0:1;break;case Ri:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Yi;Yt.DEFAULT_ANISOTROPY=1;var Ue=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],f=n[i+2],h=n[i+3],u=r[o+0],d=r[o+1],p=r[o+2],m=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=m;return}if(h!==m||l!==u||c!==d||f!==p){let _=1-a,x=l*u+c*d+f*p+h*m,b=x>=0?1:-1,T=1-x*x;if(T>Number.EPSILON){let R=Math.sqrt(T),P=Math.atan2(R,x*b);_=Math.sin(_*P)/R,a=Math.sin(a*P)/R}let E=a*b;if(l=l*_+u*E,c=c*_+d*E,f=f*_+p*E,h=h*_+m*E,_===1-a){let R=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=R,c*=R,f*=R,h*=R}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],f=n[i+3],h=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+f*h+l*d-c*u,e[t+1]=l*p+f*u+c*h-a*d,e[t+2]=c*p+f*d+a*u-l*h,e[t+3]=f*p-a*h-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(i/2),h=a(r/2),u=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"YZX":this._x=u*f*h+c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h-u*d*p;break;case"XZY":this._x=u*f*h-c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],h=t[10],u=n+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(f-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ae(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+o*a+i*c-r*l,this._y=i*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-i*a,this._w=o*f-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-t)*f)/c,u=Math.sin(t*f)/c;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ds.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ds.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),f=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*f,this.y=n+l*f+a*c-r*h,this.z=i+l*h+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ae(this.x,e.x,t.x),this.y=ae(this.y,e.y,t.y),this.z=ae(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ae(this.x,e,t),this.y=ae(this.y,e,t),this.z=ae(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ti.copy(this).projectOnVector(e),this.sub(Ti)}reflect(e){return this.sub(Ti.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ae(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ti=new V,ds=new Ue;var Me=class s{constructor(e,t,n,i,r,o,a,l,c,f,h,u,d,p,m,_){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,f,h,u,d,p,m,_)}set(e,t,n,i,r,o,a,l,c,f,h,u,d,p,m,_){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=f,x[10]=h,x[14]=u,x[3]=d,x[7]=p,x[11]=m,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Gt.setFromMatrixColumn(e,0).length(),r=1/Gt.setFromMatrixColumn(e,1).length(),o=1/Gt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=o*f,d=o*h,p=a*f,m=a*h;t[0]=l*f,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=u-m*c,t[9]=-a*l,t[2]=m-u*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*f,d=l*h,p=c*f,m=c*h;t[0]=u+m*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=d*a-p,t[6]=m+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*f,d=l*h,p=c*f,m=c*h;t[0]=u-m*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*f,t[9]=m-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*f,d=o*h,p=a*f,m=a*h;t[0]=l*f,t[4]=p*c-d,t[8]=u*c+m,t[1]=l*h,t[5]=m*c+u,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,p=a*l,m=a*c;t[0]=l*f,t[4]=m-u*h,t[8]=p*h+d,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=d*h+p,t[10]=u-m*h}else if(e.order==="XZY"){let u=o*l,d=o*c,p=a*l,m=a*c;t[0]=l*f,t[4]=-h,t[8]=c*f,t[1]=u*h+m,t[5]=o*f,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*f,t[10]=m*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Oo,e,Bo)}lookAt(e,t,n){let i=this.elements;return Be.subVectors(e,t),Be.lengthSq()===0&&(Be.z=1),Be.normalize(),xt.crossVectors(n,Be),xt.lengthSq()===0&&(Math.abs(n.z)===1?Be.x+=1e-4:Be.z+=1e-4,Be.normalize(),xt.crossVectors(n,Be)),xt.normalize(),An.crossVectors(Be,xt),i[0]=xt.x,i[4]=An.x,i[8]=Be.x,i[1]=xt.y,i[5]=An.y,i[9]=Be.y,i[2]=xt.z,i[6]=An.z,i[10]=Be.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],h=n[5],u=n[9],d=n[13],p=n[2],m=n[6],_=n[10],x=n[14],b=n[3],T=n[7],E=n[11],R=n[15],P=i[0],D=i[4],k=i[8],$=i[12],J=i[1],oe=i[5],C=i[9],q=i[13],Q=i[2],ce=i[6],N=i[10],G=i[14],W=i[3],se=i[7],ee=i[11],te=i[15];return r[0]=o*P+a*J+l*Q+c*W,r[4]=o*D+a*oe+l*ce+c*se,r[8]=o*k+a*C+l*N+c*ee,r[12]=o*$+a*q+l*G+c*te,r[1]=f*P+h*J+u*Q+d*W,r[5]=f*D+h*oe+u*ce+d*se,r[9]=f*k+h*C+u*N+d*ee,r[13]=f*$+h*q+u*G+d*te,r[2]=p*P+m*J+_*Q+x*W,r[6]=p*D+m*oe+_*ce+x*se,r[10]=p*k+m*C+_*N+x*ee,r[14]=p*$+m*q+_*G+x*te,r[3]=b*P+T*J+E*Q+R*W,r[7]=b*D+T*oe+E*ce+R*se,r[11]=b*k+T*C+E*N+R*ee,r[15]=b*$+T*q+E*G+R*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],h=e[6],u=e[10],d=e[14],p=e[3],m=e[7],_=e[11],x=e[15];return p*(+r*l*h-i*c*h-r*a*u+n*c*u+i*a*d-n*l*d)+m*(+t*l*d-t*c*u+r*o*u-i*o*d+i*c*f-r*l*f)+_*(+t*c*h-t*a*d-r*o*h+n*o*d+r*a*f-n*c*f)+x*(-i*a*f-t*l*h+t*a*u+i*o*h-n*o*u+n*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=e[9],u=e[10],d=e[11],p=e[12],m=e[13],_=e[14],x=e[15],b=h*_*c-m*u*c+m*l*d-a*_*d-h*l*x+a*u*x,T=p*u*c-f*_*c-p*l*d+o*_*d+f*l*x-o*u*x,E=f*m*c-p*h*c+p*a*d-o*m*d-f*a*x+o*h*x,R=p*h*l-f*m*l-p*a*u+o*m*u+f*a*_-o*h*_,P=t*b+n*T+i*E+r*R;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return e[0]=b*D,e[1]=(m*u*r-h*_*r-m*i*d+n*_*d+h*i*x-n*u*x)*D,e[2]=(a*_*r-m*l*r+m*i*c-n*_*c-a*i*x+n*l*x)*D,e[3]=(h*l*r-a*u*r-h*i*c+n*u*c+a*i*d-n*l*d)*D,e[4]=T*D,e[5]=(f*_*r-p*u*r+p*i*d-t*_*d-f*i*x+t*u*x)*D,e[6]=(p*l*r-o*_*r-p*i*c+t*_*c+o*i*x-t*l*x)*D,e[7]=(o*u*r-f*l*r+f*i*c-t*u*c-o*i*d+t*l*d)*D,e[8]=E*D,e[9]=(p*h*r-f*m*r-p*n*d+t*m*d+f*n*x-t*h*x)*D,e[10]=(o*m*r-p*a*r+p*n*c-t*m*c-o*n*x+t*a*x)*D,e[11]=(f*a*r-o*h*r-f*n*c+t*h*c+o*n*d-t*a*d)*D,e[12]=R*D,e[13]=(f*m*i-p*h*i+p*n*u-t*m*u-f*n*_+t*h*_)*D,e[14]=(p*a*i-o*m*i-p*n*l+t*m*l+o*n*_-t*a*_)*D,e[15]=(o*h*i-f*a*i+f*n*l-t*h*l-o*n*u+t*a*u)*D,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,f*a+n,f*l-i*o,0,c*l-i*a,f*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,h=a+a,u=r*c,d=r*f,p=r*h,m=o*f,_=o*h,x=a*h,b=l*c,T=l*f,E=l*h,R=n.x,P=n.y,D=n.z;return i[0]=(1-(m+x))*R,i[1]=(d+E)*R,i[2]=(p-T)*R,i[3]=0,i[4]=(d-E)*P,i[5]=(1-(u+x))*P,i[6]=(_+b)*P,i[7]=0,i[8]=(p+T)*D,i[9]=(_-b)*D,i[10]=(1-(u+m))*D,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Gt.set(i[0],i[1],i[2]).length(),o=Gt.set(i[4],i[5],i[6]).length(),a=Gt.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Ze.copy(this);let c=1/r,f=1/o,h=1/a;return Ze.elements[0]*=c,Ze.elements[1]*=c,Ze.elements[2]*=c,Ze.elements[4]*=f,Ze.elements[5]*=f,Ze.elements[6]*=f,Ze.elements[8]*=h,Ze.elements[9]*=h,Ze.elements[10]*=h,t.setFromRotationMatrix(Ze),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=on){let l=this.elements,c=2*r/(t-e),f=2*r/(n-i),h=(t+e)/(t-e),u=(n+i)/(n-i),d,p;if(a===on)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Fi)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=on){let l=this.elements,c=1/(t-e),f=1/(n-i),h=1/(o-r),u=(t+e)*c,d=(n+i)*f,p,m;if(a===on)p=(o+r)*h,m=-2*h;else if(a===Fi)p=r*h,m=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=m,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gt=new V,Ze=new Me,Oo=new V(0,0,0),Bo=new V(1,1,1),xt=new V,An=new V,Be=new V,ps=new Me,ms=new Ue,tt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],f=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ps.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ps,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ms.setFromEuler(this),this.setFromQuaternion(ms,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tt.DEFAULT_ORDER="XYZ";var Fn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ko=0,gs=new V,Wt=new Ue,lt=new Me,En=new V,sn=new V,zo=new V,Vo=new Ue,xs=new V(1,0,0),_s=new V(0,1,0),vs=new V(0,0,1),ys={type:"added"},Ho={type:"removed"},qt={type:"childadded",child:null},Ai={type:"childremoved",child:null},$t=class s extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ko++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new V,t=new tt,n=new Ue,i=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new Y}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wt.setFromAxisAngle(e,t),this.quaternion.multiply(Wt),this}rotateOnWorldAxis(e,t){return Wt.setFromAxisAngle(e,t),this.quaternion.premultiply(Wt),this}rotateX(e){return this.rotateOnAxis(xs,e)}rotateY(e){return this.rotateOnAxis(_s,e)}rotateZ(e){return this.rotateOnAxis(vs,e)}translateOnAxis(e,t){return gs.copy(e).applyQuaternion(this.quaternion),this.position.add(gs.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xs,e)}translateY(e){return this.translateOnAxis(_s,e)}translateZ(e){return this.translateOnAxis(vs,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?En.copy(e):En.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),sn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lt.lookAt(sn,En,this.up):lt.lookAt(En,sn,this.up),this.quaternion.setFromRotationMatrix(lt),i&&(lt.extractRotation(i.matrixWorld),Wt.setFromRotationMatrix(lt),this.quaternion.premultiply(Wt.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ys),qt.child=e,this.dispatchEvent(qt),qt.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ho),Ai.child=e,this.dispatchEvent(Ai),Ai.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lt.multiply(e.parent.matrixWorld)),e.applyMatrix4(lt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ys),qt.child=e,this.dispatchEvent(qt),qt.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sn,e,zo),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sn,Vo,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),h=o(e.shapes),u=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};$t.DEFAULT_UP=new V(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ts={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_t={h:0,s:0,l:0},Cn={h:0,s:0,l:0};function Ei(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var _e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=He){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ve.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ve.workingColorSpace){if(e=Do(e,1),t=ae(t,0,1),n=ae(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ei(o,r,e+1/3),this.g=Ei(o,r,e),this.b=Ei(o,r,e-1/3)}return Ve.toWorkingColorSpace(this,i),this}setStyle(e,t=He){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=He){let n=Ts[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ct(e.r),this.g=ct(e.g),this.b=ct(e.b),this}copyLinearToSRGB(e){return this.r=Xt(e.r),this.g=Xt(e.g),this.b=Xt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=He){return Ve.fromWorkingColorSpace(Ee.copy(this),e),Math.round(ae(Ee.r*255,0,255))*65536+Math.round(ae(Ee.g*255,0,255))*256+Math.round(ae(Ee.b*255,0,255))}getHexString(e=He){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.fromWorkingColorSpace(Ee.copy(this),t);let n=Ee.r,i=Ee.g,r=Ee.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(Ee.copy(this),t),e.r=Ee.r,e.g=Ee.g,e.b=Ee.b,e}getStyle(e=He){Ve.fromWorkingColorSpace(Ee.copy(this),e);let t=Ee.r,n=Ee.g,i=Ee.b;return e!==He?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(_t),this.setHSL(_t.h+e,_t.s+t,_t.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_t),e.getHSL(Cn);let n=Si(_t.h,Cn.h,t),i=Si(_t.s,Cn.s,t),r=Si(_t.l,Cn.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ee=new _e;_e.NAMES=Ts;function As(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Re(s){let e={};for(let t=0;t<s.length;t++){let n=As(s[t]);for(let i in n)e[i]=n[i]}return e}function Rn(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Go(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var It=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nn=class extends It{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pi,endingEnd:Pi}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ii:r=e,a=2*t-n;break;case Li:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ii:o=e,l=2*n-t;break;case Li:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),m=p*p,_=m*p,x=-u*_+2*u*m-u*p,b=(1+u)*_+(-1.5-2*u)*m+(-.5+u)*p+1,T=(-1-d)*_+(1.5+d)*m+.5*p,E=d*_-d*m;for(let R=0;R!==a;++R)r[R]=x*o[f+R]+b*o[c+R]+T*o[l+R]+E*o[h+R];return r}},On=class extends It{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=(n-t)/(i-t),h=1-f;for(let u=0;u!==a;++u)r[u]=o[c+u]*h+o[l+u]*f;return r}},Bn=class extends It{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ke=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rn(t,this.TimeBufferType),this.values=Rn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rn(e.times,Array),values:Rn(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new On(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nn(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ln:t=this.InterpolantFactoryMethodDiscrete;break;case Ln:t=this.InterpolantFactoryMethodLinear;break;case Pn:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ln;case this.InterpolantFactoryMethodLinear:return Ln;case this.InterpolantFactoryMethodSmooth:return Pn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Go(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Pn,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],f=e[a+1];if(c!==f&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ke.prototype.ValueTypeName="";ke.prototype.TimeBufferType=Float32Array;ke.prototype.ValueBufferType=Float32Array;ke.prototype.DefaultInterpolation=Ln;var vt=class extends ke{constructor(e,t,n){super(e,t,n)}};vt.prototype.ValueTypeName="bool";vt.prototype.ValueBufferType=Array;vt.prototype.DefaultInterpolation=ln;vt.prototype.InterpolantFactoryMethodLinear=void 0;vt.prototype.InterpolantFactoryMethodSmooth=void 0;var kn=class extends ke{constructor(e,t,n,i){super(e,t,n,i)}};kn.prototype.ValueTypeName="color";var zn=class extends ke{constructor(e,t,n,i){super(e,t,n,i)}};zn.prototype.ValueTypeName="number";var Vn=class extends It{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let f=c+a;c!==f;c+=4)Ue.slerpFlat(r,0,o,c-a,o,c,l);return r}},fn=class extends ke{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Vn(this.times,this.values,this.getValueSize(),e)}};fn.prototype.ValueTypeName="quaternion";fn.prototype.InterpolantFactoryMethodSmooth=void 0;var yt=class extends ke{constructor(e,t,n){super(e,t,n)}};yt.prototype.ValueTypeName="string";yt.prototype.ValueBufferType=Array;yt.prototype.DefaultInterpolation=ln;yt.prototype.InterpolantFactoryMethodLinear=void 0;yt.prototype.InterpolantFactoryMethodSmooth=void 0;var Hn=class extends ke{constructor(e,t,n,i){super(e,t,n,i)}};Hn.prototype.ValueTypeName="vector";var Gn=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){a++,r===!1&&i.onStart!==void 0&&i.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,i.onProgress!==void 0&&i.onProgress(f,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null}}},Es=new Gn,Wn=class{constructor(e){this.manager=e!==void 0?e:Es,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Wn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ki="\\[\\]\\.:\\/",Wo=new RegExp("["+Ki+"]","g"),Ji="[^"+Ki+"]",qo="[^"+Ki.replace("\\.","")+"]",Xo=/((?:WC+[\/:])*)/.source.replace("WC",Ji),Yo=/(WCOD+)?/.source.replace("WCOD",qo),$o=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ji),Zo=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ji),Ko=new RegExp("^"+Xo+Yo+$o+Zo+"$"),Jo=["material","materials","bones","map"],Oi=class{constructor(e,t,n){let i=n||le.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},le=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wo,"")}static parseTrackName(e){let t=Ko.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Jo.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=Oi;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jf=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bi}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bi);var Qo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jo=`#ifdef USE_ALPHAHASH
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
#endif`,el=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,il=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rl=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,sl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,al=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ol=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ll=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ul=`#ifdef USE_IRIDESCENCE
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
#endif`,hl=`#ifdef USE_BUMPMAP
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
#endif`,dl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ml=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xl=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_l=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yl=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ml=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Sl=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,bl=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Al=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,El=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cl="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pl=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Il=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ll=`#ifdef USE_ENVMAP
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
#endif`,Dl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ul=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Fl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ol=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kl=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gl=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Wl=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ql=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$l=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zl=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Kl=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jl=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ql=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,jl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ec=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tc=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nc=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ic=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ac=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oc=`#if defined( USE_POINTS_UV )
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
#endif`,lc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dc=`#ifdef USE_MORPHTARGETS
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
#endif`,pc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,gc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,xc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_c=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yc=`#ifdef USE_NORMALMAP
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
#endif`,Mc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ac=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ec=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ic=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dc=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Uc=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Fc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Nc=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Oc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bc=`#ifdef USE_SKINNING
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
#endif`,kc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zc=`#ifdef USE_SKINNING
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
#endif`,Vc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qc=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Xc=`#ifdef USE_TRANSMISSION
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
#endif`,Yc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$c=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qc=`uniform sampler2D t2D;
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
}`,jc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ef=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rf=`#include <common>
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
}`,sf=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,af=`#define DISTANCE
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
}`,of=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ff=`uniform float scale;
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
}`,uf=`uniform vec3 diffuse;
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
}`,hf=`#include <common>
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
}`,df=`uniform vec3 diffuse;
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
}`,pf=`#define LAMBERT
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
}`,mf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,gf=`#define MATCAP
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
}`,xf=`#define MATCAP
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
}`,_f=`#define NORMAL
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
}`,vf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yf=`#define PHONG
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
}`,Mf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Sf=`#define STANDARD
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
}`,bf=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,wf=`#define TOON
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
}`,Tf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Af=`uniform float size;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,Cf=`#include <common>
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
}`,Rf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Pf=`uniform float rotation;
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
}`,If=`uniform vec3 diffuse;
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
}`,Z={alphahash_fragment:Qo,alphahash_pars_fragment:jo,alphamap_fragment:el,alphamap_pars_fragment:tl,alphatest_fragment:nl,alphatest_pars_fragment:il,aomap_fragment:rl,aomap_pars_fragment:sl,batching_pars_vertex:al,batching_vertex:ol,begin_vertex:ll,beginnormal_vertex:cl,bsdfs:fl,iridescence_fragment:ul,bumpmap_pars_fragment:hl,clipping_planes_fragment:dl,clipping_planes_pars_fragment:pl,clipping_planes_pars_vertex:ml,clipping_planes_vertex:gl,color_fragment:xl,color_pars_fragment:_l,color_pars_vertex:vl,color_vertex:yl,common:Ml,cube_uv_reflection_fragment:Sl,defaultnormal_vertex:bl,displacementmap_pars_vertex:wl,displacementmap_vertex:Tl,emissivemap_fragment:Al,emissivemap_pars_fragment:El,colorspace_fragment:Cl,colorspace_pars_fragment:Rl,envmap_fragment:Pl,envmap_common_pars_fragment:Il,envmap_pars_fragment:Ll,envmap_pars_vertex:Dl,envmap_physical_pars_fragment:Wl,envmap_vertex:Ul,fog_vertex:Fl,fog_pars_vertex:Nl,fog_fragment:Ol,fog_pars_fragment:Bl,gradientmap_pars_fragment:kl,lightmap_pars_fragment:zl,lights_lambert_fragment:Vl,lights_lambert_pars_fragment:Hl,lights_pars_begin:Gl,lights_toon_fragment:ql,lights_toon_pars_fragment:Xl,lights_phong_fragment:Yl,lights_phong_pars_fragment:$l,lights_physical_fragment:Zl,lights_physical_pars_fragment:Kl,lights_fragment_begin:Jl,lights_fragment_maps:Ql,lights_fragment_end:jl,logdepthbuf_fragment:ec,logdepthbuf_pars_fragment:tc,logdepthbuf_pars_vertex:nc,logdepthbuf_vertex:ic,map_fragment:rc,map_pars_fragment:sc,map_particle_fragment:ac,map_particle_pars_fragment:oc,metalnessmap_fragment:lc,metalnessmap_pars_fragment:cc,morphinstance_vertex:fc,morphcolor_vertex:uc,morphnormal_vertex:hc,morphtarget_pars_vertex:dc,morphtarget_vertex:pc,normal_fragment_begin:mc,normal_fragment_maps:gc,normal_pars_fragment:xc,normal_pars_vertex:_c,normal_vertex:vc,normalmap_pars_fragment:yc,clearcoat_normal_fragment_begin:Mc,clearcoat_normal_fragment_maps:Sc,clearcoat_pars_fragment:bc,iridescence_pars_fragment:wc,opaque_fragment:Tc,packing:Ac,premultiplied_alpha_fragment:Ec,project_vertex:Cc,dithering_fragment:Rc,dithering_pars_fragment:Pc,roughnessmap_fragment:Ic,roughnessmap_pars_fragment:Lc,shadowmap_pars_fragment:Dc,shadowmap_pars_vertex:Uc,shadowmap_vertex:Fc,shadowmask_pars_fragment:Nc,skinbase_vertex:Oc,skinning_pars_vertex:Bc,skinning_vertex:kc,skinnormal_vertex:zc,specularmap_fragment:Vc,specularmap_pars_fragment:Hc,tonemapping_fragment:Gc,tonemapping_pars_fragment:Wc,transmission_fragment:qc,transmission_pars_fragment:Xc,uv_pars_fragment:Yc,uv_pars_vertex:$c,uv_vertex:Zc,worldpos_vertex:Kc,background_vert:Jc,background_frag:Qc,backgroundCube_vert:jc,backgroundCube_frag:ef,cube_vert:tf,cube_frag:nf,depth_vert:rf,depth_frag:sf,distanceRGBA_vert:af,distanceRGBA_frag:of,equirect_vert:lf,equirect_frag:cf,linedashed_vert:ff,linedashed_frag:uf,meshbasic_vert:hf,meshbasic_frag:df,meshlambert_vert:pf,meshlambert_frag:mf,meshmatcap_vert:gf,meshmatcap_frag:xf,meshnormal_vert:_f,meshnormal_frag:vf,meshphong_vert:yf,meshphong_frag:Mf,meshphysical_vert:Sf,meshphysical_frag:bf,meshtoon_vert:wf,meshtoon_frag:Tf,points_vert:Af,points_frag:Ef,shadow_vert:Cf,shadow_frag:Rf,sprite_vert:Pf,sprite_frag:If},A={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},Cs={basic:{uniforms:Re([A.common,A.specularmap,A.envmap,A.aomap,A.lightmap,A.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:Re([A.common,A.specularmap,A.envmap,A.aomap,A.lightmap,A.emissivemap,A.bumpmap,A.normalmap,A.displacementmap,A.fog,A.lights,{emissive:{value:new _e(0)}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:Re([A.common,A.specularmap,A.envmap,A.aomap,A.lightmap,A.emissivemap,A.bumpmap,A.normalmap,A.displacementmap,A.fog,A.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:Re([A.common,A.envmap,A.aomap,A.lightmap,A.emissivemap,A.bumpmap,A.normalmap,A.displacementmap,A.roughnessmap,A.metalnessmap,A.fog,A.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:Re([A.common,A.aomap,A.lightmap,A.emissivemap,A.bumpmap,A.normalmap,A.displacementmap,A.gradientmap,A.fog,A.lights,{emissive:{value:new _e(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:Re([A.common,A.bumpmap,A.normalmap,A.displacementmap,A.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:Re([A.points,A.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:Re([A.common,A.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:Re([A.common,A.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:Re([A.common,A.bumpmap,A.normalmap,A.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:Re([A.sprite,A.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distanceRGBA:{uniforms:Re([A.common,A.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distanceRGBA_vert,fragmentShader:Z.distanceRGBA_frag},shadow:{uniforms:Re([A.lights,A.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};Cs.physical={uniforms:Re([Cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var Lt=(1+Math.sqrt(5))/2,Zt=1/Lt,Bg=[new V(-Lt,Zt,0),new V(Lt,Zt,0),new V(-Zt,0,Lt),new V(Zt,0,Lt),new V(0,Lt,-Zt),new V(0,Lt,Zt),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)];var kg=new Float32Array(16),zg=new Float32Array(9),Vg=new Float32Array(4);var Hg={[ki]:zi,[Vi]:qi,[Gi]:Xi,[Hi]:Wi,[zi]:ki,[qi]:Vi,[Xi]:Gi,[Wi]:Hi};var Rs={p:[["root",null,[0,0,0],0,0,0],["base","root",[0,0,0],0,896,5160],["body","root",[0,.461,0],28240,0,0],["legL","body",[-.09,0,-.038],28240,18,96],["kneeL","legL",[0,-.1705,-.026],28792,110,624],["bootL","kneeL",[0,-.1275,.026],32240,116,660],["legR","body",[.09,0,.038],35880,18,96],["kneeR","legR",[0,-.1705,-.026],36432,110,624],["bootR","kneeR",[0,-.1275,.026],39880,116,660],["torso","body",[0,0,0],43520,337,1902],["cape","torso",[0,.305,.07],54064,986,3888],["head","torso",[0,.343,0],81560,616,3384],["armL","torso",[-.214,.255,0],100648,256,1428],["elbowL","armL",[-.03852,-.165,.014],108624,476,2424],["armR","torso",[.214,.255,0],122992,256,1428],["elbowR","armR",[.03852,-.165,.014],130968,122,696],["weapon","elbowR",[-.02033,.037,-.196],134800,187,1002]],r:[["root",null,[0,0,0],140544,0,0],["base","root",[0,0,0],140544,896,5160],["tower","root",[0,.25,0],168784,1688,9372],["wheel-1-1","tower",[-.269,-.003,-.198],221288,176,960],["wheel-11","tower",[-.269,-.003,.198],226728,176,960],["wheel1-1","tower",[.269,-.003,-.198],232168,176,960],["wheel11","tower",[.269,-.003,.198],237608,176,960],["cannon","tower",[0,.803,-.13],243048,168,924]],n:[["root",null,[0,0,0],248256,0,0],["base","root",[0,0,0],248256,896,5160],["horse","root",[0,.58,0],276496,405,2358],["legBL","horse",[-.109,-.005,.205],289312,88,504],["kneeBL","legBL",[0,-.224,-.05],292080,101,558],["legFL","horse",[-.109,-.005,-.205],295216,88,504],["kneeFL","legFL",[0,-.224,.05],297984,146,816],["legBR","horse",[.109,-.005,.205],302536,88,504],["kneeBR","legBR",[0,-.224,-.05],305304,101,558],["legFR","horse",[.109,-.005,-.205],308440,88,504],["kneeFR","legFR",[0,-.224,.05],311208,101,558],["neck","horse",[0,.106,-.221],314344,645,3438],["tail","horse",[0,.146,.302],334120,48,276],["torso","horse",[0,.181,.042],335632,174,984],["armL","torso",[-.182,.267,.005],341080,86,492],["elbowL","armL",[-.04186,-.146,-.001],343784,542,2796],["armR","torso",[.182,.267,.005],360216,86,492],["elbowR","armR",[.04186,-.146,-.001],362920,86,492],["weapon","elbowR",[.04732,.072,-.183],365624,79,381],["head","torso",[0,.355,.012],367968,616,3384],["cape","torso",[0,.327,.028],387056,1034,4128]],b:[["root",null,[0,0,0],415992,0,0],["base","root",[0,0,0],415992,896,5160],["body","root",[0,.555,0],444232,0,0],["legL","body",[-.104,0,-.038],444232,18,96],["kneeL","legL",[0,-.2175,-.026],444784,110,624],["bootL","kneeL",[0,-.1745,.026],448232,116,660],["legR","body",[.104,0,.038],451872,18,96],["kneeR","legR",[0,-.2175,-.026],452424,110,624],["bootR","kneeR",[0,-.1745,.026],455872,116,660],["torso","body",[0,0,0],459512,457,2598],["cape","torso",[0,.43,.07],473848,1034,4128],["head","torso",[0,.468,0],502784,743,4074],["armL","torso",[-.25,.38,0],525792,268,1476],["elbowL","armL",[-.045,-.23,.014],534104,192,1104],["armR","torso",[.25,.38,0],540152,268,1476],["elbowR","armR",[.045,-.23,.014],548464,122,696],["weapon","elbowR",[-.02375,.037,-.241],552296,325,1782]],q:[["root",null,[0,0,0],562360,0,0],["base","root",[0,0,0],562360,896,5160],["body","root",[0,.555,0],590600,0,0],["legL","body",[-.104,0,-.038],590600,18,96],["kneeL","legL",[0,-.2175,-.026],591152,110,624],["bootL","kneeL",[0,-.1745,.026],594600,116,660],["legR","body",[.104,0,.038],598240,18,96],["kneeR","legR",[0,-.2175,-.026],598792,110,624],["bootR","kneeR",[0,-.1745,.026],602240,116,660],["torso","body",[0,0,0],605880,457,2598],["cape","torso",[0,.529,.07],620216,1034,4128],["head","torso",[0,.567,0],649152,1352,7500],["armL","torso",[-.213,.479,0],691192,268,1476],["elbowL","armL",[-.03834,-.23,.014],699504,192,1104],["armR","torso",[.213,.479,0],705552,268,1476],["elbowR","armR",[.03834,-.23,.014],713864,122,696],["weapon","elbowR",[-.02024,.037,-.241],717696,306,1632]],k:[["root",null,[0,0,0],727080,0,0],["base","root",[0,0,0],727080,896,5160],["body","root",[0,.555,0],755320,0,0],["legL","body",[-.104,0,-.038],755320,18,96],["kneeL","legL",[0,-.2175,-.026],755872,110,624],["bootL","kneeL",[0,-.1745,.026],759320,116,660],["legR","body",[.104,0,.038],762960,18,96],["kneeR","legR",[0,-.2175,-.026],763512,110,624],["bootR","kneeR",[0,-.1745,.026],766960,116,660],["torso","body",[0,0,0],770600,337,1902],["cape","torso",[0,.6,.07],781144,1034,4128],["head","torso",[0,.638,0],810080,1310,7296],["armL","torso",[-.25,.55,0],850872,268,1476],["elbowL","armL",[-.045,-.23,.014],859184,476,2424],["armR","torso",[.25,.55,0],873552,268,1476],["elbowR","armR",[.045,-.23,.014],881864,122,696],["weapon","elbowR",[-.02375,.037,-.241],885696,199,1050]],P:[["root",null,[0,0,0],891776,0,0],["base","root",[0,0,0],891776,896,5160],["body","root",[0,.461,0],920016,0,0],["legL","body",[-.09,0,-.038],920016,18,96],["kneeL","legL",[0,-.1705,-.026],920568,110,624],["bootL","kneeL",[0,-.1275,.026],924016,116,660],["legR","body",[.09,0,.038],927656,18,96],["kneeR","legR",[0,-.1705,-.026],928208,110,624],["bootR","kneeR",[0,-.1275,.026],931656,116,660],["torso","body",[0,0,0],935296,337,1902],["cape","torso",[0,.305,.07],945840,974,3840],["head","torso",[0,.343,0],973e3,676,3768],["armL","torso",[-.214,.255,0],994056,268,1476],["elbowL","armL",[-.03852,-.165,.014],1002368,464,2376],["armR","torso",[.214,.255,0],1016400,268,1476],["elbowR","armR",[.03852,-.165,.014],1024712,122,696],["weapon","elbowR",[-.02033,.037,-.196],1028544,205,1074]],R:[["root",null,[0,0,0],1034792,0,0],["base","root",[0,0,0],1034792,896,5160],["tower","root",[0,.25,0],1063032,1656,9180],["wheel-1-1","tower",[-.269,-.003,-.198],1114512,176,960],["wheel-11","tower",[-.269,-.003,.198],1119952,176,960],["wheel1-1","tower",[.269,-.003,-.198],1125392,176,960],["wheel11","tower",[.269,-.003,.198],1130832,176,960],["cannon","tower",[0,.803,-.13],1136272,168,924]],N:[["root",null,[0,0,0],1141480,0,0],["base","root",[0,0,0],1141480,896,5160],["horse","root",[0,.58,0],1169720,405,2358],["legBL","horse",[-.109,-.005,.205],1182536,88,504],["kneeBL","legBL",[0,-.224,-.05],1185304,101,558],["legFL","horse",[-.109,-.005,-.205],1188440,88,504],["kneeFL","legFL",[0,-.224,.05],1191208,146,816],["legBR","horse",[.109,-.005,.205],1195760,88,504],["kneeBR","legBR",[0,-.224,-.05],1198528,101,558],["legFR","horse",[.109,-.005,-.205],1201664,88,504],["kneeFR","legFR",[0,-.224,.05],1204432,101,558],["neck","horse",[0,.106,-.221],1207568,645,3438],["tail","horse",[0,.146,.302],1227344,48,276],["torso","horse",[0,.181,.042],1228856,174,984],["armL","torso",[-.182,.267,.005],1234304,86,492],["elbowL","armL",[-.04186,-.146,-.001],1237008,530,2748],["armR","torso",[.182,.267,.005],1253104,86,492],["elbowR","armR",[.04186,-.146,-.001],1255808,86,492],["weapon","elbowR",[.04732,.072,-.183],1258512,79,381],["head","torso",[0,.355,.012],1260856,676,3768],["cape","torso",[0,.327,.028],1281912,1022,4080]],B:[["root",null,[0,0,0],1310512,0,0],["base","root",[0,0,0],1310512,896,5160],["body","root",[0,.555,0],1338752,0,0],["legL","body",[-.104,0,-.038],1338752,18,96],["kneeL","legL",[0,-.2175,-.026],1339304,110,624],["bootL","kneeL",[0,-.1745,.026],1342752,116,660],["legR","body",[.104,0,.038],1346392,18,96],["kneeR","legR",[0,-.2175,-.026],1346944,110,624],["bootR","kneeR",[0,-.1745,.026],1350392,116,660],["torso","body",[0,0,0],1354032,457,2598],["cape","torso",[0,.43,.07],1368368,1022,4080],["head","torso",[0,.468,0],1396968,743,4074],["armL","torso",[-.25,.38,0],1419976,268,1476],["elbowL","armL",[-.045,-.23,.014],1428288,192,1104],["armR","torso",[.25,.38,0],1434336,268,1476],["elbowR","armR",[.045,-.23,.014],1442648,122,696],["weapon","elbowR",[-.02375,.037,-.241],1446480,325,1782]],Q:[["root",null,[0,0,0],1456544,0,0],["base","root",[0,0,0],1456544,896,5160],["body","root",[0,.555,0],1484784,0,0],["legL","body",[-.104,0,-.038],1484784,18,96],["kneeL","legL",[0,-.2175,-.026],1485336,110,624],["bootL","kneeL",[0,-.1745,.026],1488784,116,660],["legR","body",[.104,0,.038],1492424,18,96],["kneeR","legR",[0,-.2175,-.026],1492976,110,624],["bootR","kneeR",[0,-.1745,.026],1496424,116,660],["torso","body",[0,0,0],1500064,457,2598],["cape","torso",[0,.529,.07],1514400,1022,4080],["head","torso",[0,.567,0],1543e3,1432,7860],["armL","torso",[-.213,.479,0],1587360,268,1476],["elbowL","armL",[-.03834,-.23,.014],1595672,192,1104],["armR","torso",[.213,.479,0],1601720,268,1476],["elbowR","armR",[.03834,-.23,.014],1610032,122,696],["weapon","elbowR",[-.02024,.037,-.241],1613864,306,1632]],K:[["root",null,[0,0,0],1623248,0,0],["base","root",[0,0,0],1623248,896,5160],["body","root",[0,.555,0],1651488,0,0],["legL","body",[-.104,0,-.038],1651488,18,96],["kneeL","legL",[0,-.2175,-.026],1652040,110,624],["bootL","kneeL",[0,-.1745,.026],1655488,116,660],["legR","body",[.104,0,.038],1659128,18,96],["kneeR","legR",[0,-.2175,-.026],1659680,110,624],["bootR","kneeR",[0,-.1745,.026],1663128,116,660],["torso","body",[0,0,0],1666768,337,1902],["cape","torso",[0,.6,.07],1677312,1022,4080],["head","torso",[0,.638,0],1705912,1374,7584],["armL","torso",[-.25,.55,0],1748560,268,1476],["elbowL","armL",[-.045,-.23,.014],1756872,464,2376],["armR","torso",[.25,.55,0],1770904,268,1476],["elbowR","armR",[.045,-.23,.014],1779216,122,696],["weapon","elbowR",[-.02375,.037,-.241],1783048,205,1074]]};var j=Math.PI,X=(s,e=0,t=1)=>Math.max(e,Math.min(t,s)),Pe=(s,e,t)=>s+(e-s)*t,$n=s=>(s=X(s),s*s*(3-2*s)),re=(s,e,t)=>$n((s-e)/(t-e)),Mt=(s,e,t)=>Math.sin(j*X((s-e)/(t-e))),S=s=>document.getElementById(s),Fe=s=>[s.charCodeAt(0)-100.5,4.5-Number(s[1])],Ds=(s,e)=>"abcdefgh"[Math.floor(s+4)]+(8-Math.floor(e+4)),un=s=>Math.atan2(Math.sin(s),Math.cos(s)),Dt=(s,e)=>Math.atan2(-s,-e),Kt=(s,e,t)=>(e==="w"?0:j)+(s==="n"?(t>0?.85:-.85)*(e==="w"?1:-1):s==="p"?-.1:0),nt=(s,e=s)=>{let t=document.createElement("canvas");return t.width=s,t.height=e,t},Zn={};async function Us(){let s=await(await fetch("army.bin")).arrayBuffer(),e=new DataView(s);for(let[t,n]of Object.entries(Rs)){let i=[],r=[],o=[],a=[],l=[],c=[],f={};n.forEach(([h,u,d,p,m,_],x)=>{let b=r.length/3;f[h]=x;for(let T=0;T<m;T++,p+=20){for(let E=0;E<3;E++)r.push(e.getFloat32(p+4*E,!0)),o.push(e.getInt8(p+12+E)/127);a.push(e.getUint8(p+15)),l.push(e.getFloat32(p+16,!0)),c.push(x)}for(let T=0;T<_;T++)i.push(b+e.getUint16(p+2*T,!0))}),Zn[t]={bones:n.map(([h,u,d])=>({name:h,parent:f[u],p:d,mat:new Me})),palette:new Float32Array(n.length*16),index:new Uint16Array(i),pos:new Float32Array(r),norm:new Float32Array(o),bone:new Float32Array(c),paint:new Float32Array(a),ao:new Float32Array(l)}}}var qn=new Ue,Ps=new tt,Is=new V,Ls=new V,Xn=new Me;function St(s,e){let t=Zn[s.c==="b"?s.k.toUpperCase():s.k],n=s.pose;for(let i=0;i<t.bones.length;i++){let{mat:r,p:o,name:a,parent:l}=t.bones[i],c=n?.[a];i?(qn.setFromEuler(Ps.set(c?.[0]||0,c?.[1]||0,c?.[2]||0,"YXZ")),Xn.compose(Is.set(o[0]+(c?.[3]||0),o[1]+(c?.[4]||0),o[2]+(c?.[5]||0)),qn,Ls.setScalar(c?.[6]??1)),r.multiplyMatrices(t.bones[l].mat,Xn)):(qn.setFromEuler(Ps.set(s.roll||0,s.yaw,s.tilt||0,"YXZ")),Xn.compose(Is.set(s.x,s.y||0,s.z),qn,Ls.setScalar(s.size??1)),r.multiplyMatrices(e,Xn)),r.toArray(t.palette,16*i)}return t}var Df=[["f9ffff","bcdfff","f9c061","006edb","3b638f","041c3c","35e9ff","efc686","fff8d8","734934","ccf7ff","53c7ff"],["231c2a","594250","f16737","fa1037","211324","06050b","ff4b09","673223","e4ba95","4c282b","fb8964","8d062f"]],Qi;function ji(){if(Qi)return Qi;let s=Qi=new Uint8Array(24*128*128*4);for(let e=0;e<2;e++)for(let t=0;t<12;t++){let n=Df[e][t].match(/../g).map(o=>parseInt(o,16)),i=[.72,1,1,.17,.25,.04,.94,.36,.34,.13,1,.24][t],r=e===1&&(t===0||t===1);for(let o=0;o<128;o++)for(let a=0;a<128;a++){let l=a/63.5-1,c=o/63.5-1,f=Math.sqrt(Math.max(0,1-l*l-c*c)),h=1/Math.max(1,Math.hypot(l,c));l*=h,c*=h;let u=Math.max(0,-.61*l+.76*c+.19*f),d=Math.max(0,-.396*l+.493*c+.774*f),p=Math.max(0,.83*l+.455*c+.321*f),m=c*f*2,_=.55+.45*Math.tanh((m+.09)*10),x=(d**34*155+d**6*46+p**16*121+Math.max(0,-c)**8*38+Math.pow(1-f,3)*56+Math.max(0,-l*.89+c*.34-f*.14)**7*55)*i,b=.37+.53*u+.2*(c*.5+.5)+i*(.16*_-.065)+.1*f;!e&&(t===0||t===8||t===11)&&(b+=.163),t===6&&(b=1.48),t===3&&(b+=.115),r&&(b-=.031);let T=4*((e*12+t)*16384+o*128+a);for(let E=0;E<3;E++){let R=e?t===2?[1,.72,.34]:[1,.77,.71]:t===2?[1,.86,.53]:[.86,.97,1.12],P=n[E]*b+x*R[E]+(r?13:6)*(_-.45)+(E===2?1:E===0?-1:0)*(c+.18)*10-i*6;r&&(P+=[65,2,5][E]*Math.pow(Math.max(l*.9+.22*c+.19*f,0),4)+[13,17,34][E]*Math.pow(1-f,2)),!e&&t===0&&(P+=[-15,6,18][E]*(1-u)),s[T+E]=X(P,1,255)}s[T+3]=255}}return s}var Yn=class{constructor(){this.target={yaw:0,elev:.825,zoom:1,x:0,z:0},Object.assign(this,this.target),this.view=new Me,this.update()}update(){let e=innerWidth,t=innerHeight,n=this.sy=Math.sin(this.yaw),i=this.cy=Math.cos(this.yaw),r=this.a=Math.sin(this.elev),o=this.b=Math.cos(this.elev),a=this.D=15,l=4.41,c=l*(Math.abs(i)+Math.abs(n)),f=(r*c+.38*o)/(1-(o*c-.38*r)/a),h=(r*(c-.85)+1.65*o)/(1+(o*(c-.85)-1.65*r)/a),u=0;for(let b of[-l,l])for(let T of[-l,l])u=Math.max(u,Math.abs(i*b-n*T)/(1-(n*b+i*T)*o/a));let d=e/t>1.38?.83:e/t>1.14?.87:.964,p=t-Math.min(206,t*.235),m=Math.min(e*d/(2*u),p/(f+h));if(this.S=m*this.zoom,this.f=a*this.S,this.cx=e/2,this.cy0=t*.494+(h-f)*m*.5,this.directed){let{size:b,focus:T,shiftX:E,shiftY:R,weight:P}=this.directed;this.S=Pe(this.S,b,P),this.f=this.S*a,this.cy0=Pe(this.cy0,t*.507+this.f*o*T/(a-r*T),P)+R,this.cx+=E}let _=this.x,x=this.z;this.view.set(i,0,-n,-i*_+n*x,-r*n,o,-r*i,r*(n*_+i*x),o*n,r,o*i,-o*(n*_+i*x),0,0,0,1)}tick(e){let t=!1;for(let n in this.target){let i=this.target[n]-this[n];Math.abs(i)>1e-4?(this[n]+=i*(1-Math.exp(-e*17)),t=!0):this[n]=this.target[n]}return t&&this.update(),t}project(e,t,n){let i=this.view.elements,r=i[2]*e+i[6]*t+i[10]*n+i[14],o=this.f/(this.D-r);return[this.cx+(i[0]*e+i[8]*n+i[12])*o,this.cy0-(i[1]*e+i[5]*t+i[9]*n+i[13])*o,o,r]}ground(e,t){let n=t-this.cy0,i=n*this.D/(this.a*this.f+n*this.b),r=(e-this.cx)*(this.D-i*this.b)/this.f;return[this.x+i*this.sy+r*this.cy,this.z+i*this.cy-r*this.sy]}plane(e,t,n){let i=this.view.elements,r=([o,a,l],c=0)=>{let f=c-(i[2]*o+i[6]*a+i[10]*l+i[14]*c)/this.D;return[this.S*(i[0]*o+i[4]*a+i[8]*l+i[12]*c)+this.cx*f,-this.S*(i[1]*o+i[5]*a+i[9]*l+i[13]*c)+this.cy0*f,0,f]};return"matrix3d("+[...r(t),...r(n),0,0,1,0,...r(e,1)].join(",")+")"}};var hn=4.4,er=8.8;function Fs(s,e,t){let n=s.createLinearGradient(0,0,e,t);return["#68411f","#ffe2a0","#a4743d","#ffedac","#8e5929","#dca860","#684326"].forEach((i,r)=>n.addColorStop(r/6,i)),n}function Ge(s,e,t,n,i){s.save(),s.translate(e,t),s.rotate(j/4),s.fillStyle=i,s.fillRect(-n/2,-n/2,n,n),s.restore()}function Uf(){let s=nt(2112,98),e=s.getContext("2d"),t=e.createLinearGradient(0,0,0,98);for(let[i,r]of[[0,"#eed48f"],[.05,"#856643"],[.08,"#3c2e24"],[.15,"#2a211a"],[.28,"#120e0c"],[.32,"#6d452d"],[.37,"#1c1718"],[.76,"#35211c"],[.8,"#967045"],[.87,"#110e0f"],[.93,"#402c21"],[1,"#100f11"]])t.addColorStop(i,r);e.fillStyle=t,e.fillRect(0,0,2112,98);let n=Fs(e,2092,0);e.fillStyle=n,e.fillRect(0,14,2112,4),e.fillRect(0,72,2112,3);for(let i=0;i<2112;i+=12)e.fillStyle="rgba(0,0,0,.21)",e.fillRect(i,37,3,33);for(let i=0;i<=8;i++){let r=96+i*240;Ge(e,r,54,25,n),Ge(e,r,54,17,"#472a1b"),Ge(e,r,54,8,n);for(let o of[-1,1])e.fillStyle=n,e.fillRect(r+o*26,53,o*52,2),Ge(e,r+o*82,54,5,n)}for(let i of[0,1])e.save(),i&&(e.translate(2112,0),e.scale(-1,1)),e.beginPath(),e.moveTo(0,0),e.lineTo(83,0),e.lineTo(36,47),e.lineTo(69,92),e.lineTo(0,92),e.fillStyle=n,e.fill(),Ge(e,18,48,22,"#492a19"),Ge(e,18,48,16,n),e.restore();return s}function Ff(s,e){let t=S("table");t.width=t.height=2816;let n=t.getContext("2d"),i=t.width,r=Fs(n,i,i*.37);n.fillStyle="#231e1b",n.fillRect(0,0,i,i);function o(l,c,f){n.lineWidth=f,n.strokeStyle=c,n.strokeRect(l,l,i-2*l,i-2*l)}o(4,r,8),o(11,"#674424",5),o(15,r,3),o(68,"#120f12",94),o(64,"#332a26",82),o(64,"#1e1d20",74),o(25,r,3),o(105,r,4),o(117,r,9),o(125,"#54391f",3),n.drawImage(s,128,128,2560,2560);let a=n.createRadialGradient(1360,955,270,1408,1408,1795);a.addColorStop(0,"#fff8dd13"),a.addColorStop(.6,"#a6702404"),a.addColorStop(1,"#0404094b"),n.fillStyle=a,n.fillRect(128,128,2560,2560);for(let l=0;l<4;l++){n.save(),n.translate(1408,1408),n.rotate(l*j/2),n.translate(-1408,-1408);for(let c=0;c<=8;c++){let f=128+320*c;if(n.fillStyle=r,c>0&&c<8){for(let h of[-1,1])n.beginPath(),n.moveTo(f+h*14,65),n.lineTo(f+h*98,65),n.lineTo(f+h*35,70),n.fill(),Ge(n,f+h*102,65,6,r);Ge(n,f,65,18,r),Ge(n,f,65,10,"#412a1c")}if(c<8&&e){n.textAlign="center",n.textBaseline="middle",n.font="bold 52px Georgia, serif";let h=["ABCDEFGH","87654321","HGFEDCBA","12345678"][l][c];n.fillStyle="#f5d397",n.save(),n.translate(f+160,69),n.rotate(j),n.fillText(h,0,0),n.restore()}}n.fillStyle="#32241d",n.fillRect(4,4,121,121),n.strokeStyle=r,n.lineWidth=6,n.strokeRect(5,5,120,120),Ge(n,65,65,83,r),Ge(n,65,65,75,"#1b1b1d"),n.translate(65,65);for(let c=0;c<8;c++)n.rotate(j/4),n.beginPath(),n.moveTo(0,10),n.quadraticCurveTo(-17,22,0,c%2?51:36),n.quadraticCurveTo(17,22,0,10),n.fillStyle=r,n.fill();Ge(n,0,0,16,r),n.restore()}}var tr=new Map;function Kn(s){let e=s.c+s.k+s.yaw.toFixed(2);if(tr.has(e))return tr.get(e);let t=nt(260),n=t.getContext("2d"),i=n.createImageData(260,260),{pos:r,bone:o,palette:a}=St({...s,x:0,z:0,y:0,pose:null,size:1},new Me);for(let h=0,u=0;h<o.length;h++,u+=3){let d=o[h]*16,p=r[u],m=r[u+1],_=r[u+2],x=a[d+1]*p+a[d+5]*m+a[d+9]*_+a[d+13],b=Math.round(95+99*(a[d]*p+a[d+4]*m+a[d+8]*_+a[d+12]+x*.505)),T=Math.round(99+99*(a[d+2]*p+a[d+6]*m+a[d+10]*_+a[d+14]+x*.355)),E=x>.12?6:4;for(let R=-E;R<=E;R++)for(let P=-E;P<=E;P++)i.data[((T+R)*260+b+P)*4+3]=230}n.putImageData(i,0,0);let l=nt(260),c=l.getContext("2d");c.filter="blur(4px)",c.drawImage(t,0,0),c.filter="none";let f=c.createRadialGradient(95,99,19,95,99,50);return f.addColorStop(0,"#000"),f.addColorStop(.34,"#000c"),f.addColorStop(.64,"#0005"),f.addColorStop(1,"#0000"),c.fillStyle=f,c.fillRect(0,0,260,260),tr.set(e,l),l}var Jn=class{async init(e){this.tex=new Image,this.tex.src="stone.webp",await this.tex.decode(),this.skin(e),this.sides=[];for(let t=0;t<4;t++){let n=Uf();S("floor").prepend(n),this.sides.push(n)}this.projected=[],this.shadow=S("shadow"),this.shadow.width=this.shadow.height=1260,this.mark=S("marks"),this.mark.width=this.mark.height=1600}skin(e){this.dirty=!0,Ff(this.tex,e)}enableCache(){this.flat=nt(1),this.highlight=nt(1),this.highlight.id="highlight",this.mark.after(this.highlight),this.mark.hidden=!0,this.stage=nt(1792),this.flat.id="cache",this.dirty=!0,S("floor").after(this.flat,this.highlight)}flatten(e){if(!this.flat||!this.dirty)return;this.dirty=!1;let t=this.stage.width,n=this.stage.getContext("2d",{willReadFrequently:!0});for(let x of[S("table"),this.shadow])n.drawImage(x,0,0,t,t);let i=new Uint32Array(n.getImageData(0,0,t,t).data.buffer),r=X(Math.min(devicePixelRatio,1.65),1,1.65),o=this.flat.width=Math.round(innerWidth*r),a=this.flat.height=Math.round(innerHeight*r),l=this.flat.getContext("2d"),c=l.createImageData(o,a),f=new Uint32Array(c.data.buffer),h=t/8.8,u=e.cy,d=e.sy,p=[[-4.4,-4.4],[4.4,-4.4],[4.4,4.4],[-4.4,4.4]].map(([x,b])=>e.project(x,0,b)),m=Math.max(0,Math.floor(Math.min(...p.map(x=>x[1]))*r)),_=Math.min(a,Math.ceil(Math.max(...p.map(x=>x[1]))*r));for(let x=m;x<_;x++){let b=(x+.5)/r-e.cy0,T=e.a*e.f+b*e.b;if(T<=0)continue;let E=b*e.D/T,R=(e.D-E*e.b)/e.f,P=(e.x+E*d+4.4)*h-.5,D=(e.z+E*u+4.4)*h-.5,k=R*u*h,$=-R*d*h;for(let J=0,oe=x*o;J<o;J++,oe++){let C=(J+.5)/r-e.cx,q=P+k*C,Q=D+$*C;if(q<0||Q<0||q>=t-1||Q>=t-1)continue;let ce=q|0,N=Q|0,G=N*t+ce,W=(q-ce)*256|0,se=(Q-N)*256|0,ee=i[G],te=i[G+1],be=i[G+t],me=i[G+t+1],we=(ee&16711935)*(256-W)+(te&16711935)*W>>>8&16711935,dt=(be&16711935)*(256-W)+(me&16711935)*W>>>8&16711935,Et=(ee&65280)*(256-W)+(te&65280)*W>>>8&65280,ot=(be&65280)*(256-W)+(me&65280)*W>>>8&65280;f[oe]=4278190080|we*(256-se)+dt*se>>>8&16711935|Et*(256-se)+ot*se>>>8&65280}}l.putImageData(c,0,0),this.flat.hidden=!1,S("floor").classList.add("cached")}move(e,t){this.dirty=!0,this.flat&&t&&(this.flat.hidden=!0,S("floor").classList.remove("cached"));for(let n of[S("table"),this.shadow,this.mark]){let i=er/n.width;n.style.transform=e.plane([-hn,0,-hn],[i,0,0],[0,0,i])}this.cam=e,this.flat&&this.state&&this.marks(this.state);for(let n=0;n<4;n++){let i=Math.cos(n*j/2),r=Math.sin(n*j/2),o=this.sides[n],a=e.D*e.b*(e.cy*i+e.sy*r)+e.x*r+e.z*i>hn;o.style.visibility=a?"visible":"hidden",a&&(o.style.transform=e.plane([hn*(r-i),0,hn*(r+i)],[i/240,0,-r/240],[0,-1/240,0]))}S("sky").style.transform="translate3d("+(-Math.sin(e.yaw)*2.8-e.x*.7)+"%, "+((e.elev-.78)*-4-e.z*.8)+"%,0) scale("+(1.123+.021*(e.zoom-1))+")"}dynamicShadows(e){e.forEach((t,n)=>{if(!t)return;let i=this.projected[n];i||(i=this.projected[n]=nt(260),S("floor").append(i));let r=t.c+t.k+t.home;if(i.dataset.key!==r){let o=i.getContext("2d");o.clearRect(0,0,260,260),o.drawImage(Kn({...t,yaw:t.home}),0,0),i.dataset.key=r}i.hidden=!1,i.style.opacity=X(.62*(t.size??1)/(1+Math.abs(t.y||0))),i.style.transform=this.cam.plane([t.x-.96,0,t.z-1],[1/99,0,0],[0,0,1/99])})}shadows(e){this.projected.forEach(i=>i.hidden=!0),this.dirty=!0;let t=this.shadow.getContext("2d");t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,1260,1260);let n=1260/er;t.setTransform(n,0,0,n,630,630);for(let i of e){let r=Kn({...i,yaw:i.home||0});t.globalAlpha=X(.52*(i.size??1)/(1+Math.abs(i.y||0))),t.drawImage(r,i.x-.96,i.z-1,2.626,2.626);let o=t.createRadialGradient(i.x,i.z,0,i.x,i.z,.49);o.addColorStop(0,"#120a07fa"),o.addColorStop(.56,"#120a07f5"),o.addColorStop(.76,"#140e0b66"),o.addColorStop(1,"#120a0700"),t.fillStyle=o,t.fillRect(i.x-.5,i.z-.5,1,1)}}marks({from:e,moves:t,last:n,check:i,hover:r,hints:o}){this.state={from:e,moves:t,last:n,check:i,hover:r,hints:o};let a=(this.flat?this.highlight:this.mark).getContext("2d"),l=1600/er;if(this.flat&&this.cam){(this.highlight.width!==innerWidth||this.highlight.height!==innerHeight)&&(this.highlight.width=innerWidth,this.highlight.height=innerHeight),a.clearRect(0,0,innerWidth,innerHeight);let f=(u,d,p,m=!1)=>{a.beginPath();for(let _=0;_<(m?32:4);_++){let[x,b]=this.cam.project(u+p*(m?Math.cos(_*j/16):[-1,1,1,-1][_]),0,d+p*(m?Math.sin(_*j/16):[-1,-1,1,1][_]));_?a.lineTo(x,b):a.moveTo(x,b)}a.closePath()},h=(u,d,p)=>{if(!u)return;let[m,_]=Fe(u);f(m,_,.487),a.fillStyle=d,a.fill(),p&&(a.strokeStyle=p,a.lineWidth=.026*this.cam.S,a.stroke())};if(n&&(h(n.from,"#ffcc5c42"),h(n.to,"#ffcc5c59","#ffe292a1")),i&&h(i,"#ea222990","#ff8d70"),h(r,"#fff2d01d","#fff0b5a1"),h(e,"#efb32e7c","#ffdf7b"),e&&o)for(let u of t){u.captured&&h(u.to,"#c84a184f","#ff8032");let[d,p]=Fe(u.to);f(d,p,u.captured?.42:.124,!0),a.fillStyle=u.captured?"#fa44161a":"#112b34bd",a.fill(),a.strokeStyle=u.captured?"#ffb77b":"#fce3a0",a.lineWidth=(u.captured?.038:.017)*this.cam.S,a.stroke()}return}a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,1600,1600),a.setTransform(l,0,0,l,800,800);function c(f,h,u){if(!f)return;let[d,p]=Fe(f);a.fillStyle=h,a.fillRect(d-.495,p-.495,.99,.99),u&&(a.strokeStyle=u,a.lineWidth=.035,a.strokeRect(d-.467,p-.467,.934,.934))}if(n&&(c(n.from,"#ffd46242"),c(n.to,"#ffce5459","#ffe292a0")),i&&c(i,"#e32428b0","#ff8d70"),r&&c(r,"#fff7cf27","#ffe7aca1"),!!e&&(c(e,"#efb32e8c","#ffdf7b"),!!o))for(let f of t){let[h,u]=Fe(f.to);f.captured&&c(f.to,"#c84a184f","#ff8032"),a.beginPath(),a.arc(h,u,f.captured?.42:.124,0,j*2),a.fillStyle=f.captured?"#ff44161a":"#112b34bd",a.fill(),a.strokeStyle=f.captured?"#ffb77b":"#fce3a0",a.lineWidth=f.captured?.04:.018,a.stroke()}}};var Nf=`#version 300 es
precision highp float;
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in float bone;
layout(location=3) in float paint;
layout(location=4) in float ao;
uniform mat4 joints[32];
uniform sampler2D lighting;
uniform vec4 camera;
uniform vec3 tint;
out vec3 shade;
void main(){
 mat4 m=joints[int(bone)];
 vec3 p=(m*vec4(pos,1.)).xyz;
 float w=15.-p.z;
 gl_Position=vec4(camera.x*p.x+camera.z*w,camera.y*p.y+camera.w*w,w*1.04-1.02,w);
 vec3 N=normalize(mat3(m)*normal);
 vec2 coord=(N.xy*63.5+64.);
 coord.y+=128.*(paint+tint.x);
 vec3 c=texture(lighting,coord/vec2(128.,3072.)).rgb*(paint==6.?1.:ao);
 shade=mix(c,vec3(1.,.78,.36),tint.y);
}`,Of=`#version 300 es
precision highp float;
in vec3 shade;
out vec4 frag;
void main(){ frag=vec4(shade,1.); }`,nr=class{constructor(e){this.gl=e;let t=this.program=e.createProgram();for(let[n,i]of[[e.VERTEX_SHADER,Nf],[e.FRAGMENT_SHADER,Of]]){let r=e.createShader(n);if(e.shaderSource(r,i),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r));e.attachShader(t,r)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t));e.useProgram(t);for(let n of["tint","camera","joints"])this[n]=e.getUniformLocation(t,n);e.bindTexture(e.TEXTURE_2D,e.createTexture()),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,128,3072,0,e.RGBA,e.UNSIGNED_BYTE,ji()),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let n of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,n,e.CLAMP_TO_EDGE);e.enable(e.DEPTH_TEST);for(let n of Object.values(Zn)){let i=n.vao=e.createVertexArray();e.bindVertexArray(i);let r=(o,a)=>{let l=e.createBuffer();e.bindBuffer(o,l),e.bufferData(o,a,e.STATIC_DRAW)};["pos","norm","bone","paint","ao"].forEach((o,a)=>{r(e.ARRAY_BUFFER,n[o]),e.enableVertexAttribArray(a),e.vertexAttribPointer(a,a<=1?3:1,e.FLOAT,!1,0,0)}),r(e.ELEMENT_ARRAY_BUFFER,n.index)}}resize(e){let t=this.gl;t.canvas.width=Math.round(innerWidth*e),t.canvas.height=Math.round(innerHeight*e),t.viewport(0,0,t.canvas.width,t.canvas.height)}draw(e,t){let n=this.gl;n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.uniform4f(this.camera,e.f*2/innerWidth,e.f*2/innerHeight,e.cx*2/innerWidth-1,1-e.cy0*2/innerHeight);for(let i of t){if(i.size<.008)continue;let r=St(i,e.view);n.bindVertexArray(r.vao),n.uniformMatrix4fv(this.joints,!1,r.palette),n.uniform3f(this.tint,i.c==="b"?12:0,i.flash||0,0),n.drawElements(n.TRIANGLES,r.index.length,n.UNSIGNED_SHORT,0)}}},ft=new Float32Array(6*9e3),dn=new Float32Array(0);function Bf(s,e,t,n){let i=ft;dn.length<t*n&&(dn=new Float32Array(t*n)),dn.fill(-100,0,t*n);for(let r=0;r<s.length;r+=3){let o=s[r]*6,a=s[r+1]*6,l=s[r+2]*6,c=i[o],f=i[o+1],h=i[a],u=i[a+1],d=i[l],p=i[l+1],m=Math.max(0,Math.ceil(Math.min(c,h,d))),_=Math.min(t-1,Math.floor(Math.max(c,h,d)));if(m>_)continue;let x=Math.max(0,Math.ceil(Math.min(f,u,p))),b=Math.min(n-1,Math.floor(Math.max(f,u,p)));if(x>b)continue;let T=h-c,E=u-f,R=d-c,P=p-f,D=T*P-E*R;if(Math.abs(D)<1e-4)continue;let k=1/D,$=P*k,J=-R*k,oe=-E*k,C=T*k,q=i[o+2],Q=i[a+2]-q,ce=i[l+2]-q;for(let N=x;N<=b;N++){let G=(m-c)*$+(N-f)*J,W=(m-c)*oe+(N-f)*C;for(let se=m,ee=N*t+se;se<=_;se++,ee++,G+=$,W+=oe){if(G<-1e-5||W<-1e-5||G+W>1.00001)continue;let te=q+G*Q+W*ce;if(te<dn[ee])continue;dn[ee]=te;let be=1-G-W;e[ee]=4278190080|be*i[o+3]+G*i[a+3]+W*i[l+3]|be*i[o+4]+G*i[a+4]+W*i[l+4]<<8|be*i[o+5]+G*i[a+5]+W*i[l+5]<<16}}}}function Ns(s,e,t,n,i){let{pos:r,norm:o,paint:a,ao:l,bone:c,index:f,palette:h}=St(s,e.view),u=ji(),d=s.c==="w"?0:12,p=s.flash||0,m=1e4,_=-m,x=m,b=-m,T=h[12],E=h[13],R=h[14],P=1/(15-R),D=1/(s.size||1);for(let q=0,Q=0,ce=0;q<c.length;q++,Q+=3,ce+=6){let N=16*c[q],G=r[Q],W=r[Q+1],se=r[Q+2],ee=h[N]*G+h[N+4]*W+h[N+8]*se+h[N+12]-T,te=h[N+1]*G+h[N+5]*W+h[N+9]*se+h[N+13]-E,be=h[N+2]*G+h[N+6]*W+h[N+10]*se+h[N+14]-R;if(!n){let ot=1/(1-be*P);ee=(ee+T*be*P)*ot,te=(te+E*be*P)*ot}ee*=t,te*=-t,ft[ce]=ee,ft[ce+1]=te,ft[ce+2]=be,ee<m&&(m=ee),ee>_&&(_=ee),te<x&&(x=te),te>b&&(b=te),G=o[Q],W=o[Q+1],se=o[Q+2];let me=(h[N]*G+h[N+4]*W+h[N+8]*se)*D,we=(h[N+1]*G+h[N+5]*W+h[N+9]*se)*D,dt=4*((d+a[q])*16384+X(64+63.5*we|0,0,127)*128+X(64+63.5*me|0,0,127)),Et=(a[q]===6?1:l[q])*(1-p);ft[ce+3]=u[dt]*Et+p*255,ft[ce+4]=u[dt+1]*Et+p*196,ft[ce+5]=u[dt+2]*Et+p*92}m=Math.floor(m)-1,x=Math.floor(x)-1;let k=Math.ceil(_-m)+2,$=Math.ceil(b-x)+2;for(let q=0;q<c.length*6;q+=6)ft[q]-=m,ft[q+1]-=x;i||(i={img:nt(k,$)});let J=i.img;(J.width<k||J.width>k+75)&&(J.width=k+8),(J.height<$||J.height>$+75)&&(J.height=$+8);let oe=J.getContext("2d"),C=oe.createImageData(k,$);return Bf(f,new Uint32Array(C.data.buffer),k,$),oe.putImageData(C,0,0),i.w=k,i.h=$,i.l=m,i.t=x,i.unit=t,i}var ir=class{constructor(e){this.el=e,this.ctx=e.getContext("2d"),this.cache=new Map,this.live=new Map}resize(e){this.r=Math.min(e,2),this.el.width=Math.round(innerWidth*this.r),this.el.height=Math.round(innerHeight*this.r),this.ctx.scale(this.r,this.r),this.cache.clear(),this.prev=null}draw(e,t,n){let i=this.ctx,r=n?[Math.round(e.yaw*42),Math.round(e.elev*43),"fast"].join():[e.yaw,e.elev,e.zoom,e.x,e.z].join(),o=n||r!==this.key||!this.prev;r!==this.key&&(this.cache.clear(),this.key=r);let a=null;if(!o){for(let f of t)if(f.pose){let[h,u,d]=e.project(f.x,f.y||0,f.z),[p,m]=e.project(f.x,0,f.z),_=Math.floor(h-1.4*d),x=Math.floor(u-2.14*d),b=Math.ceil(h+1.7*d),T=Math.ceil(Math.max(u,m)+d*1.21);a?a=[Math.min(_,a[0]),Math.min(x,a[1]),Math.max(b,a[2]),Math.max(T,a[3])]:a=[_,x,b,T]}}let l=a&&this.prev?.length?[Math.min(a[0],this.prev[0]),Math.min(a[1],this.prev[1]),Math.max(a[2],this.prev[2]),Math.max(a[3],this.prev[3])]:a;this.prev=a||[],l?(i.save(),i.beginPath(),i.rect(l[0],l[1],l[2]-l[0],l[3]-l[1]),i.clip(),i.clearRect(l[0],l[1],l[2]-l[0],l[3]-l[1])):i.clearRect(0,0,innerWidth,innerHeight);for(let f of t)if(f.pose){let[h,u,d]=e.project(f.x,0,f.z);i.save(),i.translate(h,u),i.transform(d*e.cy,d*e.sy*e.a,-d*e.sy,d*e.cy*e.a,0,0),i.globalAlpha=.59*(f.size??1)/(1+Math.abs(f.y||0)),i.drawImage(Kn({...f,yaw:f.home}),-.96,-1,2.626,2.626),i.restore()}let c=t.map(f=>[f,...e.project(f.x,f.y||0,f.z)]).sort((f,h)=>f[4]-h[4]);for(let[f,h,u,d]of c){if(l&&(h+d*1.75<l[0]||u+d<l[1]||h-d*1.75>l[2]||u-d*2.2>l[3])||f.size<.008||h<-1.8*d||h>innerWidth+1.8*d||u<-d||u>innerHeight+2.3*d)continue;let p=n?f.k+f.c+f.yaw:f.k+f.c+[f.x,f.z,f.yaw].join(),m=Math.min(e.directed?620:n?148:515,Math.ceil((n?e.S:d)*(e.directed?Math.max(1.62,this.r):n?1.78:f.pose?Math.max(this.r,1.85):Math.max(this.r,2.6)))),_;f.pose?(_=Ns(f,e,m,!1,this.live.get(f.id)),this.live.set(f.id,_)):(this.cache.has(p)||this.cache.set(p,Ns(f,e,m,n)),_=this.cache.get(p));let x=d/_.unit;i.drawImage(_.img,0,0,_.w,_.h,h+_.l*x,u+_.t*x,_.w*x,_.h*x)}l&&i.restore(),this.live.size>10&&this.live.clear(),this.cache.size>85&&this.cache.clear()}};function Os(){let s=S("men"),e=s.getContext("webgl2",{antialias:!0,powerPreference:"high-performance",alpha:!0,depth:!0});if(e)try{let t=new nr(e);return s.addEventListener("webglcontextlost",n=>{n.preventDefault(),location.reload()},{once:!0}),t}catch(t){console.warn(t);let n=s.cloneNode();s.replaceWith(n),s=n}return new ir(s)}var rr=[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"}],["circle",{cx:"12",cy:"13",r:"3"}]];var sr=[["path",{d:"M20 6 9 17l-5-5"}]];var ar=[["path",{d:"m18 15-6-6-6 6"}]];var Qn=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]];var or=[["path",{d:"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"}],["path",{d:"m6.2 5.3 3.1 3.9"}],["path",{d:"m12.4 3.4 3.1 4"}],["path",{d:"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"}]];var lr=[["circle",{cx:"12",cy:"12",r:"10"}],["polyline",{points:"12 6 12 12 16.5 12"}]];var cr=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var fr=[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]];var ur=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var hr=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];var dr=[["path",{d:"M5 12h14"}]];var pr=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]];var mr=[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z"}],["path",{d:"M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19"}]];var gr=[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"}]];var xr=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];var _r=[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]];var vr=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]];var yr=[["polygon",{points:"6 3 20 12 6 21 6 3"}]];var Mr=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var jn=[["path",{d:"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2"}],["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4"}]];var Sr=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var br=[["path",{d:"M15 12h-5"}],["path",{d:"M15 8h-5"}],["path",{d:"M19 17V5a2 2 0 0 0-2-2H4"}],["path",{d:"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"}]];var wr=[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Tr=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];var Ar=[["polyline",{points:"14.5 17.5 3 6 3 3 6 3 17.5 14.5"}],["line",{x1:"13",x2:"19",y1:"19",y2:"13"}],["line",{x1:"16",x2:"20",y1:"16",y2:"20"}],["line",{x1:"19",x2:"21",y1:"21",y2:"19"}],["polyline",{points:"14.5 6.5 18 3 21 3 21 6 17.5 9.5"}],["line",{x1:"5",x2:"9",y1:"14",y2:"18"}],["line",{x1:"7",x2:"4",y1:"17",y2:"20"}],["line",{x1:"3",x2:"5",y1:"19",y2:"21"}]];var Er=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];var Cr=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];var Rr=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];var Pr=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];var Ir=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var Lr=[["path",{d:"M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"}],["path",{d:"m14.5 10 1.5 8"}],["path",{d:"M7 10h10"}],["path",{d:"m8 18 1.5-8"}],["circle",{cx:"12",cy:"6",r:"4"}]];var Bs=[["path",{d:"M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"}],["path",{d:"m12.474 5.943 1.567 5.34a1 1 0 0 0 1.75.328l2.616-3.402"}],["path",{d:"m20 9-3 9"}],["path",{d:"m5.594 8.209 2.615 3.403a1 1 0 0 0 1.75-.329l1.567-5.34"}],["path",{d:"M7 18 4 9"}],["circle",{cx:"12",cy:"4",r:"2"}],["circle",{cx:"20",cy:"7",r:"2"}],["circle",{cx:"4",cy:"7",r:"2"}]];var ks=[["path",{d:"M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"}],["path",{d:"m6.7 18-1-1C4.35 15.682 3 14.09 3 12a5 5 0 0 1 4.95-5c1.584 0 2.7.455 4.05 1.818C13.35 7.455 14.466 7 16.05 7A5 5 0 0 1 21 12c0 2.082-1.359 3.673-2.7 5l-1 1"}],["path",{d:"M10 4h4"}],["path",{d:"M12 2v6.818"}]];var zs=[["path",{d:"M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"}],["path",{d:"M16.5 18c1-2 2.5-5 2.5-9a7 7 0 0 0-7-7H6.635a1 1 0 0 0-.768 1.64L7 5l-2.32 5.802a2 2 0 0 0 .95 2.526l2.87 1.456"}],["path",{d:"m15 5 1.425-1.425"}],["path",{d:"m17 8 1.53-1.53"}],["path",{d:"M9.713 12.185 7 18"}]];var Vs=[["path",{d:"M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"}],["path",{d:"M15 18c1.5-.615 3-2.461 3-4.923C18 8.769 14.5 4.462 12 2 9.5 4.462 6 8.77 6 13.077 6 15.539 7.5 17.385 9 18"}],["path",{d:"m16 7-2.5 2.5"}],["path",{d:"M9 2h6"}]];var Hs=[["path",{d:"M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"}],["path",{d:"M10 2v2"}],["path",{d:"M14 2v2"}],["path",{d:"m17 18-1-9"}],["path",{d:"M6 2v5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2"}],["path",{d:"M6 4h12"}],["path",{d:"m7 18 1-9"}]];var kf={Settings:wr,Maximize:ur,Minimize:hr,Plus:Mr,Minus:dr,Rotate3D:jn,Scan:Sr,MountainSnow:mr,ChevronUp:ar,Undo2:Er,Swords:Ar,ScrollText:br,CircleHelp:Qn,X:Ir,Volume2:Rr,VolumeX:Pr,Clock3:lr,MousePointer2:gr,Mouse:xr,Hand:fr,Users:Cr,Monitor:pr,Move:_r,Check:sr,Shuffle:Tr,Camera:rr,Eye:cr,Play:yr,Pause:vr,Clapperboard:or,ChessPawn:Lr,q:Bs,k:ks,n:zs,b:Vs,r:Hs,p:Lr};function ue(s){return'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+kf[s].map(([t,n])=>"<"+t+" "+Object.entries(n).map(([i,r])=>i+'="'+r+'"').join(" ")+"/>").join("")+"</svg>"}document.querySelectorAll("[data-icon]").forEach(s=>s.outerHTML=ue(s.dataset.icon));var pn={w:S("white"),b:S("black")},Dr=["D\u1EC5","V\u1EEBa","Kh\xF3"],ut=["Th\xE0nh B\xECnh Minh","\u0110\u1EC9nh B\u0103ng Nguy\u1EC7t","C\u1ED1c L\xE1 \u0110\u1ECF"],Ut={p:"T\u1ED1t",r:"Xe",n:"M\xE3",b:"T\u01B0\u1EE3ng",q:"H\u1EADu",k:"Vua"};function Ur(s){for(let e of["w","b"]){let t=pn[e].querySelector(".clock"),n=Math.floor(s[e]/1e3);t.dataset.sec!=n&&(t.dataset.sec=n,t.innerHTML=ue("Clock3")+[Math.floor(n/60),n%60].map(i=>String(i).padStart(2,0)).join(":"))}}function Ws(s,e,t,n){let{mode:i,human:r,level:o}=e,a=i==="bot",l=s.isGameOver(),c=s.turn();for(let f of["w","b"]){let h=f!==r,u=pn[f];u.className="player "+(h?"top":"bottom")+(c===f&&!l?" active":""),u.querySelector(".name").innerHTML=a?h?"M\xE1y <small>"+Dr[o]+"</small>":"B\u1EA1n":f==="w"?"Tr\u1EAFng":"\u0110en",u.querySelector(".kills").innerHTML=t.filter(d=>d.color===f&&d.captured).map(d=>ue(d.captured)).join("")}S("turn").className=(c==="b"?"dark":"")+(s.inCheck()?" check":""),S("status").textContent=l?s.isCheckmate()?"Chi\u1EBFu h\u1EBFt":"H\xF2a c\u1EDD":s.inCheck()?"Chi\u1EBFu vua":a?r===c?"L\u01B0\u1EE3t c\u1EE7a b\u1EA1n":"M\xE1y \u0111ang ngh\u0129\u2026":c==="w"?"L\u01B0\u1EE3t Tr\u1EAFng":"L\u01B0\u1EE3t \u0110en",S("undo").disabled=n||!t.length||a&&r==="b"&&t.length===1}var Gs;function Fr(s){clearTimeout(Gs),S("tip").textContent=s,S("tip").style.opacity=1,Gs=setTimeout(()=>S("tip").style.opacity=0,2e3)}function ht(s,e){S("sheet").innerHTML="<h2>"+s+"</h2>"+e,S("modal").open||S("modal").showModal(),S("modal").scrollTop=0}var Je=()=>S("modal").close();S("close").onclick=Je;S("modal").addEventListener("click",s=>{if(s.target!==S("modal"))return;let e=S("modal").getBoundingClientRect();(s.clientX<e.left||s.clientX>e.right||s.clientY<e.top||s.clientY>e.bottom)&&Je()});function bt(s,e,t){return'<div class="row" id="'+s+'">'+t.map((n,i)=>'<button data-value="'+i+'" class="'+(e===i?"selected":"")+'">'+n+"</button>").join("")+"</div>"}function wt(s,e){S(s).querySelectorAll("button").forEach(t=>t.onclick=()=>{S(s).querySelectorAll("button").forEach(n=>n.classList.toggle("selected",n===t)),e(Number(t.dataset.value))})}var Xs=new Me,Ne=Math.sin,zf=Math.cos,Se=(s,e,t,n)=>re(s,e,t)*(1-re(s,t,n)),ei=(s,e,t)=>s+un(e-s)*t;function Vf(s,e,t,n){let i=s.pose,r=e*j/(s.k==="p"?.32:.41),o=Ne(r),a=zf(r),l=t;i.body=[0,o*.113*l,a*.05*l,a*.018*l,-(.015+.016*o*o)*l-.025*n,0],i.torso=[-.105*l+.084*n,-o*.21*l,0],i.head=[.078*l-a*.04*l,o*.1*l],i.cape=[-.29*l+Ne(r-.9)*.069*l,.094*a*l,.05*o*l];for(let[c,f]of[["L",-1],["R",1]]){let h=s.k==="p"?.32:.41,u=s.k==="p"?.461:.555,d=(u+.12)*.5,p=u-d,m=d-.163,_=Math.hypot(p,.026),x=Math.hypot(m,.026),b=(e/h+(f>0?1:0))%2,T=b>1?Math.sin(j*(b-1))**2:0,E=o*f,P=-((b<1?b-.5:.5+(b-1)-2*$n(b-1))*h)*l,D=p+m+i.body[4]-T*.096*l,k=X(Math.hypot(D,P),.02,_+x-1e-5),$=Math.atan2(P,D)+Math.acos(X((k*k+_*_-x*x)/(2*k*_),-1,1)),J=Math.acos(X((k*k-_*_-x*x)/(2*_*x),-1,1)),oe=$-Math.atan2(.026,p),C=-J+Math.atan2(.026,p)+Math.atan2(.026,m);i["leg"+c]=[oe,-o*.08*l,f*.025*l],i["knee"+c]=[C],i["boot"+c]=[-oe-C-.36*T*l],i["arm"+c]=[-E*.29*l+l*.068,0,f*.081*l],i["elbow"+c]=[.14*l+.065*a*l]}i.weapon=[-.19*l+.095*l*Ne(r-.8),0,-.11*l]}function Hf(s,e,t,n){let i=s.pose,r=e*j*4,o=Mt(e,0,1),a=Se(e,0,.26,.55);i.horse=[a*.31-.245*Se(e,.41,.72,1)+.095*n,0,.062*Ne(j*e)*t,0,-.077*n+.016*Ne(r)*t],i.neck=[-.226*a+.18*o-.133*n],i.torso=[-.24*o-.16*a+.113*n,0,-.046*t],i.cape=[-.61*o-.1*t,.072*Ne(r)*o],i.tail=[-.89*o+.152*Ne(r-.6)*t,.17*Ne(r)*t],i.weapon=[-.725*o+.093*n,0,-.091*t],i.armR=[.199*o];for(let l of["F","B"])for(let c of["L","R"]){let f=l==="F",h=(c==="R"?.55:0)+(f?0:j),u=Ne(r+h)*.3*t;i["leg"+l+c]=[(f?.91:-.71)*o+u+.41*n],i["knee"+l+c]=[(f?-1.14:.837)*o-.32*u-.84*n]}}function qs(s,e,t){for(let n of["-1","1"])for(let i of["-1","1"])s.pose["wheel"+n+i]=[-e/.126];s.pose.tower=[.013*Ne(18*e)*t,0,0,0,.007*Math.abs(Ne(17*e))*t]}function Gf(s){let e=[[0,0,.78],[.23,.244,1.1],[.365,.424,.98],[.466,.496,.19],[.566,.516,.29],[.73,.718,1.32],[1,1,.69]];s=X(s);for(let t=1;t<e.length;t++){let[n,i,r]=e[t-1],[o,a,l]=e[t];if(s<=o){let c=(s-n)/(o-n);return Pe(i,a,$n(c))+(o-n)*c*(1-c)*(r*(1-c)-l*c)}}return 1}function Wf(s,e){let t=s.pose,n=Se(e,.032,.32,.495),i=Se(e,.312,.521,.95),r=Se(e,.401,.59,.953),o=Se(e,.632,.83,1);if(s.k==="r"){let a=Se(e,.313,.389,.74);t.cannon=[.2*n-.45*i,0,0,0,.018*n,.163*a],t.tower=[.13*a,0,0,0,-.026*a,.047*a]}else if(s.k==="n"){t.horse=[.315*n-.103*r,0,0,0,.041*n],t.neck=[-.206*n+.22*i],t.torso=[.137*n-.399*i,.293*i,.069*i],t.armR=[-.593*n+.533*i,.175*r,.17*n],t.elbowR=[.19*n-.46*i,.23*i],t.weapon=[-.4*n-1.42*i,.18*i,.21*n],t.cape=[-.441*r];for(let a of["L","R"])t["legF"+a]=[.93*n+.15*i],t["kneeF"+a]=[-1.1*n-.23*r]}else if(s.k==="b"||s.k==="q")t.torso=[.104*n-.146*i,-.234*n+.33*i,0],t.armL=[.63*n+.93*i,-.23*i,-.492*n],t.armR=[.42*n+.26*i,.24*i,.42*n],t.elbowR=[.23*n-.32*i],t.weapon=[-.21*n-.88*i,.178*i,-.18*n],t.head=[-.089*n,.12*n-.11*i],t.cape=[-.34*i,.15*n];else{let a=s.k==="k"?1.17:1;t.body=[-.073*i,-.245*n+.261*i,0,0,-.042*i-.011*n,-.083*i],t.torso=[.105*n-.195*r,-.512*n+.442*i,.083*n-.175*i],t.head=[-.07*n+.159*i,.46*n-.372*i],t.armR=[1.06*n+.931*i,.49*r,.937*n+.14*i],t.elbowR=[.5*n-.649*i,.31*r,.2*n],t.weapon=[-.62*n-1.875*i-.36*r+.225*o,-.475*n+.12*r,-.382*n+.32*i*a],t.armL=[.469*n-.172*i,.29*n,-.343*i],t.elbowL=[.147*n],t.legL=[.43*i],t.kneeL=[-.646*i],t.legR=[-.21*i],t.kneeR=[-.31*i],t.cape=[-.314*r,.068*i,.092*i]}}function qf(s,e,t){let n=re(t,.336,.482)*(1-re(t,.545,.711));if(n===0||!"pkn".includes(s.k))return;let i=St(s,Xs),r=i.bones.find(d=>d.name==="weapon"),o=i.bones[r.parent].mat.clone().invert(),a=e.clone(),l=(.505-t)*(s.k==="n"?1.1:3.6);a.x+=Math.cos(s.yaw)*l,a.z-=Math.sin(s.yaw)*l,a.y+=(.505-t)*(s.k==="n"?1.2:3.12);let c=a.applyMatrix4(o).sub(new V(...r.p)).normalize(),f=new Ue().setFromEuler(new tt(...s.pose.weapon,"YXZ")),h=new Ue().setFromUnitVectors(new V(0,1,0).applyQuaternion(f),c);f.slerp(h.multiply(f),n);let u=new tt().setFromQuaternion(f,"YXZ");s.pose.weapon=[u.x,u.y,u.z]}function Nr(s,e){let t=St(s,Xs),n=t.bones.find(i=>i.name==="weapon"||i.name==="cannon");return new V(0,s.k==="r"?.044:e,s.k==="r"?-.264:0).applyMatrix4(n.mat)}var mn=class{constructor(e,t,n,i){this.m=e,this.p=t.find(r=>r.id===e.from),this.victim=t.find(r=>r.id===(e.flags.includes("e")?e.to[0]+e.from[1]:e.to)),this.x0=this.p.x,this.z0=this.p.z,[this.x1,this.z1]=Fe(e.to),this.len=Math.hypot(this.x1-this.x0,this.z1-this.z0),this.dir=Dt(this.x1-this.x0,this.z1-this.z0),this.castle=/[kq]/.test(e.flags),this.castle&&(this.rook=t.find(r=>r.id===(e.to[0]==="g"?"h":"a")+e.from[1])),this.fx=i,this.elapsed=0,this.lastStep=-1,this.travel=(e.piece==="n"?1.05:e.piece==="r"?.71+.156*this.len:.47+.297*Math.sqrt(this.len)+.081*this.len)+(this.castle?.27:0),this.windup=this.travel*.76,this.fight={p:1.88,n:2.03,k:2.06,r:1.96,q:2.09,b:1.98}[e.piece],this.duration=(this.victim?this.windup+this.fight+.46:this.travel)+(e.promotion?.36:0),this.contact=this.windup+this.fight*.515,this.combat=0,this.speed=n}step(e){var oe;this.elapsed+=e*this.speed;let{p:t,victim:n,m:i,len:r,dir:o,fx:a}=this,l=this.elapsed,c=this.duration-(i.promotion?.36:0),f=t.k==="n",h=t.k==="r",u=X(l/c),d=X(l/(n?this.travel*.83:c)),p=re(d,.083,.91),m=re(d,.07,.27)*(1-re(d,.73,.93)),_=Se(d,.81,.905,1),x=this.combat=n?Gf((l-this.windup)/this.fight):0,b=f?.987:h?Math.min(1.91,r*.867):t.k==="p"?.862:"bq".includes(t.k)?Math.min(1.47,r*.91):1.01,T=n?Math.max(.06,1-b/r):1,E=n?re(l,this.windup+this.fight*.883,c-.052):0,R=Pe(T*p,1,E);if(n&&!h){let C=Se(x,.027,.312,.453),q=Se(x,.322,.504,.799);R+=(-Math.min(T*r,.061)*C+("bq".includes(t.k)?.027:.076)*q)/r}let P=R*r,D=Kt(t.k,t.c,this.x1);t.pose={},t.y=0,t.x=Pe(this.x0,this.x1,R),t.z=Pe(this.z0,this.z1,R);let k=i.flags.includes("e")?Dt(n.x-t.x,n.z-t.z):o;t.yaw=ei(t.home,o,re(d,0,.257)),t.yaw=ei(t.yaw,k,re(x,.02,.32)*(1-re(x,.68,.88))),t.yaw=ei(t.yaw,D,re(u,n?.84:.719,1)),f?(t.y=4*p*(1-p)*(n?1.29:1.19),Hf(t,p,m,_),d>.843&&!this.landed&&(a.sound("hoof"),this.landed=!0)):h?qs(t,P,m):Vf(t,P,Math.max(m,Mt(E,0,1)),_);let $=Math.floor(P/(f?.7:h?.346:t.k==="p"?.32:.41));$>this.lastStep&&d>.1&&(!f||p<.205||p>.816)&&(this.lastStep=$,a.sound(f?"hoof":h?"wheel":"step"));let J=re(u,0,.137)*(1-re(u,.85,1));if(t.pose.base=[0,0,0,0,.119*J-(f?t.y:0),0,Math.max(1e-4,1-J)],t.y-=.119*J,this.rook){let C=this.rook,q=re(u,.17,.951),Q=this.x1>0?1:-1;C.x=Pe(3.5*Q,this.x1-Q,q),C.z=this.z1+Math.sign(this.z1)*.866*Mt(q,0,1),C.y=.18*Mt(q,0,1),C.yaw=C.home+un(Dt(-Q,0)-C.home)*Mt(u,.11,1),C.pose={},qs(C,q*Math.abs(3.5*Q-this.x1+Q),Mt(u,0,1))}if(n&&x>0){let C=x;if(C<.966){Wf(t,C);let me=Se(C,.507,.562,.706),we=Se(C,.018,.24,.434);t.k==="r"?t.pose.cannon[5]+=.044*me:t.k==="n"?(t.pose.neck[0]+=.097*me,t.pose.cape[0]-=.175*we+.18*me):((oe=t.pose).body??(oe.body=[0,0,0,0,0,0]),t.pose.body[4]=(t.pose.body[4]||0)-.042*we-.015*me,t.pose.torso[0]+=.091*me,t.pose.cape[0]-=.096*we+.106*me,t.pose.cape[1]=(t.pose.cape[1]||0)+.093*Ne(C*j*4)*Ne(j*C),"pk".includes(t.k)?(t.pose.legR[0]+=.26*we,t.pose.kneeR[0]-=.61*we,t.pose.armL[0]+=.356*we,t.pose.weapon[2]-=.285*we):(t.pose.armL[0]+=.37*Se(C,.08,.248,.4),t.pose.weapon[2]-=.28*we))}let[q,Q]=Fe(n.id),ce=new V(q,t.k==="p"?.565:.738,Q);qf(t,ce,C),n.pose={};let N=Se(C,.013,.242,.47),G=Se(C,.505,.542,.712),W=re(C,.54,.76),se=re(C,0,.24);n.pose.body=[.12*G,.13*N,0,0,-.04*N-.126*W,.05*G],n.pose.kneeL=[-.51*N-.76*W],n.pose.legL=[.26*N+.27*W],n.pose.kneeR=[-.41*N-.95*W],n.pose.legR=[.15*N+.62*W],n.pose.cape=[-.33*G,-.12*N,.12*W],n.pose.horse=[.183*G-.26*W],n.pose.neck=[-.36*G-.19*W],n.pose.tower=[.132*G,0,-.125*W],n.pose.cannon=[.39*G],n.yaw=ei(n.home,Dt(t.x-q,t.z-Q),re(C,0,.23));let ee=Se(C,.078,.421,.647),te=re(C,.515,.834);n.pose.armL=[.516*ee+.15*N,-.156*N,-.16*ee-.497*G],n.pose.elbowL=[.202*ee-.125*G,.131*N],n.pose.torso=[.074*ee+.372*te,-.147*ee+.336*te],n.pose.head=[-.151*ee+.27*te],n.pose.armR=[-.92*te,0,.73*te],n.pose.weapon=[.8*te-.48*N,.29*ee,-.21*N-.85*G];let be=(.26*te+.057*G)/Math.max(.6,Math.hypot(q-t.x,Q-t.z));if(n.x=q+be*(q-t.x),n.z=Q+be*(Q-t.z),n.flash=.69*Se(C,.498,.516,.599)+.46*re(C,.66,.811),n.pose.base=[0,0,0,0,.119*se,0,Math.max(1e-4,1-se)],n.roll=.674*te+.12*G,n.tilt=.49*te,n.y=.097*Mt(C,.5,.777)-.119*se*(1-te),n.size=1-re(C,.704,.863),C>.09&&!this.raise&&(a.sound("bq".includes(t.k)?"charge":"guard"),this.raise=!0),C>.329&&!this.swoosh&&(a.sound(h?"boom":"swing"),this.swoosh=!0),C>.14&&C<.715)if("bqr".includes(t.k)){let me=Nr(t,t.k==="b"?.765:.65),we=re(C,h?.354:.31,.505);C<.527&&a.orb(me,me.clone().lerp(ce,we),t.c,h,t.k,C)}else a.trail(Nr(t,.105),Nr(t,t.k==="p"?.53:.72),t.c,t.k,C);C>=.681&&!this.shatter&&(a.shatter?.(new V(n.x,.42,n.z),n.c),this.shatter=!0),C>=.503&&!this.hit&&(a.burst(ce,t.c,h?52:37,t.k),a.sound(h?"boom":"hit"),this.hit=!0)}if(i.promotion&&l>=c){let C=X((l-c)/.36);t.flash=Ne(j*C),C>=.5&&!this.crowned&&(t.k=i.promotion,t.yaw=Kt(t.k,t.c,t.x),t.pose={},a.burst(new V(t.x,1,t.z),t.c,35),this.crowned=!0)}return l>=this.duration?(a.sound("land"),!0):!1}};var Ie=(s,e)=>s+(e-s)*Math.random(),Or=class{enable(){if(window.AudioContext){if(!this.ctx){let e=this.ctx=new AudioContext;this.bus=e.createDynamicsCompressor(),this.bus.connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate);let t=this.noise.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}}play(e){let t=this.ctx;if(!t||t.state!=="running")return;let n=t.currentTime,i=(r,o,a,l,c=0,f=0,h=.003)=>{let u=n+c,d,p=t.createGain(),m;f?(d=t.createBufferSource(),d.buffer=this.noise,m=t.createBiquadFilter(),m.type="bandpass",m.Q.value=f,d.connect(m),m.connect(p)):(d=t.createOscillator(),m=d,d.connect(p)),p.connect(this.bus),m.frequency.setValueAtTime(r,u),m.frequency.exponentialRampToValueAtTime(o,u+a),p.gain.setValueAtTime(1e-4,u),p.gain.linearRampToValueAtTime(l,u+h),p.gain.exponentialRampToValueAtTime(1e-4,u+a),d.start(u),d.stop(u+a+.005)};if(e==="guard"){i(290,80,.133,.128),i(2745,1260,.18,.184,0,2);for(let r of[1408,2759,3889])i(r,r*.993,.3,.016,.021)}if(e==="charge"&&(i(201,2100,.69,.159,0,1.7,.39),i(102,493,.73,.052,0,.7,.446)),e==="shatter"&&(i(2984,841,.47,.097,0,.78),i(4909,3003,.29,.047,.042,3)),e==="swing"&&i(316,2287,.26,.29,0,.62,.107),e==="click"&&(i(985,349,.061,.11),i(561,520,.092,.085,.009,1)),e==="land"||e==="step"||e==="wheel"||e==="hoof"){let r=e==="step"?.056:e==="land"?.157:e==="wheel"?.063:.113;i(Ie(149,234),68,.114,r),i(Ie(581,955),327,.105,r*1.2,0,1.05),i(Ie(1850,2400),1607,.17,r*.53,.012,3.1),e==="hoof"&&i(301,112,.101,.168,.044,1.5)}if(e==="boom"||e==="hit"||e==="check")if(i(187,38,.385,.33),i(1193,141,.464,.395,0,.61),e==="boom")i(454,55,.87,.43,.04,.8);else for(let r of[843,1418,2342,4201])i(r,r*.993,Ie(.26,.88),.035,.01)}},ti=class{constructor(e){this.opts=e,this.audio=new Or,this.c=S("fx").getContext("2d"),this.dust=Array.from({length:69},()=>[Math.random(),Math.random(),Ie(0,6.3),Ie(.45,1.55)]),this.reset(),this.resize()}resize(){let e=Math.min(devicePixelRatio,1.5);this.c.canvas.width=innerWidth*e,this.c.canvas.height=innerHeight*e,this.c.scale(e,e)}reset(){this.sparks=[],this.history=[],this.beam=null,this.rings=[],this.needsClear=!0}sound(e){this.opts.sound&&this.audio.play(e)}burst(e,t,n,i="q"){let r=i==="r",o=t==="w",a=r?"#ff8b29":o?"#42dfff":"#ff3812";this.rings.push({pt:e.clone(),t:0,tint:a,blast:r});for(let l=0;l<n;l++){let c=Ie(0,j*2),f=Ie(.39,r?3.4:2.6);this.sparks.push({pt:e.clone(),v:new V(Math.cos(c)*f,Ie(-1.15,2.52),Math.sin(c)*f),t:0,end:Ie(.23,.72),width:Ie(.003,.01),color:l%3===0?a:l%4===0?"#fff6ac":"#ffac41"})}}shatter(e,t){this.sound("shatter");for(let n=0;n<22;n++){let i=t==="w",r=n*2.39996,o=e.clone();o.y+=Ie(-.29,.44),this.sparks.push({shard:!0,pt:o,v:new V(1.12*Math.cos(r),Ie(.43,2.03),1.12*Math.sin(r)),t:0,end:Ie(.4,.73),width:Ie(.008,.031),color:n%5===0?"#fec666":i?"#a4eaff":"#ff5027"})}}trail(e,t,n,i,r){this.history.push({a:e,b:t,color:n,t:0,c:r,kind:i})}orb(e,t,n,i,r,o){this.beam={a:e,b:t,c:n,rock:i,kind:r,phase:o}}draw(e,t,n){let i=this.c,r=innerWidth,o=innerHeight;i.clearRect(0,0,r,o),this.needsClear=this.sparks.length>0||this.history.length>0||this.rings.length>0||!!this.beam;let a=this.opts.scene;i.fillStyle=a===1?"#e2f8ff":a===2?"#ff824e":"#ffce74";for(let[u,d,p,m]of this.dust){let _=(u+1+t*.009*m)%1*r+Math.cos(p+t*.85)*8,x=(d+t*(a===1?.051:.018)*m)%1*o;!e.directed&&_>r*.2&&_<r*.8&&x>o*.12&&x<o*.88||(i.globalAlpha=(.52+.43*Math.sin(p+t))*(a===1?.92:.75),i.beginPath(),i.ellipse(_,x,m*(a===2?2.3:1),m,t+p,0,j*2),i.fill())}if(i.globalAlpha=1,!this.needsClear)return;let l=u=>e.project(u.x,u.y,u.z),c=([u,d,p],m,_)=>{let x=Math.max(.2,p*m),b=i.createRadialGradient(u,d,0,u,d,x);b.addColorStop(0,"#fff"),b.addColorStop(.09,_+"f8"),b.addColorStop(.34,_+"65"),b.addColorStop(1,_+"00"),i.fillStyle=b,i.fillRect(u-x,d-x,x*2,x*2)},f=(u,d,p,m)=>{i.strokeStyle=m,i.lineWidth=Math.max(.7,p),i.beginPath(),i.moveTo(u[0],u[1]),i.lineTo(d[0],d[1]),i.stroke()};i.globalCompositeOperation="lighter",i.lineCap="round";for(let u of this.history)u.t+=n;this.history=this.history.filter(u=>u.t<.245);let h=null;for(let u of this.history){let d=l(u.a),p=l(u.b),m=u.color==="w"?"#32baff":"#ff3814",_=(1-u.t/.245)*X((u.c-.2)/.125)*X((.715-u.c)/.141);if(h){let x=i.createLinearGradient(d[0],d[1],p[0],p[1]);x.addColorStop(0,m+"00"),x.addColorStop(.74,m+"83"),x.addColorStop(.98,m+"e5"),x.addColorStop(1,"#fff"),i.globalAlpha=_*.89,i.fillStyle=x,i.beginPath(),i.moveTo(d[0],d[1]),i.lineTo(p[0],p[1]),i.lineTo(h.b[0],h.b[1]),i.lineTo(h.a[0],h.a[1]),i.closePath(),i.fill(),f(p,h.b,p[2]*.019,m+"8f"),f(p,h.b,p[2]*.004,"#fff9da")}h={a:d,b:p,col:m,alpha:_}}if(h){let{a:u,b:d,col:p,alpha:m}=h;i.globalAlpha=m*.75,f(u,d,d[2]*.044,p+"77"),f(u,d,d[2]*.009,"#f2ffff"),c(d,.134,p)}if(this.beam){let{a:u,b:d,c:p,rock:m,kind:_,phase:x}=this.beam,b=l(u),T=l(d),E=m?"#fe8220":p==="w"?"#29d9ff":"#ff3a11",R=X((x-.14)/.165),P=b[2]*(.18+R*.065);if(i.globalAlpha=.9*R,!m){i.save(),i.translate(b[0],b[1]),i.rotate(t*1.67);for(let k=0;k<3;k++)i.beginPath(),i.ellipse(0,0,P*(1-.17*k),P*(1-.17*k),0,0,j*2),i.strokeStyle=k===1?"#fff5c4":E,i.lineWidth=1+k*.24,i.stroke();let D=_==="q"?8:6;for(let k=0;k<D;k++){let $=k*j*2/D;f([P*Math.sin($),P*Math.cos($)],[P*Math.sin($+j*4/D),P*Math.cos($+j*4/D)],1.45,E),c([P*Math.sin($),P*Math.cos($),P],.105,"#fff1c7")}i.restore()}if((!m||x>.361)&&(c(b,.3,E),c(T,m?.28:.36,E),f(b,T,b[2]*.065,E+"67"),f(b,T,b[2]*.01,"#fff8d1"),!m))for(let D of[-1,1]){let k=b;for(let $=1;$<=15;$++){let J=$/15,oe=Math.sin(J*j)*Math.cos(t*20+J*9)*P*.35*D,C=[b[0]+(T[0]-b[0])*J+oe*.3,b[1]+(T[1]-b[1])*J+oe];f(k,C,1.89,E),k=C}}this.beam=null}for(let u of this.rings){u.t+=n;let[d,p,m]=l(u.pt),_=X(u.t/.54),x=(1-(1-_)**3)*m*(u.blast?.86:.633);i.globalAlpha=(1-_)**3*.92,c([d,p,m],.63,u.tint);for(let T=0;T<2;T++)i.strokeStyle=T?u.tint:"#fff5cb",i.lineWidth=m*(T?.018:.006)*(1-_)+.5,i.beginPath(),i.ellipse(d,p,x*(1+T*.14),x*(1+T*.14)*.87,.29,0,j*2),i.stroke();let b=e.project(u.pt.x,.012,u.pt.z);i.globalAlpha=(1-_)*.5,i.beginPath(),i.ellipse(b[0],b[1],x*1.72,x*1.72*e.a,0,0,j*2),i.stroke()}this.rings=this.rings.filter(u=>u.t<.54);for(let u of this.sparks){u.t+=n,u.v.y-=5.58*n,u.pt.addScaledVector(u.v,n),u.pt.y<.01&&(u.pt.y=.012,u.v.y*=-.29);let[d,p,m]=l(u.pt),_=l(u.pt.clone().addScaledVector(u.v,-.038)),x=X(1-u.t/u.end),b=Math.max(.58,m*u.width*x);i.globalAlpha=x,u.shard?(i.save(),i.translate(d,p),i.rotate(u.t*16+u.end*200),i.fillStyle=u.color,i.beginPath(),i.moveTo(0,-2.1*b),i.lineTo(b,b),i.lineTo(-.91*b,b*.43),i.fill(),i.restore()):(f([d,p],_,b,u.color),u.width>.006&&c([d,p,m],.053,u.color))}this.sparks=this.sparks.filter(u=>u.t<u.end),i.globalAlpha=1,i.globalCompositeOperation="source-over"}};var Ys={p:1.07,n:1.61,r:1.32,b:1.68,q:1.53,k:1.68};function Br(s,e){let t=e.elapsed,n=e.combat,i=e.p,r=e.victim,[o,a]=Fe(r.id),l=Math.hypot(o-i.x,a-i.z),c=Math.max(Ys[i.k]+Math.max(0,i.y),Ys[r.k]),f=re(n,.52,.92),h=e.m.flags.includes("e")?Dt(o-i.x,a-i.z):e.dir;(n<.12||e.frameYaw==null)&&(e.frameYaw=h);let u=re(t,e.travel*.18,e.contact+.71),d=1.01+u*.768,p=re(t,e.contact-.51,e.contact-.08)*(1-re(t,e.contact+.133,e.contact+.723)),m=X(1-Math.abs(t-e.contact-.036)/.198)**2,_=e.frameYaw+d,x=Pe(.46,.31,f);s.yaw=_,s.elev=.304-.168*u+.037*f,s.x=Pe(i.x,o,x),s.z=Pe(i.z,a,x);let b=Math.min(innerHeight/(c+.99),innerWidth/(l+(i.k==="n"?1.84:1.49))),T=Math.min(innerWidth,innerHeight)*.0095*m;s.directed={focus:c*(.495-.038*p)+Math.max(0,i.y)*.18,shiftX:Math.sin(116*t)*T,shiftY:Math.cos(139*t)*T*.7,size:b*(.942+.107*u+.092*p-.071*f),weight:1},s.update()}var K=new wn,F=new Yn,ve=new Jn,qe,je=[],Tt=null,rt=null,st=[],H=null,De=[],At={w:0,b:0},z={level:1,mode:"bot",human:"w",speed:1,hints:!0,sound:!0,coords:!0,auto:!0,scene:Math.floor(Math.random()*ut.length),fps:!1,quality:1};function oi(){je=K.board().flat().filter(Boolean).map(s=>{let[e,t]=Fe(s.square),n=Kt(s.type,s.color,e);return{x:e,z:t,k:s.type,c:s.color,id:s.square,home:n,yaw:n}}),ve.shadows(je)}function Ot(){ve.marks({from:Tt,last:De.at(-1),check:K.inCheck()?je.find(s=>s.k==="k"&&s.c===K.turn())?.id:null,moves:st,hover:rt,hints:z.hints})}function li(){S("preview").disabled=!!H,Ws(K,z,De,!!H),Ur(At),S("sound").innerHTML=ue(z.sound?"Volume2":"VolumeX"),S("arena").textContent=ut[z.scene],Ot()}function Gr(){F.update(),ne?.live&&Br(F,H),ve.move(F,!!ne?.live),qe.resize([1,Math.min(2,Math.max(devicePixelRatio,qe.gl?1.35:1.28)),Math.min(3,Math.max(devicePixelRatio,2))][z.quality]),qe.draw(F,ne?.live?[H.p,H.victim]:je,!!ne?.live)}var he=new ti(z),Xe=S("world"),Ks=S("modal"),Bt=!1,Ye=!1,it=null,ni=0,xn=null,at=!0,ne=null,kr=!1,Nt=()=>z.mode==="bot"&&K.turn()!==z.human,Js="vuongky-v1";function Qe(){try{localStorage.setItem(Js,JSON.stringify({opts:z,record:De.map(s=>[s.lan,s.beforeTime]),time:At}))}catch{}}function Xf(){try{let s=JSON.parse(localStorage.getItem(Js));if(!s)return;for(let[e,t]of s.record){let n=K.move(e);n.beforeTime=t,De.push(n)}Object.assign(z,s.opts),At=s.time}catch{K.reset(),De=[]}}function ri(s){z.scene=s,S("sky").style.backgroundImage="url("+s+".webp)",S("arena").textContent=ut[s]}function ci(){Tt=null,rt=null,st=[],Ot()}function fi(){it&&it.terminate(),clearTimeout(ni),xn=null,it=null}function si(){if(fi(),!Nt()||Ye||H)return;let s=K.fen(),e=performance.now(),t=n=>{if(s!==K.fen()||!Nt()||H||Ye)return;it&&it.terminate(),it=null;let i=K.moves({verbose:!0}),r=i.find(o=>o.lan===n)||i[Math.floor(Math.random()*i.length)];clearTimeout(ni),ni=setTimeout(()=>{s===K.fen()&&Nt()&&!H&&!Ye&&(xn=r)},Math.max(0,470-(performance.now()-e)))};try{it=new Worker("bot.js"),it.onmessage=n=>t(n.data),it.onerror=n=>{n.preventDefault(),t(null)},it.postMessage({fen:s,level:z.level}),ni=setTimeout(()=>t(null),3500)}catch{t(null)}}function Wr(s){if(H||Ye||!s||K.turn()!==s.color)return;let e=K.move({from:s.from,to:s.to,promotion:s.promotion});e.beforeTime={...At},De.push(e),H=new mn(e,je,[.68,1,1.75][z.speed],he),z.auto&&H.victim&&na(),Tt=null,rt=null,st=[],ve.shadows(je.filter(t=>t!==H.p&&t!==H.victim&&t!==H.rook)),qe.gl||(qe.prev=null),ve.marks({last:e}),S("undo").disabled=!0,S("preview").disabled=!0,S("status").textContent=e.captured?"Giao chi\u1EBFn":e.flags.match(/[qk]/)?"Nh\u1EADp th\xE0nh":Ut[s.piece]+"  \xB7  "+e.from+" \u2013 "+e.to,Qe()}function Qs(){let s=Qt;if(ia(),Qt=!1,H=null,Ye=K.isGameOver(),oi(),li(),at=!0,s){he.reset(),he.needsClear=!0,si(),sa();return}K.inCheck()&&he.sound("check"),Ye?js():si()}function js(){let s=K.turn()==="b"?"Tr\u1EAFng":"\u0110en",e=K.isCheckmate()?s+" th\u1EAFng b\u1EB1ng chi\u1EBFu h\u1EBFt.":K.isStalemate()?"B\xEAn \u0111\u1EBFn l\u01B0\u1EE3t kh\xF4ng b\u1ECB chi\u1EBFu v\xE0 kh\xF4ng c\xF2n n\u01B0\u1EDBc \u0111i h\u1EE3p l\u1EC7.":K.isInsufficientMaterial()?"Hai b\xEAn kh\xF4ng c\xF2n \u0111\u1EE7 l\u1EF1c l\u01B0\u1EE3ng \u0111\u1EC3 chi\u1EBFu h\u1EBFt.":K.isThreefoldRepetition()?"Th\u1EBF c\u1EDD \u0111\xE3 l\u1EB7p l\u1EA1i ba l\u1EA7n.":"\u0110\xE3 qua 50 n\u01B0\u1EDBc m\u1ED7i b\xEAn kh\xF4ng c\xF3 n\u01B0\u1EDBc \u0111i t\u1ED1t hay b\u1EAFt qu\xE2n.";ht(K.isCheckmate()?"Chi\u1EBFu h\u1EBFt":"H\xF2a c\u1EDD",'<p class="center">'+e+'</p><button id="again" class="gold">'+ue("Swords")+'V\xE1n m\u1EDBi</button><button class="submit" id="review">Xem b\xE0n c\u1EDD</button>'),S("again").onclick=la,S("review").onclick=Je}function ea(){if(!(!De.length||H||S("undo").disabled)){fi(),ci();do{let s=De.pop();K.undo(),At={...s.beforeTime}}while(Nt()&&De.length);he.reset(),he.sound("click"),Ye=!1,oi(),li(),Qe(),at=!0}}function ta(s,e){let[t,n]=F.ground(s,e),i=Math.max(Math.abs(t),Math.abs(n))<4?Ds(t,n):null;if(st.some(a=>a.to===i))return i;let r=1,o=null;for(let a of je){let l={p:1.03,r:1.18,k:1.57,n:1.41,q:1.46,b:1.39}[a.k],[c,f,h]=F.project(a.x,.08,a.z),[u,d]=F.project(a.x,l*.93,a.z),p=X(((s-c)*(u-c)+(e-f)*(d-f))/((u-c)**2+(d-f)**2+1e-4)),_=Math.hypot(s-Pe(c,u,p),e-Pe(f,d,p))/h/(.29-.058*p)+.39*p+.07*(a.id!==i);_<r&&(r=_,o=a.id)}if(o&&st.some(a=>a.to===o))return o;if(i&&K.get(i)&&i!==o){let[a,l]=Fe(i);if(Math.hypot(t-a,n-l)<.29)return i}return o||i}function Yf(s){if(!(H||Nt()||!Bt)){if(Ye){js();return}if(s&&Tt){let e=st.filter(t=>t.to===s);if(e[0]?.promotion){ht("Phong c\u1EA5p",'<div class="row">'+e.map(t=>'<button class="promote" data-p="'+t.promotion+'">'+ue(t.promotion)+Ut[t.promotion]+"</button>").join("")+"</div>"),document.querySelectorAll("[data-p]").forEach(t=>t.onclick=()=>{Je(),Wr(e.find(n=>n.promotion===t.dataset.p))});return}if(e.length){Wr(e[0]);return}}if(!s||s===Tt||K.get(s)?.color!==K.turn()){ci();return}Tt=s,st=K.moves({verbose:!0,square:s}),he.sound("click"),st.length||Fr(Ut[K.get(s).type]+" \u1EDF "+s+" kh\xF4ng c\xF3 n\u01B0\u1EDBc \u0111i h\u1EE3p l\u1EC7"),Ot()}}var Qt=!1,Ft=!1;function na(){ne={base:{...F.target},live:!1},Ft=!1,S("hold").innerHTML=ue("Pause"),S("hold").setAttribute("aria-label","T\u1EA1m d\u1EEBng");let s=H.m;S("shot-title").innerHTML='<b class="team-'+s.color+'">'+ue(s.piece)+Ut[s.piece]+"</b>"+ue("Swords")+'<b class="team-'+(s.color==="w"?"b":"w")+'">'+ue(s.captured)+Ut[s.captured]+"</b>",S("shot-square").textContent=Qt?"Di\u1EC5n t\u1EADp":s.from.toUpperCase()+" \xD7 "+(s.flags.includes("e")?H.victim.id:s.to).toUpperCase(),document.body.classList.add("film")}function ia(){ne&&(Object.assign(F.target,ne.base),Object.assign(F,ne.base),F.directed=null,F.update(),ve.move(F,!1),at=!0,document.body.classList.remove("film","onscreen"),S("wipe").style.opacity="0",ne=null,Ft=!1)}function ra(){let s=Qt?0:Math.min(H.travel*.355,.425),e=H.duration-(Qt?.084:.26),t=H.elapsed,n=t>=s&&t<e,i=Math.min(Math.abs(t-s),Math.abs(t-e))/.155;S("wipe").style.opacity=String(.84*(1-X(i))**2),ne.live!==n&&(ne.live=n,document.body.classList.toggle("onscreen",n),n?ve.shadows([]):(Object.assign(F,ne.base),F.directed=null,F.update(),ve.shadows(je.filter(r=>r!==H.p&&r!==H.victim)),ve.move(F,!0)),at=!0),n&&Br(F,H)}S("hold").onclick=()=>{!H||!ne||(Ft=!Ft,S("hold").innerHTML=ue(Ft?"Play":"Pause"),S("hold").setAttribute("aria-label",Ft?"Ti\u1EBFp t\u1EE5c":"T\u1EA1m d\u1EEBng"))};S("skip").onclick=()=>{!H||!ne||(he.reset(),he.needsClear=!0,_n=Jt=0,Qs())};var zr="n",Vr="w";function sa(){if(H||!Bt)return;let s="pnrbqk".split("");ht("Xem giao chi\u1EBFn",'<div class="label">Ch\u1ECDn phe t\u1EA5n c\xF4ng</div>'+bt("army",Vr==="w"?0:1,["Tr\u1EAFng","\u0110en"])+'<div class="label">Qu\xE2n t\u1EA5n c\xF4ng</div>'+bt("fighter",s.indexOf(zr),s.map(e=>ue(e)+Ut[e]))+'<p class="center">Xem \u0111\xF2n \u0111\xE1nh c\u1EADn c\u1EA3nh m\xE0 v\u1EABn gi\u1EEF nguy\xEAn v\xE1n c\u1EDD.</p><button class="gold" id="watch">'+ue("Play")+"Xem th\u1EED</button>"),wt("army",e=>Vr=e?"b":"w"),wt("fighter",e=>zr=s[e]),S("watch").onclick=()=>{if(Je(),H)return;fi(),he.reset(),ci(),Qt=!0;let e=zr,t=Vr,n={p:"e4",r:"d2",n:"e3",b:"g2",q:"d2",k:"e4"},i=c=>t==="w"?c:c[0]+(9-Number(c[1])),r=i(n[e]),o=i("d5"),a={p:"p",k:"q",r:"b",n:"p",b:"n",q:"r"}[e],l=(c,f,h)=>{let[u,d]=Fe(h),p=Kt(c,f,u);return{x:u,z:d,k:c,c:f,id:h,home:p,yaw:p}};je=[l(e,t,r),l(a,t==="w"?"b":"w",o)],H=new mn({piece:e,captured:a,color:t,from:r,to:o,flags:"c"},je,[.58,.84,1.4][z.speed],he),ve.marks({}),na(),ra(),at=!0}}S("preview").onclick=sa;function ui(s=!1){ne=null;let e=z.human==="w"?0:j;Object.assign(F.target,{x:0,z:0,zoom:1,elev:.825,yaw:F.yaw+un(e-F.yaw)}),s&&(Object.assign(F,F.target),F.update(),ve.move(F),at=!0)}function jt(s,e=innerWidth/2,t=F.cy0){ne=null;let n=F.target,i=n.zoom,r=X(i*s,.62,3.65),[o,a]=F.ground(e,t);if(r>1){let l=X(1-i/r,-.38,.37);n.x=X(n.x+(o-F.x)*l,-3.9,3.9),n.z=X(n.z+(a-F.z)*l,-3.9,3.9)}else n.x=n.z=0;n.zoom=r}function qr(s,e){let t=F.target,n=s/F.S,i=e/(F.S*Math.max(.4,F.a));t.x=X(t.x-n*F.cy-i*F.sy,-4.3,4.3),t.z=X(t.z-i*F.cy+n*F.sy,-4.3,4.3)}var We=new Map,Le=null,aa=()=>{let[s,e]=[...We.values()];return[Math.hypot(s[0]-e[0],s[1]-e[1]),(s[0]+e[0])/2,(s[1]+e[1])/2]};document.addEventListener("pointerdown",()=>{z.sound&&he.audio.enable()},{passive:!0});Xe.oncontextmenu=s=>s.preventDefault();Xe.addEventListener("pointerdown",s=>{!Bt||ne||(Xe.setPointerCapture(s.pointerId),We.set(s.pointerId,[s.clientX,s.clientY]),We.size===1?Le={x:s.clientX,y:s.clientY,pan:s.button!==0||s.shiftKey,moved:!1}:We.size===2&&(Le.moved=!0,Le.pinch=aa()))});Xe.onpointermove=s=>{if(We.has(s.pointerId)){let e=We.get(s.pointerId);if(We.set(s.pointerId,[s.clientX,s.clientY]),We.size===2){let[i,r,o]=aa(),[a,l,c]=Le.pinch;a>0&&jt(i/a,r,o),qr(r-l,o-c),Le.pinch=[i,r,o];return}if(!Le.moved&&Math.hypot(s.clientX-Le.x,s.clientY-Le.y)<5)return;let t=s.clientX-e[0],n=s.clientY-e[1];Le.moved=!0,ne=null,Le.pan?qr(t,n):(F.target.yaw-=t*.0067,F.target.elev=X(F.target.elev+n*.005,.245,1.564)),Xe.style.cursor="grabbing",rt&&(rt=null,Ot())}else if(Bt&&!H&&!Nt()){let e=ta(s.clientX,s.clientY);Xe.style.cursor=K.get(e||"")?.color===K.turn()||st.some(t=>t.to===e)?"pointer":"grab",e!==rt&&(rt=e,Ot())}};Xe.onpointerleave=()=>{Bt&&!H&&rt&&(rt=null,Ot())};Xe.onpointerup=s=>{We.has(s.pointerId)&&(Le&&!Le.moved&&!Le.pan&&Yf(ta(s.clientX,s.clientY)),We.delete(s.pointerId),Xe.style.cursor="grab",We.size||(Le=null))};Xe.onpointercancel=()=>{Le=null,We.clear(),Xe.style.cursor="grab"};Xe.addEventListener("wheel",s=>{s.preventDefault(),!ne&&jt(Math.exp(-X(s.deltaY*(s.deltaMode?16:1)*.00138,-.39,.39)),s.clientX,s.clientY)},{passive:!1});S("plus").onclick=()=>jt(1.24);S("minus").onclick=()=>jt(1/1.24);S("flip").onclick=()=>{ne=null,F.target.yaw+=j};S("home").onclick=()=>ui();S("undo").onclick=ea;S("sound").onclick=()=>{z.sound=!z.sound,z.sound&&(he.audio.enable(),he.sound("click")),oa(),Qe()};function oa(){S("sound").setAttribute("aria-label",z.sound?"T\u1EAFt \xE2m thanh":"B\u1EADt \xE2m thanh"),S("sound").innerHTML=ue(z.sound?"Volume2":"VolumeX")}S("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Fr("Tr\xECnh duy\u1EC7t ch\u01B0a h\u1ED7 tr\u1EE3 to\xE0n m\xE0n h\xECnh")}};document.onfullscreenchange=()=>{S("full").innerHTML=ue(document.fullscreenElement?"Minimize":"Maximize"),S("full").setAttribute("aria-label",document.fullscreenElement?"Tho\xE1t to\xE0n m\xE0n h\xECnh":"To\xE0n m\xE0n h\xECnh")};document.fullscreenEnabled||(S("full").hidden=!0);window.addEventListener("keydown",s=>{if(!Bt||Ks.open||s.altKey||s.ctrlKey||s.metaKey)return;if(ne){s.key==="Escape"&&S("skip").click(),s.code==="Space"&&(s.preventDefault(),s.repeat||S("hold").click());return}let e=F.target;switch(s.key.toLowerCase()){case"arrowleft":ne=null,e.yaw+=.15;break;case"arrowright":ne=null,e.yaw-=.15;break;case"arrowup":ne=null,e.elev=X(e.elev+.09,.245,1.564);break;case"arrowdown":ne=null,e.elev=X(e.elev-.09,.245,1.564);break;case"escape":ci();break;case"r":ui();break;case"f":S("flip").click();break;case"+":case"=":jt(1.19);break;case"-":jt(.84);break;case"h":ca();break;case"u":ea();break;case"w":case"a":case"s":case"d":ne=null,qr({a:36,d:-36}[s.key.toLowerCase()]||0,{w:36,s:-36}[s.key.toLowerCase()]||0);break;default:return}s.preventDefault()});function la(){let s=z.mode==="bot"?0:1,e=z.level,t=z.human==="w"?0:1;ht("V\xE1n m\u1EDBi",'<div class="label">Ch\u1EBF \u0111\u1ED9 ch\u01A1i</div>'+bt("mode",s,[ue("Monitor")+"\u0110\u1EA5u m\xE1y",ue("Users")+"Hai ng\u01B0\u1EDDi"])+'<div id="ai-options"><div class="label">\u0110\u1ED9 kh\xF3</div>'+bt("level",e,Dr)+'<div class="label">B\u1EA1n c\u1EA7m qu\xE2n</div>'+bt("side",t,["Tr\u1EAFng","\u0110en","Ng\u1EABu nhi\xEAn"])+'</div><p id="shared">Hai ng\u01B0\u1EDDi l\u1EA7n l\u01B0\u1EE3t \u0111i tr\xEAn c\xF9ng thi\u1EBFt b\u1ECB. B\u1EA5m F \u0111\u1EC3 \u0111\u1ED5i ph\xEDa b\xE0n c\u1EDD.</p><p class="center" style="font-size:.82rem;color:#e1caa3">'+(De.length?"V\xE1n \u0111ang ch\u01A1i s\u1EBD \u0111\u01B0\u1EE3c thay th\u1EBF. ":"")+'C\u1EA3nh quan \u0111\u01B0\u1EE3c ch\u1ECDn ng\u1EABu nhi\xEAn m\u1ED7i v\xE1n.</p><button id="begin" class="gold">'+ue("Swords")+"B\u1EAFt \u0111\u1EA7u</button>");let n=()=>{S("ai-options").hidden=s===1,S("shared").hidden=s===0};n(),wt("mode",i=>{s=i,n()}),wt("level",i=>e=i),wt("side",i=>t=i),S("begin").onclick=()=>{fi(),Je(),he.reset(),H=null,Jt=_n=0,ai="",Tt=rt=null,st=[],K.reset(),De=[],Ye=!1,At={w:0,b:0},z.mode=s?"local":"bot",z.level=e,z.human=s?"w":t===2?Math.random()<.5?"w":"b":t?"b":"w",ri((z.scene+1+Math.floor(Math.random()*(ut.length-1)))%ut.length),ui(!0),oi(),li(),Qe(),si(),he.sound("land")}}S("new").onclick=la;function ca(){let s="";for(let e=0;e<De.length;e+=2)s+="<tr><td>"+(e/2+1)+"</td><td>"+De[e].san+"</td><td>"+(De[e+1]?.san||"\u2014")+"</td></tr>";ht("L\u1ECBch s\u1EED n\u01B0\u1EDBc \u0111i",s?'<table class="score"><thead><tr><th>L\u01B0\u1EE3t</th><th>Tr\u1EAFng</th><th>\u0110en</th></tr></thead><tbody>'+s+'</tbody></table><button class="submit" id="log">L\u01B0u bi\xEAn b\u1EA3n PGN</button>':'<p class="center">Ch\u01B0a c\xF3 n\u01B0\u1EDBc \u0111i n\xE0o trong v\xE1n n\xE0y.</p>'),s&&(S("log").onclick=()=>{let e=document.createElement("a");K.header("Event","V\u01B0\u01A1ng K\u1EF3","White",pn.w.querySelector(".name").textContent,"Black",pn.b.querySelector(".name").textContent,"Result",Ye?K.isCheckmate()?K.turn()==="w"?"0-1":"1-0":"1/2-1/2":"*"),e.href=URL.createObjectURL(new Blob([K.pgn()],{type:"application/x-chess-pgn"})),e.download="VuongKy.pgn",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),1e3)})}S("history").onclick=ca;S("landscape").onclick=()=>{ht("C\u1EA3nh quan",ut.map((s,e)=>'<button data-scenery="'+e+'" class="scene '+(z.scene===e?"selected":"")+'" style="background-image:linear-gradient(90deg,#080f1ddc,transparent),url('+e+'.webp);background-size:cover;background-position:center 36%">'+(z.scene===e?ue("Check"):"")+s+"</button>").join("")+'<button id="shuffle" class="submit">'+ue("Shuffle")+"\u0110\u1ED5i ng\u1EABu nhi\xEAn</button>"),document.querySelectorAll("[data-scenery]").forEach(s=>s.onclick=()=>{ri(+s.dataset.scenery),Je(),Qe()}),S("shuffle").onclick=()=>{ri((z.scene+1+Math.floor(Math.random()*(ut.length-1)))%ut.length),Je(),Qe()}};S("settings").onclick=()=>{let s=(e,t)=>'<label class="setting">'+t+'<input type="checkbox" data-setting="'+e+'" '+(z[e]?"checked":"")+"></label>";ht("C\xE0i \u0111\u1EB7t",'<div class="label">Ch\u1EA5t l\u01B0\u1EE3ng h\xECnh \u1EA3nh</div>'+bt("quality",z.quality,["Nh\u1EB9","C\xE2n b\u1EB1ng","S\u1EAFc n\xE9t"])+'<div class="label">T\u1ED1c \u0111\u1ED9 ho\u1EA1t \u1EA3nh</div>'+bt("speed",z.speed,["Ch\u1EADm","Chu\u1EA9n","Nhanh"])+'<div style="height:13px"></div>'+s("auto","C\u1EADn c\u1EA3nh khi giao chi\u1EBFn")+s("hints","\u0110\xE1nh d\u1EA5u n\u01B0\u1EDBc \u0111i h\u1EE3p l\u1EC7")+s("coords","T\u1ECDa \u0111\u1ED9 b\xE0n c\u1EDD")+s("fps","Hi\u1EC3n th\u1ECB FPS")+'<p id="stats" style="font-size:.77rem;color:#bfc6ca;text-align:center"></p><button class="gold" id="ok">Ho\xE0n t\u1EA5t</button>'),wt("quality",e=>{z.quality=e,Gr(),Qe()}),wt("speed",e=>{z.speed=e,Qe()}),S("ok").onclick=Je,document.querySelectorAll("[data-setting]").forEach(e=>e.onchange=()=>{let t=e.dataset.setting;z[t]=e.checked,t==="coords"&&ve.skin(z.coords),t==="hints"&&Ot(),t==="fps"&&(S("fps").hidden=!z.fps),t==="auto"&&!z.auto&&ia(),Qe()}),ua()};S("help").onclick=()=>{ht("H\u01B0\u1EDBng d\u1EABn",'<div class="guide">'+[["MousePointer2","Ch\u1ECDn qu\xE2n r\u1ED3i ch\u1ECDn \xF4 \u0111\xEDch. Ch\u1EA5m tr\xF2n l\xE0 \xF4 c\xF3 th\u1EC3 \u0111i, v\xF2ng \u0111\u1ECF l\xE0 qu\xE2n c\xF3 th\u1EC3 b\u1EAFt."],["Rotate3D","K\xE9o chu\u1ED9t tr\xE1i ho\u1EB7c vu\u1ED1t m\u1ED9t ng\xF3n \u0111\u1EC3 xoay v\xE0 \u0111\u1ED5i g\xF3c nh\xECn."],["Mouse","Cu\u1ED9n chu\u1ED9t ho\u1EB7c ch\u1EE5m hai ng\xF3n \u0111\u1EC3 thu ph\xF3ng. K\xE9o chu\u1ED9t ph\u1EA3i ho\u1EB7c d\xF9ng hai ng\xF3n \u0111\u1EC3 d\u1ECBch b\xE0n c\u1EDD."],["Scan","Nh\u1EA5n R \u0111\u1EC3 v\u1EC1 g\xF3c m\u1EB7c \u0111\u1ECBnh, F \u0111\u1EC3 \u0111\u1ED5i ph\xEDa. D\xF9ng c\xE1c ph\xEDm m\u0169i t\xEAn \u0111\u1EC3 xoay v\xE0 W A S D \u0111\u1EC3 d\u1ECBch chuy\u1EC3n."],["Clock3","\u0110\u1ED3ng h\u1ED3 \u0111\u1EBFm th\u1EDDi gian suy ngh\u0129 c\u1EE7a m\u1ED7i b\xEAn, kh\xF4ng gi\u1EDBi h\u1EA1n th\u1EDDi gian. V\xE1n \u0111\u01B0\u1EE3c l\u01B0u tr\xEAn tr\xECnh duy\u1EC7t n\xE0y."],["Clapperboard","Xem th\u1EED \u0111\xF2n \u0111\xE1nh c\u1EE7a t\u1EEBng qu\xE2n b\u1EB1ng n\xFAt b\u1EA3ng phim. Trong c\u1EA3nh chi\u1EBFn \u0111\u1EA5u, nh\u1EA5n ph\xEDm c\xE1ch \u0111\u1EC3 t\u1EA1m d\u1EEBng ho\u1EB7c Esc \u0111\u1EC3 b\u1ECF qua."],["Swords","V\xE0o V\xE1n m\u1EDBi \u0111\u1EC3 ch\u1ECDn \u0111\u1ED9 kh\xF3, m\xE0u qu\xE2n ho\u1EB7c ch\u01A1i hai ng\u01B0\u1EDDi. C\u1EA3nh quan t\u1EF1 \u0111\u1ED5i m\u1ED7i v\xE1n."]].map(([s,e])=>ue(s)+"<div>"+e+"</div>").join("")+'</div><button class="gold" id="gotit">\u0110\xE3 hi\u1EC3u</button>'),S("gotit").onclick=Je};var ii=0,gn=0,Hr=0,fa=0,$s=-1e3,_n=0,Jt=0,ai="",Zs=0;function ua(){let s=(qe.gl?"WebGL 2":"CPU")+" \xB7 "+S("men").width+" \xD7 "+S("men").height;S("stats")&&(S("stats").textContent=s+(ai?" \xB7 "+ai:"")),z.fps&&(S("fps").textContent=(fa||"\u2026")+" FPS \xB7 "+(qe.gl?"GPU":"CPU"))}function ha(s){let e=ii?Math.max(0,s-ii):0;ii=s;let t=Math.min(.106,e*.001);gn||(gn=s),Hr++,s-gn>=960&&(fa=Math.round(Hr*1e3/(s-gn)),gn=s,Hr=0,ua());let n=Ks.open||document.hidden||Ft;if(!n&&!Ye&&!H&&(De.length||Tt||Nt())&&(At[K.turn()]+=Math.min(e,2e3),Zs<s&&(Ur(At),Zs=s+100)),!n&&xn&&!H){let r=xn;xn=null,Wr(r)}!n&&H&&(Jt+=e,_n++,H.step(t)?(Jt>0&&(ai="N\u01B0\u1EDBc v\u1EEBa r\u1ED3i "+Math.round(1e3*_n/Jt)+" FPS"),_n=0,Jt=0,Qs()):(ne&&ra(),qe.gl&&ve.dynamicShadows([H.p,H.victim,H.rook])),at=!0);let i=ne?.live?!n:F.tick(t);(i||kr)&&ve.move(F,i||!!ne?.live),(i||kr||at)&&(qe.draw(F,ne?.live?[H.p,H.victim]:je,i||!!ne?.live),at=!1),kr=i,!n&&(he.sparks.length||he.history.length||he.beam||he.needsClear||qe.gl&&s-$s>32)&&(he.draw(F,s/1e3,t),$s=s),!i&&!ne?.live&&ve.flatten(F),requestAnimationFrame(ha)}async function $f(){Xf(),ri(z.scene),await Promise.all([Us(),ve.init(z.coords)]),qe=Os(),qe.gl||(document.body.classList.add("cpu"),ve.enableCache()),ui(!0),oi(),Ye=K.isGameOver(),li(),Gr(),oa(),S("fps").hidden=!z.fps,window.addEventListener("resize",()=>{he.resize(),Gr(),at=!0}),window.addEventListener("pagehide",Qe),document.addEventListener("visibilitychange",()=>{ii=0,document.hidden&&Qe()}),S("load").className="done",S("load").setAttribute("aria-hidden","true"),ve.flatten(F),Bt=!0,si(),requestAnimationFrame(ha)}$f().catch(s=>{S("load").querySelector("span").textContent="Kh\xF4ng th\u1EC3 t\u1EA3i b\xE0n c\u1EDD. "+s.message,console.error(s)});})();
