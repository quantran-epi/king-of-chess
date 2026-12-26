(()=>{var ao=Object.defineProperty;var oo=(a,e,t)=>e in a?ao(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var fe=(a,e,t)=>oo(a,typeof e!="symbol"?e+"":e,t);function lo(a){return a!==null?{comment:a,variations:[]}:{variations:[]}}function co(a,e,t,n,i){let r={move:a,variations:i};return e&&(r.suffix=e),t&&(r.nag=t),n!==null&&(r.comment=n),r}function fo(...a){let[e,...t]=a,n=e;for(let i of t)i!==null&&(n.variations=[i,...i.variations],i.variations=[],n=i);return e}function uo(a,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){let n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:a,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function ho(a,e){function t(){this.constructor=a}t.prototype=e.prototype,a.prototype=new t}function Gt(a,e,t,n){var i=Error.call(this,a);return Object.setPrototypeOf&&Object.setPrototypeOf(i,Gt.prototype),i.expected=e,i.found=t,i.location=n,i.name="SyntaxError",i}ho(Gt,Error);function pi(a,e,t){return t=t||" ",a.length>e?a:(e-=a.length,t+=t.repeat(e),a+t.slice(0,e))}Gt.prototype.format=function(a){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<a.length;n++)if(a[n].source===this.location.source){t=a[n].text.split(/\r\n|\n|\r/g);break}var i=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(i):i,o=this.location.source+":"+r.line+":"+r.column;if(t){var s=this.location.end,l=pi("",r.line.toString().length," "),c=t[i.line-1],f=i.line===s.line?s.column:c.length+1,d=f-i.column||1;e+=`
 --> `+o+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+pi("",i.column-1," ")+pi("",d,"^")}else e+=`
 at `+o}return e};Gt.buildMessage=function(a,e){var t={literal:function(c){return'"'+i(c.text)+'"'},class:function(c){var f=c.parts.map(function(d){return Array.isArray(d)?r(d[0])+"-"+r(d[1]):r(d)});return"["+(c.inverted?"^":"")+f.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function i(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(f){return"\\x0"+n(f)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(f){return"\\x"+n(f)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(f){return"\\x0"+n(f)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(f){return"\\x"+n(f)})}function o(c){return t[c.type](c)}function s(c){var f=c.map(o),d,u;if(f.sort(),f.length>0){for(d=1,u=1;d<f.length;d++)f[d-1]!==f[d]&&(f[u]=f[d],u++);f.length=u}switch(f.length){case 1:return f[0];case 2:return f[0]+" or "+f[1];default:return f.slice(0,-1).join(", ")+", or "+f[f.length-1]}}function l(c){return c?'"'+i(c)+'"':"end of input"}return"Expected "+s(a)+" but "+l(e)+" found."};function po(a,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,i={pgn:es},r=es,o="[",s='"',l="]",c=".",f="O-O-O",d="O-O",u="0-0-0",h="0-0",p="$",m="{",_="}",x=";",S="(",w=")",T="1-0",C="0-1",P="1/2-1/2",I="*",W=/^[a-zA-Z]/,$=/^[^"]/,Q=/^[0-9]/,j=/^[.]/,R=/^[a-zA-Z1-8\-=]/,q=/^[+#]/,Z=/^[!?]/,ce=/^[^}]/,k=/^[^\r\n]/,X=/^[ \t\r\n]/,H=Ge("tag pair"),ie=ge("[",!1),re=ge('"',!1),ee=ge("]",!1),Ce=Ge("tag name"),he=tt([["a","z"],["A","Z"]],!1,!1),be=Ge("tag value"),dt=tt(['"'],!0,!1),Ct=Ge("move number"),ot=tt([["0","9"]],!1,!1),da=ge(".",!1),Xr=tt(["."],!1,!1),pa=Ge("standard algebraic notation"),ma=ge("O-O-O",!1),ga=ge("O-O",!1),xa=ge("0-0-0",!1),_a=ge("0-0",!1),Yr=tt([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),va=tt(["+","#"],!1,!1),ya=Ge("suffix annotation"),$r=tt(["!","?"],!1,!1),Ma=Ge("NAG"),Sa=ge("$",!1),ba=Ge("brace comment"),wa=ge("{",!1),Zr=tt(["}"],!0,!1),Ta=ge("}",!1),Aa=Ge("rest of line comment"),Ea=ge(";",!1),Kr=tt(["\r",`
`],!0,!1),Ca=Ge("variation"),Ra=ge("(",!1),Pa=ge(")",!1),Ia=Ge("game termination marker"),La=ge("1-0",!1),Da=ge("0-1",!1),Ua=ge("1/2-1/2",!1),Fa=ge("*",!1),Na=Ge("whitespace"),Jr=tt([" ","	","\r",`
`],!1,!1),Oa=function(g,y){return uo(g,y)},Ba=function(g){return Object.fromEntries(g)},ka=function(g,y){return[g,y]},za=function(g,y){return{root:g,marker:y}},Va=function(g,y){return fo(lo(g),...y.flat())},Ha=function(g,y,M,D,F){return co(g,y,M,D,F)},Ga=function(g){return g},Wa=function(g){return g.replace(/[\r\n]+/g," ")},qa=function(g){return g.trim()},Xa=function(g){return g},Ya=function(g,y){return{result:g,comment:y}},v=e.peg$currPos|0,Vt=[{line:1,column:1}],$e=v,yn=e.peg$maxFailExpected||[],A=e.peg$silentFails|0,tn;if(e.startRule){if(!(e.startRule in i))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');r=i[e.startRule]}function ge(g,y){return{type:"literal",text:g,ignoreCase:y}}function tt(g,y,M){return{type:"class",parts:g,inverted:y,ignoreCase:M}}function $a(){return{type:"end"}}function Ge(g){return{type:"other",description:g}}function Qr(g){var y=Vt[g],M;if(y)return y;if(g>=Vt.length)M=Vt.length-1;else for(M=g;!Vt[--M];);for(y=Vt[M],y={line:y.line,column:y.column};M<g;)a.charCodeAt(M)===10?(y.line++,y.column=1):y.column++,M++;return Vt[g]=y,y}function jr(g,y,M){var D=Qr(g),F=Qr(y),se={source:n,start:{offset:g,line:D.line,column:D.column},end:{offset:y,line:F.line,column:F.column}};return se}function L(g){v<$e||(v>$e&&($e=v,yn=[]),yn.push(g))}function Za(g,y,M){return new Gt(Gt.buildMessage(g,y),g,y,M)}function es(){var g,y,M;return g=v,y=Ka(),M=ja(),g=Oa(y,M),g}function Ka(){var g,y,M;for(g=v,y=[],M=ts();M!==t;)y.push(M),M=ts();return M=Re(),g=Ba(y),g}function ts(){var g,y,M,D,F,se,Rt;return A++,g=v,Re(),a.charCodeAt(v)===91?(y=o,v++):(y=t,A===0&&L(ie)),y!==t?(Re(),M=Ja(),M!==t?(Re(),a.charCodeAt(v)===34?(D=s,v++):(D=t,A===0&&L(re)),D!==t?(F=Qa(),a.charCodeAt(v)===34?(se=s,v++):(se=t,A===0&&L(re)),se!==t?(Re(),a.charCodeAt(v)===93?(Rt=l,v++):(Rt=t,A===0&&L(ee)),Rt!==t?g=ka(M,F):(v=g,g=t)):(v=g,g=t)):(v=g,g=t)):(v=g,g=t)):(v=g,g=t),A--,g===t&&A===0&&L(H),g}function Ja(){var g,y,M;if(A++,g=v,y=[],M=a.charAt(v),W.test(M)?v++:(M=t,A===0&&L(he)),M!==t)for(;M!==t;)y.push(M),M=a.charAt(v),W.test(M)?v++:(M=t,A===0&&L(he));else y=t;return y!==t?g=a.substring(g,v):g=y,A--,g===t&&(y=t,A===0&&L(Ce)),g}function Qa(){var g,y,M;for(A++,g=v,y=[],M=a.charAt(v),$.test(M)?v++:(M=t,A===0&&L(dt));M!==t;)y.push(M),M=a.charAt(v),$.test(M)?v++:(M=t,A===0&&L(dt));return g=a.substring(g,v),A--,y=t,A===0&&L(be),g}function ja(){var g,y,M;return g=v,y=ns(),Re(),M=so(),M===t&&(M=null),Re(),g=za(y,M),g}function ns(){var g,y,M,D;for(g=v,y=di(),y===t&&(y=null),M=[],D=is();D!==t;)M.push(D),D=is();return g=Va(y,M),g}function is(){var g,y,M,D,F,se,Rt,Mn;if(g=v,Re(),eo(),Re(),y=to(),y!==t){for(M=no(),M===t&&(M=null),D=[],F=rs();F!==t;)D.push(F),F=rs();for(F=Re(),se=di(),se===t&&(se=null),Rt=[],Mn=ss();Mn!==t;)Rt.push(Mn),Mn=ss();g=Ha(y,M,D,se,Rt)}else v=g,g=t;return g}function eo(){var g,y,M,D,F,se;for(A++,g=v,y=[],M=a.charAt(v),Q.test(M)?v++:(M=t,A===0&&L(ot));M!==t;)y.push(M),M=a.charAt(v),Q.test(M)?v++:(M=t,A===0&&L(ot));if(a.charCodeAt(v)===46?(M=c,v++):(M=t,A===0&&L(da)),M!==t){for(D=Re(),F=[],se=a.charAt(v),j.test(se)?v++:(se=t,A===0&&L(Xr));se!==t;)F.push(se),se=a.charAt(v),j.test(se)?v++:(se=t,A===0&&L(Xr));y=[y,M,D,F],g=y}else v=g,g=t;return A--,g===t&&(y=t,A===0&&L(Ct)),g}function to(){var g,y,M,D,F,se;if(A++,g=v,y=v,a.substr(v,5)===f?(M=f,v+=5):(M=t,A===0&&L(ma)),M===t&&(a.substr(v,3)===d?(M=d,v+=3):(M=t,A===0&&L(ga)),M===t&&(a.substr(v,5)===u?(M=u,v+=5):(M=t,A===0&&L(xa)),M===t&&(a.substr(v,3)===h?(M=h,v+=3):(M=t,A===0&&L(_a)),M===t))))if(M=v,D=a.charAt(v),W.test(D)?v++:(D=t,A===0&&L(he)),D!==t){if(F=[],se=a.charAt(v),R.test(se)?v++:(se=t,A===0&&L(Yr)),se!==t)for(;se!==t;)F.push(se),se=a.charAt(v),R.test(se)?v++:(se=t,A===0&&L(Yr));else F=t;F!==t?(D=[D,F],M=D):(v=M,M=t)}else v=M,M=t;return M!==t?(D=a.charAt(v),q.test(D)?v++:(D=t,A===0&&L(va)),D===t&&(D=null),M=[M,D],y=M):(v=y,y=t),y!==t?g=a.substring(g,v):g=y,A--,g===t&&(y=t,A===0&&L(pa)),g}function no(){var g,y,M;for(A++,g=v,y=[],M=a.charAt(v),Z.test(M)?v++:(M=t,A===0&&L($r));M!==t;)y.push(M),y.length>=2?M=t:(M=a.charAt(v),Z.test(M)?v++:(M=t,A===0&&L($r)));return y.length<1?(v=g,g=t):g=y,A--,g===t&&(y=t,A===0&&L(ya)),g}function rs(){var g,y,M,D,F;if(A++,g=v,Re(),a.charCodeAt(v)===36?(y=p,v++):(y=t,A===0&&L(Sa)),y!==t){if(M=v,D=[],F=a.charAt(v),Q.test(F)?v++:(F=t,A===0&&L(ot)),F!==t)for(;F!==t;)D.push(F),F=a.charAt(v),Q.test(F)?v++:(F=t,A===0&&L(ot));else D=t;D!==t?M=a.substring(M,v):M=D,M!==t?g=Ga(M):(v=g,g=t)}else v=g,g=t;return A--,g===t&&A===0&&L(Ma),g}function di(){var g;return g=io(),g===t&&(g=ro()),g}function io(){var g,y,M,D,F;if(A++,g=v,a.charCodeAt(v)===123?(y=m,v++):(y=t,A===0&&L(wa)),y!==t){for(M=v,D=[],F=a.charAt(v),ce.test(F)?v++:(F=t,A===0&&L(Zr));F!==t;)D.push(F),F=a.charAt(v),ce.test(F)?v++:(F=t,A===0&&L(Zr));M=a.substring(M,v),a.charCodeAt(v)===125?(D=_,v++):(D=t,A===0&&L(Ta)),D!==t?g=Wa(M):(v=g,g=t)}else v=g,g=t;return A--,g===t&&(y=t,A===0&&L(ba)),g}function ro(){var g,y,M,D,F;if(A++,g=v,a.charCodeAt(v)===59?(y=x,v++):(y=t,A===0&&L(Ea)),y!==t){for(M=v,D=[],F=a.charAt(v),k.test(F)?v++:(F=t,A===0&&L(Kr));F!==t;)D.push(F),F=a.charAt(v),k.test(F)?v++:(F=t,A===0&&L(Kr));M=a.substring(M,v),g=qa(M)}else v=g,g=t;return A--,g===t&&(y=t,A===0&&L(Aa)),g}function ss(){var g,y,M,D;return A++,g=v,Re(),a.charCodeAt(v)===40?(y=S,v++):(y=t,A===0&&L(Ra)),y!==t?(M=ns(),M!==t?(Re(),a.charCodeAt(v)===41?(D=w,v++):(D=t,A===0&&L(Pa)),D!==t?g=Xa(M):(v=g,g=t)):(v=g,g=t)):(v=g,g=t),A--,g===t&&A===0&&L(Ca),g}function so(){var g,y,M;return A++,g=v,a.substr(v,3)===T?(y=T,v+=3):(y=t,A===0&&L(La)),y===t&&(a.substr(v,3)===C?(y=C,v+=3):(y=t,A===0&&L(Da)),y===t&&(a.substr(v,7)===P?(y=P,v+=7):(y=t,A===0&&L(Ua)),y===t&&(a.charCodeAt(v)===42?(y=I,v++):(y=t,A===0&&L(Fa))))),y!==t?(Re(),M=di(),M===t&&(M=null),g=Ya(y,M)):(v=g,g=t),A--,g===t&&(y=t,A===0&&L(Ia)),g}function Re(){var g,y;for(A++,g=[],y=a.charAt(v),X.test(y)?v++:(y=t,A===0&&L(Jr));y!==t;)g.push(y),y=a.charAt(v),X.test(y)?v++:(y=t,A===0&&L(Jr));return A--,y=t,A===0&&L(Na),g}if(tn=r(),e.peg$library)return{peg$result:tn,peg$currPos:v,peg$FAILED:t,peg$maxFailExpected:yn,peg$maxFailPos:$e};if(tn!==t&&v===a.length)return tn;throw tn!==t&&v<a.length&&L($a()),Za(yn,$e<a.length?a.charAt($e):null,$e<a.length?jr($e,$e+1):jr($e,$e))}var bn=0xffffffffffffffffn;function mi(a,e){return(a<<e|a>>64n-e)&0xffffffffffffffffn}function as(a,e){return a*e&bn}function mo(a){return function(){let e=BigInt(a&bn),t=BigInt(a>>64n&bn),n=as(mi(as(e,5n),7n),9n);return t^=e,e=(mi(e,24n)^t^t<<16n)&bn,t=mi(t,37n),a=t<<64n|e,n}}var An=mo(0xa187eb39cdcaed8f31c4b365b102e01en),go=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>An()))),xo=Array.from({length:8},()=>An()),_o=Array.from({length:16},()=>An()),gi=An(),we="w",Be="b",pe="p",Mi="n",wn="b",rn="r",gt="q",me="k",xi="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Ht=class{constructor(e,t){fe(this,"color");fe(this,"from");fe(this,"to");fe(this,"piece");fe(this,"captured");fe(this,"promotion");fe(this,"flags");fe(this,"san");fe(this,"lan");fe(this,"before");fe(this,"after");let{color:n,piece:i,from:r,to:o,flags:s,captured:l,promotion:c}=t,f=xe(r),d=xe(o);this.color=n,this.piece=i,this.from=f,this.to=d,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=f+d,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(let u in O)O[u]&s&&(this.flags+=Pt[u]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(Pt.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Pt.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Pt.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Pt.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Pt.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Pt.BIG_PAWN)>-1}},ye=-1,Pt={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var O={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},Si={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},vo={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},yo={...Si,...vo},N={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},_i={b:[16,32,17,15],w:[-16,-32,-17,-15]},os={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},Mo=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],So=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],bo={p:1,n:2,b:4,r:8,q:16,k:32},wo="pnbrqkPNBRQK",ls=[Mi,wn,rn,gt],To=7,Ao=6,Eo=1,Co=0,Sn={[me]:O.KSIDE_CASTLE,[gt]:O.QSIDE_CASTLE},pt={w:[{square:N.a1,flag:O.QSIDE_CASTLE},{square:N.h1,flag:O.KSIDE_CASTLE}],b:[{square:N.a8,flag:O.QSIDE_CASTLE},{square:N.h8,flag:O.KSIDE_CASTLE}]},Ro={b:Eo,w:Ao},vi="--";function It(a){return a>>4}function sn(a){return a&15}function fs(a){return"0123456789".indexOf(a)!==-1}function xe(a){let e=sn(a),t=It(a);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function nn(a){return a===we?Be:we}function Po(a){let e=a.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let i=e[0].split("/");if(i.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<i.length;o++){let s=0,l=!1;for(let c=0;c<i[o].length;c++)if(fs(i[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};s+=parseInt(i[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(i[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};s+=1,l=!1}if(s!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:o,regex:s}of r){if(!s.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((e[0].match(s)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(i[0]+i[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function Io(a,e){let t=a.from,n=a.to,i=a.piece,r=0,o=0,s=0;for(let l=0,c=e.length;l<c;l++){let f=e[l].from,d=e[l].to,u=e[l].piece;i===u&&t!==f&&n===d&&(r++,It(t)===It(f)&&o++,sn(t)===sn(f)&&s++)}return r>0?o>0&&s>0?xe(t):s>0?xe(t).charAt(1):xe(t).charAt(0):""}function mt(a,e,t,n,i,r=void 0,o=O.NORMAL){let s=It(n);if(i===pe&&(s===To||s===Co))for(let l=0;l<ls.length;l++){let c=ls[l];a.push({color:e,from:t,to:n,piece:i,captured:r,promotion:c,flags:o|O.PROMOTION})}else a.push({color:e,from:t,to:n,piece:i,captured:r,flags:o})}function cs(a){let e=a.charAt(0);return e>="a"&&e<="h"?a.match(/[a-h]\d.*[a-h]\d/)?void 0:pe:(e=e.toLowerCase(),e==="o"?me:e)}function yi(a){return a.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var Tn=class{constructor(e=xi,{skipValidation:t=!1}={}){fe(this,"_board",new Array(128));fe(this,"_turn",we);fe(this,"_header",{});fe(this,"_kings",{w:ye,b:ye});fe(this,"_epSquare",-1);fe(this,"_halfMoves",0);fe(this,"_moveNumber",0);fe(this,"_history",[]);fe(this,"_comments",{});fe(this,"_castling",{w:0,b:0});fe(this,"_hash",0n);fe(this,"_positionCount",new Map);this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:ye,b:ye},this._turn=we,this._castling={w:0,b:0},this._epSquare=ye,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...yo},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let i=e.split(/\s+/);if(i.length>=2&&i.length<6){let s=["-","-","0","1"];e=i.concat(s.slice(-(6-i.length))).join(" ")}if(i=e.split(/\s+/),!t){let{ok:s,error:l}=Po(e);if(!s)throw new Error(l)}let r=i[0],o=0;this.clear({preserveHeaders:n});for(let s=0;s<r.length;s++){let l=r.charAt(s);if(l==="/")o+=8;else if(fs(l))o+=parseInt(l,10);else{let c=l<"a"?we:Be;this._put({type:l.toLowerCase(),color:c},xe(o)),o++}}this._turn=i[1],i[2].indexOf("K")>-1&&(this._castling.w|=O.KSIDE_CASTLE),i[2].indexOf("Q")>-1&&(this._castling.w|=O.QSIDE_CASTLE),i[2].indexOf("k")>-1&&(this._castling.b|=O.KSIDE_CASTLE),i[2].indexOf("q")>-1&&(this._castling.b|=O.QSIDE_CASTLE),this._epSquare=i[3]==="-"?ye:N[i[3]],this._halfMoves=parseInt(i[4],10),this._moveNumber=parseInt(i[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let o=N.a8;o<=N.h1;o++){if(this._board[o]){t>0&&(n+=t,t=0);let{color:s,type:l}=this._board[o];n+=s===we?l.toUpperCase():l.toLowerCase()}else t++;o+1&136&&(t>0&&(n+=t),o!==N.h1&&(n+="/"),t=0,o+=8)}let i="";this._castling[we]&O.KSIDE_CASTLE&&(i+="K"),this._castling[we]&O.QSIDE_CASTLE&&(i+="Q"),this._castling[Be]&O.KSIDE_CASTLE&&(i+="k"),this._castling[Be]&O.QSIDE_CASTLE&&(i+="q"),i=i||"-";let r="-";if(this._epSquare!==ye)if(e)r=xe(this._epSquare);else{let o=this._epSquare+(this._turn===we?16:-16),s=[o+1,o-1];for(let l of s){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===pe){this._makeMove({color:c,from:l,to:this._epSquare,piece:pe,captured:pe,flags:O.EP_CAPTURE});let f=!this._isKingAttacked(c);if(this._undoMove(),f){r=xe(this._epSquare);break}}}}return[n,this._turn,i,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;let{color:t,type:n}=this._board[e],i={w:0,b:1}[t],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return go[i][r][e]}_epKey(){return this._epSquare===ye?0n:xo[this._epSquare&7]}_castlingKey(){let e=this._castling.w>>5|this._castling.b>>3;return _o[e]}_computeHash(){let e=0n;for(let t=N.a8;t<=N.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=gi),e}_updateSetup(e){this._history.length>0||(e!==xi?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(xi)}get(e){return this._board[N[e]]}findPiece(e){let t=[];for(let n=N.a8;n<=N.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(xe(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(wo.indexOf(e.toLowerCase())===-1||!(n in N))return!1;let i=N[n];if(e==me&&!(this._kings[t]==ye||this._kings[t]==i))return!1;let r=this._board[i];return r&&r.type===me&&(this._kings[r.color]=ye),this._set(i,{type:e,color:t}),e===me&&(this._kings[t]=i),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let t=this.get(e);return this._clear(N[e]),t&&t.type===me&&(this._kings[t.color]=ye),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[N.e1]?.type===me&&this._board[N.e1]?.color===we,t=this._board[N.e8]?.type===me&&this._board[N.e8]?.color===Be;(!e||this._board[N.a1]?.type!==rn||this._board[N.a1]?.color!==we)&&(this._castling.w&=-65),(!e||this._board[N.h1]?.type!==rn||this._board[N.h1]?.color!==we)&&(this._castling.w&=-33),(!t||this._board[N.a8]?.type!==rn||this._board[N.a8]?.color!==Be)&&(this._castling.b&=-65),(!t||this._board[N.h8]?.type!==rn||this._board[N.h8]?.color!==Be)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===ye)return;let e=this._epSquare+(this._turn===we?-16:16),t=this._epSquare+(this._turn===we?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==nn(this._turn)||this._board[t]?.type!==pe){this._hash^=this._epKey(),this._epSquare=ye;return}let i=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===pe;n.some(i)||(this._hash^=this._epKey(),this._epSquare=ye)}_attacked(e,t,n){let i=[];for(let r=N.a8;r<=N.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==e)continue;let o=this._board[r],s=r-t;if(s===0)continue;let l=s+119;if(Mo[l]&bo[o.type]){if(o.type===pe){if(s>0&&o.color===we||s<=0&&o.color===Be)if(n)i.push(xe(r));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){i.push(xe(r));continue}else return!0;let c=So[l],f=r+c,d=!1;for(;f!==t;){if(this._board[f]!=null){d=!0;break}f+=c}if(!d)if(n){i.push(xe(r));continue}else return!0}}return n?i:!1}attackers(e,t){return t?this._attacked(t,N[e],!0):this._attacked(this._turn,N[e],!0)}_isKingAttacked(e){let t=this._kings[e];return t===-1?!1:this._attacked(nn(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,N[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},t=[],n=0,i=0;for(let r=N.a8;r<=N.h1;r++){if(i=(i+1)%2,r&136){r+=7;continue}let o=this._board[r];o&&(e[o.type]=o.type in e?e[o.type]+1:1,o.type===wn&&t.push(i),n++)}if(n===2)return!0;if(n===3&&(e[wn]===1||e[Mi]===1))return!0;if(n===e[wn]+2){let r=0,o=t.length;for(let s=0;s<o;s++)r+=t[s];if(r===0||r===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){let i=this._moves({square:t,piece:n});return e?i.map(r=>new Ht(this,r)):i.map(r=>this._moveToSan(r,i))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){let i=n?n.toLowerCase():void 0,r=t?.toLowerCase(),o=[],s=this._turn,l=nn(s),c=N.a8,f=N.h1,d=!1;if(i)if(i in N)c=f=N[i],d=!0;else return[];for(let h=c;h<=f;h++){if(h&136){h+=7;continue}if(!this._board[h]||this._board[h].color===l)continue;let{type:p}=this._board[h],m;if(p===pe){if(r&&r!==p)continue;m=h+_i[s][0],this._board[m]||(mt(o,s,h,m,pe),m=h+_i[s][1],Ro[s]===It(h)&&!this._board[m]&&mt(o,s,h,m,pe,void 0,O.BIG_PAWN));for(let _=2;_<4;_++)m=h+_i[s][_],!(m&136)&&(this._board[m]?.color===l?mt(o,s,h,m,pe,this._board[m].type,O.CAPTURE):m===this._epSquare&&mt(o,s,h,m,pe,pe,O.EP_CAPTURE))}else{if(r&&r!==p)continue;for(let _=0,x=os[p].length;_<x;_++){let S=os[p][_];for(m=h;m+=S,!(m&136);){if(!this._board[m])mt(o,s,h,m,p);else{if(this._board[m].color===s)break;mt(o,s,h,m,p,this._board[m].type,O.CAPTURE);break}if(p===Mi||p===me)break}}}}if((r===void 0||r===me)&&(!d||f===this._kings[s])){if(this._castling[s]&O.KSIDE_CASTLE){let h=this._kings[s],p=h+2;!this._board[h+1]&&!this._board[p]&&!this._attacked(l,this._kings[s])&&!this._attacked(l,h+1)&&!this._attacked(l,p)&&mt(o,s,this._kings[s],p,me,void 0,O.KSIDE_CASTLE)}if(this._castling[s]&O.QSIDE_CASTLE){let h=this._kings[s],p=h-2;!this._board[h-1]&&!this._board[h-2]&&!this._board[h-3]&&!this._attacked(l,this._kings[s])&&!this._attacked(l,h-1)&&!this._attacked(l,p)&&mt(o,s,this._kings[s],p,me,void 0,O.QSIDE_CASTLE)}}if(!e||this._kings[s]===-1)return o;let u=[];for(let h=0,p=o.length;h<p;h++)this._makeMove(o[h]),this._isKingAttacked(s)||u.push(o[h]),this._undoMove();return u}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(vi,t);else if(typeof e=="object"){let r=this._moves();for(let o=0,s=r.length;o<s;o++)if(e.from===xe(r[o].from)&&e.to===xe(r[o].to)&&(!("promotion"in r[o])||e.promotion===r[o].promotion)){n=r[o];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&O.NULL_MOVE)throw new Error("Null move not allowed when in check");let i=new Ht(this,n);return this._makeMove(n),this._incPositionCount(),i}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){let t=this._turn,n=nn(t);if(this._push(e),e.flags&O.NULL_MOVE){t===Be&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=ye;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&O.EP_CAPTURE&&(this._turn===Be?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===me){if(this._kings[t]=e.to,e.flags&O.KSIDE_CASTLE){let i=e.to-1,r=e.to+1;this._movePiece(r,i)}else if(e.flags&O.QSIDE_CASTLE){let i=e.to+1,r=e.to-2;this._movePiece(r,i)}this._castling[t]=0}if(this._castling[t]){for(let i=0,r=pt[t].length;i<r;i++)if(e.from===pt[t][i].square&&this._castling[t]&pt[t][i].flag){this._castling[t]^=pt[t][i].flag;break}}if(this._castling[n]){for(let i=0,r=pt[n].length;i<r;i++)if(e.to===pt[n][i].square&&this._castling[n]&pt[n][i].flag){this._castling[n]^=pt[n][i].flag;break}}if(this._hash^=this._castlingKey(),e.flags&O.BIG_PAWN){let i;t===Be?i=e.to-16:i=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===pe&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===pe&&this._board[e.to+1]?.color===n?(this._epSquare=i,this._hash^=this._epKey()):this._epSquare=ye}else this._epSquare=ye;e.piece===pe?this._halfMoves=0:e.flags&(O.CAPTURE|O.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===Be&&this._moveNumber++,this._turn=n,this._hash^=gi}undo(){let e=this._hash,t=this._undoMove();if(t){let n=new Ht(this,t);return this._decPositionCount(e),n}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=gi;let n=this._turn,i=nn(n);if(t.flags&O.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&O.EP_CAPTURE){let r;n===Be?r=t.to-16:r=t.to+16,this._set(r,{type:pe,color:i})}else this._set(t.to,{type:t.captured,color:i});if(t.flags&(O.KSIDE_CASTLE|O.QSIDE_CASTLE)){let r,o;t.flags&O.KSIDE_CASTLE?(r=t.to+1,o=t.to-1):(r=t.to-2,o=t.to+1),this._movePiece(o,r)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){let n=[],i=!1;for(let u in this._header)this._header[u]&&n.push(`[${u} "${this._header[u]}"]`+e),i=!0;i&&this._history.length&&n.push(e);let r=u=>{let h=this._comments[this.fen()];if(typeof h<"u"){let p=u.length>0?" ":"";u=`${u}${p}{${h}}`}return u},o=[];for(;this._history.length>0;)o.push(this._undoMove());let s=[],l="";for(o.length===0&&s.push(r(""));o.length>0;){l=r(l);let u=o.pop();if(!u)break;if(!this._history.length&&u.color==="b"){let h=`${this._moveNumber}. ...`;l=l?`${l} ${h}`:h}else u.color==="w"&&(l.length&&s.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(u,this._moves({legal:!0})),this._makeMove(u)}if(l.length&&s.push(r(l)),s.push(this._header.Result||"*"),t===0)return n.join("")+s.join(" ");let c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},f=function(u,h){for(let p of h.split(" "))if(p){if(u+p.length>t){for(;c();)u--;n.push(e),u=0}n.push(p),u+=p.length,n.push(" "),u++}return c()&&u--,u},d=0;for(let u=0;u<s.length;u++){if(d+s[u].length>t&&s[u].includes("{")){d=f(d,s[u]);continue}d+s[u].length>t&&u!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),d=0):u!==0&&(n.push(" "),d++),n.push(s[u]),d+=s[u].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??Si[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=Si[e]||null,!0):!1}getHeaders(){let e={};for(let[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));let i=po(e);this.reset();let r=i.headers,o="";for(let c in r)c.toLowerCase()==="fen"&&(o=r[c]),this.header(c,r[c]);if(!t)o&&this.load(o,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let s=i.root;for(;s;){if(s.move){let c=this._moveFromSan(s.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${s.move}`);this._makeMove(c),this._incPositionCount()}s.comment!==void 0&&(this._comments[this.fen()]=s.comment),s=s.variations[0]}let l=i.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&O.KSIDE_CASTLE)n="O-O";else if(e.flags&O.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&O.NULL_MOVE)return vi;if(e.piece!==pe){let i=Io(e,t);n+=e.piece.toUpperCase()+i}e.flags&(O.CAPTURE|O.EP_CAPTURE)&&(e.piece===pe&&(n+=xe(e.from)[0]),n+="x"),n+=xe(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=yi(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==vi)return{color:this._turn,from:0,to:0,piece:"k",flags:O.NULL_MOVE};let i=cs(n),r=this._moves({legal:!0,piece:i});for(let u=0,h=r.length;u<h;u++)if(n===yi(this._moveToSan(r[u],r)))return r[u];if(t)return null;let o,s,l,c,f,d=!1;if(s=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),s?(o=s[1],l=s[2],c=s[3],f=s[4],l.length==1&&(d=!0)):(s=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),s&&(o=s[1],l=s[2],c=s[3],f=s[4],l.length==1&&(d=!0))),i=cs(n),r=this._moves({legal:!0,piece:o||i}),!c)return null;for(let u=0,h=r.length;u<h;u++)if(l){if((!o||o.toLowerCase()==r[u].piece)&&N[l]==r[u].from&&N[c]==r[u].to&&(!f||f.toLowerCase()==r[u].promotion))return r[u];if(d){let p=xe(r[u].from);if((!o||o.toLowerCase()==r[u].piece)&&N[c]==r[u].to&&(l==p[0]||l==p[1])&&(!f||f.toLowerCase()==r[u].promotion))return r[u]}}else if(n===yi(this._moveToSan(r[u],r)).replace("x",""))return r[u];return null}ascii(){let e=`   +------------------------+
`;for(let t=N.a8;t<=N.h1;t++){if(sn(t)===0&&(e+=" "+"87654321"[It(t)]+" |"),this._board[t]){let n=this._board[t].type,r=this._board[t].color===we?n.toUpperCase():n.toLowerCase();e+=" "+r+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){let t=this._moves({legal:!1}),n=0,i=this._turn;for(let r=0,o=t.length;r<o;r++)this._makeMove(t[r]),this._isKingAttacked(i)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let e=[],t=[];for(let n=N.a8;n<=N.h1;n++)this._board[n]==null?t.push(null):t.push({square:xe(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in N){let t=N[e];return(It(t)+sn(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){let t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){let i=t.pop();if(!i)break;e?n.push(new Ht(this,i)):n.push(this._moveToSan(i,this._moves())),this._makeMove(i)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){let e=[],t={},n=i=>{i in this._comments&&(t[i]=this._comments[i])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){let i=e.pop();if(!i)break;this._makeMove(i),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(let i of[me,gt])t[i]!==void 0&&(t[i]?this._castling[e]|=Sn[i]:this._castling[e]&=~Sn[i]);this._updateCastlingRights();let n=this.getCastlingRights(e);return(t[me]===void 0||t[me]===n[me])&&(t[gt]===void 0||t[gt]===n[gt])}getCastlingRights(e){return{[me]:(this._castling[e]&Sn[me])!==0,[gt]:(this._castling[e]&Sn[gt])!==0}}moveNumber(){return this._moveNumber}};var ki="175";var zi=0,Vi=1,Hi=2,Gi=3,Wi=4,qi=5,Xi=6,Yi=7;var $i=300;var Ri=1e3,on=1001,Pi=1002;var Ms=1006;var Ss=1008;var bs=1009;var ws=1023;var cn=2300,Dn=2301,In=2302,Ii=2400,Li=2401,Di=2402;var Zi="",qe="srgb",Ui="srgb-linear",Fi="linear",Ln="srgb";var ln=2e3,Ni=2001;var fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jf=Math.PI/180,Lo=180/Math.PI;function Ki(){let a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Te[a&255]+Te[a>>8&255]+Te[a>>16&255]+Te[a>>24&255]+"-"+Te[e&255]+Te[e>>8&255]+"-"+Te[e>>16&15|64]+Te[e>>24&255]+"-"+Te[t&63|128]+Te[t>>8&255]+"-"+Te[t>>16&255]+Te[t>>24&255]+Te[n&255]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function oe(a,e,t){return Math.max(e,Math.min(t,a))}function Do(a,e){return(a%e+e)%e}function bi(a,e,t){return(1-t)*a+t*e}var Ke=class a{constructor(e=0,t=0){a.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=oe(this.x,e.x,t.x),this.y=oe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=oe(this.x,e,t),this.y=oe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Y=class a{constructor(e,t,n,i,r,o,s,l,c){a.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,s,l,c)}set(e,t,n,i,r,o,s,l,c){let f=this.elements;return f[0]=e,f[1]=i,f[2]=s,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],s=n[3],l=n[6],c=n[1],f=n[4],d=n[7],u=n[2],h=n[5],p=n[8],m=i[0],_=i[3],x=i[6],S=i[1],w=i[4],T=i[7],C=i[2],P=i[5],I=i[8];return r[0]=o*m+s*S+l*C,r[3]=o*_+s*w+l*P,r[6]=o*x+s*T+l*I,r[1]=c*m+f*S+d*C,r[4]=c*_+f*w+d*P,r[7]=c*x+f*T+d*I,r[2]=u*m+h*S+p*C,r[5]=u*_+h*w+p*P,r[8]=u*x+h*T+p*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*s*c-n*r*f+n*s*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],f=e[8],d=f*o-s*c,u=s*l-f*r,h=c*r-o*l,p=t*d+n*u+i*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=d*m,e[1]=(i*c-f*n)*m,e[2]=(s*n-i*o)*m,e[3]=u*m,e[4]=(f*t-i*l)*m,e[5]=(i*r-s*t)*m,e[6]=h*m,e[7]=(n*l-c*t)*m,e[8]=(o*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,s){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*s)+o+e,-i*c,i*l,-i*(-c*o+l*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(wi.makeScale(e,t)),this}rotate(e){return this.premultiply(wi.makeRotation(-e)),this}translate(e,t){return this.premultiply(wi.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wi=new Y;function Oi(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}var us=new Y().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hs=new Y().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uo(){let a={enabled:!0,workingColorSpace:Ui,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ln&&(i.r=ct(i.r),i.g=ct(i.g),i.b=ct(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ln&&(i.r=$t(i.r),i.g=$t(i.g),i.b=$t(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zi?Fi:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[Ui]:{primaries:e,whitePoint:n,transfer:Fi,toXYZ:us,fromXYZ:hs,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:e,whitePoint:n,transfer:Ln,toXYZ:us,fromXYZ:hs,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),a}var We=Uo();function ct(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function $t(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var Wt,Un=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wt===void 0&&(Wt=Oi("canvas")),Wt.width=e.width,Wt.height=e.height;let i=Wt.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Wt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ct(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ct(t[n]/255)*255):t[n]=ct(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fo=0,Fn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fo++}),this.uuid=Ki(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,s=i.length;o<s;o++)i[o].isDataTexture?r.push(Ti(i[o].image)):r.push(Ti(i[o]))}else r=Ti(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ti(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Un.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var No=0,Zt=class a extends fn{constructor(e=a.DEFAULT_IMAGE,t=a.DEFAULT_MAPPING,n=on,i=on,r=Ms,o=Ss,s=ws,l=bs,c=a.DEFAULT_ANISOTROPY,f=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:No++}),this.uuid=Ki(),this.name="",this.source=new Fn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$i)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ri:e.x=e.x-Math.floor(e.x);break;case on:e.x=e.x<0?0:1;break;case Pi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ri:e.y=e.y-Math.floor(e.y);break;case on:e.y=e.y<0?0:1;break;case Pi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=$i;Zt.DEFAULT_ANISOTROPY=1;var Ue=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,s){let l=n[i+0],c=n[i+1],f=n[i+2],d=n[i+3],u=r[o+0],h=r[o+1],p=r[o+2],m=r[o+3];if(s===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d;return}if(s===1){e[t+0]=u,e[t+1]=h,e[t+2]=p,e[t+3]=m;return}if(d!==m||l!==u||c!==h||f!==p){let _=1-s,x=l*u+c*h+f*p+d*m,S=x>=0?1:-1,w=1-x*x;if(w>Number.EPSILON){let C=Math.sqrt(w),P=Math.atan2(C,x*S);_=Math.sin(_*P)/C,s=Math.sin(s*P)/C}let T=s*S;if(l=l*_+u*T,c=c*_+h*T,f=f*_+p*T,d=d*_+m*T,_===1-s){let C=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=C,c*=C,f*=C,d*=C}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let s=n[i],l=n[i+1],c=n[i+2],f=n[i+3],d=r[o],u=r[o+1],h=r[o+2],p=r[o+3];return e[t]=s*p+f*d+l*h-c*u,e[t+1]=l*p+f*u+c*d-s*h,e[t+2]=c*p+f*h+s*u-l*d,e[t+3]=f*p-s*d-l*u-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,s=Math.cos,l=Math.sin,c=s(n/2),f=s(i/2),d=s(r/2),u=l(n/2),h=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=u*f*d+c*h*p,this._y=c*h*d-u*f*p,this._z=c*f*p+u*h*d,this._w=c*f*d-u*h*p;break;case"YXZ":this._x=u*f*d+c*h*p,this._y=c*h*d-u*f*p,this._z=c*f*p-u*h*d,this._w=c*f*d+u*h*p;break;case"ZXY":this._x=u*f*d-c*h*p,this._y=c*h*d+u*f*p,this._z=c*f*p+u*h*d,this._w=c*f*d-u*h*p;break;case"ZYX":this._x=u*f*d-c*h*p,this._y=c*h*d+u*f*p,this._z=c*f*p-u*h*d,this._w=c*f*d+u*h*p;break;case"YZX":this._x=u*f*d+c*h*p,this._y=c*h*d+u*f*p,this._z=c*f*p-u*h*d,this._w=c*f*d-u*h*p;break;case"XZY":this._x=u*f*d-c*h*p,this._y=c*h*d-u*f*p,this._z=c*f*p+u*h*d,this._w=c*f*d+u*h*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],s=t[5],l=t[9],c=t[2],f=t[6],d=t[10],u=n+s+d;if(u>0){let h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(f-l)*h,this._y=(r-c)*h,this._z=(o-i)*h}else if(n>s&&n>d){let h=2*Math.sqrt(1+n-s-d);this._w=(f-l)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(r+c)/h}else if(s>d){let h=2*Math.sqrt(1+s-n-d);this._w=(r-c)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(l+f)/h}else{let h=2*Math.sqrt(1+d-n-s);this._w=(o-i)/h,this._x=(r+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(oe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,s=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+o*s+i*c-r*l,this._y=i*f+o*l+r*s-n*c,this._z=r*f+o*c+n*l-i*s,this._w=o*f-n*s-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,s=o*e._w+n*e._x+i*e._y+r*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-s*s;if(l<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*i+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,s),d=Math.sin((1-t)*f)/c,u=Math.sin(t*f)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class a{constructor(e=0,t=0,n=0){a.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ds.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ds.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,s=e.z,l=e.w,c=2*(o*i-s*n),f=2*(s*t-r*i),d=2*(r*n-o*t);return this.x=t+l*c+o*d-s*f,this.y=n+l*f+s*c-r*d,this.z=i+l*d+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=oe(this.x,e.x,t.x),this.y=oe(this.y,e.y,t.y),this.z=oe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=oe(this.x,e,t),this.y=oe(this.y,e,t),this.z=oe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,s=t.y,l=t.z;return this.x=i*l-r*s,this.y=r*o-n*l,this.z=n*s-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ai.copy(this).projectOnVector(e),this.sub(Ai)}reflect(e){return this.sub(Ai.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ai=new z,ds=new Ue;var Me=class a{constructor(e,t,n,i,r,o,s,l,c,f,d,u,h,p,m,_){a.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,s,l,c,f,d,u,h,p,m,_)}set(e,t,n,i,r,o,s,l,c,f,d,u,h,p,m,_){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=r,x[5]=o,x[9]=s,x[13]=l,x[2]=c,x[6]=f,x[10]=d,x[14]=u,x[3]=h,x[7]=p,x[11]=m,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/qt.setFromMatrixColumn(e,0).length(),r=1/qt.setFromMatrixColumn(e,1).length(),o=1/qt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),s=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*f,h=o*d,p=s*f,m=s*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=h+p*c,t[5]=u-m*c,t[9]=-s*l,t[2]=m-u*c,t[6]=p+h*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*f,h=l*d,p=c*f,m=c*d;t[0]=u+m*s,t[4]=p*s-h,t[8]=o*c,t[1]=o*d,t[5]=o*f,t[9]=-s,t[2]=h*s-p,t[6]=m+u*s,t[10]=o*l}else if(e.order==="ZXY"){let u=l*f,h=l*d,p=c*f,m=c*d;t[0]=u-m*s,t[4]=-o*d,t[8]=p+h*s,t[1]=h+p*s,t[5]=o*f,t[9]=m-u*s,t[2]=-o*c,t[6]=s,t[10]=o*l}else if(e.order==="ZYX"){let u=o*f,h=o*d,p=s*f,m=s*d;t[0]=l*f,t[4]=p*c-h,t[8]=u*c+m,t[1]=l*d,t[5]=m*c+u,t[9]=h*c-p,t[2]=-c,t[6]=s*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,h=o*c,p=s*l,m=s*c;t[0]=l*f,t[4]=m-u*d,t[8]=p*d+h,t[1]=d,t[5]=o*f,t[9]=-s*f,t[2]=-c*f,t[6]=h*d+p,t[10]=u-m*d}else if(e.order==="XZY"){let u=o*l,h=o*c,p=s*l,m=s*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=u*d+m,t[5]=o*f,t[9]=h*d-p,t[2]=p*d-h,t[6]=s*f,t[10]=m*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Oo,e,Bo)}lookAt(e,t,n){let i=this.elements;return ke.subVectors(e,t),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),xt.crossVectors(n,ke),xt.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),xt.crossVectors(n,ke)),xt.normalize(),En.crossVectors(ke,xt),i[0]=xt.x,i[4]=En.x,i[8]=ke.x,i[1]=xt.y,i[5]=En.y,i[9]=ke.y,i[2]=xt.z,i[6]=En.z,i[10]=ke.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],s=n[4],l=n[8],c=n[12],f=n[1],d=n[5],u=n[9],h=n[13],p=n[2],m=n[6],_=n[10],x=n[14],S=n[3],w=n[7],T=n[11],C=n[15],P=i[0],I=i[4],W=i[8],$=i[12],Q=i[1],j=i[5],R=i[9],q=i[13],Z=i[2],ce=i[6],k=i[10],X=i[14],H=i[3],ie=i[7],re=i[11],ee=i[15];return r[0]=o*P+s*Q+l*Z+c*H,r[4]=o*I+s*j+l*ce+c*ie,r[8]=o*W+s*R+l*k+c*re,r[12]=o*$+s*q+l*X+c*ee,r[1]=f*P+d*Q+u*Z+h*H,r[5]=f*I+d*j+u*ce+h*ie,r[9]=f*W+d*R+u*k+h*re,r[13]=f*$+d*q+u*X+h*ee,r[2]=p*P+m*Q+_*Z+x*H,r[6]=p*I+m*j+_*ce+x*ie,r[10]=p*W+m*R+_*k+x*re,r[14]=p*$+m*q+_*X+x*ee,r[3]=S*P+w*Q+T*Z+C*H,r[7]=S*I+w*j+T*ce+C*ie,r[11]=S*W+w*R+T*k+C*re,r[15]=S*$+w*q+T*X+C*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],s=e[5],l=e[9],c=e[13],f=e[2],d=e[6],u=e[10],h=e[14],p=e[3],m=e[7],_=e[11],x=e[15];return p*(+r*l*d-i*c*d-r*s*u+n*c*u+i*s*h-n*l*h)+m*(+t*l*h-t*c*u+r*o*u-i*o*h+i*c*f-r*l*f)+_*(+t*c*d-t*s*h-r*o*d+n*o*h+r*s*f-n*c*f)+x*(-i*s*f-t*l*d+t*s*u+i*o*d-n*o*u+n*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],f=e[8],d=e[9],u=e[10],h=e[11],p=e[12],m=e[13],_=e[14],x=e[15],S=d*_*c-m*u*c+m*l*h-s*_*h-d*l*x+s*u*x,w=p*u*c-f*_*c-p*l*h+o*_*h+f*l*x-o*u*x,T=f*m*c-p*d*c+p*s*h-o*m*h-f*s*x+o*d*x,C=p*d*l-f*m*l-p*s*u+o*m*u+f*s*_-o*d*_,P=t*S+n*w+i*T+r*C;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/P;return e[0]=S*I,e[1]=(m*u*r-d*_*r-m*i*h+n*_*h+d*i*x-n*u*x)*I,e[2]=(s*_*r-m*l*r+m*i*c-n*_*c-s*i*x+n*l*x)*I,e[3]=(d*l*r-s*u*r-d*i*c+n*u*c+s*i*h-n*l*h)*I,e[4]=w*I,e[5]=(f*_*r-p*u*r+p*i*h-t*_*h-f*i*x+t*u*x)*I,e[6]=(p*l*r-o*_*r-p*i*c+t*_*c+o*i*x-t*l*x)*I,e[7]=(o*u*r-f*l*r+f*i*c-t*u*c-o*i*h+t*l*h)*I,e[8]=T*I,e[9]=(p*d*r-f*m*r-p*n*h+t*m*h+f*n*x-t*d*x)*I,e[10]=(o*m*r-p*s*r+p*n*c-t*m*c-o*n*x+t*s*x)*I,e[11]=(f*s*r-o*d*r-f*n*c+t*d*c+o*n*h-t*s*h)*I,e[12]=C*I,e[13]=(f*m*i-p*d*i+p*n*u-t*m*u-f*n*_+t*d*_)*I,e[14]=(p*s*i-o*m*i-p*n*l+t*m*l+o*n*_-t*s*_)*I,e[15]=(o*d*i-f*s*i+f*n*l-t*d*l-o*n*u+t*s*u)*I,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,s=e.y,l=e.z,c=r*o,f=r*s;return this.set(c*o+n,c*s-i*l,c*l+i*s,0,c*s+i*l,f*s+n,f*l-i*o,0,c*l-i*s,f*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,s=t._z,l=t._w,c=r+r,f=o+o,d=s+s,u=r*c,h=r*f,p=r*d,m=o*f,_=o*d,x=s*d,S=l*c,w=l*f,T=l*d,C=n.x,P=n.y,I=n.z;return i[0]=(1-(m+x))*C,i[1]=(h+T)*C,i[2]=(p-w)*C,i[3]=0,i[4]=(h-T)*P,i[5]=(1-(u+x))*P,i[6]=(_+S)*P,i[7]=0,i[8]=(p+w)*I,i[9]=(_-S)*I,i[10]=(1-(u+m))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=qt.set(i[0],i[1],i[2]).length(),o=qt.set(i[4],i[5],i[6]).length(),s=qt.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Ze.copy(this);let c=1/r,f=1/o,d=1/s;return Ze.elements[0]*=c,Ze.elements[1]*=c,Ze.elements[2]*=c,Ze.elements[4]*=f,Ze.elements[5]*=f,Ze.elements[6]*=f,Ze.elements[8]*=d,Ze.elements[9]*=d,Ze.elements[10]*=d,t.setFromRotationMatrix(Ze),n.x=r,n.y=o,n.z=s,this}makePerspective(e,t,n,i,r,o,s=ln){let l=this.elements,c=2*r/(t-e),f=2*r/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),h,p;if(s===ln)h=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(s===Ni)h=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,s=ln){let l=this.elements,c=1/(t-e),f=1/(n-i),d=1/(o-r),u=(t+e)*c,h=(n+i)*f,p,m;if(s===ln)p=(o+r)*d,m=-2*d;else if(s===Ni)p=r*d,m=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=m,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qt=new z,Ze=new Me,Oo=new z(0,0,0),Bo=new z(1,1,1),xt=new z,En=new z,ke=new z,ps=new Me,ms=new Ue,nt=class a{constructor(e=0,t=0,n=0,i=a.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],s=i[8],l=i[1],c=i[5],f=i[9],d=i[2],u=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(oe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(s,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(s,h));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(s,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ps.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ps,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ms.setFromEuler(this),this.setFromQuaternion(ms,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nt.DEFAULT_ORDER="XYZ";var Nn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ko=0,gs=new z,Xt=new Ue,lt=new Me,Cn=new z,an=new z,zo=new z,Vo=new Ue,xs=new z(1,0,0),_s=new z(0,1,0),vs=new z(0,0,1),ys={type:"added"},Ho={type:"removed"},Yt={type:"childadded",child:null},Ei={type:"childremoved",child:null},Kt=class a extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ko++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let e=new z,t=new nt,n=new Ue,i=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new Y}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xt.setFromAxisAngle(e,t),this.quaternion.multiply(Xt),this}rotateOnWorldAxis(e,t){return Xt.setFromAxisAngle(e,t),this.quaternion.premultiply(Xt),this}rotateX(e){return this.rotateOnAxis(xs,e)}rotateY(e){return this.rotateOnAxis(_s,e)}rotateZ(e){return this.rotateOnAxis(vs,e)}translateOnAxis(e,t){return gs.copy(e).applyQuaternion(this.quaternion),this.position.add(gs.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xs,e)}translateY(e){return this.translateOnAxis(_s,e)}translateZ(e){return this.translateOnAxis(vs,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cn.copy(e):Cn.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),an.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lt.lookAt(an,Cn,this.up):lt.lookAt(Cn,an,this.up),this.quaternion.setFromRotationMatrix(lt),i&&(lt.extractRotation(i.matrixWorld),Xt.setFromRotationMatrix(lt),this.quaternion.premultiply(Xt.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ys),Yt.child=e,this.dispatchEvent(Yt),Yt.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ho),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lt.multiply(e.parent.matrixWorld)),e.applyMatrix4(lt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ys),Yt.child=e,this.dispatchEvent(Yt),Yt.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(an,e,zo),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(an,Vo,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(s=>({boxInitialized:s.boxInitialized,boxMin:s.box.min.toArray(),boxMax:s.box.max.toArray(),sphereInitialized:s.sphereInitialized,sphereRadius:s.sphere.radius,sphereCenter:s.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let l=s.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(r(e.materials,this.material[l]));i.material=s}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let s=0;s<this.children.length;s++)i.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];i.animations.push(r(e.animations,l))}}if(t){let s=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),d=o(e.shapes),u=o(e.skeletons),h=o(e.animations),p=o(e.nodes);s.length>0&&(n.geometries=s),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(s){let l=[];for(let c in s){let f=s[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Kt.DEFAULT_UP=new z(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ts={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_t={h:0,s:0,l:0},Rn={h:0,s:0,l:0};function Ci(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}var _e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=We.workingColorSpace){if(e=Do(e,1),t=oe(t,0,1),n=oe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ci(o,r,e+1/3),this.g=Ci(o,r,e),this.b=Ci(o,r,e-1/3)}return We.toWorkingColorSpace(this,i),this}setStyle(e,t=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],s=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qe){let n=Ts[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ct(e.r),this.g=ct(e.g),this.b=ct(e.b),this}copyLinearToSRGB(e){return this.r=$t(e.r),this.g=$t(e.g),this.b=$t(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qe){return We.fromWorkingColorSpace(Ae.copy(this),e),Math.round(oe(Ae.r*255,0,255))*65536+Math.round(oe(Ae.g*255,0,255))*256+Math.round(oe(Ae.b*255,0,255))}getHexString(e=qe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.fromWorkingColorSpace(Ae.copy(this),t);let n=Ae.r,i=Ae.g,r=Ae.b,o=Math.max(n,i,r),s=Math.min(n,i,r),l,c,f=(s+o)/2;if(s===o)l=0,c=0;else{let d=o-s;switch(c=f<=.5?d/(o+s):d/(2-o-s),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=We.workingColorSpace){return We.fromWorkingColorSpace(Ae.copy(this),t),e.r=Ae.r,e.g=Ae.g,e.b=Ae.b,e}getStyle(e=qe){We.fromWorkingColorSpace(Ae.copy(this),e);let t=Ae.r,n=Ae.g,i=Ae.b;return e!==qe?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(_t),this.setHSL(_t.h+e,_t.s+t,_t.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_t),e.getHSL(Rn);let n=bi(_t.h,Rn.h,t),i=bi(_t.s,Rn.s,t),r=bi(_t.l,Rn.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ae=new _e;_e.NAMES=Ts;function As(a){let e={};for(let t in a){e[t]={};for(let n in a[t]){let i=a[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Pe(a){let e={};for(let t=0;t<a.length;t++){let n=As(a[t]);for(let i in n)e[i]=n[i]}return e}function Pn(a,e){return!a||a.constructor===e?a:typeof e.BYTES_PER_ELEMENT=="number"?new e(a):Array.prototype.slice.call(a)}function Go(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}var Lt=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let s=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===s)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let s=t[1];e<s&&(n=2,r=s);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let s=n+o>>>1;e<t[s]?o=s:n=s+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},On=class extends Lt{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ii,endingEnd:Ii}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,s=i[r],l=i[o];if(s===void 0)switch(this.getSettings_().endingStart){case Li:r=e,s=2*t-n;break;case Di:r=i.length-2,s=t+i[r]-i[r+1];break;default:r=e,s=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Li:o=e,l=2*n-t;break;case Di:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-s),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,h=this._weightNext,p=(n-t)/(i-t),m=p*p,_=m*p,x=-u*_+2*u*m-u*p,S=(1+u)*_+(-1.5-2*u)*m+(-.5+u)*p+1,w=(-1-h)*_+(1.5+h)*m+.5*p,T=h*_-h*m;for(let C=0;C!==s;++C)r[C]=x*o[f+C]+S*o[c+C]+w*o[l+C]+T*o[d+C];return r}},Bn=class extends Lt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,f=(n-t)/(i-t),d=1-f;for(let u=0;u!==s;++u)r[u]=o[c+u]*d+o[l+u]*f;return r}},kn=class extends Lt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ze=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pn(t,this.TimeBufferType),this.values=Pn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Pn(e.times,Array),values:Pn(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new kn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new On(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case cn:t=this.InterpolantFactoryMethodDiscrete;break;case Dn:t=this.InterpolantFactoryMethodLinear;break;case In:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cn;case this.InterpolantFactoryMethodLinear:return Dn;case this.InterpolantFactoryMethodSmooth:return In}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let s=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*s,o*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let s=0;s!==r;s++){let l=n[s];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,l,o),e=!1;break}o=l}if(i!==void 0&&Go(i))for(let s=0,l=i.length;s!==l;++s){let c=i[s];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===In,r=e.length-1,o=1;for(let s=1;s<r;++s){let l=!1,c=e[s],f=e[s+1];if(c!==f&&(s!==1||c!==e[0]))if(i)l=!0;else{let d=s*n,u=d-n,h=d+n;for(let p=0;p!==n;++p){let m=t[d+p];if(m!==t[u+p]||m!==t[h+p]){l=!0;break}}}if(l){if(s!==o){e[o]=e[s];let d=s*n,u=o*n;for(let h=0;h!==n;++h)t[u+h]=t[d+h]}++o}}if(r>0){e[o]=e[r];for(let s=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[s+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ze.prototype.ValueTypeName="";ze.prototype.TimeBufferType=Float32Array;ze.prototype.ValueBufferType=Float32Array;ze.prototype.DefaultInterpolation=Dn;var vt=class extends ze{constructor(e,t,n){super(e,t,n)}};vt.prototype.ValueTypeName="bool";vt.prototype.ValueBufferType=Array;vt.prototype.DefaultInterpolation=cn;vt.prototype.InterpolantFactoryMethodLinear=void 0;vt.prototype.InterpolantFactoryMethodSmooth=void 0;var zn=class extends ze{constructor(e,t,n,i){super(e,t,n,i)}};zn.prototype.ValueTypeName="color";var Vn=class extends ze{constructor(e,t,n,i){super(e,t,n,i)}};Vn.prototype.ValueTypeName="number";var Hn=class extends Lt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=(n-t)/(i-t),c=e*s;for(let f=c+s;c!==f;c+=4)Ue.slerpFlat(r,0,o,c-s,o,c,l);return r}},un=class extends ze{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Hn(this.times,this.values,this.getValueSize(),e)}};un.prototype.ValueTypeName="quaternion";un.prototype.InterpolantFactoryMethodSmooth=void 0;var yt=class extends ze{constructor(e,t,n){super(e,t,n)}};yt.prototype.ValueTypeName="string";yt.prototype.ValueBufferType=Array;yt.prototype.DefaultInterpolation=cn;yt.prototype.InterpolantFactoryMethodLinear=void 0;yt.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends ze{constructor(e,t,n,i){super(e,t,n,i)}};Gn.prototype.ValueTypeName="vector";var Wn=class{constructor(e,t,n){let i=this,r=!1,o=0,s=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){s++,r===!1&&i.onStart!==void 0&&i.onStart(f,o,s),r=!0},this.itemEnd=function(f){o++,i.onProgress!==void 0&&i.onProgress(f,o,s),o===s&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=c.length;d<u;d+=2){let h=c[d],p=c[d+1];if(h.global&&(h.lastIndex=0),h.test(f))return p}return null}}},Es=new Wn,qn=class{constructor(e){this.manager=e!==void 0?e:Es,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};qn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ji="\\[\\]\\.:\\/",Wo=new RegExp("["+Ji+"]","g"),Qi="[^"+Ji+"]",qo="[^"+Ji.replace("\\.","")+"]",Xo=/((?:WC+[\/:])*)/.source.replace("WC",Qi),Yo=/(WCOD+)?/.source.replace("WCOD",qo),$o=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qi),Zo=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qi),Ko=new RegExp("^"+Xo+Yo+$o+Zo+"$"),Jo=["material","materials","bones","map"],Bi=class{constructor(e,t,n){let i=n||le.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},le=class a{constructor(e,t,n){this.path=t,this.parsedPath=n||a.parseTrackName(t),this.node=a.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new a.Composite(e,t,n):new a(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wo,"")}static parseTrackName(e){let t=Ko.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Jo.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let s=r[o];if(s.name===t||s.uuid===t)return s;let l=n(s.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=a.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let s=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?s=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=Bi;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eu=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ki}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ki);var Qo=`#ifdef USE_ALPHAHASH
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
}`,K={alphahash_fragment:Qo,alphahash_pars_fragment:jo,alphamap_fragment:el,alphamap_pars_fragment:tl,alphatest_fragment:nl,alphatest_pars_fragment:il,aomap_fragment:rl,aomap_pars_fragment:sl,batching_pars_vertex:al,batching_vertex:ol,begin_vertex:ll,beginnormal_vertex:cl,bsdfs:fl,iridescence_fragment:ul,bumpmap_pars_fragment:hl,clipping_planes_fragment:dl,clipping_planes_pars_fragment:pl,clipping_planes_pars_vertex:ml,clipping_planes_vertex:gl,color_fragment:xl,color_pars_fragment:_l,color_pars_vertex:vl,color_vertex:yl,common:Ml,cube_uv_reflection_fragment:Sl,defaultnormal_vertex:bl,displacementmap_pars_vertex:wl,displacementmap_vertex:Tl,emissivemap_fragment:Al,emissivemap_pars_fragment:El,colorspace_fragment:Cl,colorspace_pars_fragment:Rl,envmap_fragment:Pl,envmap_common_pars_fragment:Il,envmap_pars_fragment:Ll,envmap_pars_vertex:Dl,envmap_physical_pars_fragment:Wl,envmap_vertex:Ul,fog_vertex:Fl,fog_pars_vertex:Nl,fog_fragment:Ol,fog_pars_fragment:Bl,gradientmap_pars_fragment:kl,lightmap_pars_fragment:zl,lights_lambert_fragment:Vl,lights_lambert_pars_fragment:Hl,lights_pars_begin:Gl,lights_toon_fragment:ql,lights_toon_pars_fragment:Xl,lights_phong_fragment:Yl,lights_phong_pars_fragment:$l,lights_physical_fragment:Zl,lights_physical_pars_fragment:Kl,lights_fragment_begin:Jl,lights_fragment_maps:Ql,lights_fragment_end:jl,logdepthbuf_fragment:ec,logdepthbuf_pars_fragment:tc,logdepthbuf_pars_vertex:nc,logdepthbuf_vertex:ic,map_fragment:rc,map_pars_fragment:sc,map_particle_fragment:ac,map_particle_pars_fragment:oc,metalnessmap_fragment:lc,metalnessmap_pars_fragment:cc,morphinstance_vertex:fc,morphcolor_vertex:uc,morphnormal_vertex:hc,morphtarget_pars_vertex:dc,morphtarget_vertex:pc,normal_fragment_begin:mc,normal_fragment_maps:gc,normal_pars_fragment:xc,normal_pars_vertex:_c,normal_vertex:vc,normalmap_pars_fragment:yc,clearcoat_normal_fragment_begin:Mc,clearcoat_normal_fragment_maps:Sc,clearcoat_pars_fragment:bc,iridescence_pars_fragment:wc,opaque_fragment:Tc,packing:Ac,premultiplied_alpha_fragment:Ec,project_vertex:Cc,dithering_fragment:Rc,dithering_pars_fragment:Pc,roughnessmap_fragment:Ic,roughnessmap_pars_fragment:Lc,shadowmap_pars_fragment:Dc,shadowmap_pars_vertex:Uc,shadowmap_vertex:Fc,shadowmask_pars_fragment:Nc,skinbase_vertex:Oc,skinning_pars_vertex:Bc,skinning_vertex:kc,skinnormal_vertex:zc,specularmap_fragment:Vc,specularmap_pars_fragment:Hc,tonemapping_fragment:Gc,tonemapping_pars_fragment:Wc,transmission_fragment:qc,transmission_pars_fragment:Xc,uv_pars_fragment:Yc,uv_pars_vertex:$c,uv_vertex:Zc,worldpos_vertex:Kc,background_vert:Jc,background_frag:Qc,backgroundCube_vert:jc,backgroundCube_frag:ef,cube_vert:tf,cube_frag:nf,depth_vert:rf,depth_frag:sf,distanceRGBA_vert:af,distanceRGBA_frag:of,equirect_vert:lf,equirect_frag:cf,linedashed_vert:ff,linedashed_frag:uf,meshbasic_vert:hf,meshbasic_frag:df,meshlambert_vert:pf,meshlambert_frag:mf,meshmatcap_vert:gf,meshmatcap_frag:xf,meshnormal_vert:_f,meshnormal_frag:vf,meshphong_vert:yf,meshphong_frag:Mf,meshphysical_vert:Sf,meshphysical_frag:bf,meshtoon_vert:wf,meshtoon_frag:Tf,points_vert:Af,points_frag:Ef,shadow_vert:Cf,shadow_frag:Rf,sprite_vert:Pf,sprite_frag:If},E={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},Cs={basic:{uniforms:Pe([E.common,E.specularmap,E.envmap,E.aomap,E.lightmap,E.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:Pe([E.common,E.specularmap,E.envmap,E.aomap,E.lightmap,E.emissivemap,E.bumpmap,E.normalmap,E.displacementmap,E.fog,E.lights,{emissive:{value:new _e(0)}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:Pe([E.common,E.specularmap,E.envmap,E.aomap,E.lightmap,E.emissivemap,E.bumpmap,E.normalmap,E.displacementmap,E.fog,E.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:Pe([E.common,E.envmap,E.aomap,E.lightmap,E.emissivemap,E.bumpmap,E.normalmap,E.displacementmap,E.roughnessmap,E.metalnessmap,E.fog,E.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:Pe([E.common,E.aomap,E.lightmap,E.emissivemap,E.bumpmap,E.normalmap,E.displacementmap,E.gradientmap,E.fog,E.lights,{emissive:{value:new _e(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:Pe([E.common,E.bumpmap,E.normalmap,E.displacementmap,E.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:Pe([E.points,E.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:Pe([E.common,E.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:Pe([E.common,E.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:Pe([E.common,E.bumpmap,E.normalmap,E.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:Pe([E.sprite,E.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distanceRGBA:{uniforms:Pe([E.common,E.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distanceRGBA_vert,fragmentShader:K.distanceRGBA_frag},shadow:{uniforms:Pe([E.lights,E.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};Cs.physical={uniforms:Pe([Cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var Dt=(1+Math.sqrt(5))/2,Jt=1/Dt,kg=[new z(-Dt,Jt,0),new z(Dt,Jt,0),new z(-Jt,0,Dt),new z(Jt,0,Dt),new z(0,Dt,-Jt),new z(0,Dt,Jt),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];var zg=new Float32Array(16),Vg=new Float32Array(9),Hg=new Float32Array(4);var Gg={[zi]:Vi,[Hi]:Xi,[Wi]:Yi,[Gi]:qi,[Vi]:zi,[Xi]:Hi,[Yi]:Wi,[qi]:Gi};var Rs={p:[["root",null,[0,0,0],0,0,0],["base","root",[0,0,0],0,896,5160],["body","root",[0,.461,0],28240,0,0],["legL","body",[-.09,0,-.038],28240,18,96],["kneeL","legL",[0,-.1705,-.026],28792,110,624],["bootL","kneeL",[0,-.1275,.026],32240,116,660],["legR","body",[.09,0,.038],35880,18,96],["kneeR","legR",[0,-.1705,-.026],36432,110,624],["bootR","kneeR",[0,-.1275,.026],39880,116,660],["torso","body",[0,0,0],43520,337,1902],["cape","torso",[0,.305,.07],54064,986,3888],["head","torso",[0,.343,0],81560,616,3384],["armL","torso",[-.214,.255,0],100648,256,1428],["elbowL","armL",[-.03852,-.165,.014],108624,476,2424],["armR","torso",[.214,.255,0],122992,256,1428],["elbowR","armR",[.03852,-.165,.014],130968,122,696],["weapon","elbowR",[-.02033,.037,-.196],134800,187,1002]],r:[["root",null,[0,0,0],140544,0,0],["base","root",[0,0,0],140544,896,5160],["tower","root",[0,.25,0],168784,1688,9372],["wheel-1-1","tower",[-.269,-.003,-.198],221288,176,960],["wheel-11","tower",[-.269,-.003,.198],226728,176,960],["wheel1-1","tower",[.269,-.003,-.198],232168,176,960],["wheel11","tower",[.269,-.003,.198],237608,176,960],["cannon","tower",[0,.803,-.13],243048,168,924]],n:[["root",null,[0,0,0],248256,0,0],["base","root",[0,0,0],248256,896,5160],["horse","root",[0,.58,0],276496,405,2358],["legBL","horse",[-.109,-.005,.205],289312,88,504],["kneeBL","legBL",[0,-.224,-.05],292080,101,558],["legFL","horse",[-.109,-.005,-.205],295216,88,504],["kneeFL","legFL",[0,-.224,.05],297984,146,816],["legBR","horse",[.109,-.005,.205],302536,88,504],["kneeBR","legBR",[0,-.224,-.05],305304,101,558],["legFR","horse",[.109,-.005,-.205],308440,88,504],["kneeFR","legFR",[0,-.224,.05],311208,101,558],["neck","horse",[0,.106,-.221],314344,645,3438],["tail","horse",[0,.146,.302],334120,48,276],["torso","horse",[0,.181,.042],335632,174,984],["armL","torso",[-.182,.267,.005],341080,86,492],["elbowL","armL",[-.04186,-.146,-.001],343784,542,2796],["armR","torso",[.182,.267,.005],360216,86,492],["elbowR","armR",[.04186,-.146,-.001],362920,86,492],["weapon","elbowR",[.04732,.072,-.183],365624,79,381],["head","torso",[0,.355,.012],367968,616,3384],["cape","torso",[0,.327,.028],387056,1034,4128]],b:[["root",null,[0,0,0],415992,0,0],["base","root",[0,0,0],415992,896,5160],["body","root",[0,.555,0],444232,0,0],["legL","body",[-.104,0,-.038],444232,18,96],["kneeL","legL",[0,-.2175,-.026],444784,110,624],["bootL","kneeL",[0,-.1745,.026],448232,116,660],["legR","body",[.104,0,.038],451872,18,96],["kneeR","legR",[0,-.2175,-.026],452424,110,624],["bootR","kneeR",[0,-.1745,.026],455872,116,660],["torso","body",[0,0,0],459512,457,2598],["cape","torso",[0,.43,.07],473848,1034,4128],["head","torso",[0,.468,0],502784,743,4074],["armL","torso",[-.25,.38,0],525792,268,1476],["elbowL","armL",[-.045,-.23,.014],534104,192,1104],["armR","torso",[.25,.38,0],540152,268,1476],["elbowR","armR",[.045,-.23,.014],548464,122,696],["weapon","elbowR",[-.02375,.037,-.241],552296,325,1782]],q:[["root",null,[0,0,0],562360,0,0],["base","root",[0,0,0],562360,896,5160],["body","root",[0,.555,0],590600,0,0],["legL","body",[-.104,0,-.038],590600,18,96],["kneeL","legL",[0,-.2175,-.026],591152,110,624],["bootL","kneeL",[0,-.1745,.026],594600,116,660],["legR","body",[.104,0,.038],598240,18,96],["kneeR","legR",[0,-.2175,-.026],598792,110,624],["bootR","kneeR",[0,-.1745,.026],602240,116,660],["torso","body",[0,0,0],605880,457,2598],["cape","torso",[0,.529,.07],620216,1034,4128],["head","torso",[0,.567,0],649152,1352,7500],["armL","torso",[-.213,.479,0],691192,268,1476],["elbowL","armL",[-.03834,-.23,.014],699504,192,1104],["armR","torso",[.213,.479,0],705552,268,1476],["elbowR","armR",[.03834,-.23,.014],713864,122,696],["weapon","elbowR",[-.02024,.037,-.241],717696,306,1632]],k:[["root",null,[0,0,0],727080,0,0],["base","root",[0,0,0],727080,896,5160],["body","root",[0,.555,0],755320,0,0],["legL","body",[-.104,0,-.038],755320,18,96],["kneeL","legL",[0,-.2175,-.026],755872,110,624],["bootL","kneeL",[0,-.1745,.026],759320,116,660],["legR","body",[.104,0,.038],762960,18,96],["kneeR","legR",[0,-.2175,-.026],763512,110,624],["bootR","kneeR",[0,-.1745,.026],766960,116,660],["torso","body",[0,0,0],770600,337,1902],["cape","torso",[0,.6,.07],781144,1034,4128],["head","torso",[0,.638,0],810080,1310,7296],["armL","torso",[-.25,.55,0],850872,268,1476],["elbowL","armL",[-.045,-.23,.014],859184,476,2424],["armR","torso",[.25,.55,0],873552,268,1476],["elbowR","armR",[.045,-.23,.014],881864,122,696],["weapon","elbowR",[-.02375,.037,-.241],885696,199,1050]],P:[["root",null,[0,0,0],891776,0,0],["base","root",[0,0,0],891776,896,5160],["body","root",[0,.461,0],920016,0,0],["legL","body",[-.09,0,-.038],920016,18,96],["kneeL","legL",[0,-.1705,-.026],920568,110,624],["bootL","kneeL",[0,-.1275,.026],924016,116,660],["legR","body",[.09,0,.038],927656,18,96],["kneeR","legR",[0,-.1705,-.026],928208,110,624],["bootR","kneeR",[0,-.1275,.026],931656,116,660],["torso","body",[0,0,0],935296,337,1902],["cape","torso",[0,.305,.07],945840,974,3840],["head","torso",[0,.343,0],973e3,676,3768],["armL","torso",[-.214,.255,0],994056,268,1476],["elbowL","armL",[-.03852,-.165,.014],1002368,464,2376],["armR","torso",[.214,.255,0],1016400,268,1476],["elbowR","armR",[.03852,-.165,.014],1024712,122,696],["weapon","elbowR",[-.02033,.037,-.196],1028544,205,1074]],R:[["root",null,[0,0,0],1034792,0,0],["base","root",[0,0,0],1034792,896,5160],["tower","root",[0,.25,0],1063032,1656,9180],["wheel-1-1","tower",[-.269,-.003,-.198],1114512,176,960],["wheel-11","tower",[-.269,-.003,.198],1119952,176,960],["wheel1-1","tower",[.269,-.003,-.198],1125392,176,960],["wheel11","tower",[.269,-.003,.198],1130832,176,960],["cannon","tower",[0,.803,-.13],1136272,168,924]],N:[["root",null,[0,0,0],1141480,0,0],["base","root",[0,0,0],1141480,896,5160],["horse","root",[0,.58,0],1169720,405,2358],["legBL","horse",[-.109,-.005,.205],1182536,88,504],["kneeBL","legBL",[0,-.224,-.05],1185304,101,558],["legFL","horse",[-.109,-.005,-.205],1188440,88,504],["kneeFL","legFL",[0,-.224,.05],1191208,146,816],["legBR","horse",[.109,-.005,.205],1195760,88,504],["kneeBR","legBR",[0,-.224,-.05],1198528,101,558],["legFR","horse",[.109,-.005,-.205],1201664,88,504],["kneeFR","legFR",[0,-.224,.05],1204432,101,558],["neck","horse",[0,.106,-.221],1207568,645,3438],["tail","horse",[0,.146,.302],1227344,48,276],["torso","horse",[0,.181,.042],1228856,174,984],["armL","torso",[-.182,.267,.005],1234304,86,492],["elbowL","armL",[-.04186,-.146,-.001],1237008,530,2748],["armR","torso",[.182,.267,.005],1253104,86,492],["elbowR","armR",[.04186,-.146,-.001],1255808,86,492],["weapon","elbowR",[.04732,.072,-.183],1258512,79,381],["head","torso",[0,.355,.012],1260856,676,3768],["cape","torso",[0,.327,.028],1281912,1022,4080]],B:[["root",null,[0,0,0],1310512,0,0],["base","root",[0,0,0],1310512,896,5160],["body","root",[0,.555,0],1338752,0,0],["legL","body",[-.104,0,-.038],1338752,18,96],["kneeL","legL",[0,-.2175,-.026],1339304,110,624],["bootL","kneeL",[0,-.1745,.026],1342752,116,660],["legR","body",[.104,0,.038],1346392,18,96],["kneeR","legR",[0,-.2175,-.026],1346944,110,624],["bootR","kneeR",[0,-.1745,.026],1350392,116,660],["torso","body",[0,0,0],1354032,457,2598],["cape","torso",[0,.43,.07],1368368,1022,4080],["head","torso",[0,.468,0],1396968,743,4074],["armL","torso",[-.25,.38,0],1419976,268,1476],["elbowL","armL",[-.045,-.23,.014],1428288,192,1104],["armR","torso",[.25,.38,0],1434336,268,1476],["elbowR","armR",[.045,-.23,.014],1442648,122,696],["weapon","elbowR",[-.02375,.037,-.241],1446480,325,1782]],Q:[["root",null,[0,0,0],1456544,0,0],["base","root",[0,0,0],1456544,896,5160],["body","root",[0,.555,0],1484784,0,0],["legL","body",[-.104,0,-.038],1484784,18,96],["kneeL","legL",[0,-.2175,-.026],1485336,110,624],["bootL","kneeL",[0,-.1745,.026],1488784,116,660],["legR","body",[.104,0,.038],1492424,18,96],["kneeR","legR",[0,-.2175,-.026],1492976,110,624],["bootR","kneeR",[0,-.1745,.026],1496424,116,660],["torso","body",[0,0,0],1500064,457,2598],["cape","torso",[0,.529,.07],1514400,1022,4080],["head","torso",[0,.567,0],1543e3,1432,7860],["armL","torso",[-.213,.479,0],1587360,268,1476],["elbowL","armL",[-.03834,-.23,.014],1595672,192,1104],["armR","torso",[.213,.479,0],1601720,268,1476],["elbowR","armR",[.03834,-.23,.014],1610032,122,696],["weapon","elbowR",[-.02024,.037,-.241],1613864,306,1632]],K:[["root",null,[0,0,0],1623248,0,0],["base","root",[0,0,0],1623248,896,5160],["body","root",[0,.555,0],1651488,0,0],["legL","body",[-.104,0,-.038],1651488,18,96],["kneeL","legL",[0,-.2175,-.026],1652040,110,624],["bootL","kneeL",[0,-.1745,.026],1655488,116,660],["legR","body",[.104,0,.038],1659128,18,96],["kneeR","legR",[0,-.2175,-.026],1659680,110,624],["bootR","kneeR",[0,-.1745,.026],1663128,116,660],["torso","body",[0,0,0],1666768,337,1902],["cape","torso",[0,.6,.07],1677312,1022,4080],["head","torso",[0,.638,0],1705912,1374,7584],["armL","torso",[-.25,.55,0],1748560,268,1476],["elbowL","armL",[-.045,-.23,.014],1756872,464,2376],["armR","torso",[.25,.55,0],1770904,268,1476],["elbowR","armR",[.045,-.23,.014],1779216,122,696],["weapon","elbowR",[-.02375,.037,-.241],1783048,205,1074]]};var te=Math.PI,G=(a,e=0,t=1)=>Math.max(e,Math.min(t,a)),Ie=(a,e,t)=>a+(e-a)*t,Zn=a=>(a=G(a),a*a*(3-2*a)),ae=(a,e,t)=>Zn((a-e)/(t-e)),Mt=(a,e,t)=>Math.sin(te*G((a-e)/(t-e))),b=a=>document.getElementById(a),Fe=a=>[a.charCodeAt(0)-100.5,4.5-Number(a[1])],Ds=(a,e)=>"abcdefgh"[Math.floor(a+4)]+(8-Math.floor(e+4)),hn=a=>Math.atan2(Math.sin(a),Math.cos(a)),Ut=(a,e)=>Math.atan2(-a,-e),Qt=(a,e,t)=>(e==="w"?0:te)+(a==="n"?(t>0?.85:-.85)*(e==="w"?1:-1):a==="p"?-.1:0),it=(a,e=a)=>{let t=document.createElement("canvas");return t.width=a,t.height=e,t},dn={};async function Us(){let a=await(await fetch("army.bin")).arrayBuffer(),e=new DataView(a);for(let[t,n]of Object.entries(Rs)){let i=[],r=[],o=[],s=[],l=[],c=[],f={};n.forEach(([d,u,h,p,m,_],x)=>{let S=r.length/3;f[d]=x;for(let w=0;w<m;w++,p+=20){for(let T=0;T<3;T++)r.push(e.getFloat32(p+4*T,!0)),o.push(e.getInt8(p+12+T)/127);s.push(e.getUint8(p+15)),l.push(e.getFloat32(p+16,!0)),c.push(x)}for(let w=0;w<_;w++)i.push(S+e.getUint16(p+2*w,!0))}),dn[t]={bones:n.map(([d,u,h])=>({name:d,parent:f[u],p:h,mat:new Me})),palette:new Float32Array(n.length*16),index:new Uint16Array(i),pos:new Float32Array(r),norm:new Float32Array(o),bone:new Float32Array(c),paint:new Float32Array(s),ao:new Float32Array(l)}}}var Xn=new Ue,Ps=new nt,Is=new z,Ls=new z,Yn=new Me;function St(a,e){let t=dn[a.c==="b"?a.k.toUpperCase():a.k],n=a.pose;for(let i=0;i<t.bones.length;i++){let{mat:r,p:o,name:s,parent:l}=t.bones[i],c=n?.[s];i?(Xn.setFromEuler(Ps.set(c?.[0]||0,c?.[1]||0,c?.[2]||0,"YXZ")),Yn.compose(Is.set(o[0]+(c?.[3]||0),o[1]+(c?.[4]||0),o[2]+(c?.[5]||0)),Xn,Ls.setScalar(c?.[6]??1)),r.multiplyMatrices(t.bones[l].mat,Yn)):(Xn.setFromEuler(Ps.set(a.roll||0,a.yaw,a.tilt||0,"YXZ")),Yn.compose(Is.set(a.x,a.y||0,a.z),Xn,Ls.setScalar(a.size??1)),r.multiplyMatrices(e,Yn)),r.toArray(t.palette,16*i)}return t}var Df=[["f9ffff","bcdfff","f9c061","006edb","3b638f","041c3c","35e9ff","efc686","fff8d8","734934","ccf7ff","53c7ff"],["231c2a","594250","f16737","fa1037","211324","06050b","ff4b09","673223","e4ba95","4c282b","fb8964","8d062f"]],ji;function er(){if(ji)return ji;let a=ji=new Uint8Array(24*128*128*4);for(let e=0;e<2;e++)for(let t=0;t<12;t++){let n=Df[e][t].match(/../g).map(o=>parseInt(o,16)),i=[.72,1,1,.17,.25,.04,.94,.36,.34,.13,1,.24][t],r=e===1&&(t===0||t===1);for(let o=0;o<128;o++)for(let s=0;s<128;s++){let l=s/63.5-1,c=o/63.5-1,f=Math.sqrt(Math.max(0,1-l*l-c*c)),d=1/Math.max(1,Math.hypot(l,c));l*=d,c*=d;let u=Math.max(0,-.61*l+.76*c+.19*f),h=Math.max(0,-.396*l+.493*c+.774*f),p=Math.max(0,.83*l+.455*c+.321*f),m=c*f*2,_=.55+.45*Math.tanh((m+.09)*10),x=(h**34*155+h**6*46+p**16*121+Math.max(0,-c)**8*38+Math.pow(1-f,3)*56+Math.max(0,-l*.89+c*.34-f*.14)**7*55)*i,S=.37+.53*u+.2*(c*.5+.5)+i*(.16*_-.065)+.1*f;!e&&(t===0||t===8||t===11)&&(S+=.163),t===6&&(S=1.48),t===3&&(S+=.115),r&&(S-=.031);let w=4*((e*12+t)*16384+o*128+s);for(let T=0;T<3;T++){let C=e?t===2?[1,.72,.34]:[1,.77,.71]:t===2?[1,.86,.53]:[.86,.97,1.12],P=n[T]*S+x*C[T]+(r?13:6)*(_-.45)+(T===2?1:T===0?-1:0)*(c+.18)*10-i*6;r&&(P+=[65,2,5][T]*Math.pow(Math.max(l*.9+.22*c+.19*f,0),4)+[13,17,34][T]*Math.pow(1-f,2)),!e&&t===0&&(P+=[-15,6,18][T]*(1-u)),a[w+T]=G(P,1,255)}a[w+3]=255}}return a}var $n=class{constructor(){this.target={yaw:0,elev:.825,zoom:1,x:0,z:0},Object.assign(this,this.target),this.view=new Me,this.update()}update(){let e=innerWidth,t=innerHeight,n=this.sy=Math.sin(this.yaw),i=this.cy=Math.cos(this.yaw),r=this.a=Math.sin(this.elev),o=this.b=Math.cos(this.elev),s=this.D=15,l=4.41,c=l*(Math.abs(i)+Math.abs(n)),f=(r*c+.38*o)/(1-(o*c-.38*r)/s),d=(r*(c-.85)+1.65*o)/(1+(o*(c-.85)-1.65*r)/s),u=0;for(let S of[-l,l])for(let w of[-l,l])u=Math.max(u,Math.abs(i*S-n*w)/(1-(n*S+i*w)*o/s));let h=e/t>1.38?.83:e/t>1.14?.87:.964,p=t-Math.min(206,t*.235),m=Math.min(e*h/(2*u),p/(f+d));if(this.S=m*this.zoom,this.f=s*this.S,this.cx=e/2,this.cy0=t*.494+(d-f)*m*.5,this.directed){let{size:S,focus:w,shiftX:T,shiftY:C,weight:P}=this.directed;this.S=Ie(this.S,S,P),this.f=this.S*s,this.cy0=Ie(this.cy0,t*.507+this.f*o*w/(s-r*w),P)+C,this.cx+=T}let _=this.x,x=this.z;this.view.set(i,0,-n,-i*_+n*x,-r*n,o,-r*i,r*(n*_+i*x),o*n,r,o*i,-o*(n*_+i*x),0,0,0,1)}tick(e){let t=!1;for(let n in this.target){let i=this.target[n]-this[n];Math.abs(i)>1e-4?(this[n]+=i*(1-Math.exp(-e*17)),t=!0):this[n]=this.target[n]}return t&&this.update(),t}project(e,t,n){let i=this.view.elements,r=i[2]*e+i[6]*t+i[10]*n+i[14],o=this.f/(this.D-r);return[this.cx+(i[0]*e+i[8]*n+i[12])*o,this.cy0-(i[1]*e+i[5]*t+i[9]*n+i[13])*o,o,r]}ground(e,t){let n=t-this.cy0,i=n*this.D/(this.a*this.f+n*this.b),r=(e-this.cx)*(this.D-i*this.b)/this.f;return[this.x+i*this.sy+r*this.cy,this.z+i*this.cy-r*this.sy]}plane(e,t,n){let i=this.view.elements,r=([o,s,l],c=0)=>{let f=c-(i[2]*o+i[6]*s+i[10]*l+i[14]*c)/this.D;return[this.S*(i[0]*o+i[4]*s+i[8]*l+i[12]*c)+this.cx*f,-this.S*(i[1]*o+i[5]*s+i[9]*l+i[13]*c)+this.cy0*f,0,f]};return"matrix3d("+[...r(t),...r(n),0,0,1,0,...r(e,1)].join(",")+")"}};var Ft=4.4,Kn=8.8;function Fs(a,e,t){let n=a.createLinearGradient(0,0,e,t);return["#68411f","#ffe2a0","#a4743d","#ffedac","#8e5929","#dca860","#684326"].forEach((i,r)=>n.addColorStop(r/6,i)),n}function Xe(a,e,t,n,i){a.save(),a.translate(e,t),a.rotate(te/4),a.fillStyle=i,a.fillRect(-n/2,-n/2,n,n),a.restore()}function Uf(){let a=it(2112,98),e=a.getContext("2d"),t=e.createLinearGradient(0,0,0,98);for(let[i,r]of[[0,"#eed48f"],[.05,"#856643"],[.08,"#3c2e24"],[.15,"#2a211a"],[.28,"#120e0c"],[.32,"#6d452d"],[.37,"#1c1718"],[.76,"#35211c"],[.8,"#967045"],[.87,"#110e0f"],[.93,"#402c21"],[1,"#100f11"]])t.addColorStop(i,r);e.fillStyle=t,e.fillRect(0,0,2112,98);let n=Fs(e,2092,0);e.fillStyle=n,e.fillRect(0,14,2112,4),e.fillRect(0,72,2112,3);for(let i=0;i<2112;i+=12)e.fillStyle="rgba(0,0,0,.21)",e.fillRect(i,37,3,33);for(let i=0;i<=8;i++){let r=96+i*240;Xe(e,r,54,25,n),Xe(e,r,54,17,"#472a1b"),Xe(e,r,54,8,n);for(let o of[-1,1])e.fillStyle=n,e.fillRect(r+o*26,53,o*52,2),Xe(e,r+o*82,54,5,n)}for(let i of[0,1])e.save(),i&&(e.translate(2112,0),e.scale(-1,1)),e.beginPath(),e.moveTo(0,0),e.lineTo(83,0),e.lineTo(36,47),e.lineTo(69,92),e.lineTo(0,92),e.fillStyle=n,e.fill(),Xe(e,18,48,22,"#492a19"),Xe(e,18,48,16,n),e.restore();return a}function Ff(a,e){let t=b("table");t.width=t.height=2816;let n=t.getContext("2d"),i=t.width,r=Fs(n,i,i*.37);n.fillStyle="#231e1b",n.fillRect(0,0,i,i);function o(l,c,f){n.lineWidth=f,n.strokeStyle=c,n.strokeRect(l,l,i-2*l,i-2*l)}o(4,r,8),o(11,"#674424",5),o(15,r,3),o(68,"#120f12",94),o(64,"#332a26",82),o(64,"#1e1d20",74),o(25,r,3),o(105,r,4),o(117,r,9),o(125,"#54391f",3),n.drawImage(a,128,128,2560,2560);let s=n.createRadialGradient(1360,955,270,1408,1408,1795);s.addColorStop(0,"#fff8dd13"),s.addColorStop(.6,"#a6702404"),s.addColorStop(1,"#0404094b"),n.fillStyle=s,n.fillRect(128,128,2560,2560);for(let l=0;l<4;l++){n.save(),n.translate(1408,1408),n.rotate(l*te/2),n.translate(-1408,-1408);for(let c=0;c<=8;c++){let f=128+320*c;if(n.fillStyle=r,c>0&&c<8){for(let d of[-1,1])n.beginPath(),n.moveTo(f+d*14,65),n.lineTo(f+d*98,65),n.lineTo(f+d*35,70),n.fill(),Xe(n,f+d*102,65,6,r);Xe(n,f,65,18,r),Xe(n,f,65,10,"#412a1c")}if(c<8&&e){n.textAlign="center",n.textBaseline="middle",n.font="bold 52px Georgia, serif";let d=["ABCDEFGH","87654321","HGFEDCBA","12345678"][l][c];n.fillStyle="#f5d397",n.save(),n.translate(f+160,69),n.rotate(te),n.fillText(d,0,0),n.restore()}}n.fillStyle="#32241d",n.fillRect(4,4,121,121),n.strokeStyle=r,n.lineWidth=6,n.strokeRect(5,5,120,120),Xe(n,65,65,83,r),Xe(n,65,65,75,"#1b1b1d"),n.translate(65,65);for(let c=0;c<8;c++)n.rotate(te/4),n.beginPath(),n.moveTo(0,10),n.quadraticCurveTo(-17,22,0,c%2?51:36),n.quadraticCurveTo(17,22,0,10),n.fillStyle=r,n.fill();Xe(n,0,0,16,r),n.restore()}}var tr=new Map;function Jn(a){let e=a.c+a.k+a.yaw.toFixed(2);if(tr.has(e))return tr.get(e);let t=it(260),n=t.getContext("2d"),i=n.createImageData(260,260),{pos:r,bone:o,palette:s}=St({...a,x:0,z:0,y:0,pose:null,size:1},new Me);for(let d=0,u=0;d<o.length;d++,u+=3){let h=o[d]*16,p=r[u],m=r[u+1],_=r[u+2],x=s[h+1]*p+s[h+5]*m+s[h+9]*_+s[h+13],S=Math.round(95+99*(s[h]*p+s[h+4]*m+s[h+8]*_+s[h+12]+x*.505)),w=Math.round(99+99*(s[h+2]*p+s[h+6]*m+s[h+10]*_+s[h+14]+x*.355)),T=x>.12?6:4;for(let C=-T;C<=T;C++)for(let P=-T;P<=T;P++)i.data[((w+C)*260+S+P)*4+3]=230}n.putImageData(i,0,0);let l=it(260),c=l.getContext("2d");c.filter="blur(4px)",c.drawImage(t,0,0),c.filter="none";let f=c.createRadialGradient(95,99,19,95,99,50);return f.addColorStop(0,"#000"),f.addColorStop(.34,"#000c"),f.addColorStop(.64,"#0005"),f.addColorStop(1,"#0000"),c.fillStyle=f,c.fillRect(0,0,260,260),tr.set(e,l),l}var Qn=class{async init(e){this.tex=new Image,this.tex.src="stone.webp",await this.tex.decode(),this.skin(e),this.sides=[];for(let t=0;t<4;t++){let n=Uf();b("floor").prepend(n),this.sides.push(n)}this.projected=[],this.shadow=b("shadow"),this.shadow.width=this.shadow.height=1260,this.mark=b("marks"),this.mark.width=this.mark.height=1600}skin(e){this.filmTexture=null,this.dirty=!0,Ff(this.tex,e)}enableCache(){this.flat=it(1),this.highlight=it(1),this.highlight.id="highlight",this.mark.after(this.highlight),this.mark.hidden=!0,this.stage=it(1792),this.flat.id="cache",this.dirty=!0,b("floor").after(this.flat,this.highlight)}flatten(e){if(!this.flat||!this.dirty)return;this.dirty=!1;let t=this.stage.width,n=this.stage.getContext("2d",{willReadFrequently:!0});for(let x of[b("table"),this.shadow])n.drawImage(x,0,0,t,t);let i=new Uint32Array(n.getImageData(0,0,t,t).data.buffer),r=G(Math.min(devicePixelRatio,1.65),1,1.65),o=this.flat.width=Math.round(innerWidth*r),s=this.flat.height=Math.round(innerHeight*r),l=this.flat.getContext("2d"),c=l.createImageData(o,s),f=new Uint32Array(c.data.buffer),d=t/8.8,u=e.cy,h=e.sy,p=[[-4.4,-4.4],[4.4,-4.4],[4.4,4.4],[-4.4,4.4]].map(([x,S])=>e.project(x,0,S)),m=Math.max(0,Math.floor(Math.min(...p.map(x=>x[1]))*r)),_=Math.min(s,Math.ceil(Math.max(...p.map(x=>x[1]))*r));for(let x=m;x<_;x++){let S=(x+.5)/r-e.cy0,w=e.a*e.f+S*e.b;if(w<=0)continue;let T=S*e.D/w,C=(e.D-T*e.b)/e.f,P=(e.x+T*h+4.4)*d-.5,I=(e.z+T*u+4.4)*d-.5,W=C*u*d,$=-C*h*d;for(let Q=0,j=x*o;Q<o;Q++,j++){let R=(Q+.5)/r-e.cx,q=P+W*R,Z=I+$*R;if(q<0||Z<0||q>=t-1||Z>=t-1)continue;let ce=q|0,k=Z|0,X=k*t+ce,H=(q-ce)*256|0,ie=(Z-k)*256|0,re=i[X],ee=i[X+1],Ce=i[X+t],he=i[X+t+1],be=(re&16711935)*(256-H)+(ee&16711935)*H>>>8&16711935,dt=(Ce&16711935)*(256-H)+(he&16711935)*H>>>8&16711935,Ct=(re&65280)*(256-H)+(ee&65280)*H>>>8&65280,ot=(Ce&65280)*(256-H)+(he&65280)*H>>>8&65280;f[j]=4278190080|be*(256-ie)+dt*ie>>>8&16711935|Ct*(256-ie)+ot*ie>>>8&65280}}l.putImageData(c,0,0),this.flat.hidden=!1,b("floor").classList.add("cached")}filmFloor(e){let t=this.stage.width;if(!this.filmTexture){let u=this.stage.getContext("2d",{willReadFrequently:!0});u.drawImage(b("table"),0,0,t,t),u.fillStyle="#0a11284a",u.fillRect(0,0,t,t),this.filmTexture=new Uint32Array(u.getImageData(0,0,t,t).data.buffer)}let n=Math.min(.9,1200/Math.max(innerWidth,innerHeight)),i=Math.round(innerWidth*n),r=Math.round(innerHeight*n),o=this.flat.getContext("2d");(!this.filmBuffer||this.filmBuffer.width!==i||this.filmBuffer.height!==r)&&(this.filmBuffer=o.createImageData(i,r),this.filmPixels=new Uint32Array(this.filmBuffer.data.buffer)),(this.flat.width!==i||this.flat.height!==r)&&(this.flat.width=i,this.flat.height=r);let s=this.filmPixels,l=this.filmTexture,c=t/Kn,f=innerWidth/i,d=innerHeight/r;s.fill(0);for(let u=0;u<r;u++){let h=(u+.5)*d-e.cy0,p=e.a*e.f+h*e.b;if(p<=0)continue;let m=h*e.D/p;if(Math.abs(m)>13)continue;let _=(e.D-m*e.b)/e.f*c,x=(f*.5-e.cx)*_,S=e.cy*_*f,w=-e.sy*_*f,T=(e.x+m*e.sy+Ft)*c+x*e.cy,C=(e.z+m*e.cy+Ft)*c-x*e.sy;for(let P=u*i,I=P+i;P<I;P++,T+=S,C+=w)T>=0&&C>=0&&T<t&&C<t&&(s[P]=l[(C|0)*t+(T|0)])}o.putImageData(this.filmBuffer,0,0),this.flat.hidden=!1}move(e,t){if(this.dirty=!0,this.flat&&e.directed){this.cam=e,this.filmFloor(e);return}this.flat&&t&&(this.flat.hidden=!0,b("floor").classList.remove("cached"));for(let n of[b("table"),this.shadow,this.mark]){let i=Kn/n.width;n.style.transform=e.plane([-Ft,0,-Ft],[i,0,0],[0,0,i])}this.cam=e,this.flat&&this.state&&this.marks(this.state);for(let n=0;n<4;n++){let i=Math.cos(n*te/2),r=Math.sin(n*te/2),o=this.sides[n],s=e.D*e.b*(e.cy*i+e.sy*r)+e.x*r+e.z*i>Ft;o.style.visibility=s?"visible":"hidden",s&&(o.style.transform=e.plane([Ft*(r-i),0,Ft*(r+i)],[i/240,0,-r/240],[0,-1/240,0]))}b("sky").style.transform="translate3d("+(-Math.sin(e.yaw)*2.8-e.x*.7)+"%, "+((e.elev-.78)*-4-e.z*.8)+"%,0) scale("+(1.123+.021*(e.zoom-1))+")"}dynamicShadows(e){e.forEach((t,n)=>{if(!t)return;let i=this.projected[n];i||(i=this.projected[n]=it(260),b("floor").append(i));let r=t.c+t.k+t.home;if(i.dataset.key!==r){let o=i.getContext("2d");o.clearRect(0,0,260,260),o.drawImage(Jn({...t,yaw:t.home}),0,0),i.dataset.key=r}i.hidden=!1,i.style.opacity=G(.62*(t.size??1)/(1+Math.abs(t.y||0))),i.style.transform=this.cam.plane([t.x-.96,0,t.z-1],[1/99,0,0],[0,0,1/99])})}shadows(e){this.projected.forEach(i=>i.hidden=!0),this.dirty=!0;let t=this.shadow.getContext("2d");t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,1260,1260);let n=1260/Kn;t.setTransform(n,0,0,n,630,630);for(let i of e){let r=Jn({...i,yaw:i.home||0});t.globalAlpha=G(.52*(i.size??1)/(1+Math.abs(i.y||0))),t.drawImage(r,i.x-.96,i.z-1,2.626,2.626);let o=t.createRadialGradient(i.x,i.z,0,i.x,i.z,.49);o.addColorStop(0,"#120a07fa"),o.addColorStop(.56,"#120a07f5"),o.addColorStop(.76,"#140e0b66"),o.addColorStop(1,"#120a0700"),t.fillStyle=o,t.fillRect(i.x-.5,i.z-.5,1,1)}}marks({from:e,moves:t,last:n,check:i,hover:r,hints:o}){this.state={from:e,moves:t,last:n,check:i,hover:r,hints:o};let s=(this.flat?this.highlight:this.mark).getContext("2d"),l=1600/Kn;if(this.flat&&this.cam){(this.highlight.width!==innerWidth||this.highlight.height!==innerHeight)&&(this.highlight.width=innerWidth,this.highlight.height=innerHeight),s.clearRect(0,0,innerWidth,innerHeight);let f=(u,h,p,m=!1)=>{s.beginPath();for(let _=0;_<(m?32:4);_++){let[x,S]=this.cam.project(u+p*(m?Math.cos(_*te/16):[-1,1,1,-1][_]),0,h+p*(m?Math.sin(_*te/16):[-1,-1,1,1][_]));_?s.lineTo(x,S):s.moveTo(x,S)}s.closePath()},d=(u,h,p)=>{if(!u)return;let[m,_]=Fe(u);f(m,_,.487),s.fillStyle=h,s.fill(),p&&(s.strokeStyle=p,s.lineWidth=.026*this.cam.S,s.stroke())};if(n&&(d(n.from,"#ffcc5c42"),d(n.to,"#ffcc5c59","#ffe292a1")),i&&d(i,"#ea222990","#ff8d70"),d(r,"#fff2d01d","#fff0b5a1"),d(e,"#efb32e7c","#ffdf7b"),e&&o)for(let u of t){u.captured&&d(u.to,"#c84a184f","#ff8032");let[h,p]=Fe(u.to);f(h,p,u.captured?.42:.124,!0),s.fillStyle=u.captured?"#fa44161a":"#112b34bd",s.fill(),s.strokeStyle=u.captured?"#ffb77b":"#fce3a0",s.lineWidth=(u.captured?.038:.017)*this.cam.S,s.stroke()}return}s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,1600,1600),s.setTransform(l,0,0,l,800,800);function c(f,d,u){if(!f)return;let[h,p]=Fe(f);s.fillStyle=d,s.fillRect(h-.495,p-.495,.99,.99),u&&(s.strokeStyle=u,s.lineWidth=.035,s.strokeRect(h-.467,p-.467,.934,.934))}if(n&&(c(n.from,"#ffd46242"),c(n.to,"#ffce5459","#ffe292a0")),i&&c(i,"#e32428b0","#ff8d70"),r&&c(r,"#fff7cf27","#ffe7aca1"),!!e&&(c(e,"#efb32e8c","#ffdf7b"),!!o))for(let f of t){let[d,u]=Fe(f.to);f.captured&&c(f.to,"#c84a184f","#ff8032"),s.beginPath(),s.arc(d,u,f.captured?.42:.124,0,te*2),s.fillStyle=f.captured?"#ff44161a":"#112b34bd",s.fill(),s.strokeStyle=f.captured?"#ffb77b":"#fce3a0",s.lineWidth=f.captured?.04:.018,s.stroke()}}};var Nf=`#version 300 es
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
void main(){ frag=vec4(shade,1.); }`,nr=class{constructor(e){this.gl=e;let t=this.program=e.createProgram();for(let[n,i]of[[e.VERTEX_SHADER,Nf],[e.FRAGMENT_SHADER,Of]]){let r=e.createShader(n);if(e.shaderSource(r,i),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r));e.attachShader(t,r)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t));e.useProgram(t);for(let n of["tint","camera","joints"])this[n]=e.getUniformLocation(t,n);e.bindTexture(e.TEXTURE_2D,e.createTexture()),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,128,3072,0,e.RGBA,e.UNSIGNED_BYTE,er()),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let n of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,n,e.CLAMP_TO_EDGE);e.enable(e.DEPTH_TEST);for(let n of Object.values(dn)){let i=n.vao=e.createVertexArray();e.bindVertexArray(i);let r=(o,s)=>{let l=e.createBuffer();e.bindBuffer(o,l),e.bufferData(o,s,e.STATIC_DRAW)};["pos","norm","bone","paint","ao"].forEach((o,s)=>{r(e.ARRAY_BUFFER,n[o]),e.enableVertexAttribArray(s),e.vertexAttribPointer(s,s<=1?3:1,e.FLOAT,!1,0,0)}),r(e.ELEMENT_ARRAY_BUFFER,n.index)}}resize(e){let t=this.gl;t.canvas.width=Math.round(innerWidth*e),t.canvas.height=Math.round(innerHeight*e),t.viewport(0,0,t.canvas.width,t.canvas.height)}draw(e,t){let n=this.gl;n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.uniform4f(this.camera,e.f*2/innerWidth,e.f*2/innerHeight,e.cx*2/innerWidth-1,1-e.cy0*2/innerHeight);for(let i of t){if(i.size<.008)continue;let r=St(i,e.view);n.bindVertexArray(r.vao),n.uniformMatrix4fv(this.joints,!1,r.palette),n.uniform3f(this.tint,i.c==="b"?12:0,i.flash||0,0),n.drawElements(n.TRIANGLES,r.index.length,n.UNSIGNED_SHORT,0)}}};function Bf(a){let{index:e,pos:t,bone:n}=a,i=Int32Array.from(n,(c,f)=>f),r=c=>{for(;c!==i[c];)c=i[c]=i[i[c]];return c};for(let c=0;c<e.length;c+=3){let f=r(e[c]);i[r(e[c+1])]=f,i[r(e[c+2])]=f}let o=new Map;for(let c=0;c<e.length;c+=3){let f=e[c],d=e[c+1],u=e[c+2],h=r(f);o.has(h)||o.set(h,{edges:new Set,faces:[],v:0});let p=o.get(h);p.faces.push(f,d,u);for(let[S,w]of[[f,d],[d,u],[u,f]])p.edges.delete(w*65536+S)||p.edges.add(S*65536+w);let m=3*f,_=3*d,x=3*u;p.v+=t[m]*(t[_+1]*t[x+2]-t[_+2]*t[x+1])+t[m+1]*(t[_+2]*t[x]-t[_]*t[x+2])+t[m+2]*(t[_]*t[x+1]-t[_+1]*t[x])}let s=[],l=[];for(let{edges:c,faces:f,v:d}of o.values())if(c.size||Math.abs(d)<1e-11)l.push(...f);else if(d>0)s.push(...f);else for(let u=0;u<f.length;u+=3)s.push(f[u],f[u+2],f[u+1]);a.frontEnd=s.length,a.faces=Uint16Array.from(s.concat(l))}var ft=new Float32Array(6*9e3),pn=new Float32Array(0);function kf(a,e,t,n,i){let r=ft;pn.length<t*n&&(pn=new Float32Array(t*n)),pn.fill(-100,0,t*n);for(let o=0;o<a.length;o+=3){let s=a[o]*6,l=a[o+1]*6,c=a[o+2]*6,f=r[s],d=r[s+1],u=r[l],h=r[l+1],p=r[c],m=r[c+1],_=u-f,x=h-d,S=p-f,w=m-d,T=_*w-x*S;if(o<i&&T>=0||Math.abs(T)<1e-4)continue;let C=Math.max(0,Math.ceil(Math.min(f,u,p))),P=Math.min(t-1,Math.floor(Math.max(f,u,p)));if(C>P)continue;let I=Math.max(0,Math.ceil(Math.min(d,h,m))),W=Math.min(n-1,Math.floor(Math.max(d,h,m)));if(I>W)continue;let $=1/T,Q=w*$,j=-S*$,R=-x*$,q=_*$,Z=r[s+2],ce=r[l+2]-Z,k=r[c+2]-Z;for(let X=I;X<=W;X++){let H=(C-f)*Q+(X-d)*j,ie=(C-f)*R+(X-d)*q;for(let re=C,ee=X*t+re;re<=P;re++,ee++,H+=Q,ie+=R){if(H<-1e-5||ie<-1e-5||H+ie>1.00001)continue;let Ce=Z+H*ce+ie*k;if(Ce<pn[ee])continue;pn[ee]=Ce;let he=1-H-ie;e[ee]=4278190080|he*r[s+3]+H*r[l+3]+ie*r[c+3]|he*r[s+4]+H*r[l+4]+ie*r[c+4]<<8|he*r[s+5]+H*r[l+5]+ie*r[c+5]<<16}}}}function Ns(a,e,t,n,i){let{pos:r,norm:o,paint:s,ao:l,bone:c,faces:f,frontEnd:d,palette:u}=St(a,e.view),h=er(),p=a.c==="w"?0:12,m=a.flash||0,_=1e4,x=-_,S=_,w=-_,T=u[12],C=u[13],P=u[14],I=1/(15-P),W=1/(a.size||1);for(let q=0,Z=0,ce=0;q<c.length;q++,Z+=3,ce+=6){let k=16*c[q],X=r[Z],H=r[Z+1],ie=r[Z+2],re=u[k]*X+u[k+4]*H+u[k+8]*ie+u[k+12]-T,ee=u[k+1]*X+u[k+5]*H+u[k+9]*ie+u[k+13]-C,Ce=u[k+2]*X+u[k+6]*H+u[k+10]*ie+u[k+14]-P;if(!n){let ot=1/(1-Ce*I);re=(re+T*Ce*I)*ot,ee=(ee+C*Ce*I)*ot}re*=t,ee*=-t,ft[ce]=re,ft[ce+1]=ee,ft[ce+2]=Ce,re<_&&(_=re),re>x&&(x=re),ee<S&&(S=ee),ee>w&&(w=ee),X=o[Z],H=o[Z+1],ie=o[Z+2];let he=(u[k]*X+u[k+4]*H+u[k+8]*ie)*W,be=(u[k+1]*X+u[k+5]*H+u[k+9]*ie)*W,dt=4*((p+s[q])*16384+G(64+63.5*be|0,0,127)*128+G(64+63.5*he|0,0,127)),Ct=(s[q]===6?1:l[q])*(1-m);ft[ce+3]=h[dt]*Ct+m*255,ft[ce+4]=h[dt+1]*Ct+m*196,ft[ce+5]=h[dt+2]*Ct+m*92}_=Math.floor(_)-1,S=Math.floor(S)-1;let $=Math.ceil(x-_)+2,Q=Math.ceil(w-S)+2;for(let q=0;q<c.length*6;q+=6)ft[q]-=_,ft[q+1]-=S;i||(i={img:it($,Q)});let j=i.img;(j.width<$||j.width>$+196)&&(j.width=$+48),(j.height<Q||j.height>Q+196)&&(j.height=Q+48);let R=j.getContext("2d");return(!i.data||i.data.width!==j.width||i.data.height!==j.height)&&(i.data=R.createImageData(j.width,j.height),i.pixels=new Uint32Array(i.data.data.buffer)),i.pixels.fill(0),kf(f,i.pixels,j.width,Q,d),R.putImageData(i.data,0,0,0,0,$,Q),i.w=$,i.h=Q,i.l=_,i.t=S,i.unit=t,i}var ir=class{constructor(e){Object.values(dn).forEach(Bf),this.el=e,this.ctx=e.getContext("2d"),this.cache=new Map,this.live=new Map}resize(e){this.r=Math.min(e,2),this.el.width=Math.round(innerWidth*this.r),this.el.height=Math.round(innerHeight*this.r),this.ctx.scale(this.r,this.r),this.cache.clear(),this.prev=null}draw(e,t,n){let i=this.ctx,r=n?[Math.round(e.yaw*42),Math.round(e.elev*43),"fast"].join():[e.yaw,e.elev,e.zoom,e.x,e.z].join(),o=n||r!==this.key||!this.prev;r!==this.key&&(this.cache.clear(),this.key=r);let s=null;if(!o){for(let f of t)if(f.pose){let[d,u,h]=e.project(f.x,f.y||0,f.z),[p,m]=e.project(f.x,0,f.z),_=Math.floor(d-1.4*h),x=Math.floor(u-2.14*h),S=Math.ceil(d+1.7*h),w=Math.ceil(Math.max(u,m)+h*1.21);s?s=[Math.min(_,s[0]),Math.min(x,s[1]),Math.max(S,s[2]),Math.max(w,s[3])]:s=[_,x,S,w]}}let l=s&&this.prev?.length?[Math.min(s[0],this.prev[0]),Math.min(s[1],this.prev[1]),Math.max(s[2],this.prev[2]),Math.max(s[3],this.prev[3])]:s;this.prev=s||[],l?(i.save(),i.beginPath(),i.rect(l[0],l[1],l[2]-l[0],l[3]-l[1]),i.clip(),i.clearRect(l[0],l[1],l[2]-l[0],l[3]-l[1])):i.clearRect(0,0,innerWidth,innerHeight);for(let f of t)if(f.pose||e.directed){let[d,u,h]=e.project(f.x,0,f.z);i.save(),i.translate(d,u),i.transform(h*e.cy,h*e.sy*e.a,-h*e.sy,h*e.cy*e.a,0,0),i.globalAlpha=.59*(f.size??1)/(1+Math.abs(f.y||0)),i.drawImage(Jn({...f,yaw:f.home}),-.96,-1,2.626,2.626),i.restore()}let c=t.map(f=>[f,...e.project(f.x,f.y||0,f.z)]).sort((f,d)=>f[4]-d[4]);for(let[f,d,u,h]of c){if(l&&(d+h*1.75<l[0]||u+h<l[1]||d-h*1.75>l[2]||u-h*2.2>l[3])||f.size<.008||d<-1.8*h||d>innerWidth+1.8*h||u<-h||u>innerHeight+2.3*h)continue;let p=n?f.k+f.c+f.yaw:f.k+f.c+[f.x,f.z,f.yaw].join(),m=e.directed,_=m?m.still||this.r>=2?620:this.r===1?249:365:n?148:515,x=m?m.still?1.8:this.r>=2?1.55:1.1:n?1.78:f.pose?Math.max(this.r,1.85):Math.max(this.r,2.6),S=Math.min(_,Math.ceil((n?e.S:h)*x)),w;!f.pose&&!m?(this.cache.has(p)||this.cache.set(p,Ns(f,e,S,n)),w=this.cache.get(p)):(w=Ns(f,e,S,!1,this.live.get(f.id)),this.live.set(f.id,w));let T=h/w.unit;i.drawImage(w.img,0,0,w.w,w.h,d+w.l*T,u+w.t*T,w.w*T,w.h*T)}l&&i.restore(),this.live.size>10&&this.live.clear(),this.cache.size>85&&this.cache.clear()}};function Os(){let a=b("men"),e=a.getContext("webgl2",{antialias:!0,powerPreference:"high-performance",alpha:!0,depth:!0});if(e)try{let t=new nr(e);return a.addEventListener("webglcontextlost",n=>{n.preventDefault(),location.reload()},{once:!0}),t}catch(t){console.warn(t);let n=a.cloneNode();a.replaceWith(n),a=n}return new ir(a)}var rr=[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"}],["circle",{cx:"12",cy:"13",r:"3"}]];var sr=[["path",{d:"M20 6 9 17l-5-5"}]];var ar=[["path",{d:"m18 15-6-6-6 6"}]];var jn=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]];var or=[["path",{d:"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"}],["path",{d:"m6.2 5.3 3.1 3.9"}],["path",{d:"m12.4 3.4 3.1 4"}],["path",{d:"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"}]];var lr=[["circle",{cx:"12",cy:"12",r:"10"}],["polyline",{points:"12 6 12 12 16.5 12"}]];var cr=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var fr=[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]];var ur=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var hr=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];var dr=[["path",{d:"M5 12h14"}]];var pr=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]];var mr=[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z"}],["path",{d:"M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19"}]];var gr=[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"}]];var xr=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];var _r=[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]];var vr=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]];var yr=[["polygon",{points:"6 3 20 12 6 21 6 3"}]];var Mr=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var ei=[["path",{d:"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2"}],["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4"}]];var Sr=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var br=[["path",{d:"M15 12h-5"}],["path",{d:"M15 8h-5"}],["path",{d:"M19 17V5a2 2 0 0 0-2-2H4"}],["path",{d:"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"}]];var wr=[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Tr=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];var Ar=[["polyline",{points:"14.5 17.5 3 6 3 3 6 3 17.5 14.5"}],["line",{x1:"13",x2:"19",y1:"19",y2:"13"}],["line",{x1:"16",x2:"20",y1:"16",y2:"20"}],["line",{x1:"19",x2:"21",y1:"21",y2:"19"}],["polyline",{points:"14.5 6.5 18 3 21 3 21 6 17.5 9.5"}],["line",{x1:"5",x2:"9",y1:"14",y2:"18"}],["line",{x1:"7",x2:"4",y1:"17",y2:"20"}],["line",{x1:"3",x2:"5",y1:"19",y2:"21"}]];var Er=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];var Cr=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];var Rr=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];var Pr=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];var Ir=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var Lr=[["path",{d:"M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"}],["path",{d:"m14.5 10 1.5 8"}],["path",{d:"M7 10h10"}],["path",{d:"m8 18 1.5-8"}],["circle",{cx:"12",cy:"6",r:"4"}]];var Bs=[["path",{d:"M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"}],["path",{d:"m12.474 5.943 1.567 5.34a1 1 0 0 0 1.75.328l2.616-3.402"}],["path",{d:"m20 9-3 9"}],["path",{d:"m5.594 8.209 2.615 3.403a1 1 0 0 0 1.75-.329l1.567-5.34"}],["path",{d:"M7 18 4 9"}],["circle",{cx:"12",cy:"4",r:"2"}],["circle",{cx:"20",cy:"7",r:"2"}],["circle",{cx:"4",cy:"7",r:"2"}]];var ks=[["path",{d:"M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"}],["path",{d:"m6.7 18-1-1C4.35 15.682 3 14.09 3 12a5 5 0 0 1 4.95-5c1.584 0 2.7.455 4.05 1.818C13.35 7.455 14.466 7 16.05 7A5 5 0 0 1 21 12c0 2.082-1.359 3.673-2.7 5l-1 1"}],["path",{d:"M10 4h4"}],["path",{d:"M12 2v6.818"}]];var zs=[["path",{d:"M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"}],["path",{d:"M16.5 18c1-2 2.5-5 2.5-9a7 7 0 0 0-7-7H6.635a1 1 0 0 0-.768 1.64L7 5l-2.32 5.802a2 2 0 0 0 .95 2.526l2.87 1.456"}],["path",{d:"m15 5 1.425-1.425"}],["path",{d:"m17 8 1.53-1.53"}],["path",{d:"M9.713 12.185 7 18"}]];var Vs=[["path",{d:"M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"}],["path",{d:"M15 18c1.5-.615 3-2.461 3-4.923C18 8.769 14.5 4.462 12 2 9.5 4.462 6 8.77 6 13.077 6 15.539 7.5 17.385 9 18"}],["path",{d:"m16 7-2.5 2.5"}],["path",{d:"M9 2h6"}]];var Hs=[["path",{d:"M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"}],["path",{d:"M10 2v2"}],["path",{d:"M14 2v2"}],["path",{d:"m17 18-1-9"}],["path",{d:"M6 2v5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2"}],["path",{d:"M6 4h12"}],["path",{d:"m7 18 1-9"}]];var zf={Settings:wr,Maximize:ur,Minimize:hr,Plus:Mr,Minus:dr,Rotate3D:ei,Scan:Sr,MountainSnow:mr,ChevronUp:ar,Undo2:Er,Swords:Ar,ScrollText:br,CircleHelp:jn,X:Ir,Volume2:Rr,VolumeX:Pr,Clock3:lr,MousePointer2:gr,Mouse:xr,Hand:fr,Users:Cr,Monitor:pr,Move:_r,Check:sr,Shuffle:Tr,Camera:rr,Eye:cr,Play:yr,Pause:vr,Clapperboard:or,ChessPawn:Lr,q:Bs,k:ks,n:zs,b:Vs,r:Hs,p:Lr};function de(a){return'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+zf[a].map(([t,n])=>"<"+t+" "+Object.entries(n).map(([i,r])=>i+'="'+r+'"').join(" ")+"/>").join("")+"</svg>"}document.querySelectorAll("[data-icon]").forEach(a=>a.outerHTML=de(a.dataset.icon));var mn={w:b("white"),b:b("black")},Dr=["D\u1EC5","V\u1EEBa","Kh\xF3"],ut=["Th\xE0nh B\xECnh Minh","\u0110\u1EC9nh B\u0103ng Nguy\u1EC7t","C\u1ED1c L\xE1 \u0110\u1ECF"],Nt={p:"T\u1ED1t",r:"Xe",n:"M\xE3",b:"T\u01B0\u1EE3ng",q:"H\u1EADu",k:"Vua"};function Ur(a){for(let e of["w","b"]){let t=mn[e].querySelector(".clock"),n=Math.floor(a[e]/1e3);t.dataset.sec!=n&&(t.dataset.sec=n,t.innerHTML=de("Clock3")+[Math.floor(n/60),n%60].map(i=>String(i).padStart(2,0)).join(":"))}}function Ws(a,e,t,n){let{mode:i,human:r,level:o}=e,s=i==="bot",l=a.isGameOver(),c=a.turn();for(let f of["w","b"]){let d=f!==r,u=mn[f];u.className="player "+(d?"top":"bottom")+(c===f&&!l?" active":""),u.querySelector(".name").innerHTML=s?d?"M\xE1y <small>"+Dr[o]+"</small>":"B\u1EA1n":f==="w"?"Tr\u1EAFng":"\u0110en",u.querySelector(".kills").innerHTML=t.filter(h=>h.color===f&&h.captured).map(h=>de(h.captured)).join("")}b("turn").className=(c==="b"?"dark":"")+(a.inCheck()?" check":""),b("status").textContent=l?a.isCheckmate()?"Chi\u1EBFu h\u1EBFt":"H\xF2a c\u1EDD":a.inCheck()?"Chi\u1EBFu vua":s?r===c?"L\u01B0\u1EE3t c\u1EE7a b\u1EA1n":"M\xE1y \u0111ang ngh\u0129\u2026":c==="w"?"L\u01B0\u1EE3t Tr\u1EAFng":"L\u01B0\u1EE3t \u0110en",b("undo").disabled=n||!t.length||s&&r==="b"&&t.length===1}var Gs;function Fr(a){clearTimeout(Gs),b("tip").textContent=a,b("tip").style.opacity=1,Gs=setTimeout(()=>b("tip").style.opacity=0,2e3)}function ht(a,e){b("sheet").innerHTML="<h2>"+a+"</h2>"+e,b("modal").open||b("modal").showModal(),b("modal").scrollTop=0}var Je=()=>b("modal").close();b("close").onclick=Je;b("modal").addEventListener("click",a=>{if(a.target!==b("modal"))return;let e=b("modal").getBoundingClientRect();(a.clientX<e.left||a.clientX>e.right||a.clientY<e.top||a.clientY>e.bottom)&&Je()});function bt(a,e,t){return'<div class="row" id="'+a+'">'+t.map((n,i)=>'<button data-value="'+i+'" class="'+(e===i?"selected":"")+'">'+n+"</button>").join("")+"</div>"}function wt(a,e){b(a).querySelectorAll("button").forEach(t=>t.onclick=()=>{b(a).querySelectorAll("button").forEach(n=>n.classList.toggle("selected",n===t)),e(Number(t.dataset.value))})}var Xs=new Me,Ne=Math.sin,Vf=Math.cos,Se=(a,e,t,n)=>ae(a,e,t)*(1-ae(a,t,n)),ti=(a,e,t)=>a+hn(e-a)*t;function Hf(a,e,t,n){let i=a.pose,r=e*te/(a.k==="p"?.32:.41),o=Ne(r),s=Vf(r),l=t;i.body=[0,o*.113*l,s*.05*l,s*.018*l,-(.015+.016*o*o)*l-.025*n,0],i.torso=[-.105*l+.084*n,-o*.21*l,0],i.head=[.078*l-s*.04*l,o*.1*l],i.cape=[-.29*l+Ne(r-.9)*.069*l,.094*s*l,.05*o*l];for(let[c,f]of[["L",-1],["R",1]]){let d=a.k==="p"?.32:.41,u=a.k==="p"?.461:.555,h=(u+.12)*.5,p=u-h,m=h-.163,_=Math.hypot(p,.026),x=Math.hypot(m,.026),S=(e/d+(f>0?1:0))%2,w=S>1?Math.sin(te*(S-1))**2:0,T=o*f,P=-((S<1?S-.5:.5+(S-1)-2*Zn(S-1))*d)*l,I=p+m+i.body[4]-w*.096*l,W=G(Math.hypot(I,P),.02,_+x-1e-5),$=Math.atan2(P,I)+Math.acos(G((W*W+_*_-x*x)/(2*W*_),-1,1)),Q=Math.acos(G((W*W-_*_-x*x)/(2*_*x),-1,1)),j=$-Math.atan2(.026,p),R=-Q+Math.atan2(.026,p)+Math.atan2(.026,m);i["leg"+c]=[j,-o*.08*l,f*.025*l],i["knee"+c]=[R],i["boot"+c]=[-j-R-.36*w*l],i["arm"+c]=[-T*.29*l+l*.068,0,f*.081*l],i["elbow"+c]=[.14*l+.065*s*l]}i.weapon=[-.19*l+.095*l*Ne(r-.8),0,-.11*l]}function Gf(a,e,t,n){let i=a.pose,r=e*te*4,o=Mt(e,0,1),s=Se(e,0,.26,.55);i.horse=[s*.31-.245*Se(e,.41,.72,1)+.095*n,0,.062*Ne(te*e)*t,0,-.077*n+.016*Ne(r)*t],i.neck=[-.226*s+.18*o-.133*n],i.torso=[-.24*o-.16*s+.113*n,0,-.046*t],i.cape=[-.61*o-.1*t,.072*Ne(r)*o],i.tail=[-.89*o+.152*Ne(r-.6)*t,.17*Ne(r)*t],i.weapon=[-.725*o+.093*n,0,-.091*t],i.armR=[.199*o];for(let l of["F","B"])for(let c of["L","R"]){let f=l==="F",d=(c==="R"?.55:0)+(f?0:te),u=Ne(r+d)*.3*t;i["leg"+l+c]=[(f?.91:-.71)*o+u+.41*n],i["knee"+l+c]=[(f?-1.14:.837)*o-.32*u-.84*n]}}function qs(a,e,t){for(let n of["-1","1"])for(let i of["-1","1"])a.pose["wheel"+n+i]=[-e/.126];a.pose.tower=[.013*Ne(18*e)*t,0,0,0,.007*Math.abs(Ne(17*e))*t]}function Wf(a){let e=[[0,0,.78],[.23,.244,1.1],[.365,.424,.98],[.466,.496,.19],[.566,.516,.29],[.73,.718,1.32],[1,1,.69]];a=G(a);for(let t=1;t<e.length;t++){let[n,i,r]=e[t-1],[o,s,l]=e[t];if(a<=o){let c=(a-n)/(o-n);return Ie(i,s,Zn(c))+(o-n)*c*(1-c)*(r*(1-c)-l*c)}}return 1}function qf(a,e){let t=a.pose,n=Se(e,.032,.32,.495),i=Se(e,.312,.521,.95),r=Se(e,.401,.59,.953),o=Se(e,.632,.83,1);if(a.k==="r"){let s=Se(e,.313,.389,.74);t.cannon=[.2*n-.45*i,0,0,0,.018*n,.163*s],t.tower=[.13*s,0,0,0,-.026*s,.047*s]}else if(a.k==="n"){t.horse=[.315*n-.103*r,0,0,0,.041*n],t.neck=[-.206*n+.22*i],t.torso=[.137*n-.399*i,.293*i,.069*i],t.armR=[-.593*n+.533*i,.175*r,.17*n],t.elbowR=[.19*n-.46*i,.23*i],t.weapon=[-.4*n-1.42*i,.18*i,.21*n],t.cape=[-.441*r];for(let s of["L","R"])t["legF"+s]=[.93*n+.15*i],t["kneeF"+s]=[-1.1*n-.23*r]}else if(a.k==="b"||a.k==="q")t.torso=[.104*n-.146*i,-.234*n+.33*i,0],t.armL=[.63*n+.93*i,-.23*i,-.492*n],t.armR=[.42*n+.26*i,.24*i,.42*n],t.elbowR=[.23*n-.32*i],t.weapon=[-.21*n-.88*i,.178*i,-.18*n],t.head=[-.089*n,.12*n-.11*i],t.cape=[-.34*i,.15*n];else{let s=a.k==="k"?1.17:1;t.body=[-.073*i,-.245*n+.261*i,0,0,-.042*i-.011*n,-.083*i],t.torso=[.105*n-.195*r,-.512*n+.442*i,.083*n-.175*i],t.head=[-.07*n+.159*i,.46*n-.372*i],t.armR=[1.06*n+.931*i,.49*r,.937*n+.14*i],t.elbowR=[.5*n-.649*i,.31*r,.2*n],t.weapon=[-.62*n-1.875*i-.36*r+.225*o,-.475*n+.12*r,-.382*n+.32*i*s],t.armL=[.469*n-.172*i,.29*n,-.343*i],t.elbowL=[.147*n],t.legL=[.43*i],t.kneeL=[-.646*i],t.legR=[-.21*i],t.kneeR=[-.31*i],t.cape=[-.314*r,.068*i,.092*i]}}function Xf(a,e,t){let n=ae(t,.336,.482)*(1-ae(t,.545,.711));if(n===0||!"pkn".includes(a.k))return;let i=St(a,Xs),r=i.bones.find(h=>h.name==="weapon"),o=i.bones[r.parent].mat.clone().invert(),s=e.clone(),l=(.505-t)*(a.k==="n"?1.1:3.6);s.x+=Math.cos(a.yaw)*l,s.z-=Math.sin(a.yaw)*l,s.y+=(.505-t)*(a.k==="n"?1.2:3.12);let c=s.applyMatrix4(o).sub(new z(...r.p)).normalize(),f=new Ue().setFromEuler(new nt(...a.pose.weapon,"YXZ")),d=new Ue().setFromUnitVectors(new z(0,1,0).applyQuaternion(f),c);f.slerp(d.multiply(f),n);let u=new nt().setFromQuaternion(f,"YXZ");a.pose.weapon=[u.x,u.y,u.z]}function Nr(a,e){let t=St(a,Xs),n=t.bones.find(i=>i.name==="weapon"||i.name==="cannon");return new z(0,a.k==="r"?.044:e,a.k==="r"?-.264:0).applyMatrix4(n.mat)}var gn=class{constructor(e,t,n,i){this.m=e,this.p=t.find(r=>r.id===e.from),this.victim=t.find(r=>r.id===(e.flags.includes("e")?e.to[0]+e.from[1]:e.to)),this.x0=this.p.x,this.z0=this.p.z,[this.x1,this.z1]=Fe(e.to),this.len=Math.hypot(this.x1-this.x0,this.z1-this.z0),this.dir=Ut(this.x1-this.x0,this.z1-this.z0),this.castle=/[kq]/.test(e.flags),this.castle&&(this.rook=t.find(r=>r.id===(e.to[0]==="g"?"h":"a")+e.from[1])),this.fx=i,this.elapsed=0,this.lastStep=-1,this.travel=(e.piece==="n"?1.05:e.piece==="r"?.71+.156*this.len:.47+.297*Math.sqrt(this.len)+.081*this.len)+(this.castle?.27:0),this.windup=this.travel*.76,this.fight={p:1.88,n:2.03,k:2.06,r:1.96,q:2.09,b:1.98}[e.piece],this.duration=(this.victim?this.windup+this.fight+.46:this.travel)+(e.promotion?.36:0),this.contact=this.windup+this.fight*.515,this.combat=0,this.speed=n}step(e){var j;this.elapsed+=e*this.speed;let{p:t,victim:n,m:i,len:r,dir:o,fx:s}=this,l=this.elapsed,c=this.duration-(i.promotion?.36:0),f=t.k==="n",d=t.k==="r",u=G(l/c),h=G(l/(n?this.travel*.83:c)),p=ae(h,.083,.91),m=ae(h,.07,.27)*(1-ae(h,.73,.93)),_=Se(h,.81,.905,1),x=this.combat=n?Wf((l-this.windup)/this.fight):0,S=f?.987:d?Math.min(1.91,r*.867):t.k==="p"?.862:"bq".includes(t.k)?Math.min(1.47,r*.91):1.01,w=n?Math.max(.06,1-S/r):1,T=n?ae(l,this.windup+this.fight*.883,c-.052):0,C=Ie(w*p,1,T);if(n&&!d){let R=Se(x,.027,.312,.453),q=Se(x,.322,.504,.799);C+=(-Math.min(w*r,.061)*R+("bq".includes(t.k)?.027:.076)*q)/r}let P=C*r,I=Qt(t.k,t.c,this.x1);t.pose={},t.y=0,t.x=Ie(this.x0,this.x1,C),t.z=Ie(this.z0,this.z1,C);let W=i.flags.includes("e")?Ut(n.x-t.x,n.z-t.z):o;t.yaw=ti(t.home,o,ae(h,0,.257)),t.yaw=ti(t.yaw,W,ae(x,.02,.32)*(1-ae(x,.68,.88))),t.yaw=ti(t.yaw,I,ae(u,n?.84:.719,1)),f?(t.y=4*p*(1-p)*(n?1.29:1.19),Gf(t,p,m,_),h>.843&&!this.landed&&(s.sound("hoof"),this.landed=!0)):d?qs(t,P,m):Hf(t,P,Math.max(m,Mt(T,0,1)),_);let $=Math.floor(P/(f?.7:d?.346:t.k==="p"?.32:.41));$>this.lastStep&&h>.1&&(!f||p<.205||p>.816)&&(this.lastStep=$,s.sound(f?"hoof":d?"wheel":"step"));let Q=ae(u,0,.137)*(1-ae(u,.85,1));if(t.pose.base=[0,0,0,0,.119*Q-(f?t.y:0),0,Math.max(1e-4,1-Q)],t.y-=.119*Q,this.rook){let R=this.rook,q=ae(u,.17,.951),Z=this.x1>0?1:-1;R.x=Ie(3.5*Z,this.x1-Z,q),R.z=this.z1+Math.sign(this.z1)*.866*Mt(q,0,1),R.y=.18*Mt(q,0,1),R.yaw=R.home+hn(Ut(-Z,0)-R.home)*Mt(u,.11,1),R.pose={},qs(R,q*Math.abs(3.5*Z-this.x1+Z),Mt(u,0,1))}if(n&&x>0){let R=x;if(R<.966){qf(t,R);let he=Se(R,.507,.562,.706),be=Se(R,.018,.24,.434);t.k==="r"?t.pose.cannon[5]+=.044*he:t.k==="n"?(t.pose.neck[0]+=.097*he,t.pose.cape[0]-=.175*be+.18*he):((j=t.pose).body??(j.body=[0,0,0,0,0,0]),t.pose.body[4]=(t.pose.body[4]||0)-.042*be-.015*he,t.pose.torso[0]+=.091*he,t.pose.cape[0]-=.096*be+.106*he,t.pose.cape[1]=(t.pose.cape[1]||0)+.093*Ne(R*te*4)*Ne(te*R),"pk".includes(t.k)?(t.pose.legR[0]+=.26*be,t.pose.kneeR[0]-=.61*be,t.pose.armL[0]+=.356*be,t.pose.weapon[2]-=.285*be):(t.pose.armL[0]+=.37*Se(R,.08,.248,.4),t.pose.weapon[2]-=.28*be))}let[q,Z]=Fe(n.id),ce=new z(q,t.k==="p"?.565:.738,Z);Xf(t,ce,R),n.pose={};let k=Se(R,.013,.242,.47),X=Se(R,.505,.542,.712),H=ae(R,.54,.76),ie=ae(R,0,.24);n.pose.body=[.12*X,.13*k,0,0,-.04*k-.126*H,.05*X],n.pose.kneeL=[-.51*k-.76*H],n.pose.legL=[.26*k+.27*H],n.pose.kneeR=[-.41*k-.95*H],n.pose.legR=[.15*k+.62*H],n.pose.cape=[-.33*X,-.12*k,.12*H],n.pose.horse=[.183*X-.26*H],n.pose.neck=[-.36*X-.19*H],n.pose.tower=[.132*X,0,-.125*H],n.pose.cannon=[.39*X],n.yaw=ti(n.home,Ut(t.x-q,t.z-Z),ae(R,0,.23));let re=Se(R,.078,.421,.647),ee=ae(R,.515,.834);n.pose.armL=[.516*re+.15*k,-.156*k,-.16*re-.497*X],n.pose.elbowL=[.202*re-.125*X,.131*k],n.pose.torso=[.074*re+.372*ee,-.147*re+.336*ee],n.pose.head=[-.151*re+.27*ee],n.pose.armR=[-.92*ee,0,.73*ee],n.pose.weapon=[.8*ee-.48*k,.29*re,-.21*k-.85*X];let Ce=(.26*ee+.057*X)/Math.max(.6,Math.hypot(q-t.x,Z-t.z));if(n.x=q+Ce*(q-t.x),n.z=Z+Ce*(Z-t.z),n.flash=.69*Se(R,.498,.516,.599)+.46*ae(R,.66,.811),n.pose.base=[0,0,0,0,.119*ie,0,Math.max(1e-4,1-ie)],n.roll=.674*ee+.12*X,n.tilt=.49*ee,n.y=.097*Mt(R,.5,.777)-.119*ie*(1-ee),n.size=1-ae(R,.704,.863),R>.09&&!this.raise&&(s.sound("bq".includes(t.k)?"charge":"guard"),this.raise=!0),R>.329&&!this.swoosh&&(s.sound(d?"boom":"swing"),this.swoosh=!0),R>.14&&R<.715)if("bqr".includes(t.k)){let he=Nr(t,t.k==="b"?.765:.65),be=ae(R,d?.354:.31,.505);R<.527&&s.orb(he,he.clone().lerp(ce,be),t.c,d,t.k,R)}else s.trail(Nr(t,.105),Nr(t,t.k==="p"?.53:.72),t.c,t.k,R);R>=.681&&!this.shatter&&(s.shatter?.(new z(n.x,.42,n.z),n.c),this.shatter=!0),R>=.503&&!this.hit&&(s.burst(ce,t.c,d?52:37,t.k),s.sound(d?"boom":"hit"),this.hit=!0)}if(i.promotion&&l>=c){let R=G((l-c)/.36);t.flash=Ne(te*R),R>=.5&&!this.crowned&&(t.k=i.promotion,t.yaw=Qt(t.k,t.c,t.x),t.pose={},s.burst(new z(t.x,1,t.z),t.c,35),this.crowned=!0)}return l>=this.duration?(s.sound("land"),!0):!1}};var Le=(a,e)=>a+(e-a)*Math.random(),Or=class{enable(){if(window.AudioContext){if(!this.ctx){let e=this.ctx=new AudioContext;this.bus=e.createDynamicsCompressor(),this.bus.connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate);let t=this.noise.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}}play(e){let t=this.ctx;if(!t||t.state!=="running")return;let n=t.currentTime,i=(r,o,s,l,c=0,f=0,d=.003)=>{let u=n+c,h,p=t.createGain(),m;f?(h=t.createBufferSource(),h.buffer=this.noise,m=t.createBiquadFilter(),m.type="bandpass",m.Q.value=f,h.connect(m),m.connect(p)):(h=t.createOscillator(),m=h,h.connect(p)),p.connect(this.bus),m.frequency.setValueAtTime(r,u),m.frequency.exponentialRampToValueAtTime(o,u+s),p.gain.setValueAtTime(1e-4,u),p.gain.linearRampToValueAtTime(l,u+d),p.gain.exponentialRampToValueAtTime(1e-4,u+s),h.start(u),h.stop(u+s+.005)};if(e==="guard"){i(290,80,.133,.128),i(2745,1260,.18,.184,0,2);for(let r of[1408,2759,3889])i(r,r*.993,.3,.016,.021)}if(e==="charge"&&(i(201,2100,.69,.159,0,1.7,.39),i(102,493,.73,.052,0,.7,.446)),e==="shatter"&&(i(2984,841,.47,.097,0,.78),i(4909,3003,.29,.047,.042,3)),e==="swing"&&i(316,2287,.26,.29,0,.62,.107),e==="click"&&(i(985,349,.061,.11),i(561,520,.092,.085,.009,1)),e==="land"||e==="step"||e==="wheel"||e==="hoof"){let r=e==="step"?.056:e==="land"?.157:e==="wheel"?.063:.113;i(Le(149,234),68,.114,r),i(Le(581,955),327,.105,r*1.2,0,1.05),i(Le(1850,2400),1607,.17,r*.53,.012,3.1),e==="hoof"&&i(301,112,.101,.168,.044,1.5)}if(e==="boom"||e==="hit"||e==="check")if(i(187,38,.385,.33),i(1193,141,.464,.395,0,.61),e==="boom")i(454,55,.87,.43,.04,.8);else for(let r of[843,1418,2342,4201])i(r,r*.993,Le(.26,.88),.035,.01)}},ni=class{constructor(e){this.opts=e,this.audio=new Or,this.c=b("fx").getContext("2d"),this.dust=Array.from({length:69},()=>[Math.random(),Math.random(),Le(0,6.3),Le(.45,1.55)]),this.reset(),this.resize()}resize(){let e=Math.min(devicePixelRatio,1.5);this.c.canvas.width=innerWidth*e,this.c.canvas.height=innerHeight*e,this.c.scale(e,e)}reset(){this.sparks=[],this.history=[],this.beam=null,this.rings=[],this.needsClear=!0}sound(e){this.opts.sound&&this.audio.play(e)}burst(e,t,n,i="q"){let r=i==="r",o=t==="w",s=r?"#ff8b29":o?"#42dfff":"#ff3812";this.rings.push({pt:e.clone(),t:0,tint:s,blast:r});for(let l=0;l<n;l++){let c=Le(0,te*2),f=Le(.39,r?3.4:2.6);this.sparks.push({pt:e.clone(),v:new z(Math.cos(c)*f,Le(-1.15,2.52),Math.sin(c)*f),t:0,end:Le(.23,.72),width:Le(.003,.01),color:l%3===0?s:l%4===0?"#fff6ac":"#ffac41"})}}shatter(e,t){this.sound("shatter");for(let n=0;n<22;n++){let i=t==="w",r=n*2.39996,o=e.clone();o.y+=Le(-.29,.44),this.sparks.push({shard:!0,pt:o,v:new z(1.12*Math.cos(r),Le(.43,2.03),1.12*Math.sin(r)),t:0,end:Le(.4,.73),width:Le(.008,.031),color:n%5===0?"#fec666":i?"#a4eaff":"#ff5027"})}}trail(e,t,n,i,r){this.history.push({a:e,b:t,color:n,t:0,c:r,kind:i})}orb(e,t,n,i,r,o){this.beam={a:e,b:t,c:n,rock:i,kind:r,phase:o}}draw(e,t,n){let i=this.c,r=innerWidth,o=innerHeight;i.clearRect(0,0,r,o),this.needsClear=this.sparks.length>0||this.history.length>0||this.rings.length>0||!!this.beam;let s=this.opts.scene;i.fillStyle=s===1?"#e2f8ff":s===2?"#ff824e":"#ffce74";for(let[u,h,p,m]of this.dust){let _=(u+1+t*.009*m)%1*r+Math.cos(p+t*.85)*8,x=(h+t*(s===1?.051:.018)*m)%1*o;!e.directed&&_>r*.2&&_<r*.8&&x>o*.12&&x<o*.88||(i.globalAlpha=(.52+.43*Math.sin(p+t))*(s===1?.92:.75),i.beginPath(),i.ellipse(_,x,m*(s===2?2.3:1),m,t+p,0,te*2),i.fill())}if(i.globalAlpha=1,!this.needsClear)return;let l=u=>e.project(u.x,u.y,u.z),c=([u,h,p],m,_)=>{let x=Math.max(.2,p*m),S=i.createRadialGradient(u,h,0,u,h,x);S.addColorStop(0,"#fff"),S.addColorStop(.09,_+"f8"),S.addColorStop(.34,_+"65"),S.addColorStop(1,_+"00"),i.fillStyle=S,i.fillRect(u-x,h-x,x*2,x*2)},f=(u,h,p,m)=>{i.strokeStyle=m,i.lineWidth=Math.max(.7,p),i.beginPath(),i.moveTo(u[0],u[1]),i.lineTo(h[0],h[1]),i.stroke()};i.globalCompositeOperation="lighter",i.lineCap="round";for(let u of this.history)u.t+=n;this.history=this.history.filter(u=>u.t<.245);let d=null;for(let u of this.history){let h=l(u.a),p=l(u.b),m=u.color==="w"?"#32baff":"#ff3814",_=(1-u.t/.245)*G((u.c-.2)/.125)*G((.715-u.c)/.141);if(d){let x=i.createLinearGradient(h[0],h[1],p[0],p[1]);x.addColorStop(0,m+"00"),x.addColorStop(.74,m+"83"),x.addColorStop(.98,m+"e5"),x.addColorStop(1,"#fff"),i.globalAlpha=_*.89,i.fillStyle=x,i.beginPath(),i.moveTo(h[0],h[1]),i.lineTo(p[0],p[1]),i.lineTo(d.b[0],d.b[1]),i.lineTo(d.a[0],d.a[1]),i.closePath(),i.fill(),f(p,d.b,p[2]*.019,m+"8f"),f(p,d.b,p[2]*.004,"#fff9da")}d={a:h,b:p,col:m,alpha:_}}if(d){let{a:u,b:h,col:p,alpha:m}=d;i.globalAlpha=m*.75,f(u,h,h[2]*.044,p+"77"),f(u,h,h[2]*.009,"#f2ffff"),c(h,.134,p)}if(this.beam){let{a:u,b:h,c:p,rock:m,kind:_,phase:x}=this.beam,S=l(u),w=l(h),T=m?"#fe8220":p==="w"?"#29d9ff":"#ff3a11",C=G((x-.14)/.165),P=S[2]*(.18+C*.065);if(i.globalAlpha=.9*C,!m){i.save(),i.translate(S[0],S[1]),i.rotate(t*1.67);for(let W=0;W<3;W++)i.beginPath(),i.ellipse(0,0,P*(1-.17*W),P*(1-.17*W),0,0,te*2),i.strokeStyle=W===1?"#fff5c4":T,i.lineWidth=1+W*.24,i.stroke();let I=_==="q"?8:6;for(let W=0;W<I;W++){let $=W*te*2/I;f([P*Math.sin($),P*Math.cos($)],[P*Math.sin($+te*4/I),P*Math.cos($+te*4/I)],1.45,T),c([P*Math.sin($),P*Math.cos($),P],.105,"#fff1c7")}i.restore()}if((!m||x>.361)&&(c(S,.3,T),c(w,m?.28:.36,T),f(S,w,S[2]*.065,T+"67"),f(S,w,S[2]*.01,"#fff8d1"),!m))for(let I of[-1,1]){let W=S;for(let $=1;$<=15;$++){let Q=$/15,j=Math.sin(Q*te)*Math.cos(t*20+Q*9)*P*.35*I,R=[S[0]+(w[0]-S[0])*Q+j*.3,S[1]+(w[1]-S[1])*Q+j];f(W,R,1.89,T),W=R}}this.beam=null}for(let u of this.rings){u.t+=n;let[h,p,m]=l(u.pt),_=G(u.t/.54),x=(1-(1-_)**3)*m*(u.blast?.86:.633);i.globalAlpha=(1-_)**3*.92,c([h,p,m],.63,u.tint);for(let w=0;w<2;w++)i.strokeStyle=w?u.tint:"#fff5cb",i.lineWidth=m*(w?.018:.006)*(1-_)+.5,i.beginPath(),i.ellipse(h,p,x*(1+w*.14),x*(1+w*.14)*.87,.29,0,te*2),i.stroke();let S=e.project(u.pt.x,.012,u.pt.z);i.globalAlpha=(1-_)*.5,i.beginPath(),i.ellipse(S[0],S[1],x*1.72,x*1.72*e.a,0,0,te*2),i.stroke()}this.rings=this.rings.filter(u=>u.t<.54);for(let u of this.sparks){u.t+=n,u.v.y-=5.58*n,u.pt.addScaledVector(u.v,n),u.pt.y<.01&&(u.pt.y=.012,u.v.y*=-.29);let[h,p,m]=l(u.pt),_=l(u.pt.clone().addScaledVector(u.v,-.038)),x=G(1-u.t/u.end),S=Math.max(.58,m*u.width*x);i.globalAlpha=x,u.shard?(i.save(),i.translate(h,p),i.rotate(u.t*16+u.end*200),i.fillStyle=u.color,i.beginPath(),i.moveTo(0,-2.1*S),i.lineTo(S,S),i.lineTo(-.91*S,S*.43),i.fill(),i.restore()):(f([h,p],_,S,u.color),u.width>.006&&c([h,p,m],.053,u.color))}this.sparks=this.sparks.filter(u=>u.t<u.end),i.globalAlpha=1,i.globalCompositeOperation="source-over"}};var Ys={p:1.07,n:1.61,r:1.32,b:1.68,q:1.53,k:1.68};function Br(a,e){let t=e.elapsed,n=e.combat,i=e.p,r=e.victim,[o,s]=Fe(r.id),l=Math.hypot(o-i.x,s-i.z),c=Math.max(Ys[i.k]+Math.max(0,i.y??0),Ys[r.k]),f=ae(n,.52,.92),d=e.m.flags.includes("e")?Ut(o-i.x,s-i.z):e.dir;(n<.12||e.frameYaw==null)&&(e.frameYaw=d);let u=ae(t,e.travel*.18,e.contact+.71),h=1.01+u*.768,p=ae(t,e.contact-.51,e.contact-.08)*(1-ae(t,e.contact+.133,e.contact+.723)),m=G(1-Math.abs(t-e.contact-.036)/.198)**2,_=e.frameYaw+h,x=Ie(.46,.31,f);a.yaw=_,a.elev=.304-.168*u+.037*f,a.x=Ie(i.x,o,x),a.z=Ie(i.z,s,x);let S=Math.min(innerHeight/(c+.99),innerWidth/(l+(i.k==="n"?1.84:1.49))),w=Math.min(innerWidth,innerHeight)*.0095*m;a.directed={focus:c*(.495-.038*p)+Math.max(0,i.y??0)*.18,shiftX:Math.sin(116*t)*w,shiftY:Math.cos(139*t)*w*.7,size:S*(.942+.107*u+.092*p-.071*f),weight:1},a.update()}var J=new Tn,U=new $n,ve=new Qn,Oe,et=[],At=null,st=null,at=[],V=null,De=[],Et={w:0,b:0},B={level:1,mode:"bot",human:"w",speed:1,hints:!0,sound:!0,coords:!0,auto:!0,scene:Math.floor(Math.random()*ut.length),fps:!1,quality:1};function li(){et=J.board().flat().filter(Boolean).map(a=>{let[e,t]=Fe(a.square),n=Qt(a.type,a.color,e);return{x:e,z:t,k:a.type,c:a.color,id:a.square,home:n,yaw:n}}),ve.shadows(et)}function Bt(){ve.marks({from:At,last:De.at(-1),check:J.inCheck()?et.find(a=>a.k==="k"&&a.c===J.turn())?.id:null,moves:at,hover:st,hints:B.hints})}function ci(){b("preview").disabled=!!V,Ws(J,B,De,!!V),Ur(Et),b("sound").innerHTML=de(B.sound?"Volume2":"VolumeX"),b("arena").textContent=ut[B.scene],Bt()}function Gr(){U.update(),ne?.live&&Br(U,V),ve.move(U,!!ne?.live),Oe.resize([1,Math.min(2,Math.max(devicePixelRatio,Oe.gl?1.35:1.28)),Math.min(3,Math.max(devicePixelRatio,2))][B.quality]),Oe.draw(U,ne?.live?[V.p,V.victim]:et,!!ne?.live)}var ue=new ni(B),He=b("world"),Ks=b("modal"),zt=!1,Ye=!1,rt=null,ii=0,_n=null,Qe=!0,ne=null,kr=!1,Ot=()=>B.mode==="bot"&&J.turn()!==B.human,Js="vuongky-v1";function je(){try{localStorage.setItem(Js,JSON.stringify({opts:B,record:De.map(a=>[a.lan,a.beforeTime]),time:Et}))}catch{}}function Yf(){try{let a=JSON.parse(localStorage.getItem(Js));if(!a)return;for(let[e,t]of a.record){let n=J.move(e);n.beforeTime=t,De.push(n)}Object.assign(B,a.opts),Et=a.time}catch{J.reset(),De=[]}}function si(a){B.scene=a,b("sky").style.backgroundImage="url("+a+".webp)",b("arena").textContent=ut[a]}function fi(){At=null,st=null,at=[],Bt()}function ui(){rt&&rt.terminate(),clearTimeout(ii),_n=null,rt=null}function ai(){if(ui(),!Ot()||Ye||V)return;let a=J.fen(),e=performance.now(),t=n=>{if(a!==J.fen()||!Ot()||V||Ye)return;rt&&rt.terminate(),rt=null;let i=J.moves({verbose:!0}),r=i.find(o=>o.lan===n)||i[Math.floor(Math.random()*i.length)];clearTimeout(ii),ii=setTimeout(()=>{a===J.fen()&&Ot()&&!V&&!Ye&&(_n=r)},Math.max(0,470-(performance.now()-e)))};try{rt=new Worker("bot.js"),rt.onmessage=n=>t(n.data),rt.onerror=n=>{n.preventDefault(),t(null)},rt.postMessage({fen:a,level:B.level}),ii=setTimeout(()=>t(null),3500)}catch{t(null)}}function Wr(a){if(V||Ye||!a||J.turn()!==a.color)return;let e=J.move({from:a.from,to:a.to,promotion:a.promotion});e.beforeTime={...Et},De.push(e),V=new gn(e,et,[.68,1,1.75][B.speed],ue),B.auto&&V.victim&&na(),At=null,st=null,at=[],ve.shadows(et.filter(t=>t!==V.p&&t!==V.victim&&t!==V.rook)),Oe.gl||(Oe.prev=null),ve.marks({last:e}),b("undo").disabled=!0,b("preview").disabled=!0,b("status").textContent=e.captured?"Giao chi\u1EBFn":e.flags.match(/[qk]/)?"Nh\u1EADp th\xE0nh":Nt[a.piece]+"  \xB7  "+e.from+" \u2013 "+e.to,je()}function Qs(){let a=kt;if(ia(),kt=!1,V=null,Ye=J.isGameOver(),li(),ci(),Qe=!0,a){ue.reset(),ue.draw(U,0,0),ai(),sa();return}J.inCheck()&&ue.sound("check"),Ye?js():ai()}function js(){let a=J.turn()==="b"?"Tr\u1EAFng":"\u0110en",e=J.isCheckmate()?a+" th\u1EAFng b\u1EB1ng chi\u1EBFu h\u1EBFt.":J.isStalemate()?"B\xEAn \u0111\u1EBFn l\u01B0\u1EE3t kh\xF4ng b\u1ECB chi\u1EBFu v\xE0 kh\xF4ng c\xF2n n\u01B0\u1EDBc \u0111i h\u1EE3p l\u1EC7.":J.isInsufficientMaterial()?"Hai b\xEAn kh\xF4ng c\xF2n \u0111\u1EE7 l\u1EF1c l\u01B0\u1EE3ng \u0111\u1EC3 chi\u1EBFu h\u1EBFt.":J.isThreefoldRepetition()?"Th\u1EBF c\u1EDD \u0111\xE3 l\u1EB7p l\u1EA1i ba l\u1EA7n.":"\u0110\xE3 qua 50 n\u01B0\u1EDBc m\u1ED7i b\xEAn kh\xF4ng c\xF3 n\u01B0\u1EDBc \u0111i t\u1ED1t hay b\u1EAFt qu\xE2n.";ht(J.isCheckmate()?"Chi\u1EBFu h\u1EBFt":"H\xF2a c\u1EDD",'<p class="center">'+e+'</p><button id="again" class="gold">'+de("Swords")+'V\xE1n m\u1EDBi</button><button class="submit" id="review">Xem b\xE0n c\u1EDD</button>'),b("again").onclick=la,b("review").onclick=Je}function ea(){if(!(!De.length||V||b("undo").disabled)){ui(),fi();do{let a=De.pop();J.undo(),Et={...a.beforeTime}}while(Ot()&&De.length);ue.reset(),ue.sound("click"),Ye=!1,li(),ci(),je(),Qe=!0}}function ta(a,e){let[t,n]=U.ground(a,e),i=Math.max(Math.abs(t),Math.abs(n))<4?Ds(t,n):null;if(at.some(s=>s.to===i))return i;let r=1,o=null;for(let s of et){let l={p:1.03,r:1.18,k:1.57,n:1.41,q:1.46,b:1.39}[s.k],[c,f,d]=U.project(s.x,.08,s.z),[u,h]=U.project(s.x,l*.93,s.z),p=G(((a-c)*(u-c)+(e-f)*(h-f))/((u-c)**2+(h-f)**2+1e-4)),_=Math.hypot(a-Ie(c,u,p),e-Ie(f,h,p))/d/(.29-.058*p)+.39*p+.07*(s.id!==i);_<r&&(r=_,o=s.id)}if(o&&at.some(s=>s.to===o))return o;if(i&&J.get(i)&&i!==o){let[s,l]=Fe(i);if(Math.hypot(t-s,n-l)<.29)return i}return o||i}function $f(a){if(!(V||Ot()||!zt)){if(Ye){js();return}if(a&&At){let e=at.filter(t=>t.to===a);if(e[0]?.promotion){ht("Phong c\u1EA5p",'<div class="row">'+e.map(t=>'<button class="promote" data-p="'+t.promotion+'">'+de(t.promotion)+Nt[t.promotion]+"</button>").join("")+"</div>"),document.querySelectorAll("[data-p]").forEach(t=>t.onclick=()=>{Je(),Wr(e.find(n=>n.promotion===t.dataset.p))});return}if(e.length){Wr(e[0]);return}}if(!a||a===At||J.get(a)?.color!==J.turn()){fi();return}At=a,at=J.moves({verbose:!0,square:a}),ue.sound("click"),at.length||Fr(Nt[J.get(a).type]+" \u1EDF "+a+" kh\xF4ng c\xF3 n\u01B0\u1EDBc \u0111i h\u1EE3p l\u1EC7"),Bt()}}var kt=!1,Tt=!1;function na(){Ee=null,Ve.clear(),He.style.cursor="grab",ne={base:{...U.target},live:!1},Tt=!1,b("hold").innerHTML=de("Pause"),b("hold").setAttribute("aria-label","T\u1EA1m d\u1EEBng");let a=V.m;b("shot-title").innerHTML='<b class="team-'+a.color+'">'+de(a.piece)+Nt[a.piece]+"</b>"+de("Swords")+'<b class="team-'+(a.color==="w"?"b":"w")+'">'+de(a.captured)+Nt[a.captured]+"</b>",b("shot-square").textContent=kt?"Di\u1EC5n t\u1EADp":a.from.toUpperCase()+" \xD7 "+(a.flags.includes("e")?V.victim.id:a.to).toUpperCase(),document.body.classList.add("film")}function ia(){ne&&(Object.assign(U.target,ne.base),Object.assign(U,ne.base),U.directed=null,U.update(),ve.move(U,!1),Qe=!0,document.body.classList.remove("film","onscreen"),b("wipe").style.opacity="0",ne=null,Tt=!1)}function ra(){let a=kt?0:Math.min(V.travel*.355,.425),e=V.duration-(kt?0:.26),t=V.elapsed,n=t>=a&&t<e,i=Math.min(Math.abs(t-a),Math.abs(t-e))/.155;b("wipe").style.opacity=String(.84*(1-G(i))**2),ne.live!==n&&(ne.live=n,document.body.classList.toggle("onscreen",n),n?(ve.shadows([]),Oe.gl||(Oe.prev=null)):(Object.assign(U,ne.base),U.directed=null,U.update(),ve.shadows(et.filter(r=>r!==V.p&&r!==V.victim)),ve.move(U,!0)),Qe=!0),n&&Br(U,V)}b("hold").onclick=()=>{!V||!ne||(Tt=!Tt,U.directed&&(U.directed.still=Tt),Qe=!0,b("hold").innerHTML=de(Tt?"Play":"Pause"),b("hold").setAttribute("aria-label",Tt?"Ti\u1EBFp t\u1EE5c":"T\u1EA1m d\u1EEBng"))};b("skip").onclick=()=>{!V||!ne||(ue.reset(),ue.needsClear=!0,vn=jt=0,Qs())};var zr="n",Vr="w";function sa(){if(V||!zt)return;let a="pnrbqk".split("");ht("Xem giao chi\u1EBFn",'<div class="label">Ch\u1ECDn phe t\u1EA5n c\xF4ng</div>'+bt("army",Vr==="w"?0:1,["Tr\u1EAFng","\u0110en"])+'<div class="label">Qu\xE2n t\u1EA5n c\xF4ng</div>'+bt("fighter",a.indexOf(zr),a.map(e=>de(e)+Nt[e]))+'<p class="center">Xem \u0111\xF2n \u0111\xE1nh c\u1EADn c\u1EA3nh m\xE0 v\u1EABn gi\u1EEF nguy\xEAn v\xE1n c\u1EDD.</p><button class="gold" id="watch">'+de("Play")+"Xem th\u1EED</button>"),wt("army",e=>Vr=e?"b":"w"),wt("fighter",e=>zr=a[e]),b("watch").onclick=()=>{if(Je(),V)return;ui(),ue.reset(),fi(),kt=!0;let e=zr,t=Vr,n={p:"e4",r:"d2",n:"e3",b:"g2",q:"d2",k:"e4"},i=c=>t==="w"?c:c[0]+(9-Number(c[1])),r=i(n[e]),o=i("d5"),s={p:"p",k:"q",r:"b",n:"p",b:"n",q:"r"}[e],l=(c,f,d)=>{let[u,h]=Fe(d),p=Qt(c,f,u);return{x:u,z:h,k:c,c:f,id:d,home:p,yaw:p}};et=[l(e,t,r),l(s,t==="w"?"b":"w",o)],V=new gn({piece:e,captured:s,color:t,from:r,to:o,flags:"c"},et,[.58,.84,1.4][B.speed],ue),ve.marks({}),na(),ra(),Qe=!0}}b("preview").onclick=sa;function hi(a=!1){ne=null;let e=B.human==="w"?0:te;Object.assign(U.target,{x:0,z:0,zoom:1,elev:.825,yaw:U.yaw+hn(e-U.yaw)}),a&&(Object.assign(U,U.target),U.update(),ve.move(U),Qe=!0)}function en(a,e=innerWidth/2,t=U.cy0){ne=null;let n=U.target,i=n.zoom,r=G(i*a,.62,3.65),[o,s]=U.ground(e,t);if(r>1){let l=G(1-i/r,-.38,.37);n.x=G(n.x+(o-U.x)*l,-3.9,3.9),n.z=G(n.z+(s-U.z)*l,-3.9,3.9)}else n.x=n.z=0;n.zoom=r}function qr(a,e){let t=U.target,n=a/U.S,i=e/(U.S*Math.max(.4,U.a));t.x=G(t.x-n*U.cy-i*U.sy,-4.3,4.3),t.z=G(t.z-i*U.cy+n*U.sy,-4.3,4.3)}var Ve=new Map,Ee=null,aa=()=>{let[a,e]=[...Ve.values()];return[Math.hypot(a[0]-e[0],a[1]-e[1]),(a[0]+e[0])/2,(a[1]+e[1])/2]};document.addEventListener("pointerdown",()=>{B.sound&&ue.audio.enable()},{passive:!0});He.oncontextmenu=a=>a.preventDefault();He.addEventListener("pointerdown",a=>{!zt||ne||(He.setPointerCapture(a.pointerId),Ve.set(a.pointerId,[a.clientX,a.clientY]),Ve.size===1?Ee={x:a.clientX,y:a.clientY,pan:a.button!==0||a.shiftKey,moved:!1}:Ve.size===2&&(Ee.moved=!0,Ee.pinch=aa()))});He.onpointermove=a=>{if(Ve.has(a.pointerId)){let e=Ve.get(a.pointerId);if(Ve.set(a.pointerId,[a.clientX,a.clientY]),Ve.size===2){let[i,r,o]=aa(),[s,l,c]=Ee.pinch;s>0&&en(i/s,r,o),qr(r-l,o-c),Ee.pinch=[i,r,o];return}if(!Ee.moved&&Math.hypot(a.clientX-Ee.x,a.clientY-Ee.y)<5)return;let t=a.clientX-e[0],n=a.clientY-e[1];Ee.moved=!0,ne=null,Ee.pan?qr(t,n):(U.target.yaw-=t*.0067,U.target.elev=G(U.target.elev+n*.005,.245,1.564)),He.style.cursor="grabbing",st&&(st=null,Bt())}else if(zt&&!V&&!Ot()){let e=ta(a.clientX,a.clientY);He.style.cursor=J.get(e||"")?.color===J.turn()||at.some(t=>t.to===e)?"pointer":"grab",e!==st&&(st=e,Bt())}};He.onpointerleave=()=>{zt&&!V&&st&&(st=null,Bt())};He.onpointerup=a=>{Ve.has(a.pointerId)&&(Ee&&!Ee.moved&&!Ee.pan&&$f(ta(a.clientX,a.clientY)),Ve.delete(a.pointerId),He.style.cursor="grab",Ve.size||(Ee=null))};He.onpointercancel=()=>{Ee=null,Ve.clear(),He.style.cursor="grab"};He.addEventListener("wheel",a=>{a.preventDefault(),!ne&&en(Math.exp(-G(a.deltaY*(a.deltaMode?16:1)*.00138,-.39,.39)),a.clientX,a.clientY)},{passive:!1});b("plus").onclick=()=>en(1.24);b("minus").onclick=()=>en(1/1.24);b("flip").onclick=()=>{ne=null,U.target.yaw+=te};b("home").onclick=()=>hi();b("undo").onclick=ea;b("sound").onclick=()=>{B.sound=!B.sound,B.sound&&(ue.audio.enable(),ue.sound("click")),oa(),je()};function oa(){b("sound").setAttribute("aria-label",B.sound?"T\u1EAFt \xE2m thanh":"B\u1EADt \xE2m thanh"),b("sound").innerHTML=de(B.sound?"Volume2":"VolumeX")}b("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Fr("Tr\xECnh duy\u1EC7t ch\u01B0a h\u1ED7 tr\u1EE3 to\xE0n m\xE0n h\xECnh")}};document.onfullscreenchange=()=>{b("full").innerHTML=de(document.fullscreenElement?"Minimize":"Maximize"),b("full").setAttribute("aria-label",document.fullscreenElement?"Tho\xE1t to\xE0n m\xE0n h\xECnh":"To\xE0n m\xE0n h\xECnh")};document.fullscreenEnabled||(b("full").hidden=!0);window.addEventListener("keydown",a=>{if(!zt||Ks.open||a.altKey||a.ctrlKey||a.metaKey)return;if(ne){a.key==="Escape"&&b("skip").click(),a.code==="Space"&&(a.preventDefault(),a.repeat||b("hold").click());return}let e=U.target;switch(a.key.toLowerCase()){case"arrowleft":ne=null,e.yaw+=.15;break;case"arrowright":ne=null,e.yaw-=.15;break;case"arrowup":ne=null,e.elev=G(e.elev+.09,.245,1.564);break;case"arrowdown":ne=null,e.elev=G(e.elev-.09,.245,1.564);break;case"escape":fi();break;case"r":hi();break;case"f":b("flip").click();break;case"+":case"=":en(1.19);break;case"-":en(.84);break;case"h":ca();break;case"u":ea();break;case"w":case"a":case"s":case"d":ne=null,qr({a:36,d:-36}[a.key.toLowerCase()]||0,{w:36,s:-36}[a.key.toLowerCase()]||0);break;default:return}a.preventDefault()});function la(){let a=B.mode==="bot"?0:1,e=B.level,t=B.human==="w"?0:1;ht("V\xE1n m\u1EDBi",'<div class="label">Ch\u1EBF \u0111\u1ED9 ch\u01A1i</div>'+bt("mode",a,[de("Monitor")+"\u0110\u1EA5u m\xE1y",de("Users")+"Hai ng\u01B0\u1EDDi"])+'<div id="ai-options"><div class="label">\u0110\u1ED9 kh\xF3</div>'+bt("level",e,Dr)+'<div class="label">B\u1EA1n c\u1EA7m qu\xE2n</div>'+bt("side",t,["Tr\u1EAFng","\u0110en","Ng\u1EABu nhi\xEAn"])+'</div><p id="shared">Hai ng\u01B0\u1EDDi l\u1EA7n l\u01B0\u1EE3t \u0111i tr\xEAn c\xF9ng thi\u1EBFt b\u1ECB. B\u1EA5m F \u0111\u1EC3 \u0111\u1ED5i ph\xEDa b\xE0n c\u1EDD.</p><p class="center" style="font-size:.82rem;color:#e1caa3">'+(De.length?"V\xE1n \u0111ang ch\u01A1i s\u1EBD \u0111\u01B0\u1EE3c thay th\u1EBF. ":"")+'C\u1EA3nh quan \u0111\u01B0\u1EE3c ch\u1ECDn ng\u1EABu nhi\xEAn m\u1ED7i v\xE1n.</p><button id="begin" class="gold">'+de("Swords")+"B\u1EAFt \u0111\u1EA7u</button>");let n=()=>{b("ai-options").hidden=a===1,b("shared").hidden=a===0};n(),wt("mode",i=>{a=i,n()}),wt("level",i=>e=i),wt("side",i=>t=i),b("begin").onclick=()=>{ui(),Je(),ue.reset(),V=null,jt=vn=0,oi="",At=st=null,at=[],J.reset(),De=[],Ye=!1,Et={w:0,b:0},B.mode=a?"local":"bot",B.level=e,B.human=a?"w":t===2?Math.random()<.5?"w":"b":t?"b":"w",si((B.scene+1+Math.floor(Math.random()*(ut.length-1)))%ut.length),hi(!0),li(),ci(),je(),ai(),ue.sound("land")}}b("new").onclick=la;function ca(){let a="";for(let e=0;e<De.length;e+=2)a+="<tr><td>"+(e/2+1)+"</td><td>"+De[e].san+"</td><td>"+(De[e+1]?.san||"\u2014")+"</td></tr>";ht("L\u1ECBch s\u1EED n\u01B0\u1EDBc \u0111i",a?'<table class="score"><thead><tr><th>L\u01B0\u1EE3t</th><th>Tr\u1EAFng</th><th>\u0110en</th></tr></thead><tbody>'+a+'</tbody></table><button class="submit" id="log">L\u01B0u bi\xEAn b\u1EA3n PGN</button>':'<p class="center">Ch\u01B0a c\xF3 n\u01B0\u1EDBc \u0111i n\xE0o trong v\xE1n n\xE0y.</p>'),a&&(b("log").onclick=()=>{let e=document.createElement("a");J.header("Event","V\u01B0\u01A1ng K\u1EF3","White",mn.w.querySelector(".name").textContent,"Black",mn.b.querySelector(".name").textContent,"Result",Ye?J.isCheckmate()?J.turn()==="w"?"0-1":"1-0":"1/2-1/2":"*"),e.href=URL.createObjectURL(new Blob([J.pgn()],{type:"application/x-chess-pgn"})),e.download="VuongKy.pgn",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),1e3)})}b("history").onclick=ca;b("landscape").onclick=()=>{ht("C\u1EA3nh quan",ut.map((a,e)=>'<button data-scenery="'+e+'" class="scene '+(B.scene===e?"selected":"")+'" style="background-image:linear-gradient(90deg,#080f1ddc,transparent),url('+e+'.webp);background-size:cover;background-position:center 36%">'+(B.scene===e?de("Check"):"")+a+"</button>").join("")+'<button id="shuffle" class="submit">'+de("Shuffle")+"\u0110\u1ED5i ng\u1EABu nhi\xEAn</button>"),document.querySelectorAll("[data-scenery]").forEach(a=>a.onclick=()=>{si(+a.dataset.scenery),Je(),je()}),b("shuffle").onclick=()=>{si((B.scene+1+Math.floor(Math.random()*(ut.length-1)))%ut.length),Je(),je()}};b("settings").onclick=()=>{let a=(e,t)=>'<label class="setting">'+t+'<input type="checkbox" data-setting="'+e+'" '+(B[e]?"checked":"")+"></label>";ht("C\xE0i \u0111\u1EB7t",'<div class="label">Ch\u1EA5t l\u01B0\u1EE3ng h\xECnh \u1EA3nh</div>'+bt("quality",B.quality,["Nh\u1EB9","C\xE2n b\u1EB1ng","S\u1EAFc n\xE9t"])+'<div class="label">T\u1ED1c \u0111\u1ED9 ho\u1EA1t \u1EA3nh</div>'+bt("speed",B.speed,["Ch\u1EADm","Chu\u1EA9n","Nhanh"])+'<div style="height:13px"></div>'+a("auto","C\u1EADn c\u1EA3nh khi giao chi\u1EBFn")+a("hints","\u0110\xE1nh d\u1EA5u n\u01B0\u1EDBc \u0111i h\u1EE3p l\u1EC7")+a("coords","T\u1ECDa \u0111\u1ED9 b\xE0n c\u1EDD")+a("fps","Hi\u1EC3n th\u1ECB FPS")+'<p id="stats" style="font-size:.77rem;color:#bfc6ca;text-align:center"></p><button class="gold" id="ok">Ho\xE0n t\u1EA5t</button>'),wt("quality",e=>{B.quality=e,Gr(),je()}),wt("speed",e=>{B.speed=e,je()}),b("ok").onclick=Je,document.querySelectorAll("[data-setting]").forEach(e=>e.onchange=()=>{let t=e.dataset.setting;B[t]=e.checked,t==="coords"&&ve.skin(B.coords),t==="hints"&&Bt(),t==="fps"&&(b("fps").hidden=!B.fps),t==="auto"&&!B.auto&&ia(),je()}),ua()};b("help").onclick=()=>{ht("H\u01B0\u1EDBng d\u1EABn",'<div class="guide">'+[["MousePointer2","Ch\u1ECDn qu\xE2n r\u1ED3i ch\u1ECDn \xF4 \u0111\xEDch. Ch\u1EA5m tr\xF2n l\xE0 \xF4 c\xF3 th\u1EC3 \u0111i, v\xF2ng \u0111\u1ECF l\xE0 qu\xE2n c\xF3 th\u1EC3 b\u1EAFt."],["Rotate3D","K\xE9o chu\u1ED9t tr\xE1i ho\u1EB7c vu\u1ED1t m\u1ED9t ng\xF3n \u0111\u1EC3 xoay v\xE0 \u0111\u1ED5i g\xF3c nh\xECn."],["Mouse","Cu\u1ED9n chu\u1ED9t ho\u1EB7c ch\u1EE5m hai ng\xF3n \u0111\u1EC3 thu ph\xF3ng. K\xE9o chu\u1ED9t ph\u1EA3i ho\u1EB7c d\xF9ng hai ng\xF3n \u0111\u1EC3 d\u1ECBch b\xE0n c\u1EDD."],["Scan","Nh\u1EA5n R \u0111\u1EC3 v\u1EC1 g\xF3c m\u1EB7c \u0111\u1ECBnh, F \u0111\u1EC3 \u0111\u1ED5i ph\xEDa. D\xF9ng c\xE1c ph\xEDm m\u0169i t\xEAn \u0111\u1EC3 xoay v\xE0 W A S D \u0111\u1EC3 d\u1ECBch chuy\u1EC3n."],["Clock3","\u0110\u1ED3ng h\u1ED3 \u0111\u1EBFm th\u1EDDi gian suy ngh\u0129 c\u1EE7a m\u1ED7i b\xEAn, kh\xF4ng gi\u1EDBi h\u1EA1n th\u1EDDi gian. V\xE1n \u0111\u01B0\u1EE3c l\u01B0u tr\xEAn tr\xECnh duy\u1EC7t n\xE0y."],["Clapperboard","Xem th\u1EED \u0111\xF2n \u0111\xE1nh c\u1EE7a t\u1EEBng qu\xE2n b\u1EB1ng n\xFAt b\u1EA3ng phim. Trong c\u1EA3nh chi\u1EBFn \u0111\u1EA5u, nh\u1EA5n ph\xEDm c\xE1ch \u0111\u1EC3 t\u1EA1m d\u1EEBng ho\u1EB7c Esc \u0111\u1EC3 b\u1ECF qua."],["Swords","V\xE0o V\xE1n m\u1EDBi \u0111\u1EC3 ch\u1ECDn \u0111\u1ED9 kh\xF3, m\xE0u qu\xE2n ho\u1EB7c ch\u01A1i hai ng\u01B0\u1EDDi. C\u1EA3nh quan t\u1EF1 \u0111\u1ED5i m\u1ED7i v\xE1n."]].map(([a,e])=>de(a)+"<div>"+e+"</div>").join("")+'</div><button class="gold" id="gotit">\u0110\xE3 hi\u1EC3u</button>'),b("gotit").onclick=Je};var ri=0,xn=0,Hr=0,fa=0,$s=-1e3,vn=0,jt=0,oi="",Zs=0;function ua(){let a=(Oe.gl?"WebGL 2":"CPU")+" \xB7 "+b("men").width+" \xD7 "+b("men").height;b("stats")&&(b("stats").textContent=a+(oi?" \xB7 "+oi:"")),B.fps&&(b("fps").textContent=(fa||"\u2026")+" FPS \xB7 "+(Oe.gl?"GPU":"CPU"))}function ha(a){let e=ri?Math.max(0,a-ri):0;ri=a;let t=Math.min(.106,e*.001);xn||(xn=a),Hr++,a-xn>=960&&(fa=Math.round(Hr*1e3/(a-xn)),xn=a,Hr=0,ua());let n=Ks.open||document.hidden||Tt;if(!n&&!Ye&&!V&&(De.length||At||Ot())&&(Et[J.turn()]+=Math.min(e,2e3),Zs<a&&(Ur(Et),Zs=a+100)),!n&&_n&&!V){let r=_n;_n=null,Wr(r)}if(!n&&V){jt+=e,vn++;let r=Math.min(.22,e*.001),o=!1;do{let s=Math.min(r,.038/V.speed);o=V.step(s),r-=s}while(!o&&r>1e-6);o?(jt>0&&(oi=(kt?"Di\u1EC5n t\u1EADp ":"N\u01B0\u1EDBc v\u1EEBa r\u1ED3i ")+Math.round(1e3*vn/jt)+" FPS"),vn=0,jt=0,Qs()):(ne&&ra(),Oe.gl&&ve.dynamicShadows([V.p,V.victim,V.rook])),Qe=!0}let i=ne?.live?!n:U.tick(t);(i||kr)&&ve.move(U,i||!!ne?.live),(i||kr||Qe)&&(Oe.draw(U,ne?.live?[V.p,V.victim]:et,i||!!ne?.live),Qe=!1),kr=i,!n&&(ue.sparks.length||ue.rings.length||ue.history.length||ue.beam||ue.needsClear||Oe.gl&&a-$s>32)&&(ue.draw(U,a/1e3,t),$s=a),!i&&!ne?.live&&ve.flatten(U),requestAnimationFrame(ha)}async function Zf(){Yf(),si(B.scene),await Promise.all([Us(),ve.init(B.coords)]),Oe=Os(),Oe.gl||(document.body.classList.add("cpu"),ve.enableCache()),hi(!0),li(),Ye=J.isGameOver(),ci(),Gr(),oa(),b("fps").hidden=!B.fps,window.addEventListener("resize",()=>{ue.resize(),Gr(),Qe=!0}),window.addEventListener("pagehide",je),document.addEventListener("visibilitychange",()=>{ri=0,document.hidden&&je()}),b("load").className="done",b("load").setAttribute("aria-hidden","true"),ve.flatten(U),zt=!0,ai(),requestAnimationFrame(ha)}Zf().catch(a=>{b("load").querySelector("span").textContent="Kh\xF4ng th\u1EC3 t\u1EA3i b\xE0n c\u1EDD. "+a.message,console.error(a)});})();
