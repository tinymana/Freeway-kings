import{d as Hh,p as hr,m as ii,s as Je,c as ur,r as vs,h as Be,f as cl,n as hl,a as re,C as Oc,P as Bc,b as Rs,S as Ao,R as An,e as Gn,g as dr,i as Us,j as Gh,k as Vh}from"./crest-CcBMsmXX.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ro="170",Wh=0,ul=1,$h=2,Hc=1,Xh=2,En=3,Wn=0,Ne=1,dn=2,Pn=0,Ii=1,mn=2,dl=3,fl=4,qh=5,ei=100,Yh=101,jh=102,Kh=103,Zh=104,Jh=200,Qh=201,tu=202,eu=203,Ia=204,Ua=205,nu=206,iu=207,su=208,ru=209,au=210,ou=211,lu=212,cu=213,hu=214,ka=0,Na=1,Fa=2,Hi=3,za=4,Oa=5,Ba=6,Ha=7,Gc=0,uu=1,du=2,Vn=0,Vc=1,Wc=2,$c=3,Co=4,fu=5,Xc=6,qc=7,Yc=300,Gi=301,Vi=302,Ga=303,Va=304,kr=306,Tr=1e3,si=1001,Wa=1002,Ye=1003,pu=1004,ks=1005,fn=1006,Wr=1007,ri=1008,Dn=1009,jc=1010,Kc=1011,ws=1012,Po=1013,li=1014,pn=1015,cn=1016,Lo=1017,Do=1018,Wi=1020,Zc=35902,Jc=1021,Qc=1022,ln=1023,th=1024,eh=1025,Ui=1026,$i=1027,Io=1028,Uo=1029,nh=1030,ko=1031,No=1033,fr=33776,pr=33777,mr=33778,gr=33779,$a=35840,Xa=35841,qa=35842,Ya=35843,ja=36196,Ka=37492,Za=37496,Ja=37808,Qa=37809,to=37810,eo=37811,no=37812,io=37813,so=37814,ro=37815,ao=37816,oo=37817,lo=37818,co=37819,ho=37820,uo=37821,vr=36492,fo=36494,po=36495,ih=36283,mo=36284,go=36285,vo=36286,mu=3200,gu=3201,sh=0,vu=1,Hn="",Pe="srgb",Zi="srgb-linear",Nr="linear",se="srgb",pi=7680,pl=519,xu=512,_u=513,Mu=514,rh=515,bu=516,yu=517,Su=518,wu=519,ml=35044,gl="300 es",Cn=2e3,Er=2001;class Ji{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$r=Math.PI/180,Ar=180/Math.PI;function Cs(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[s&255]+Re[s>>8&255]+Re[s>>16&255]+Re[s>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function Le(s,t,e){return Math.max(t,Math.min(e,s))}function Tu(s,t){return(s%t+t)%t}function Xr(s,t,e){return(1-e)*s+e*t}function rs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ze(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Nt{constructor(t=0,e=0){Nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,n,i,r,a,o,l,c){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],_=i[1],y=i[4],x=i[7],w=i[2],S=i[5],A=i[8];return r[0]=a*v+o*_+l*w,r[3]=a*m+o*y+l*S,r[6]=a*p+o*x+l*A,r[1]=c*v+h*_+u*w,r[4]=c*m+h*y+u*S,r[7]=c*p+h*x+u*A,r[2]=d*v+f*_+g*w,r[5]=d*m+f*y+g*S,r[8]=d*p+f*x+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(qr.makeScale(t,e)),this}rotate(t){return this.premultiply(qr.makeRotation(-t)),this}translate(t,e){return this.premultiply(qr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const qr=new qt;function ah(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Rr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Eu(){const s=Rr("canvas");return s.style.display="block",s}const vl={};function ps(s){s in vl||(vl[s]=!0,console.warn(s))}function Au(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ru(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Cu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Jt={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(s.r=Ln(s.r),s.g=Ln(s.g),s.b=Ln(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?Nr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ln(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ki(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const xl=[.64,.33,.3,.6,.15,.06],_l=[.2126,.7152,.0722],Ml=[.3127,.329],bl=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[Zi]:{primaries:xl,whitePoint:Ml,transfer:Nr,toXYZ:bl,fromXYZ:yl,luminanceCoefficients:_l,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:xl,whitePoint:Ml,transfer:se,toXYZ:bl,fromXYZ:yl,luminanceCoefficients:_l,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}});let mi;class Pu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{mi===void 0&&(mi=Rr("canvas")),mi.width=t.width,mi.height=t.height;const n=mi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=mi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Rr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ln(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ln(e[n]/255)*255):e[n]=Ln(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Lu=0;class oh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Cs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Yr(i[a].image)):r.push(Yr(i[a]))}else r=Yr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Yr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Pu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Du=0;class Ie extends Ji{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,n=si,i=si,r=fn,a=ri,o=ln,l=Dn,c=Ie.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Cs(),this.name="",this.source=new oh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tr:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tr:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=Yc;Ie.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,n=0,i=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(f+1)/2,w=(p+1)/2,S=(h+d)/4,A=(u+v)/4,P=(g+m)/4;return y>x&&y>w?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=S/n,r=A/n):x>w?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=S/i,r=P/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=A/r,i=P/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Iu extends Ji{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ie(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new oh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class je extends Iu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class lh extends Ie{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Uu extends Ie{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ps{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*v,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const w=Math.sqrt(y),S=Math.atan2(w,p*_);m=Math.sin(m*S)/w,o=Math.sin(o*S)/w}const x=o*_;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(t=0,e=0,n=0){H.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jr.copy(this).projectOnVector(t),this.sub(jr)}reflect(t){return this.sub(jr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jr=new H,Sl=new Ps;class hi{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,nn):nn.fromBufferAttribute(r,a),nn.applyMatrix4(t.matrixWorld),this.expandByPoint(nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ns.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ns.copy(n.boundingBox)),Ns.applyMatrix4(t.matrixWorld),this.union(Ns)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,nn),nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(as),Fs.subVectors(this.max,as),gi.subVectors(t.a,as),vi.subVectors(t.b,as),xi.subVectors(t.c,as),kn.subVectors(vi,gi),Nn.subVectors(xi,vi),Xn.subVectors(gi,xi);let e=[0,-kn.z,kn.y,0,-Nn.z,Nn.y,0,-Xn.z,Xn.y,kn.z,0,-kn.x,Nn.z,0,-Nn.x,Xn.z,0,-Xn.x,-kn.y,kn.x,0,-Nn.y,Nn.x,0,-Xn.y,Xn.x,0];return!Kr(e,gi,vi,xi,Fs)||(e=[1,0,0,0,1,0,0,0,1],!Kr(e,gi,vi,xi,Fs))?!1:(zs.crossVectors(kn,Nn),e=[zs.x,zs.y,zs.z],Kr(e,gi,vi,xi,Fs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const _n=[new H,new H,new H,new H,new H,new H,new H,new H],nn=new H,Ns=new hi,gi=new H,vi=new H,xi=new H,kn=new H,Nn=new H,Xn=new H,as=new H,Fs=new H,zs=new H,qn=new H;function Kr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){qn.fromArray(s,r);const o=i.x*Math.abs(qn.x)+i.y*Math.abs(qn.y)+i.z*Math.abs(qn.z),l=t.dot(qn),c=e.dot(qn),h=n.dot(qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const ku=new hi,os=new H,Zr=new H;class ui{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ku.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;os.subVectors(t,this.center);const e=os.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(os,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(os.copy(t.center).add(Zr)),this.expandByPoint(os.copy(t.center).sub(Zr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mn=new H,Jr=new H,Os=new H,Fn=new H,Qr=new H,Bs=new H,ta=new H;class Fo{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mn.copy(this.origin).addScaledVector(this.direction,e),Mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Jr.copy(t).add(e).multiplyScalar(.5),Os.copy(e).sub(t).normalize(),Fn.copy(this.origin).sub(Jr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Os),o=Fn.dot(this.direction),l=-Fn.dot(Os),c=Fn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Jr).addScaledVector(Os,d),f}intersectSphere(t,e){Mn.subVectors(t.center,this.origin);const n=Mn.dot(this.direction),i=Mn.dot(Mn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Mn)!==null}intersectTriangle(t,e,n,i,r){Qr.subVectors(e,t),Bs.subVectors(n,t),ta.crossVectors(Qr,Bs);let a=this.direction.dot(ta),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fn.subVectors(this.origin,t);const l=o*this.direction.dot(Bs.crossVectors(Fn,Bs));if(l<0)return null;const c=o*this.direction.dot(Qr.cross(Fn));if(c<0||l+c>a)return null;const h=-o*Fn.dot(ta);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,g,v,m){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,g,v,m)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/_i.setFromMatrixColumn(t,0).length(),r=1/_i.setFromMatrixColumn(t,1).length(),a=1/_i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nu,t,Fu)}lookAt(t,e,n){const i=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),zn.crossVectors(n,We),zn.lengthSq()===0&&(Math.abs(n.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),zn.crossVectors(n,We)),zn.normalize(),Hs.crossVectors(We,zn),i[0]=zn.x,i[4]=Hs.x,i[8]=We.x,i[1]=zn.y,i[5]=Hs.y,i[9]=We.y,i[2]=zn.z,i[6]=Hs.z,i[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],y=n[7],x=n[11],w=n[15],S=i[0],A=i[4],P=i[8],T=i[12],M=i[1],C=i[5],I=i[9],U=i[13],L=i[2],N=i[6],F=i[10],Y=i[14],V=i[3],rt=i[7],B=i[11],O=i[15];return r[0]=a*S+o*M+l*L+c*V,r[4]=a*A+o*C+l*N+c*rt,r[8]=a*P+o*I+l*F+c*B,r[12]=a*T+o*U+l*Y+c*O,r[1]=h*S+u*M+d*L+f*V,r[5]=h*A+u*C+d*N+f*rt,r[9]=h*P+u*I+d*F+f*B,r[13]=h*T+u*U+d*Y+f*O,r[2]=g*S+v*M+m*L+p*V,r[6]=g*A+v*C+m*N+p*rt,r[10]=g*P+v*I+m*F+p*B,r[14]=g*T+v*U+m*Y+p*O,r[3]=_*S+y*M+x*L+w*V,r[7]=_*A+y*C+x*N+w*rt,r[11]=_*P+y*I+x*F+w*B,r[15]=_*T+y*U+x*Y+w*O,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+v*(+e*l*f-e*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,y=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,x=h*v*c-g*u*c+g*o*f-a*v*f-h*o*p+a*u*p,w=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,S=e*_+n*y+i*x+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/S;return t[0]=_*A,t[1]=(v*d*r-u*m*r-v*i*f+n*m*f+u*i*p-n*d*p)*A,t[2]=(o*m*r-v*l*r+v*i*c-n*m*c-o*i*p+n*l*p)*A,t[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*A,t[4]=y*A,t[5]=(h*m*r-g*d*r+g*i*f-e*m*f-h*i*p+e*d*p)*A,t[6]=(g*l*r-a*m*r-g*i*c+e*m*c+a*i*p-e*l*p)*A,t[7]=(a*d*r-h*l*r+h*i*c-e*d*c-a*i*f+e*l*f)*A,t[8]=x*A,t[9]=(g*u*r-h*v*r-g*n*f+e*v*f+h*n*p-e*u*p)*A,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*A,t[12]=w*A,t[13]=(h*v*i-g*u*i+g*n*d-e*v*d-h*n*m+e*u*m)*A,t[14]=(g*o*i-a*v*i-g*n*l+e*v*l+a*n*m-e*o*m)*A,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,_=l*c,y=l*h,x=l*u,w=n.x,S=n.y,A=n.z;return i[0]=(1-(v+p))*w,i[1]=(f+x)*w,i[2]=(g-y)*w,i[3]=0,i[4]=(f-x)*S,i[5]=(1-(d+p))*S,i[6]=(m+_)*S,i[7]=0,i[8]=(g+y)*A,i[9]=(m-_)*A,i[10]=(1-(d+v))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=_i.set(i[0],i[1],i[2]).length();const a=_i.set(i[4],i[5],i[6]).length(),o=_i.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],sn.copy(this);const c=1/r,h=1/a,u=1/o;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=u,sn.elements[9]*=u,sn.elements[10]*=u,e.setFromRotationMatrix(sn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Cn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(o===Cn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Er)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Cn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),d=(e+t)*c,f=(n+i)*h;let g,v;if(o===Cn)g=(a+r)*u,v=-2*u;else if(o===Er)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const _i=new H,sn=new ce,Nu=new H(0,0,0),Fu=new H(1,1,1),zn=new H,Hs=new H,We=new H,wl=new ce,Tl=new Ps;class gn{constructor(t=0,e=0,n=0,i=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tl.setFromEuler(this),this.setFromQuaternion(Tl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class ch{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let zu=0;const El=new H,Mi=new Ps,bn=new ce,Gs=new H,ls=new H,Ou=new H,Bu=new Ps,Al=new H(1,0,0),Rl=new H(0,1,0),Cl=new H(0,0,1),Pl={type:"added"},Hu={type:"removed"},bi={type:"childadded",child:null},ea={type:"childremoved",child:null};class ve extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new H,e=new gn,n=new Ps,i=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ce},normalMatrix:{value:new qt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mi.setFromAxisAngle(t,e),this.quaternion.multiply(Mi),this}rotateOnWorldAxis(t,e){return Mi.setFromAxisAngle(t,e),this.quaternion.premultiply(Mi),this}rotateX(t){return this.rotateOnAxis(Al,t)}rotateY(t){return this.rotateOnAxis(Rl,t)}rotateZ(t){return this.rotateOnAxis(Cl,t)}translateOnAxis(t,e){return El.copy(t).applyQuaternion(this.quaternion),this.position.add(El.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Al,t)}translateY(t){return this.translateOnAxis(Rl,t)}translateZ(t){return this.translateOnAxis(Cl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gs.copy(t):Gs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(ls,Gs,this.up):bn.lookAt(Gs,ls,this.up),this.quaternion.setFromRotationMatrix(bn),i&&(bn.extractRotation(i.matrixWorld),Mi.setFromRotationMatrix(bn),this.quaternion.premultiply(Mi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pl),bi.child=t,this.dispatchEvent(bi),bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hu),ea.child=t,this.dispatchEvent(ea),ea.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pl),bi.child=t,this.dispatchEvent(bi),bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,t,Ou),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,Bu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ve.DEFAULT_UP=new H(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const rn=new H,yn=new H,na=new H,Sn=new H,yi=new H,Si=new H,Ll=new H,ia=new H,sa=new H,ra=new H,aa=new le,oa=new le,la=new le;class on{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),rn.subVectors(t,e),i.cross(rn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){rn.subVectors(i,e),yn.subVectors(n,e),na.subVectors(t,e);const a=rn.dot(rn),o=rn.dot(yn),l=rn.dot(na),c=yn.dot(yn),h=yn.dot(na),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Sn.x),l.addScaledVector(a,Sn.y),l.addScaledVector(o,Sn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return aa.setScalar(0),oa.setScalar(0),la.setScalar(0),aa.fromBufferAttribute(t,e),oa.fromBufferAttribute(t,n),la.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(aa,r.x),a.addScaledVector(oa,r.y),a.addScaledVector(la,r.z),a}static isFrontFacing(t,e,n,i){return rn.subVectors(n,e),yn.subVectors(t,e),rn.cross(yn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),rn.cross(yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return on.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return on.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return on.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return on.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return on.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;yi.subVectors(i,n),Si.subVectors(r,n),ia.subVectors(t,n);const l=yi.dot(ia),c=Si.dot(ia);if(l<=0&&c<=0)return e.copy(n);sa.subVectors(t,i);const h=yi.dot(sa),u=Si.dot(sa);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(yi,a);ra.subVectors(t,r);const f=yi.dot(ra),g=Si.dot(ra);if(g>=0&&f<=g)return e.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Si,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ll.subVectors(r,i),o=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Ll,o);const p=1/(m+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(yi,a).addScaledVector(Si,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function ca(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=Tu(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ca(a,r,t+1/3),this.g=ca(a,r,t),this.b=ca(a,r,t-1/3)}return Jt.toWorkingColorSpace(this,i),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const n=hh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}copyLinearToSRGB(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return Jt.fromWorkingColorSpace(Ce.copy(this),t),Math.round(Le(Ce.r*255,0,255))*65536+Math.round(Le(Ce.g*255,0,255))*256+Math.round(Le(Ce.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Ce.copy(this),e);const n=Ce.r,i=Ce.g,r=Ce.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Pe){Jt.fromWorkingColorSpace(Ce.copy(this),t);const e=Ce.r,n=Ce.g,i=Ce.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(Vs);const n=Xr(On.h,Vs.h,e),i=Xr(On.s,Vs.s,e),r=Xr(On.l,Vs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new Lt;Lt.NAMES=hh;let Gu=0;class di extends Ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Cs(),this.name="",this.blending=Ii,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=Ua,this.blendEquation=ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pi,this.stencilZFail=pi,this.stencilZPass=pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ia&&(n.blendSrc=this.blendSrc),this.blendDst!==Ua&&(n.blendDst=this.blendDst),this.blendEquation!==ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Qe extends di{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new H,Ws=new Nt;class xe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ml,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ws.fromBufferAttribute(this,e),Ws.applyMatrix3(t),this.setXY(e,Ws.x,Ws.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=rs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=rs(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=rs(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=rs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=rs(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),i=ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),i=ze(i,this.array),r=ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ml&&(t.usage=this.usage),t}}class uh extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class dh extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Wt extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Vu=0;const Ze=new ce,ha=new ve,wi=new H,$e=new hi,cs=new hi,Se=new H;class oe extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ah(t)?dh:uh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return ha.lookAt(t),ha.updateMatrix(),this.applyMatrix4(ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wi).negate(),this.translate(wi.x,wi.y,wi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Se.addVectors($e.min,cs.min),$e.expandByPoint(Se),Se.addVectors($e.max,cs.max),$e.expandByPoint(Se)):($e.expandByPoint(cs.min),$e.expandByPoint(cs.max))}$e.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Se.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Se));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Se.fromBufferAttribute(o,c),l&&(wi.fromBufferAttribute(t,c),Se.add(wi)),i=Math.max(i,n.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new H,l[P]=new H;const c=new H,h=new H,u=new H,d=new Nt,f=new Nt,g=new Nt,v=new H,m=new H;function p(P,T,M){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),o[P].add(v),o[T].add(v),o[M].add(v),l[P].add(m),l[T].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,T=_.length;P<T;++P){const M=_[P],C=M.start,I=M.count;for(let U=C,L=C+I;U<L;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const y=new H,x=new H,w=new H,S=new H;function A(P){w.fromBufferAttribute(i,P),S.copy(w);const T=o[P];y.copy(T),y.sub(w.multiplyScalar(w.dot(T))).normalize(),x.crossVectors(S,T);const C=x.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,C)}for(let P=0,T=_.length;P<T;++P){const M=_[P],C=M.start,I=M.count;for(let U=C,L=C+I;U<L;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Se.fromBufferAttribute(t,e),Se.normalize(),t.setXYZ(e,Se.x,Se.y,Se.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new xe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new oe,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dl=new ce,Yn=new Fo,$s=new ui,Il=new H,Xs=new H,qs=new H,Ys=new H,ua=new H,js=new H,Ul=new H,Ks=new H;class It extends ve{constructor(t=new oe,e=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){js.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(ua.fromBufferAttribute(u,t),a?js.addScaledVector(ua,h):js.addScaledVector(ua.sub(e),h))}e.add(js)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(r),Yn.copy(t.ray).recast(t.near),!($s.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere($s,Il)===null||Yn.origin.distanceToSquared(Il)>(t.far-t.near)**2))&&(Dl.copy(r).invert(),Yn.copy(t.ray).applyMatrix4(Dl),!(n.boundingBox!==null&&Yn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,w=y;x<w;x+=3){const S=o.getX(x),A=o.getX(x+1),P=o.getX(x+2);i=Zs(this,p,t,n,c,h,u,S,A,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);i=Zs(this,a,t,n,c,h,u,_,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,w=y;x<w;x+=3){const S=x,A=x+1,P=x+2;i=Zs(this,p,t,n,c,h,u,S,A,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=m,y=m+1,x=m+2;i=Zs(this,a,t,n,c,h,u,_,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Wu(s,t,e,n,i,r,a,o){let l;if(t.side===Ne?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Wn,o),l===null)return null;Ks.copy(o),Ks.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Ks);return c<e.near||c>e.far?null:{distance:c,point:Ks.clone(),object:s}}function Zs(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Xs),s.getVertexPosition(l,qs),s.getVertexPosition(c,Ys);const h=Wu(s,t,e,n,Xs,qs,Ys,Ul);if(h){const u=new H;on.getBarycoord(Ul,Xs,qs,Ys,u),i&&(h.uv=on.getInterpolatedAttribute(i,o,l,c,u,new Nt)),r&&(h.uv1=on.getInterpolatedAttribute(r,o,l,c,u,new Nt)),a&&(h.normal=on.getInterpolatedAttribute(a,o,l,c,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new H,materialIndex:0};on.getNormal(Xs,qs,Ys,d.normal),h.face=d,h.barycoord=u}return h}class ae extends oe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function g(v,m,p,_,y,x,w,S,A,P,T){const M=x/A,C=w/P,I=x/2,U=w/2,L=S/2,N=A+1,F=P+1;let Y=0,V=0;const rt=new H;for(let B=0;B<F;B++){const O=B*C-U;for(let K=0;K<N;K++){const ut=K*M-I;rt[v]=ut*_,rt[m]=O*y,rt[p]=L,c.push(rt.x,rt.y,rt.z),rt[v]=0,rt[m]=0,rt[p]=S>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(K/A),u.push(1-B/P),Y+=1}}for(let B=0;B<P;B++)for(let O=0;O<A;O++){const K=d+O+N*B,ut=d+O+N*(B+1),D=d+(O+1)+N*(B+1),W=d+(O+1)+N*B;l.push(K,ut,W),l.push(ut,D,W),V+=6}o.addGroup(f,V,T),f+=V,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ae(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Xi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ke(s){const t={};for(let e=0;e<s.length;e++){const n=Xi(s[e]);for(const i in n)t[i]=n[i]}return t}function $u(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function fh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const Ts={clone:Xi,merge:ke};var Xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Me extends di{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xu,this.fragmentShader=qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xi(t.uniforms),this.uniformsGroups=$u(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ph extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Cn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bn=new H,kl=new Nt,Nl=new Nt;class De extends ph{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,kl,Nl),e.subVectors(Nl,kl)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($r*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ti=-90,Ei=1;class Yu extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new De(Ti,Ei,t,e);i.layers=this.layers,this.add(i);const r=new De(Ti,Ei,t,e);r.layers=this.layers,this.add(r);const a=new De(Ti,Ei,t,e);a.layers=this.layers,this.add(a);const o=new De(Ti,Ei,t,e);o.layers=this.layers,this.add(o);const l=new De(Ti,Ei,t,e);l.layers=this.layers,this.add(l);const c=new De(Ti,Ei,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class mh extends Ie{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Gi,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ju extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new mh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ae(5,5,5),r=new Me({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:Pn});r.uniforms.tEquirect.value=e;const a=new It(i,r),o=e.minFilter;return e.minFilter===ri&&(e.minFilter=fn),new Yu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const da=new H,Ku=new H,Zu=new qt;class Qn{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=da.subVectors(n,e).cross(Ku.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(da),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Zu.getNormalMatrix(t),i=this.coplanarPoint(da).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const jn=new ui,Js=new H;class zo{constructor(t=new Qn,e=new Qn,n=new Qn,i=new Qn,r=new Qn,a=new Qn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],v=i[10],m=i[11],p=i[12],_=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-r,d-c,m-f,x-p).normalize(),n[1].setComponents(l+r,d+c,m+f,x+p).normalize(),n[2].setComponents(l+a,d+h,m+g,x+_).normalize(),n[3].setComponents(l-a,d-h,m-g,x-_).normalize(),n[4].setComponents(l-o,d-u,m-v,x-y).normalize(),e===Cn)n[5].setComponents(l+o,d+u,m+v,x+y).normalize();else if(e===Er)n[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(jn)}intersectsSprite(t){return jn.center.set(0,0,0),jn.radius=.7071067811865476,jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(jn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Js.x=i.normal.x>0?t.max.x:t.min.x,Js.y=i.normal.y>0?t.max.y:t.min.y,Js.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Js)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function gh(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Ju(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}class Ee extends oe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const _=p*d-a;for(let y=0;y<c;y++){const x=y*u-r;g.push(x,-_,0),v.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const y=_+c*p,x=_+c*(p+1),w=_+1+c*(p+1),S=_+1+c*p;f.push(y,x,S),f.push(x,w,S)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.width,t.height,t.widthSegments,t.heightSegments)}}var Qu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,td=`#ifdef USE_ALPHAHASH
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
#endif`,ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rd=`#ifdef USE_AOMAP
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
#endif`,ad=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,od=`#ifdef USE_BATCHING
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
#endif`,ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dd=`#ifdef USE_IRIDESCENCE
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
#endif`,fd=`#ifdef USE_BUMPMAP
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
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yd=`#define PI 3.141592653589793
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
} // validated`,Sd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wd=`vec3 transformedNormal = objectNormal;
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
#endif`,Td=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ed=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ad=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Dd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Id=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Od=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bd=`#ifdef USE_GRADIENTMAP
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
}`,Hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wd=`uniform bool receiveShadow;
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
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Xd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kd=`PhysicalMaterial material;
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
#endif`,Zd=`struct PhysicalMaterial {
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
}`,Jd=`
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
#endif`,Qd=`#if defined( RE_IndirectDiffuse )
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
#endif`,tf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ef=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,af=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,of=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cf=`#if defined( USE_POINTS_UV )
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
#endif`,hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,df=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ff=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mf=`#ifdef USE_MORPHTARGETS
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
#endif`,gf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yf=`#ifdef USE_NORMALMAP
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
#endif`,Sf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ef=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Af=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Df=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,If=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ff=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zf=`float getShadowMask() {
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
}`,Of=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bf=`#ifdef USE_SKINNING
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
#endif`,Hf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gf=`#ifdef USE_SKINNING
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
#endif`,Vf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$f=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qf=`#ifdef USE_TRANSMISSION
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
#endif`,Yf=`#ifdef USE_TRANSMISSION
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tp=`uniform sampler2D t2D;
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,np=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rp=`#include <common>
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
}`,ap=`#if DEPTH_PACKING == 3200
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
}`,op=`#define DISTANCE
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
}`,lp=`#define DISTANCE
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,up=`uniform float scale;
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
}`,dp=`uniform vec3 diffuse;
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
}`,fp=`#include <common>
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
}`,pp=`uniform vec3 diffuse;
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
}`,mp=`#define LAMBERT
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
}`,gp=`#define LAMBERT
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
}`,vp=`#define MATCAP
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
}`,xp=`#define MATCAP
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
}`,_p=`#define NORMAL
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
}`,Mp=`#define NORMAL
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
}`,bp=`#define PHONG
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
}`,yp=`#define PHONG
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
}`,Sp=`#define STANDARD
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
}`,wp=`#define STANDARD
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
}`,Tp=`#define TOON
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
}`,Ep=`#define TOON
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
}`,Ap=`uniform float size;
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Cp=`#include <common>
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
}`,Pp=`uniform vec3 color;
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
}`,Lp=`uniform float rotation;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Qu,alphahash_pars_fragment:td,alphamap_fragment:ed,alphamap_pars_fragment:nd,alphatest_fragment:id,alphatest_pars_fragment:sd,aomap_fragment:rd,aomap_pars_fragment:ad,batching_pars_vertex:od,batching_vertex:ld,begin_vertex:cd,beginnormal_vertex:hd,bsdfs:ud,iridescence_fragment:dd,bumpmap_pars_fragment:fd,clipping_planes_fragment:pd,clipping_planes_pars_fragment:md,clipping_planes_pars_vertex:gd,clipping_planes_vertex:vd,color_fragment:xd,color_pars_fragment:_d,color_pars_vertex:Md,color_vertex:bd,common:yd,cube_uv_reflection_fragment:Sd,defaultnormal_vertex:wd,displacementmap_pars_vertex:Td,displacementmap_vertex:Ed,emissivemap_fragment:Ad,emissivemap_pars_fragment:Rd,colorspace_fragment:Cd,colorspace_pars_fragment:Pd,envmap_fragment:Ld,envmap_common_pars_fragment:Dd,envmap_pars_fragment:Id,envmap_pars_vertex:Ud,envmap_physical_pars_fragment:$d,envmap_vertex:kd,fog_vertex:Nd,fog_pars_vertex:Fd,fog_fragment:zd,fog_pars_fragment:Od,gradientmap_pars_fragment:Bd,lightmap_pars_fragment:Hd,lights_lambert_fragment:Gd,lights_lambert_pars_fragment:Vd,lights_pars_begin:Wd,lights_toon_fragment:Xd,lights_toon_pars_fragment:qd,lights_phong_fragment:Yd,lights_phong_pars_fragment:jd,lights_physical_fragment:Kd,lights_physical_pars_fragment:Zd,lights_fragment_begin:Jd,lights_fragment_maps:Qd,lights_fragment_end:tf,logdepthbuf_fragment:ef,logdepthbuf_pars_fragment:nf,logdepthbuf_pars_vertex:sf,logdepthbuf_vertex:rf,map_fragment:af,map_pars_fragment:of,map_particle_fragment:lf,map_particle_pars_fragment:cf,metalnessmap_fragment:hf,metalnessmap_pars_fragment:uf,morphinstance_vertex:df,morphcolor_vertex:ff,morphnormal_vertex:pf,morphtarget_pars_vertex:mf,morphtarget_vertex:gf,normal_fragment_begin:vf,normal_fragment_maps:xf,normal_pars_fragment:_f,normal_pars_vertex:Mf,normal_vertex:bf,normalmap_pars_fragment:yf,clearcoat_normal_fragment_begin:Sf,clearcoat_normal_fragment_maps:wf,clearcoat_pars_fragment:Tf,iridescence_pars_fragment:Ef,opaque_fragment:Af,packing:Rf,premultiplied_alpha_fragment:Cf,project_vertex:Pf,dithering_fragment:Lf,dithering_pars_fragment:Df,roughnessmap_fragment:If,roughnessmap_pars_fragment:Uf,shadowmap_pars_fragment:kf,shadowmap_pars_vertex:Nf,shadowmap_vertex:Ff,shadowmask_pars_fragment:zf,skinbase_vertex:Of,skinning_pars_vertex:Bf,skinning_vertex:Hf,skinnormal_vertex:Gf,specularmap_fragment:Vf,specularmap_pars_fragment:Wf,tonemapping_fragment:$f,tonemapping_pars_fragment:Xf,transmission_fragment:qf,transmission_pars_fragment:Yf,uv_pars_fragment:jf,uv_pars_vertex:Kf,uv_vertex:Zf,worldpos_vertex:Jf,background_vert:Qf,background_frag:tp,backgroundCube_vert:ep,backgroundCube_frag:np,cube_vert:ip,cube_frag:sp,depth_vert:rp,depth_frag:ap,distanceRGBA_vert:op,distanceRGBA_frag:lp,equirect_vert:cp,equirect_frag:hp,linedashed_vert:up,linedashed_frag:dp,meshbasic_vert:fp,meshbasic_frag:pp,meshlambert_vert:mp,meshlambert_frag:gp,meshmatcap_vert:vp,meshmatcap_frag:xp,meshnormal_vert:_p,meshnormal_frag:Mp,meshphong_vert:bp,meshphong_frag:yp,meshphysical_vert:Sp,meshphysical_frag:wp,meshtoon_vert:Tp,meshtoon_frag:Ep,points_vert:Ap,points_frag:Rp,shadow_vert:Cp,shadow_frag:Pp,sprite_vert:Lp,sprite_frag:Dp},St={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},un={basic:{uniforms:ke([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:ke([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:ke([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:ke([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:ke([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:ke([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:ke([St.points,St.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:ke([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:ke([St.common,St.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:ke([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:ke([St.sprite,St.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:ke([St.common,St.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:ke([St.lights,St.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};un.physical={uniforms:ke([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Qs={r:0,b:0,g:0},Kn=new gn,Ip=new ce;function Up(s,t,e,n,i,r,a){const o=new Lt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function v(_){let y=!1;const x=g(_);x===null?p(o,l):x&&x.isColor&&(p(x,1),y=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,y){const x=g(y);x&&(x.isCubeTexture||x.mapping===kr)?(h===void 0&&(h=new It(new ae(1,1,1),new Me({name:"BackgroundCubeMaterial",uniforms:Xi(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Kn.copy(y.backgroundRotation),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ip.makeRotationFromEuler(Kn)),h.material.toneMapped=Jt.getTransfer(x.colorSpace)!==se,(u!==x||d!==x.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new It(new Ee(2,2),new Me({name:"BackgroundMaterial",uniforms:Xi(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(x.colorSpace)!==se,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(Qs,fh(s)),n.buffers.color.setClear(Qs.r,Qs.g,Qs.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:v,addToRenderList:m}}function kp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(M,C,I,U,L){let N=!1;const F=u(U,I,C);r!==F&&(r=F,c(r.object)),N=f(M,U,I,L),N&&g(M,U,I,L),L!==null&&t.update(L,s.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,x(M,C,I,U),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,C,I){const U=I.wireframe===!0;let L=n[M.id];L===void 0&&(L={},n[M.id]=L);let N=L[C.id];N===void 0&&(N={},L[C.id]=N);let F=N[U];return F===void 0&&(F=d(l()),N[U]=F),F}function d(M){const C=[],I=[],U=[];for(let L=0;L<e;L++)C[L]=0,I[L]=0,U[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:U,object:M,attributes:{},index:null}}function f(M,C,I,U){const L=r.attributes,N=C.attributes;let F=0;const Y=I.getAttributes();for(const V in Y)if(Y[V].location>=0){const B=L[V];let O=N[V];if(O===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(O=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(O=M.instanceColor)),B===void 0||B.attribute!==O||O&&B.data!==O.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function g(M,C,I,U){const L={},N=C.attributes;let F=0;const Y=I.getAttributes();for(const V in Y)if(Y[V].location>=0){let B=N[V];B===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(B=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(B=M.instanceColor));const O={};O.attribute=B,B&&B.data&&(O.data=B.data),L[V]=O,F++}r.attributes=L,r.attributesNum=F,r.index=U}function v(){const M=r.newAttributes;for(let C=0,I=M.length;C<I;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){const I=r.newAttributes,U=r.enabledAttributes,L=r.attributeDivisors;I[M]=1,U[M]===0&&(s.enableVertexAttribArray(M),U[M]=1),L[M]!==C&&(s.vertexAttribDivisor(M,C),L[M]=C)}function _(){const M=r.newAttributes,C=r.enabledAttributes;for(let I=0,U=C.length;I<U;I++)C[I]!==M[I]&&(s.disableVertexAttribArray(I),C[I]=0)}function y(M,C,I,U,L,N,F){F===!0?s.vertexAttribIPointer(M,C,I,L,N):s.vertexAttribPointer(M,C,I,U,L,N)}function x(M,C,I,U){v();const L=U.attributes,N=I.getAttributes(),F=C.defaultAttributeValues;for(const Y in N){const V=N[Y];if(V.location>=0){let rt=L[Y];if(rt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),rt!==void 0){const B=rt.normalized,O=rt.itemSize,K=t.get(rt);if(K===void 0)continue;const ut=K.buffer,D=K.type,W=K.bytesPerElement,ht=D===s.INT||D===s.UNSIGNED_INT||rt.gpuType===Po;if(rt.isInterleavedBufferAttribute){const at=rt.data,xt=at.stride,At=rt.offset;if(at.isInstancedInterleavedBuffer){for(let Ft=0;Ft<V.locationSize;Ft++)p(V.location+Ft,at.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ft=0;Ft<V.locationSize;Ft++)m(V.location+Ft);s.bindBuffer(s.ARRAY_BUFFER,ut);for(let Ft=0;Ft<V.locationSize;Ft++)y(V.location+Ft,O/V.locationSize,D,B,xt*W,(At+O/V.locationSize*Ft)*W,ht)}else{if(rt.isInstancedBufferAttribute){for(let at=0;at<V.locationSize;at++)p(V.location+at,rt.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let at=0;at<V.locationSize;at++)m(V.location+at);s.bindBuffer(s.ARRAY_BUFFER,ut);for(let at=0;at<V.locationSize;at++)y(V.location+at,O/V.locationSize,D,B,O*W,O/V.locationSize*at*W,ht)}}else if(F!==void 0){const B=F[Y];if(B!==void 0)switch(B.length){case 2:s.vertexAttrib2fv(V.location,B);break;case 3:s.vertexAttrib3fv(V.location,B);break;case 4:s.vertexAttrib4fv(V.location,B);break;default:s.vertexAttrib1fv(V.location,B)}}}}_()}function w(){P();for(const M in n){const C=n[M];for(const I in C){const U=C[I];for(const L in U)h(U[L].object),delete U[L];delete C[I]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;const C=n[M.id];for(const I in C){const U=C[I];for(const L in U)h(U[L].object),delete U[L];delete C[I]}delete n[M.id]}function A(M){for(const C in n){const I=n[C];if(I[M.id]===void 0)continue;const U=I[M.id];for(const L in U)h(U[L].object),delete U[L];delete I[M.id]}}function P(){T(),a=!0,r!==i&&(r=i,c(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Np(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Fp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==ln&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const P=A===cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Dn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==pn&&!P)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:w,maxSamples:S}}function zp(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Qn,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const _=r?0:n,y=_*4;let x=p.clippingState||null;l.value=x,x=h(g,d,y,f);for(let w=0;w!==y;++w)x[w]=e[w];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==v;++y,x+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Op(s){let t=new WeakMap;function e(a,o){return o===Ga?a.mapping=Gi:o===Va&&(a.mapping=Vi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ga||o===Va)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new ju(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Fr extends ph{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ci=4,Fl=[.125,.215,.35,.446,.526,.582],ni=20,fa=new Fr,zl=new Lt;let pa=null,ma=0,ga=0,va=!1;const ti=(1+Math.sqrt(5))/2,Ai=1/ti,Ol=[new H(-ti,Ai,0),new H(ti,Ai,0),new H(-Ai,0,ti),new H(Ai,0,ti),new H(0,ti,-Ai),new H(0,ti,Ai),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)];class Cr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pa,ma,ga),this._renderer.xr.enabled=va,t.scissorTest=!1,tr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gi||t.mapping===Vi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:cn,format:ln,colorSpace:Zi,depthBuffer:!1},i=Bl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bp(r)),this._blurMaterial=Hp(r,t,e)}return i}_compileMaterial(t){const e=new It(this._lodPlanes[0],t);this._renderer.compile(e,fa)}_sceneToCubeUV(t,e,n,i){const o=new De(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(zl),h.toneMapping=Vn,h.autoClear=!1;const f=new Qe({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),g=new It(new ae,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(zl),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const y=this._cubeSize;tr(i,_*y,p>2?y:0,y,y),h.setRenderTarget(i),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Gi||t.mapping===Vi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hl());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new It(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;tr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,fa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ol[(i-r-1)%Ol.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new It(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ni-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):ni;m>ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ni}`);const p=[];let _=0;for(let A=0;A<ni;++A){const P=A/v,T=Math.exp(-P*P/2);p.push(T),A===0?_+=T:A<m&&(_+=2*T)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const x=this._sizeLods[i],w=3*x*(i>y-Ci?i-y+Ci:0),S=4*(this._cubeSize-x);tr(e,w,S,3*x,2*x),l.setRenderTarget(e),l.render(u,fa)}}function Bp(s){const t=[],e=[],n=[];let i=s;const r=s-Ci+1+Fl.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Ci?l=Fl[a-s+Ci-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let S=0;S<f;S++){const A=S%3*2/3-1,P=S>2?0:-1,T=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];_.set(T,v*g*S),y.set(d,m*g*S);const M=[S,S,S,S,S,S];x.set(M,p*g*S)}const w=new oe;w.setAttribute("position",new xe(_,v)),w.setAttribute("uv",new xe(y,m)),w.setAttribute("faceIndex",new xe(x,p)),t.push(w),i>Ci&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Bl(s,t,e){const n=new je(s,t,e);return n.texture.mapping=kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Hp(s,t,e){const n=new Float32Array(ni),i=new H(0,1,0);return new Me({name:"SphericalGaussianBlur",defines:{n:ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Oo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Hl(){return new Me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Gl(){return new Me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Oo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Gp(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ga||l===Va,h=l===Gi||l===Vi;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Cr(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Cr(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Vp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ps("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Wp(s,t,e,n){const i={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],s.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let y=0,x=_.length;y<x;y+=3){const w=_[y+0],S=_[y+1],A=_[y+2];d.push(w,S,S,A,A,w)}}else if(g!==void 0){const _=g.array;v=g.version;for(let y=0,x=_.length/3-1;y<x;y+=3){const w=y+0,S=y+1,A=y+2;d.push(w,S,S,A,A,w)}}else return;const m=new(ah(d)?dh:uh)(d,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function $p(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*v[_];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Xp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function qp(s,t,e){const n=new WeakMap,i=new le;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let T=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let x=o.attributes.position.count*y,w=1;x>t.maxTextureSize&&(w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const S=new Float32Array(x*w*4*u),A=new lh(S,x,w,u);A.type=pn,A.needsUpdate=!0;const P=y*4;for(let M=0;M<u;M++){const C=m[M],I=p[M],U=_[M],L=x*w*4*M;for(let N=0;N<C.count;N++){const F=N*P;f===!0&&(i.fromBufferAttribute(C,N),S[L+F+0]=i.x,S[L+F+1]=i.y,S[L+F+2]=i.z,S[L+F+3]=0),g===!0&&(i.fromBufferAttribute(I,N),S[L+F+4]=i.x,S[L+F+5]=i.y,S[L+F+6]=i.z,S[L+F+7]=0),v===!0&&(i.fromBufferAttribute(U,N),S[L+F+8]=i.x,S[L+F+9]=i.y,S[L+F+10]=i.z,S[L+F+11]=U.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new Nt(x,w)},n.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Yp(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class vh extends Ie{constructor(t,e,n,i,r,a,o,l,c,h=Ui){if(h!==Ui&&h!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ui&&(n=li),n===void 0&&h===$i&&(n=Wi),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ye,this.minFilter=l!==void 0?l:Ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const xh=new Ie,Vl=new vh(1,1),_h=new lh,Mh=new Uu,bh=new mh,Wl=[],$l=[],Xl=new Float32Array(16),ql=new Float32Array(9),Yl=new Float32Array(4);function Qi(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Wl[i];if(r===void 0&&(r=new Float32Array(i),Wl[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function be(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ye(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function zr(s,t){let e=$l[t];e===void 0&&(e=new Int32Array(t),$l[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function jp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Kp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2fv(this.addr,t),ye(e,t)}}function Zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;s.uniform3fv(this.addr,t),ye(e,t)}}function Jp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4fv(this.addr,t),ye(e,t)}}function Qp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(be(e,n))return;Yl.set(n),s.uniformMatrix2fv(this.addr,!1,Yl),ye(e,n)}}function tm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(be(e,n))return;ql.set(n),s.uniformMatrix3fv(this.addr,!1,ql),ye(e,n)}}function em(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(be(e,n))return;Xl.set(n),s.uniformMatrix4fv(this.addr,!1,Xl),ye(e,n)}}function nm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function im(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2iv(this.addr,t),ye(e,t)}}function sm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3iv(this.addr,t),ye(e,t)}}function rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4iv(this.addr,t),ye(e,t)}}function am(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2uiv(this.addr,t),ye(e,t)}}function lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3uiv(this.addr,t),ye(e,t)}}function cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4uiv(this.addr,t),ye(e,t)}}function hm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Vl.compareFunction=rh,r=Vl):r=xh,e.setTexture2D(t||r,i)}function um(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Mh,i)}function dm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||bh,i)}function fm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||_h,i)}function pm(s){switch(s){case 5126:return jp;case 35664:return Kp;case 35665:return Zp;case 35666:return Jp;case 35674:return Qp;case 35675:return tm;case 35676:return em;case 5124:case 35670:return nm;case 35667:case 35671:return im;case 35668:case 35672:return sm;case 35669:case 35673:return rm;case 5125:return am;case 36294:return om;case 36295:return lm;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return hm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return fm}}function mm(s,t){s.uniform1fv(this.addr,t)}function gm(s,t){const e=Qi(t,this.size,2);s.uniform2fv(this.addr,e)}function vm(s,t){const e=Qi(t,this.size,3);s.uniform3fv(this.addr,e)}function xm(s,t){const e=Qi(t,this.size,4);s.uniform4fv(this.addr,e)}function _m(s,t){const e=Qi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Mm(s,t){const e=Qi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function bm(s,t){const e=Qi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ym(s,t){s.uniform1iv(this.addr,t)}function Sm(s,t){s.uniform2iv(this.addr,t)}function wm(s,t){s.uniform3iv(this.addr,t)}function Tm(s,t){s.uniform4iv(this.addr,t)}function Em(s,t){s.uniform1uiv(this.addr,t)}function Am(s,t){s.uniform2uiv(this.addr,t)}function Rm(s,t){s.uniform3uiv(this.addr,t)}function Cm(s,t){s.uniform4uiv(this.addr,t)}function Pm(s,t,e){const n=this.cache,i=t.length,r=zr(e,i);be(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||xh,r[a])}function Lm(s,t,e){const n=this.cache,i=t.length,r=zr(e,i);be(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Mh,r[a])}function Dm(s,t,e){const n=this.cache,i=t.length,r=zr(e,i);be(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||bh,r[a])}function Im(s,t,e){const n=this.cache,i=t.length,r=zr(e,i);be(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||_h,r[a])}function Um(s){switch(s){case 5126:return mm;case 35664:return gm;case 35665:return vm;case 35666:return xm;case 35674:return _m;case 35675:return Mm;case 35676:return bm;case 5124:case 35670:return ym;case 35667:case 35671:return Sm;case 35668:case 35672:return wm;case 35669:case 35673:return Tm;case 5125:return Em;case 36294:return Am;case 36295:return Rm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Im}}class km{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pm(e.type)}}class Nm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Um(e.type)}}class Fm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const xa=/(\w+)(\])?(\[|\.)?/g;function jl(s,t){s.seq.push(t),s.map[t.id]=t}function zm(s,t,e){const n=s.name,i=n.length;for(xa.lastIndex=0;;){const r=xa.exec(n),a=xa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){jl(e,c===void 0?new km(o,s,t):new Nm(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Fm(o),jl(e,u)),e=u}}}class xr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);zm(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Kl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Om=37297;let Bm=0;function Hm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Zl=new qt;function Gm(s){Jt._getMatrix(Zl,Jt.workingColorSpace,s);const t=`mat3( ${Zl.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(s)){case Nr:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Jl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Hm(s.getShaderSource(t),a)}else return i}function Vm(s,t){const e=Gm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wm(s,t){let e;switch(t){case Vc:e="Linear";break;case Wc:e="Reinhard";break;case $c:e="Cineon";break;case Co:e="ACESFilmic";break;case Xc:e="AgX";break;case qc:e="Neutral";break;case fu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const er=new H;function $m(){Jt.getLuminanceCoefficients(er);const s=er.x.toFixed(4),t=er.y.toFixed(4),e=er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ms).join(`
`)}function qm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ym(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ms(s){return s!==""}function Ql(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const jm=/^[ \t]*#include +<([\w\d./]+)>/gm;function xo(s){return s.replace(jm,Zm)}const Km=new Map;function Zm(s,t){let e=Yt[t];if(e===void 0){const n=Km.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return xo(e)}const Jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ec(s){return s.replace(Jm,Qm)}function Qm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function nc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function t0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Hc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Xh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===En&&(t="SHADOWMAP_TYPE_VSM"),t}function e0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Gi:case Vi:t="ENVMAP_TYPE_CUBE";break;case kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function n0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Vi:t="ENVMAP_MODE_REFRACTION";break}return t}function i0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Gc:t="ENVMAP_BLENDING_MULTIPLY";break;case uu:t="ENVMAP_BLENDING_MIX";break;case du:t="ENVMAP_BLENDING_ADD";break}return t}function s0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function r0(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=t0(e),c=e0(e),h=n0(e),u=i0(e),d=s0(e),f=Xm(e),g=qm(r),v=i.createProgram();let m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ms).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ms).join(`
`),p.length>0&&(p+=`
`)):(m=[nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ms).join(`
`),p=[nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?Wm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Vm("linearToOutputTexel",e.outputColorSpace),$m(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ms).join(`
`)),a=xo(a),a=Ql(a,e),a=tc(a,e),o=xo(o),o=Ql(o,e),o=tc(o,e),a=ec(a),o=ec(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=_+m+a,x=_+p+o,w=Kl(i,i.VERTEX_SHADER,y),S=Kl(i,i.FRAGMENT_SHADER,x);i.attachShader(v,w),i.attachShader(v,S),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(C){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(v).trim(),U=i.getShaderInfoLog(w).trim(),L=i.getShaderInfoLog(S).trim();let N=!0,F=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(N=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,w,S);else{const Y=Jl(i,w,"vertex"),V=Jl(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+Y+`
`+V)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||L==="")&&(F=!1);F&&(C.diagnostics={runnable:N,programLog:I,vertexShader:{log:U,prefix:m},fragmentShader:{log:L,prefix:p}})}i.deleteShader(w),i.deleteShader(S),P=new xr(i,v),T=Ym(i,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,Om)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=S,this}let a0=0;class o0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new l0(t),e.set(t,n)),n}}class l0{constructor(t){this.id=a0++,this.code=t,this.usedTimes=0}}function c0(s,t,e,n,i,r,a){const o=new ch,l=new o0,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,M,C,I,U){const L=I.fog,N=U.geometry,F=T.isMeshStandardMaterial?I.environment:null,Y=(T.isMeshStandardMaterial?e:t).get(T.envMap||F),V=Y&&Y.mapping===kr?Y.image.height:null,rt=g[T.type];T.precision!==null&&(f=i.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));const B=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,O=B!==void 0?B.length:0;let K=0;N.morphAttributes.position!==void 0&&(K=1),N.morphAttributes.normal!==void 0&&(K=2),N.morphAttributes.color!==void 0&&(K=3);let ut,D,W,ht;if(rt){const ne=un[rt];ut=ne.vertexShader,D=ne.fragmentShader}else ut=T.vertexShader,D=T.fragmentShader,l.update(T),W=l.getVertexShaderID(T),ht=l.getFragmentShaderID(T);const at=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),At=U.isInstancedMesh===!0,Ft=U.isBatchedMesh===!0,Zt=!!T.map,Mt=!!T.matcap,$t=!!Y,k=!!T.aoMap,Gt=!!T.lightMap,Dt=!!T.bumpMap,q=!!T.normalMap,tt=!!T.displacementMap,dt=!!T.emissiveMap,nt=!!T.metalnessMap,R=!!T.roughnessMap,b=T.anisotropy>0,z=T.clearcoat>0,Z=T.dispersion>0,st=T.iridescence>0,it=T.sheen>0,Et=T.transmission>0,ft=b&&!!T.anisotropyMap,bt=z&&!!T.clearcoatMap,wt=z&&!!T.clearcoatNormalMap,ot=z&&!!T.clearcoatRoughnessMap,j=st&&!!T.iridescenceMap,mt=st&&!!T.iridescenceThicknessMap,vt=it&&!!T.sheenColorMap,ct=it&&!!T.sheenRoughnessMap,zt=!!T.specularMap,Ut=!!T.specularColorMap,Kt=!!T.specularIntensityMap,G=Et&&!!T.transmissionMap,pt=Et&&!!T.thicknessMap,et=!!T.gradientMap,lt=!!T.alphaMap,yt=T.alphaTest>0,_t=!!T.alphaHash,Bt=!!T.extensions;let ge=Vn;T.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ge=s.toneMapping);const Ae={shaderID:rt,shaderType:T.type,shaderName:T.name,vertexShader:ut,fragmentShader:D,defines:T.defines,customVertexShaderID:W,customFragmentShaderID:ht,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&U._colorsTexture!==null,instancing:At,instancingColor:At&&U.instanceColor!==null,instancingMorph:At&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:at===null?s.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Zi,alphaToCoverage:!!T.alphaToCoverage,map:Zt,matcap:Mt,envMap:$t,envMapMode:$t&&Y.mapping,envMapCubeUVHeight:V,aoMap:k,lightMap:Gt,bumpMap:Dt,normalMap:q,displacementMap:d&&tt,emissiveMap:dt,normalMapObjectSpace:q&&T.normalMapType===vu,normalMapTangentSpace:q&&T.normalMapType===sh,metalnessMap:nt,roughnessMap:R,anisotropy:b,anisotropyMap:ft,clearcoat:z,clearcoatMap:bt,clearcoatNormalMap:wt,clearcoatRoughnessMap:ot,dispersion:Z,iridescence:st,iridescenceMap:j,iridescenceThicknessMap:mt,sheen:it,sheenColorMap:vt,sheenRoughnessMap:ct,specularMap:zt,specularColorMap:Ut,specularIntensityMap:Kt,transmission:Et,transmissionMap:G,thicknessMap:pt,gradientMap:et,opaque:T.transparent===!1&&T.blending===Ii&&T.alphaToCoverage===!1,alphaMap:lt,alphaTest:yt,alphaHash:_t,combine:T.combine,mapUv:Zt&&v(T.map.channel),aoMapUv:k&&v(T.aoMap.channel),lightMapUv:Gt&&v(T.lightMap.channel),bumpMapUv:Dt&&v(T.bumpMap.channel),normalMapUv:q&&v(T.normalMap.channel),displacementMapUv:tt&&v(T.displacementMap.channel),emissiveMapUv:dt&&v(T.emissiveMap.channel),metalnessMapUv:nt&&v(T.metalnessMap.channel),roughnessMapUv:R&&v(T.roughnessMap.channel),anisotropyMapUv:ft&&v(T.anisotropyMap.channel),clearcoatMapUv:bt&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:wt&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:ct&&v(T.sheenRoughnessMap.channel),specularMapUv:zt&&v(T.specularMap.channel),specularColorMapUv:Ut&&v(T.specularColorMap.channel),specularIntensityMapUv:Kt&&v(T.specularIntensityMap.channel),transmissionMapUv:G&&v(T.transmissionMap.channel),thicknessMapUv:pt&&v(T.thicknessMap.channel),alphaMapUv:lt&&v(T.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(q||b),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(Zt||lt),fog:!!L,useFog:T.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:xt,skinning:U.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:K,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ge,decodeVideoTexture:Zt&&T.map.isVideoTexture===!0&&Jt.getTransfer(T.map.colorSpace)===se,decodeVideoTextureEmissive:dt&&T.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(T.emissiveMap.colorSpace)===se,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===dn,flipSided:T.side===Ne,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Bt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&T.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function p(T){const M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(const C in T.defines)M.push(C),M.push(T.defines[C]);return T.isRawShaderMaterial===!1&&(_(M,T),y(M,T),M.push(s.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function _(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function y(T,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),T.push(o.mask)}function x(T){const M=g[T.type];let C;if(M){const I=un[M];C=Ts.clone(I.uniforms)}else C=T.uniforms;return C}function w(T,M){let C;for(let I=0,U=h.length;I<U;I++){const L=h[I];if(L.cacheKey===M){C=L,++C.usedTimes;break}}return C===void 0&&(C=new r0(s,M,T,r),h.push(C)),C}function S(T){if(--T.usedTimes===0){const M=h.indexOf(T);h[M]=h[h.length-1],h.pop(),T.destroy()}}function A(T){l.remove(T)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:P}}function h0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function u0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function ic(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function sc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,g,v,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||u0),n.length>1&&n.sort(d||ic),i.length>1&&i.sort(d||ic)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function d0(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new sc,s.set(n,[a])):i>=r.length?(a=new sc,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function f0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Lt};break;case"SpotLight":e={position:new H,direction:new H,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new H,halfWidth:new H,halfHeight:new H};break}return s[t.id]=e,e}}}function p0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let m0=0;function g0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function v0(s){const t=new f0,e=p0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const i=new H,r=new ce,a=new ce;function o(c){let h=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,y=0,x=0,w=0,S=0,A=0;c.sort(g0);for(let T=0,M=c.length;T<M;T++){const C=c[T],I=C.color,U=C.intensity,L=C.distance,N=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=I.r*U,u+=I.g*U,d+=I.b*U;else if(C.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(C.sh.coefficients[F],U);A++}else if(C.isDirectionalLight){const F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Y=C.shadow,V=e.get(C);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=C.shadow.matrix,_++}n.directional[f]=F,f++}else if(C.isSpotLight){const F=t.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(I).multiplyScalar(U),F.distance=L,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,n.spot[v]=F;const Y=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,Y.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[v]=Y.matrix,C.castShadow){const V=e.get(C);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=N,x++}v++}else if(C.isRectAreaLight){const F=t.get(C);F.color.copy(I).multiplyScalar(U),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=F,m++}else if(C.isPointLight){const F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){const Y=C.shadow,V=e.get(C);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,V.shadowCameraNear=Y.camera.near,V.shadowCameraFar=Y.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=F,g++}else if(C.isHemisphereLight){const F=t.get(C);F.skyColor.copy(C.color).multiplyScalar(U),F.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=F,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==_||P.numPointShadows!==y||P.numSpotShadows!==x||P.numSpotMaps!==w||P.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=_,P.numPointShadows=y,P.numSpotShadows=x,P.numSpotMaps=w,P.numLightProbes=A,n.version=m0++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const y=c[p];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function rc(s){const t=new v0(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function x0(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new rc(s),t.set(i,[o])):r>=a.length?(o=new rc(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class _0 extends di{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class M0 extends di{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const b0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function S0(s,t,e){let n=new zo;const i=new Nt,r=new Nt,a=new le,o=new _0({depthPacking:gu}),l=new M0,c={},h=e.maxTextureSize,u={[Wn]:Ne,[Ne]:Wn,[dn]:dn},d=new Me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:b0,fragmentShader:y0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new oe;g.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new It(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hc;let p=this.type;this.render=function(S,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const T=s.getRenderTarget(),M=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Pn),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=p!==En&&this.type===En,L=p===En&&this.type!==En;for(let N=0,F=S.length;N<F;N++){const Y=S[N],V=Y.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const rt=V.getFrameExtents();if(i.multiply(rt),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/rt.x),i.x=r.x*rt.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/rt.y),i.y=r.y*rt.y,V.mapSize.y=r.y)),V.map===null||U===!0||L===!0){const O=this.type!==En?{minFilter:Ye,magFilter:Ye}:{};V.map!==null&&V.map.dispose(),V.map=new je(i.x,i.y,O),V.map.texture.name=Y.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const B=V.getViewportCount();for(let O=0;O<B;O++){const K=V.getViewport(O);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),I.viewport(a),V.updateMatrices(Y,O),n=V.getFrustum(),x(A,P,V.camera,Y,this.type)}V.isPointLightShadow!==!0&&this.type===En&&_(V,P),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(T,M,C)};function _(S,A){const P=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new je(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(A,null,P,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(A,null,P,f,v,null)}function y(S,A,P,T){let M=null;const C=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)M=C;else if(M=P.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const I=M.uuid,U=A.uuid;let L=c[I];L===void 0&&(L={},c[I]=L);let N=L[U];N===void 0&&(N=M.clone(),L[U]=N,A.addEventListener("dispose",w)),M=N}if(M.visible=A.visible,M.wireframe=A.wireframe,T===En?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const I=s.properties.get(M);I.light=P}return M}function x(S,A,P,T,M){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===En)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);const U=t.update(S),L=S.material;if(Array.isArray(L)){const N=U.groups;for(let F=0,Y=N.length;F<Y;F++){const V=N[F],rt=L[V.materialIndex];if(rt&&rt.visible){const B=y(S,rt,T,M);S.onBeforeShadow(s,S,A,P,U,B,V),s.renderBufferDirect(P,null,U,B,S,V),S.onAfterShadow(s,S,A,P,U,B,V)}}}else if(L.visible){const N=y(S,L,T,M);S.onBeforeShadow(s,S,A,P,U,N,null),s.renderBufferDirect(P,null,U,N,S,null),S.onAfterShadow(s,S,A,P,U,N,null)}}const I=S.children;for(let U=0,L=I.length;U<L;U++)x(I[U],A,P,T,M)}function w(S){S.target.removeEventListener("dispose",w);for(const P in c){const T=c[P],M=S.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}const w0={[ka]:Na,[Fa]:Ba,[za]:Ha,[Hi]:Oa,[Na]:ka,[Ba]:Fa,[Ha]:za,[Oa]:Hi};function T0(s,t){function e(){let G=!1;const pt=new le;let et=null;const lt=new le(0,0,0,0);return{setMask:function(yt){et!==yt&&!G&&(s.colorMask(yt,yt,yt,yt),et=yt)},setLocked:function(yt){G=yt},setClear:function(yt,_t,Bt,ge,Ae){Ae===!0&&(yt*=ge,_t*=ge,Bt*=ge),pt.set(yt,_t,Bt,ge),lt.equals(pt)===!1&&(s.clearColor(yt,_t,Bt,ge),lt.copy(pt))},reset:function(){G=!1,et=null,lt.set(-1,0,0,0)}}}function n(){let G=!1,pt=!1,et=null,lt=null,yt=null;return{setReversed:function(_t){if(pt!==_t){const Bt=t.get("EXT_clip_control");pt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const ge=yt;yt=null,this.setClear(ge)}pt=_t},getReversed:function(){return pt},setTest:function(_t){_t?at(s.DEPTH_TEST):xt(s.DEPTH_TEST)},setMask:function(_t){et!==_t&&!G&&(s.depthMask(_t),et=_t)},setFunc:function(_t){if(pt&&(_t=w0[_t]),lt!==_t){switch(_t){case ka:s.depthFunc(s.NEVER);break;case Na:s.depthFunc(s.ALWAYS);break;case Fa:s.depthFunc(s.LESS);break;case Hi:s.depthFunc(s.LEQUAL);break;case za:s.depthFunc(s.EQUAL);break;case Oa:s.depthFunc(s.GEQUAL);break;case Ba:s.depthFunc(s.GREATER);break;case Ha:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}lt=_t}},setLocked:function(_t){G=_t},setClear:function(_t){yt!==_t&&(pt&&(_t=1-_t),s.clearDepth(_t),yt=_t)},reset:function(){G=!1,et=null,lt=null,yt=null,pt=!1}}}function i(){let G=!1,pt=null,et=null,lt=null,yt=null,_t=null,Bt=null,ge=null,Ae=null;return{setTest:function(ne){G||(ne?at(s.STENCIL_TEST):xt(s.STENCIL_TEST))},setMask:function(ne){pt!==ne&&!G&&(s.stencilMask(ne),pt=ne)},setFunc:function(ne,tn,vn){(et!==ne||lt!==tn||yt!==vn)&&(s.stencilFunc(ne,tn,vn),et=ne,lt=tn,yt=vn)},setOp:function(ne,tn,vn){(_t!==ne||Bt!==tn||ge!==vn)&&(s.stencilOp(ne,tn,vn),_t=ne,Bt=tn,ge=vn)},setLocked:function(ne){G=ne},setClear:function(ne){Ae!==ne&&(s.clearStencil(ne),Ae=ne)},reset:function(){G=!1,pt=null,et=null,lt=null,yt=null,_t=null,Bt=null,ge=null,Ae=null}}}const r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,w=null,S=null,A=new Lt(0,0,0),P=0,T=!1,M=null,C=null,I=null,U=null,L=null;const N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,Y=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=Y>=2);let rt=null,B={};const O=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),ut=new le().fromArray(O),D=new le().fromArray(K);function W(G,pt,et,lt){const yt=new Uint8Array(4),_t=s.createTexture();s.bindTexture(G,_t),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<et;Bt++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(pt,0,s.RGBA,1,1,lt,0,s.RGBA,s.UNSIGNED_BYTE,yt):s.texImage2D(pt+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,yt);return _t}const ht={};ht[s.TEXTURE_2D]=W(s.TEXTURE_2D,s.TEXTURE_2D,1),ht[s.TEXTURE_CUBE_MAP]=W(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[s.TEXTURE_2D_ARRAY]=W(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ht[s.TEXTURE_3D]=W(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(s.DEPTH_TEST),a.setFunc(Hi),Dt(!1),q(ul),at(s.CULL_FACE),k(Pn);function at(G){h[G]!==!0&&(s.enable(G),h[G]=!0)}function xt(G){h[G]!==!1&&(s.disable(G),h[G]=!1)}function At(G,pt){return u[G]!==pt?(s.bindFramebuffer(G,pt),u[G]=pt,G===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=pt),G===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=pt),!0):!1}function Ft(G,pt){let et=f,lt=!1;if(G){et=d.get(pt),et===void 0&&(et=[],d.set(pt,et));const yt=G.textures;if(et.length!==yt.length||et[0]!==s.COLOR_ATTACHMENT0){for(let _t=0,Bt=yt.length;_t<Bt;_t++)et[_t]=s.COLOR_ATTACHMENT0+_t;et.length=yt.length,lt=!0}}else et[0]!==s.BACK&&(et[0]=s.BACK,lt=!0);lt&&s.drawBuffers(et)}function Zt(G){return g!==G?(s.useProgram(G),g=G,!0):!1}const Mt={[ei]:s.FUNC_ADD,[Yh]:s.FUNC_SUBTRACT,[jh]:s.FUNC_REVERSE_SUBTRACT};Mt[Kh]=s.MIN,Mt[Zh]=s.MAX;const $t={[Jh]:s.ZERO,[Qh]:s.ONE,[tu]:s.SRC_COLOR,[Ia]:s.SRC_ALPHA,[au]:s.SRC_ALPHA_SATURATE,[su]:s.DST_COLOR,[nu]:s.DST_ALPHA,[eu]:s.ONE_MINUS_SRC_COLOR,[Ua]:s.ONE_MINUS_SRC_ALPHA,[ru]:s.ONE_MINUS_DST_COLOR,[iu]:s.ONE_MINUS_DST_ALPHA,[ou]:s.CONSTANT_COLOR,[lu]:s.ONE_MINUS_CONSTANT_COLOR,[cu]:s.CONSTANT_ALPHA,[hu]:s.ONE_MINUS_CONSTANT_ALPHA};function k(G,pt,et,lt,yt,_t,Bt,ge,Ae,ne){if(G===Pn){v===!0&&(xt(s.BLEND),v=!1);return}if(v===!1&&(at(s.BLEND),v=!0),G!==qh){if(G!==m||ne!==T){if((p!==ei||x!==ei)&&(s.blendEquation(s.FUNC_ADD),p=ei,x=ei),ne)switch(G){case Ii:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mn:s.blendFunc(s.ONE,s.ONE);break;case dl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ii:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case dl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}_=null,y=null,w=null,S=null,A.set(0,0,0),P=0,m=G,T=ne}return}yt=yt||pt,_t=_t||et,Bt=Bt||lt,(pt!==p||yt!==x)&&(s.blendEquationSeparate(Mt[pt],Mt[yt]),p=pt,x=yt),(et!==_||lt!==y||_t!==w||Bt!==S)&&(s.blendFuncSeparate($t[et],$t[lt],$t[_t],$t[Bt]),_=et,y=lt,w=_t,S=Bt),(ge.equals(A)===!1||Ae!==P)&&(s.blendColor(ge.r,ge.g,ge.b,Ae),A.copy(ge),P=Ae),m=G,T=!1}function Gt(G,pt){G.side===dn?xt(s.CULL_FACE):at(s.CULL_FACE);let et=G.side===Ne;pt&&(et=!et),Dt(et),G.blending===Ii&&G.transparent===!1?k(Pn):k(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);const lt=G.stencilWrite;o.setTest(lt),lt&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),dt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):xt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(G){M!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),M=G)}function q(G){G!==Wh?(at(s.CULL_FACE),G!==C&&(G===ul?s.cullFace(s.BACK):G===$h?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xt(s.CULL_FACE),C=G}function tt(G){G!==I&&(F&&s.lineWidth(G),I=G)}function dt(G,pt,et){G?(at(s.POLYGON_OFFSET_FILL),(U!==pt||L!==et)&&(s.polygonOffset(pt,et),U=pt,L=et)):xt(s.POLYGON_OFFSET_FILL)}function nt(G){G?at(s.SCISSOR_TEST):xt(s.SCISSOR_TEST)}function R(G){G===void 0&&(G=s.TEXTURE0+N-1),rt!==G&&(s.activeTexture(G),rt=G)}function b(G,pt,et){et===void 0&&(rt===null?et=s.TEXTURE0+N-1:et=rt);let lt=B[et];lt===void 0&&(lt={type:void 0,texture:void 0},B[et]=lt),(lt.type!==G||lt.texture!==pt)&&(rt!==et&&(s.activeTexture(et),rt=et),s.bindTexture(G,pt||ht[G]),lt.type=G,lt.texture=pt)}function z(){const G=B[rt];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function st(){try{s.compressedTexImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{s.texSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(){try{s.texSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function bt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function wt(){try{s.texStorage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ot(){try{s.texStorage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function j(){try{s.texImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(){try{s.texImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function vt(G){ut.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),ut.copy(G))}function ct(G){D.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),D.copy(G))}function zt(G,pt){let et=c.get(pt);et===void 0&&(et=new WeakMap,c.set(pt,et));let lt=et.get(G);lt===void 0&&(lt=s.getUniformBlockIndex(pt,G.name),et.set(G,lt))}function Ut(G,pt){const lt=c.get(pt).get(G);l.get(pt)!==lt&&(s.uniformBlockBinding(pt,lt,G.__bindingPointIndex),l.set(pt,lt))}function Kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},rt=null,B={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,w=null,S=null,A=new Lt(0,0,0),P=0,T=!1,M=null,C=null,I=null,U=null,L=null,ut.set(0,0,s.canvas.width,s.canvas.height),D.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:xt,bindFramebuffer:At,drawBuffers:Ft,useProgram:Zt,setBlending:k,setMaterial:Gt,setFlipSided:Dt,setCullFace:q,setLineWidth:tt,setPolygonOffset:dt,setScissorTest:nt,activeTexture:R,bindTexture:b,unbindTexture:z,compressedTexImage2D:Z,compressedTexImage3D:st,texImage2D:j,texImage3D:mt,updateUBOMapping:zt,uniformBlockBinding:Ut,texStorage2D:wt,texStorage3D:ot,texSubImage2D:it,texSubImage3D:Et,compressedTexSubImage2D:ft,compressedTexSubImage3D:bt,scissor:vt,viewport:ct,reset:Kt}}function ac(s,t,e,n){const i=E0(n);switch(e){case Jc:return s*t;case th:return s*t;case eh:return s*t*2;case Io:return s*t/i.components*i.byteLength;case Uo:return s*t/i.components*i.byteLength;case nh:return s*t*2/i.components*i.byteLength;case ko:return s*t*2/i.components*i.byteLength;case Qc:return s*t*3/i.components*i.byteLength;case ln:return s*t*4/i.components*i.byteLength;case No:return s*t*4/i.components*i.byteLength;case fr:case pr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case mr:case gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xa:case Ya:return Math.max(s,16)*Math.max(t,8)/4;case $a:case qa:return Math.max(s,8)*Math.max(t,8)/2;case ja:case Ka:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Za:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case to:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case eo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case no:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case io:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case so:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ro:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ao:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case oo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case lo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case co:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ho:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case uo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case vr:case fo:case po:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ih:case mo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case go:case vo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function E0(s){switch(s){case Dn:case jc:return{byteLength:1,components:1};case ws:case Kc:case cn:return{byteLength:2,components:1};case Lo:case Do:return{byteLength:2,components:4};case li:case Po:case pn:return{byteLength:4,components:1};case Zc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function A0(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return f?new OffscreenCanvas(R,b):Rr("canvas")}function v(R,b,z){let Z=1;const st=nt(R);if((st.width>z||st.height>z)&&(Z=z/Math.max(st.width,st.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const it=Math.floor(Z*st.width),Et=Math.floor(Z*st.height);u===void 0&&(u=g(it,Et));const ft=b?g(it,Et):u;return ft.width=it,ft.height=Et,ft.getContext("2d").drawImage(R,0,0,it,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+it+"x"+Et+")."),ft}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(R,b,z,Z,st=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let it=b;if(b===s.RED&&(z===s.FLOAT&&(it=s.R32F),z===s.HALF_FLOAT&&(it=s.R16F),z===s.UNSIGNED_BYTE&&(it=s.R8)),b===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(it=s.R8UI),z===s.UNSIGNED_SHORT&&(it=s.R16UI),z===s.UNSIGNED_INT&&(it=s.R32UI),z===s.BYTE&&(it=s.R8I),z===s.SHORT&&(it=s.R16I),z===s.INT&&(it=s.R32I)),b===s.RG&&(z===s.FLOAT&&(it=s.RG32F),z===s.HALF_FLOAT&&(it=s.RG16F),z===s.UNSIGNED_BYTE&&(it=s.RG8)),b===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(it=s.RG8UI),z===s.UNSIGNED_SHORT&&(it=s.RG16UI),z===s.UNSIGNED_INT&&(it=s.RG32UI),z===s.BYTE&&(it=s.RG8I),z===s.SHORT&&(it=s.RG16I),z===s.INT&&(it=s.RG32I)),b===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(it=s.RGB8UI),z===s.UNSIGNED_SHORT&&(it=s.RGB16UI),z===s.UNSIGNED_INT&&(it=s.RGB32UI),z===s.BYTE&&(it=s.RGB8I),z===s.SHORT&&(it=s.RGB16I),z===s.INT&&(it=s.RGB32I)),b===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),z===s.UNSIGNED_INT&&(it=s.RGBA32UI),z===s.BYTE&&(it=s.RGBA8I),z===s.SHORT&&(it=s.RGBA16I),z===s.INT&&(it=s.RGBA32I)),b===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),b===s.RGBA){const Et=st?Nr:Jt.getTransfer(Z);z===s.FLOAT&&(it=s.RGBA32F),z===s.HALF_FLOAT&&(it=s.RGBA16F),z===s.UNSIGNED_BYTE&&(it=Et===se?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(R,b){let z;return R?b===null||b===li||b===Wi?z=s.DEPTH24_STENCIL8:b===pn?z=s.DEPTH32F_STENCIL8:b===ws&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===li||b===Wi?z=s.DEPTH_COMPONENT24:b===pn?z=s.DEPTH_COMPONENT32F:b===ws&&(z=s.DEPTH_COMPONENT16),z}function w(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ye&&R.minFilter!==fn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function S(R){const b=R.target;b.removeEventListener("dispose",S),P(b),b.isVideoTexture&&h.delete(b)}function A(R){const b=R.target;b.removeEventListener("dispose",A),M(b)}function P(R){const b=n.get(R);if(b.__webglInit===void 0)return;const z=R.source,Z=d.get(z);if(Z){const st=Z[b.__cacheKey];st.usedTimes--,st.usedTimes===0&&T(R),Object.keys(Z).length===0&&d.delete(z)}n.remove(R)}function T(R){const b=n.get(R);s.deleteTexture(b.__webglTexture);const z=R.source,Z=d.get(z);delete Z[b.__cacheKey],a.memory.textures--}function M(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let st=0;st<b.__webglFramebuffer[Z].length;st++)s.deleteFramebuffer(b.__webglFramebuffer[Z][st]);else s.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)s.deleteFramebuffer(b.__webglFramebuffer[Z]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const z=R.textures;for(let Z=0,st=z.length;Z<st;Z++){const it=n.get(z[Z]);it.__webglTexture&&(s.deleteTexture(it.__webglTexture),a.memory.textures--),n.remove(z[Z])}n.remove(R)}let C=0;function I(){C=0}function U(){const R=C;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),C+=1,R}function L(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function N(R,b){const z=n.get(R);if(R.isVideoTexture&&tt(R),R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){const Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(z,R,b);return}}e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+b)}function F(R,b){const z=n.get(R);if(R.version>0&&z.__version!==R.version){D(z,R,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+b)}function Y(R,b){const z=n.get(R);if(R.version>0&&z.__version!==R.version){D(z,R,b);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+b)}function V(R,b){const z=n.get(R);if(R.version>0&&z.__version!==R.version){W(z,R,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+b)}const rt={[Tr]:s.REPEAT,[si]:s.CLAMP_TO_EDGE,[Wa]:s.MIRRORED_REPEAT},B={[Ye]:s.NEAREST,[pu]:s.NEAREST_MIPMAP_NEAREST,[ks]:s.NEAREST_MIPMAP_LINEAR,[fn]:s.LINEAR,[Wr]:s.LINEAR_MIPMAP_NEAREST,[ri]:s.LINEAR_MIPMAP_LINEAR},O={[xu]:s.NEVER,[wu]:s.ALWAYS,[_u]:s.LESS,[rh]:s.LEQUAL,[Mu]:s.EQUAL,[Su]:s.GEQUAL,[bu]:s.GREATER,[yu]:s.NOTEQUAL};function K(R,b){if(b.type===pn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===fn||b.magFilter===Wr||b.magFilter===ks||b.magFilter===ri||b.minFilter===fn||b.minFilter===Wr||b.minFilter===ks||b.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,rt[b.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,rt[b.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,rt[b.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,B[b.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,B[b.minFilter]),b.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,O[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ye||b.minFilter!==ks&&b.minFilter!==ri||b.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ut(R,b){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",S));const Z=b.source;let st=d.get(Z);st===void 0&&(st={},d.set(Z,st));const it=L(b);if(it!==R.__cacheKey){st[it]===void 0&&(st[it]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),st[it].usedTimes++;const Et=st[R.__cacheKey];Et!==void 0&&(st[R.__cacheKey].usedTimes--,Et.usedTimes===0&&T(b)),R.__cacheKey=it,R.__webglTexture=st[it].texture}return z}function D(R,b,z){let Z=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=s.TEXTURE_3D);const st=ut(R,b),it=b.source;e.bindTexture(Z,R.__webglTexture,s.TEXTURE0+z);const Et=n.get(it);if(it.version!==Et.__version||st===!0){e.activeTexture(s.TEXTURE0+z);const ft=Jt.getPrimaries(Jt.workingColorSpace),bt=b.colorSpace===Hn?null:Jt.getPrimaries(b.colorSpace),wt=b.colorSpace===Hn||ft===bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let ot=v(b.image,!1,i.maxTextureSize);ot=dt(b,ot);const j=r.convert(b.format,b.colorSpace),mt=r.convert(b.type);let vt=y(b.internalFormat,j,mt,b.colorSpace,b.isVideoTexture);K(Z,b);let ct;const zt=b.mipmaps,Ut=b.isVideoTexture!==!0,Kt=Et.__version===void 0||st===!0,G=it.dataReady,pt=w(b,ot);if(b.isDepthTexture)vt=x(b.format===$i,b.type),Kt&&(Ut?e.texStorage2D(s.TEXTURE_2D,1,vt,ot.width,ot.height):e.texImage2D(s.TEXTURE_2D,0,vt,ot.width,ot.height,0,j,mt,null));else if(b.isDataTexture)if(zt.length>0){Ut&&Kt&&e.texStorage2D(s.TEXTURE_2D,pt,vt,zt[0].width,zt[0].height);for(let et=0,lt=zt.length;et<lt;et++)ct=zt[et],Ut?G&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,ct.width,ct.height,j,mt,ct.data):e.texImage2D(s.TEXTURE_2D,et,vt,ct.width,ct.height,0,j,mt,ct.data);b.generateMipmaps=!1}else Ut?(Kt&&e.texStorage2D(s.TEXTURE_2D,pt,vt,ot.width,ot.height),G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot.width,ot.height,j,mt,ot.data)):e.texImage2D(s.TEXTURE_2D,0,vt,ot.width,ot.height,0,j,mt,ot.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ut&&Kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pt,vt,zt[0].width,zt[0].height,ot.depth);for(let et=0,lt=zt.length;et<lt;et++)if(ct=zt[et],b.format!==ln)if(j!==null)if(Ut){if(G)if(b.layerUpdates.size>0){const yt=ac(ct.width,ct.height,b.format,b.type);for(const _t of b.layerUpdates){const Bt=ct.data.subarray(_t*yt/ct.data.BYTES_PER_ELEMENT,(_t+1)*yt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,_t,ct.width,ct.height,1,j,Bt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,ct.width,ct.height,ot.depth,j,ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,et,vt,ct.width,ct.height,ot.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?G&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,ct.width,ct.height,ot.depth,j,mt,ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,et,vt,ct.width,ct.height,ot.depth,0,j,mt,ct.data)}else{Ut&&Kt&&e.texStorage2D(s.TEXTURE_2D,pt,vt,zt[0].width,zt[0].height);for(let et=0,lt=zt.length;et<lt;et++)ct=zt[et],b.format!==ln?j!==null?Ut?G&&e.compressedTexSubImage2D(s.TEXTURE_2D,et,0,0,ct.width,ct.height,j,ct.data):e.compressedTexImage2D(s.TEXTURE_2D,et,vt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?G&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,ct.width,ct.height,j,mt,ct.data):e.texImage2D(s.TEXTURE_2D,et,vt,ct.width,ct.height,0,j,mt,ct.data)}else if(b.isDataArrayTexture)if(Ut){if(Kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pt,vt,ot.width,ot.height,ot.depth),G)if(b.layerUpdates.size>0){const et=ac(ot.width,ot.height,b.format,b.type);for(const lt of b.layerUpdates){const yt=ot.data.subarray(lt*et/ot.data.BYTES_PER_ELEMENT,(lt+1)*et/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,lt,ot.width,ot.height,1,j,mt,yt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,j,mt,ot.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,vt,ot.width,ot.height,ot.depth,0,j,mt,ot.data);else if(b.isData3DTexture)Ut?(Kt&&e.texStorage3D(s.TEXTURE_3D,pt,vt,ot.width,ot.height,ot.depth),G&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,j,mt,ot.data)):e.texImage3D(s.TEXTURE_3D,0,vt,ot.width,ot.height,ot.depth,0,j,mt,ot.data);else if(b.isFramebufferTexture){if(Kt)if(Ut)e.texStorage2D(s.TEXTURE_2D,pt,vt,ot.width,ot.height);else{let et=ot.width,lt=ot.height;for(let yt=0;yt<pt;yt++)e.texImage2D(s.TEXTURE_2D,yt,vt,et,lt,0,j,mt,null),et>>=1,lt>>=1}}else if(zt.length>0){if(Ut&&Kt){const et=nt(zt[0]);e.texStorage2D(s.TEXTURE_2D,pt,vt,et.width,et.height)}for(let et=0,lt=zt.length;et<lt;et++)ct=zt[et],Ut?G&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,j,mt,ct):e.texImage2D(s.TEXTURE_2D,et,vt,j,mt,ct);b.generateMipmaps=!1}else if(Ut){if(Kt){const et=nt(ot);e.texStorage2D(s.TEXTURE_2D,pt,vt,et.width,et.height)}G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,j,mt,ot)}else e.texImage2D(s.TEXTURE_2D,0,vt,j,mt,ot);m(b)&&p(Z),Et.__version=it.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function W(R,b,z){if(b.image.length!==6)return;const Z=ut(R,b),st=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+z);const it=n.get(st);if(st.version!==it.__version||Z===!0){e.activeTexture(s.TEXTURE0+z);const Et=Jt.getPrimaries(Jt.workingColorSpace),ft=b.colorSpace===Hn?null:Jt.getPrimaries(b.colorSpace),bt=b.colorSpace===Hn||Et===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const wt=b.isCompressedTexture||b.image[0].isCompressedTexture,ot=b.image[0]&&b.image[0].isDataTexture,j=[];for(let lt=0;lt<6;lt++)!wt&&!ot?j[lt]=v(b.image[lt],!0,i.maxCubemapSize):j[lt]=ot?b.image[lt].image:b.image[lt],j[lt]=dt(b,j[lt]);const mt=j[0],vt=r.convert(b.format,b.colorSpace),ct=r.convert(b.type),zt=y(b.internalFormat,vt,ct,b.colorSpace),Ut=b.isVideoTexture!==!0,Kt=it.__version===void 0||Z===!0,G=st.dataReady;let pt=w(b,mt);K(s.TEXTURE_CUBE_MAP,b);let et;if(wt){Ut&&Kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,pt,zt,mt.width,mt.height);for(let lt=0;lt<6;lt++){et=j[lt].mipmaps;for(let yt=0;yt<et.length;yt++){const _t=et[yt];b.format!==ln?vt!==null?Ut?G&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,yt,0,0,_t.width,_t.height,vt,_t.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,yt,zt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,yt,0,0,_t.width,_t.height,vt,ct,_t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,yt,zt,_t.width,_t.height,0,vt,ct,_t.data)}}}else{if(et=b.mipmaps,Ut&&Kt){et.length>0&&pt++;const lt=nt(j[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,pt,zt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(ot){Ut?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,j[lt].width,j[lt].height,vt,ct,j[lt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,zt,j[lt].width,j[lt].height,0,vt,ct,j[lt].data);for(let yt=0;yt<et.length;yt++){const Bt=et[yt].image[lt].image;Ut?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,yt+1,0,0,Bt.width,Bt.height,vt,ct,Bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,yt+1,zt,Bt.width,Bt.height,0,vt,ct,Bt.data)}}else{Ut?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,vt,ct,j[lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,zt,vt,ct,j[lt]);for(let yt=0;yt<et.length;yt++){const _t=et[yt];Ut?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,yt+1,0,0,vt,ct,_t.image[lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,yt+1,zt,vt,ct,_t.image[lt])}}}m(b)&&p(s.TEXTURE_CUBE_MAP),it.__version=st.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ht(R,b,z,Z,st,it){const Et=r.convert(z.format,z.colorSpace),ft=r.convert(z.type),bt=y(z.internalFormat,Et,ft,z.colorSpace),wt=n.get(b),ot=n.get(z);if(ot.__renderTarget=b,!wt.__hasExternalTextures){const j=Math.max(1,b.width>>it),mt=Math.max(1,b.height>>it);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,it,bt,j,mt,b.depth,0,Et,ft,null):e.texImage2D(st,it,bt,j,mt,0,Et,ft,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),q(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,st,ot.__webglTexture,0,Dt(b)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,st,ot.__webglTexture,it),e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(R,b,z){if(s.bindRenderbuffer(s.RENDERBUFFER,R),b.depthBuffer){const Z=b.depthTexture,st=Z&&Z.isDepthTexture?Z.type:null,it=x(b.stencilBuffer,st),Et=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=Dt(b);q(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft,it,b.width,b.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,it,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,it,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Et,s.RENDERBUFFER,R)}else{const Z=b.textures;for(let st=0;st<Z.length;st++){const it=Z[st],Et=r.convert(it.format,it.colorSpace),ft=r.convert(it.type),bt=y(it.internalFormat,Et,ft,it.colorSpace),wt=Dt(b);z&&q(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,wt,bt,b.width,b.height):q(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,wt,bt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,bt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function xt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),N(b.depthTexture,0);const st=Z.__webglTexture,it=Dt(b);if(b.depthTexture.format===Ui)q(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0);else if(b.depthTexture.format===$i)q(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function At(R){const b=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const Z=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){const st=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",st)};Z.addEventListener("dispose",st),b.__depthDisposeCallback=st}b.__boundDepthTexture=Z}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");xt(b.__webglFramebuffer,R)}else if(z){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=s.createRenderbuffer(),at(b.__webglDepthbuffer[Z],R,!1);else{const st=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=b.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,it)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),at(b.__webglDepthbuffer,R,!1);else{const Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,st)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(R,b,z){const Z=n.get(R);b!==void 0&&ht(Z.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&At(R)}function Zt(R){const b=R.texture,z=n.get(R),Z=n.get(b);R.addEventListener("dispose",A);const st=R.textures,it=R.isWebGLCubeRenderTarget===!0,Et=st.length>1;if(Et||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=b.version,a.memory.textures++),it){z.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[ft]=[];for(let bt=0;bt<b.mipmaps.length;bt++)z.__webglFramebuffer[ft][bt]=s.createFramebuffer()}else z.__webglFramebuffer[ft]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let ft=0;ft<b.mipmaps.length;ft++)z.__webglFramebuffer[ft]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Et)for(let ft=0,bt=st.length;ft<bt;ft++){const wt=n.get(st[ft]);wt.__webglTexture===void 0&&(wt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&q(R)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ft=0;ft<st.length;ft++){const bt=st[ft];z.__webglColorRenderbuffer[ft]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ft]);const wt=r.convert(bt.format,bt.colorSpace),ot=r.convert(bt.type),j=y(bt.internalFormat,wt,ot,bt.colorSpace,R.isXRRenderTarget===!0),mt=Dt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,j,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,z.__webglColorRenderbuffer[ft])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),at(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(it){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),K(s.TEXTURE_CUBE_MAP,b);for(let ft=0;ft<6;ft++)if(b.mipmaps&&b.mipmaps.length>0)for(let bt=0;bt<b.mipmaps.length;bt++)ht(z.__webglFramebuffer[ft][bt],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,bt);else ht(z.__webglFramebuffer[ft],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(b)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ft=0,bt=st.length;ft<bt;ft++){const wt=st[ft],ot=n.get(wt);e.bindTexture(s.TEXTURE_2D,ot.__webglTexture),K(s.TEXTURE_2D,wt),ht(z.__webglFramebuffer,R,wt,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,0),m(wt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ft=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ft=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ft,Z.__webglTexture),K(ft,b),b.mipmaps&&b.mipmaps.length>0)for(let bt=0;bt<b.mipmaps.length;bt++)ht(z.__webglFramebuffer[bt],R,b,s.COLOR_ATTACHMENT0,ft,bt);else ht(z.__webglFramebuffer,R,b,s.COLOR_ATTACHMENT0,ft,0);m(b)&&p(ft),e.unbindTexture()}R.depthBuffer&&At(R)}function Mt(R){const b=R.textures;for(let z=0,Z=b.length;z<Z;z++){const st=b[z];if(m(st)){const it=_(R),Et=n.get(st).__webglTexture;e.bindTexture(it,Et),p(it),e.unbindTexture()}}}const $t=[],k=[];function Gt(R){if(R.samples>0){if(q(R)===!1){const b=R.textures,z=R.width,Z=R.height;let st=s.COLOR_BUFFER_BIT;const it=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Et=n.get(R),ft=b.length>1;if(ft)for(let bt=0;bt<b.length;bt++)e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let bt=0;bt<b.length;bt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),ft){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Et.__webglColorRenderbuffer[bt]);const wt=n.get(b[bt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,wt,0)}s.blitFramebuffer(0,0,z,Z,0,0,z,Z,st,s.NEAREST),l===!0&&($t.length=0,k.length=0,$t.push(s.COLOR_ATTACHMENT0+bt),R.depthBuffer&&R.resolveDepthBuffer===!1&&($t.push(it),k.push(it),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,k)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$t))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ft)for(let bt=0;bt<b.length;bt++){e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,Et.__webglColorRenderbuffer[bt]);const wt=n.get(b[bt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,wt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Dt(R){return Math.min(i.maxSamples,R.samples)}function q(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function tt(R){const b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function dt(R,b){const z=R.colorSpace,Z=R.format,st=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Zi&&z!==Hn&&(Jt.getTransfer(z)===se?(Z!==ln||st!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function nt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=N,this.setTexture2DArray=F,this.setTexture3D=Y,this.setTextureCube=V,this.rebindTextures=Ft,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=q}function R0(s,t){function e(n,i=Hn){let r;const a=Jt.getTransfer(i);if(n===Dn)return s.UNSIGNED_BYTE;if(n===Lo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Do)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===jc)return s.BYTE;if(n===Kc)return s.SHORT;if(n===ws)return s.UNSIGNED_SHORT;if(n===Po)return s.INT;if(n===li)return s.UNSIGNED_INT;if(n===pn)return s.FLOAT;if(n===cn)return s.HALF_FLOAT;if(n===Jc)return s.ALPHA;if(n===Qc)return s.RGB;if(n===ln)return s.RGBA;if(n===th)return s.LUMINANCE;if(n===eh)return s.LUMINANCE_ALPHA;if(n===Ui)return s.DEPTH_COMPONENT;if(n===$i)return s.DEPTH_STENCIL;if(n===Io)return s.RED;if(n===Uo)return s.RED_INTEGER;if(n===nh)return s.RG;if(n===ko)return s.RG_INTEGER;if(n===No)return s.RGBA_INTEGER;if(n===fr||n===pr||n===mr||n===gr)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Xa||n===qa||n===Ya)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ja||n===Ka||n===Za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ja||n===Ka)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Za)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ja||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===to)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===no)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===io)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===so)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ro)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ao)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===co)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ho)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vr||n===fo||n===po)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vr)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ih||n===mo||n===go||n===vo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class C0 extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class me extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const P0={type:"move"};class _a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(P0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const L0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D0=`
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

}`;class I0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ie,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Me({vertexShader:L0,fragmentShader:D0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new It(new Ee(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class U0 extends Ji{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=new I0,m=e.getContextAttributes();let p=null,_=null;const y=[],x=[],w=new Nt;let S=null;const A=new De;A.viewport=new le;const P=new De;P.viewport=new le;const T=[A,P],M=new C0;let C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let W=y[D];return W===void 0&&(W=new _a,y[D]=W),W.getTargetRaySpace()},this.getControllerGrip=function(D){let W=y[D];return W===void 0&&(W=new _a,y[D]=W),W.getGripSpace()},this.getHand=function(D){let W=y[D];return W===void 0&&(W=new _a,y[D]=W),W.getHandSpace()};function U(D){const W=x.indexOf(D.inputSource);if(W===-1)return;const ht=y[W];ht!==void 0&&(ht.update(D.inputSource,D.frame,c||a),ht.dispatchEvent({type:D.type,data:D.inputSource}))}function L(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",N);for(let D=0;D<y.length;D++){const W=x[D];W!==null&&(x[D]=null,y[D].disconnect(W))}C=null,I=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,_=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(D){if(i=D,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",L),i.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(w),i.renderState.layers===void 0){const W={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,W),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new je(f.framebufferWidth,f.framebufferHeight,{format:ln,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let W=null,ht=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=m.stencil?$i:Ui,ht=m.stencil?Wi:li);const xt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(xt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new je(d.textureWidth,d.textureHeight,{format:ln,type:Dn,depthTexture:new vh(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ut.setContext(i),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function N(D){for(let W=0;W<D.removed.length;W++){const ht=D.removed[W],at=x.indexOf(ht);at>=0&&(x[at]=null,y[at].disconnect(ht))}for(let W=0;W<D.added.length;W++){const ht=D.added[W];let at=x.indexOf(ht);if(at===-1){for(let At=0;At<y.length;At++)if(At>=x.length){x.push(ht),at=At;break}else if(x[At]===null){x[At]=ht,at=At;break}if(at===-1)break}const xt=y[at];xt&&xt.connect(ht)}}const F=new H,Y=new H;function V(D,W,ht){F.setFromMatrixPosition(W.matrixWorld),Y.setFromMatrixPosition(ht.matrixWorld);const at=F.distanceTo(Y),xt=W.projectionMatrix.elements,At=ht.projectionMatrix.elements,Ft=xt[14]/(xt[10]-1),Zt=xt[14]/(xt[10]+1),Mt=(xt[9]+1)/xt[5],$t=(xt[9]-1)/xt[5],k=(xt[8]-1)/xt[0],Gt=(At[8]+1)/At[0],Dt=Ft*k,q=Ft*Gt,tt=at/(-k+Gt),dt=tt*-k;if(W.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(dt),D.translateZ(tt),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),xt[10]===-1)D.projectionMatrix.copy(W.projectionMatrix),D.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const nt=Ft+tt,R=Zt+tt,b=Dt-dt,z=q+(at-dt),Z=Mt*Zt/R*nt,st=$t*Zt/R*nt;D.projectionMatrix.makePerspective(b,z,Z,st,nt,R),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function rt(D,W){W===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(W.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(i===null)return;let W=D.near,ht=D.far;v.texture!==null&&(v.depthNear>0&&(W=v.depthNear),v.depthFar>0&&(ht=v.depthFar)),M.near=P.near=A.near=W,M.far=P.far=A.far=ht,(C!==M.near||I!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,I=M.far),A.layers.mask=D.layers.mask|2,P.layers.mask=D.layers.mask|4,M.layers.mask=A.layers.mask|P.layers.mask;const at=D.parent,xt=M.cameras;rt(M,at);for(let At=0;At<xt.length;At++)rt(xt[At],at);xt.length===2?V(M,A,P):M.projectionMatrix.copy(A.projectionMatrix),B(D,M,at)};function B(D,W,ht){ht===null?D.matrix.copy(W.matrixWorld):(D.matrix.copy(ht.matrixWorld),D.matrix.invert(),D.matrix.multiply(W.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(W.projectionMatrix),D.projectionMatrixInverse.copy(W.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Ar*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(D){l=D,d!==null&&(d.fixedFoveation=D),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=D)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let O=null;function K(D,W){if(h=W.getViewerPose(c||a),g=W,h!==null){const ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let at=!1;ht.length!==M.cameras.length&&(M.cameras.length=0,at=!0);for(let At=0;At<ht.length;At++){const Ft=ht[At];let Zt=null;if(f!==null)Zt=f.getViewport(Ft);else{const $t=u.getViewSubImage(d,Ft);Zt=$t.viewport,At===0&&(t.setRenderTargetTextures(_,$t.colorTexture,d.ignoreDepthValues?void 0:$t.depthStencilTexture),t.setRenderTarget(_))}let Mt=T[At];Mt===void 0&&(Mt=new De,Mt.layers.enable(At),Mt.viewport=new le,T[At]=Mt),Mt.matrix.fromArray(Ft.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(Ft.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),At===0&&(M.matrix.copy(Mt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),at===!0&&M.cameras.push(Mt)}const xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")){const At=u.getDepthInformation(ht[0]);At&&At.isValid&&At.texture&&v.init(t,At,i.renderState)}}for(let ht=0;ht<y.length;ht++){const at=x[ht],xt=y[ht];at!==null&&xt!==void 0&&xt.update(at,W,c||a)}O&&O(D,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}const ut=new gh;ut.setAnimationLoop(K),this.setAnimationLoop=function(D){O=D},this.dispose=function(){}}}const Zn=new gn,k0=new ce;function N0(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,fh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,_,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ne&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ne&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,Zn.copy(x),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),m.envMapRotation.value.setFromMatrix4(k0.makeRotationFromEuler(Zn)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ne&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function F0(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){const x=y.program;n.uniformBlockBinding(_,x)}function c(_,y){let x=i[_.id];x===void 0&&(g(_),x=h(_),i[_.id]=x,_.addEventListener("dispose",m));const w=y.program;n.updateUBOMapping(_,w);const S=t.render.frame;r[_.id]!==S&&(d(_),r[_.id]=S)}function h(_){const y=u();_.__bindingPointIndex=y;const x=s.createBuffer(),w=_.__size,S=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,w,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const y=i[_.id],x=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,A=x.length;S<A;S++){const P=Array.isArray(x[S])?x[S]:[x[S]];for(let T=0,M=P.length;T<M;T++){const C=P[T];if(f(C,S,T,w)===!0){const I=C.__offset,U=Array.isArray(C.value)?C.value:[C.value];let L=0;for(let N=0;N<U.length;N++){const F=U[N],Y=v(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,I+L,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,L),L+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,y,x,w){const S=_.value,A=y+"_"+x;if(w[A]===void 0)return typeof S=="number"||typeof S=="boolean"?w[A]=S:w[A]=S.clone(),!0;{const P=w[A];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return w[A]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function g(_){const y=_.uniforms;let x=0;const w=16;for(let A=0,P=y.length;A<P;A++){const T=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,C=T.length;M<C;M++){const I=T[M],U=Array.isArray(I.value)?I.value:[I.value];for(let L=0,N=U.length;L<N;L++){const F=U[L],Y=v(F),V=x%w,rt=V%Y.boundary,B=V+rt;x+=rt,B!==0&&w-B<Y.storage&&(x+=w-B),I.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=Y.storage}}}const S=x%w;return S>0&&(x+=w-S),_.__size=x,_.__cache={},this}function v(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){const y=_.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(const _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}class z0{constructor(t={}){const{canvas:e=Eu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=Vn,this.toneMappingExposure=1;const x=this;let w=!1,S=0,A=0,P=null,T=-1,M=null;const C=new le,I=new le;let U=null;const L=new Lt(0);let N=0,F=e.width,Y=e.height,V=1,rt=null,B=null;const O=new le(0,0,F,Y),K=new le(0,0,F,Y);let ut=!1;const D=new zo;let W=!1,ht=!1;const at=new ce,xt=new ce,At=new H,Ft=new le,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function $t(){return P===null?V:1}let k=n;function Gt(E,$){return e.getContext(E,$)}try{const E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ro}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),k===null){const $="webgl2";if(k=Gt($,E),k===null)throw Gt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Dt,q,tt,dt,nt,R,b,z,Z,st,it,Et,ft,bt,wt,ot,j,mt,vt,ct,zt,Ut,Kt,G;function pt(){Dt=new Vp(k),Dt.init(),Ut=new R0(k,Dt),q=new Fp(k,Dt,t,Ut),tt=new T0(k,Dt),q.reverseDepthBuffer&&d&&tt.buffers.depth.setReversed(!0),dt=new Xp(k),nt=new h0,R=new A0(k,Dt,tt,nt,q,Ut,dt),b=new Op(x),z=new Gp(x),Z=new Ju(k),Kt=new kp(k,Z),st=new Wp(k,Z,dt,Kt),it=new Yp(k,st,Z,dt),vt=new qp(k,q,R),ot=new zp(nt),Et=new c0(x,b,z,Dt,q,Kt,ot),ft=new N0(x,nt),bt=new d0,wt=new x0(Dt),mt=new Up(x,b,z,tt,it,f,l),j=new S0(x,it,q),G=new F0(k,dt,q,tt),ct=new Np(k,Dt,dt),zt=new $p(k,Dt,dt),dt.programs=Et.programs,x.capabilities=q,x.extensions=Dt,x.properties=nt,x.renderLists=bt,x.shadowMap=j,x.state=tt,x.info=dt}pt();const et=new U0(x,k);this.xr=et,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const E=Dt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Dt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(F,Y,!1))},this.getSize=function(E){return E.set(F,Y)},this.setSize=function(E,$,J=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=E,Y=$,e.width=Math.floor(E*V),e.height=Math.floor($*V),J===!0&&(e.style.width=E+"px",e.style.height=$+"px"),this.setViewport(0,0,E,$)},this.getDrawingBufferSize=function(E){return E.set(F*V,Y*V).floor()},this.setDrawingBufferSize=function(E,$,J){F=E,Y=$,V=J,e.width=Math.floor(E*J),e.height=Math.floor($*J),this.setViewport(0,0,E,$)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(O)},this.setViewport=function(E,$,J,Q){E.isVector4?O.set(E.x,E.y,E.z,E.w):O.set(E,$,J,Q),tt.viewport(C.copy(O).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(K)},this.setScissor=function(E,$,J,Q){E.isVector4?K.set(E.x,E.y,E.z,E.w):K.set(E,$,J,Q),tt.scissor(I.copy(K).multiplyScalar(V).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(E){tt.setScissorTest(ut=E)},this.setOpaqueSort=function(E){rt=E},this.setTransparentSort=function(E){B=E},this.getClearColor=function(E){return E.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(E=!0,$=!0,J=!0){let Q=0;if(E){let X=!1;if(P!==null){const gt=P.texture.format;X=gt===No||gt===ko||gt===Uo}if(X){const gt=P.texture.type,Tt=gt===Dn||gt===li||gt===ws||gt===Wi||gt===Lo||gt===Do,Rt=mt.getClearColor(),Ct=mt.getClearAlpha(),Ht=Rt.r,Xt=Rt.g,Pt=Rt.b;Tt?(g[0]=Ht,g[1]=Xt,g[2]=Pt,g[3]=Ct,k.clearBufferuiv(k.COLOR,0,g)):(v[0]=Ht,v[1]=Xt,v[2]=Pt,v[3]=Ct,k.clearBufferiv(k.COLOR,0,v))}else Q|=k.COLOR_BUFFER_BIT}$&&(Q|=k.DEPTH_BUFFER_BIT),J&&(Q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),bt.dispose(),wt.dispose(),nt.dispose(),b.dispose(),z.dispose(),it.dispose(),Kt.dispose(),G.dispose(),Et.dispose(),et.dispose(),et.removeEventListener("sessionstart",el),et.removeEventListener("sessionend",nl),$n.stop()};function lt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const E=dt.autoReset,$=j.enabled,J=j.autoUpdate,Q=j.needsUpdate,X=j.type;pt(),dt.autoReset=E,j.enabled=$,j.autoUpdate=J,j.needsUpdate=Q,j.type=X}function _t(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Bt(E){const $=E.target;$.removeEventListener("dispose",Bt),ge($)}function ge(E){Ae(E),nt.remove(E)}function Ae(E){const $=nt.get(E).programs;$!==void 0&&($.forEach(function(J){Et.releaseProgram(J)}),E.isShaderMaterial&&Et.releaseShaderCache(E))}this.renderBufferDirect=function(E,$,J,Q,X,gt){$===null&&($=Zt);const Tt=X.isMesh&&X.matrixWorld.determinant()<0,Rt=zh(E,$,J,Q,X);tt.setMaterial(Q,Tt);let Ct=J.index,Ht=1;if(Q.wireframe===!0){if(Ct=st.getWireframeAttribute(J),Ct===void 0)return;Ht=2}const Xt=J.drawRange,Pt=J.attributes.position;let Qt=Xt.start*Ht,ue=(Xt.start+Xt.count)*Ht;gt!==null&&(Qt=Math.max(Qt,gt.start*Ht),ue=Math.min(ue,(gt.start+gt.count)*Ht)),Ct!==null?(Qt=Math.max(Qt,0),ue=Math.min(ue,Ct.count)):Pt!=null&&(Qt=Math.max(Qt,0),ue=Math.min(ue,Pt.count));const de=ue-Qt;if(de<0||de===1/0)return;Kt.setup(X,Q,Rt,J,Ct);let Fe,te=ct;if(Ct!==null&&(Fe=Z.get(Ct),te=zt,te.setIndex(Fe)),X.isMesh)Q.wireframe===!0?(tt.setLineWidth(Q.wireframeLinewidth*$t()),te.setMode(k.LINES)):te.setMode(k.TRIANGLES);else if(X.isLine){let kt=Q.linewidth;kt===void 0&&(kt=1),tt.setLineWidth(kt*$t()),X.isLineSegments?te.setMode(k.LINES):X.isLineLoop?te.setMode(k.LINE_LOOP):te.setMode(k.LINE_STRIP)}else X.isPoints?te.setMode(k.POINTS):X.isSprite&&te.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)te.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Dt.get("WEBGL_multi_draw"))te.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const kt=X._multiDrawStarts,xn=X._multiDrawCounts,ee=X._multiDrawCount,en=Ct?Z.get(Ct).bytesPerElement:1,fi=nt.get(Q).currentProgram.getUniforms();for(let Ve=0;Ve<ee;Ve++)fi.setValue(k,"_gl_DrawID",Ve),te.render(kt[Ve]/en,xn[Ve])}else if(X.isInstancedMesh)te.renderInstances(Qt,de,X.count);else if(J.isInstancedBufferGeometry){const kt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,xn=Math.min(J.instanceCount,kt);te.renderInstances(Qt,de,xn)}else te.render(Qt,de)};function ne(E,$,J){E.transparent===!0&&E.side===dn&&E.forceSinglePass===!1?(E.side=Ne,E.needsUpdate=!0,Is(E,$,J),E.side=Wn,E.needsUpdate=!0,Is(E,$,J),E.side=dn):Is(E,$,J)}this.compile=function(E,$,J=null){J===null&&(J=E),p=wt.get(J),p.init($),y.push(p),J.traverseVisible(function(X){X.isLight&&X.layers.test($.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),E!==J&&E.traverseVisible(function(X){X.isLight&&X.layers.test($.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const Q=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const gt=X.material;if(gt)if(Array.isArray(gt))for(let Tt=0;Tt<gt.length;Tt++){const Rt=gt[Tt];ne(Rt,J,X),Q.add(Rt)}else ne(gt,J,X),Q.add(gt)}),y.pop(),p=null,Q},this.compileAsync=function(E,$,J=null){const Q=this.compile(E,$,J);return new Promise(X=>{function gt(){if(Q.forEach(function(Tt){nt.get(Tt).currentProgram.isReady()&&Q.delete(Tt)}),Q.size===0){X(E);return}setTimeout(gt,10)}Dt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let tn=null;function vn(E){tn&&tn(E)}function el(){$n.stop()}function nl(){$n.start()}const $n=new gh;$n.setAnimationLoop(vn),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(E){tn=E,et.setAnimationLoop(E),E===null?$n.stop():$n.start()},et.addEventListener("sessionstart",el),et.addEventListener("sessionend",nl),this.render=function(E,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera($),$=et.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,$,P),p=wt.get(E,y.length),p.init($),y.push(p),xt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),D.setFromProjectionMatrix(xt),ht=this.localClippingEnabled,W=ot.init(this.clippingPlanes,ht),m=bt.get(E,_.length),m.init(),_.push(m),et.enabled===!0&&et.isPresenting===!0){const gt=x.xr.getDepthSensingMesh();gt!==null&&Vr(gt,$,-1/0,x.sortObjects)}Vr(E,$,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(rt,B),Mt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Mt&&mt.addToRenderList(m,E),this.info.render.frame++,W===!0&&ot.beginShadows();const J=p.state.shadowsArray;j.render(J,E,$),W===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=m.opaque,X=m.transmissive;if(p.setupLights(),$.isArrayCamera){const gt=$.cameras;if(X.length>0)for(let Tt=0,Rt=gt.length;Tt<Rt;Tt++){const Ct=gt[Tt];sl(Q,X,E,Ct)}Mt&&mt.render(E);for(let Tt=0,Rt=gt.length;Tt<Rt;Tt++){const Ct=gt[Tt];il(m,E,Ct,Ct.viewport)}}else X.length>0&&sl(Q,X,E,$),Mt&&mt.render(E),il(m,E,$);P!==null&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(x,E,$),Kt.resetDefaultState(),T=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],W===!0&&ot.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Vr(E,$,J,Q){if(E.visible===!1)return;if(E.layers.test($.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update($);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||D.intersectsSprite(E)){Q&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(xt);const Tt=it.update(E),Rt=E.material;Rt.visible&&m.push(E,Tt,Rt,J,Ft.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||D.intersectsObject(E))){const Tt=it.update(E),Rt=E.material;if(Q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Ft.copy(Tt.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(xt)),Array.isArray(Rt)){const Ct=Tt.groups;for(let Ht=0,Xt=Ct.length;Ht<Xt;Ht++){const Pt=Ct[Ht],Qt=Rt[Pt.materialIndex];Qt&&Qt.visible&&m.push(E,Tt,Qt,J,Ft.z,Pt)}}else Rt.visible&&m.push(E,Tt,Rt,J,Ft.z,null)}}const gt=E.children;for(let Tt=0,Rt=gt.length;Tt<Rt;Tt++)Vr(gt[Tt],$,J,Q)}function il(E,$,J,Q){const X=E.opaque,gt=E.transmissive,Tt=E.transparent;p.setupLightsView(J),W===!0&&ot.setGlobalState(x.clippingPlanes,J),Q&&tt.viewport(C.copy(Q)),X.length>0&&Ds(X,$,J),gt.length>0&&Ds(gt,$,J),Tt.length>0&&Ds(Tt,$,J),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function sl(E,$,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new je(1,1,{generateMipmaps:!0,type:Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float")?cn:Dn,minFilter:ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const gt=p.state.transmissionRenderTarget[Q.id],Tt=Q.viewport||C;gt.setSize(Tt.z,Tt.w);const Rt=x.getRenderTarget();x.setRenderTarget(gt),x.getClearColor(L),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),Mt&&mt.render(J);const Ct=x.toneMapping;x.toneMapping=Vn;const Ht=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),W===!0&&ot.setGlobalState(x.clippingPlanes,Q),Ds(E,J,Q),R.updateMultisampleRenderTarget(gt),R.updateRenderTargetMipmap(gt),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Pt=0,Qt=$.length;Pt<Qt;Pt++){const ue=$[Pt],de=ue.object,Fe=ue.geometry,te=ue.material,kt=ue.group;if(te.side===dn&&de.layers.test(Q.layers)){const xn=te.side;te.side=Ne,te.needsUpdate=!0,rl(de,J,Q,Fe,te,kt),te.side=xn,te.needsUpdate=!0,Xt=!0}}Xt===!0&&(R.updateMultisampleRenderTarget(gt),R.updateRenderTargetMipmap(gt))}x.setRenderTarget(Rt),x.setClearColor(L,N),Ht!==void 0&&(Q.viewport=Ht),x.toneMapping=Ct}function Ds(E,$,J){const Q=$.isScene===!0?$.overrideMaterial:null;for(let X=0,gt=E.length;X<gt;X++){const Tt=E[X],Rt=Tt.object,Ct=Tt.geometry,Ht=Q===null?Tt.material:Q,Xt=Tt.group;Rt.layers.test(J.layers)&&rl(Rt,$,J,Ct,Ht,Xt)}}function rl(E,$,J,Q,X,gt){E.onBeforeRender(x,$,J,Q,X,gt),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(x,$,J,Q,E,gt),X.transparent===!0&&X.side===dn&&X.forceSinglePass===!1?(X.side=Ne,X.needsUpdate=!0,x.renderBufferDirect(J,$,Q,X,E,gt),X.side=Wn,X.needsUpdate=!0,x.renderBufferDirect(J,$,Q,X,E,gt),X.side=dn):x.renderBufferDirect(J,$,Q,X,E,gt),E.onAfterRender(x,$,J,Q,X,gt)}function Is(E,$,J){$.isScene!==!0&&($=Zt);const Q=nt.get(E),X=p.state.lights,gt=p.state.shadowsArray,Tt=X.state.version,Rt=Et.getParameters(E,X.state,gt,$,J),Ct=Et.getProgramCacheKey(Rt);let Ht=Q.programs;Q.environment=E.isMeshStandardMaterial?$.environment:null,Q.fog=$.fog,Q.envMap=(E.isMeshStandardMaterial?z:b).get(E.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&E.envMap===null?$.environmentRotation:E.envMapRotation,Ht===void 0&&(E.addEventListener("dispose",Bt),Ht=new Map,Q.programs=Ht);let Xt=Ht.get(Ct);if(Xt!==void 0){if(Q.currentProgram===Xt&&Q.lightsStateVersion===Tt)return ol(E,Rt),Xt}else Rt.uniforms=Et.getUniforms(E),E.onBeforeCompile(Rt,x),Xt=Et.acquireProgram(Rt,Ct),Ht.set(Ct,Xt),Q.uniforms=Rt.uniforms;const Pt=Q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pt.clippingPlanes=ot.uniform),ol(E,Rt),Q.needsLights=Bh(E),Q.lightsStateVersion=Tt,Q.needsLights&&(Pt.ambientLightColor.value=X.state.ambient,Pt.lightProbe.value=X.state.probe,Pt.directionalLights.value=X.state.directional,Pt.directionalLightShadows.value=X.state.directionalShadow,Pt.spotLights.value=X.state.spot,Pt.spotLightShadows.value=X.state.spotShadow,Pt.rectAreaLights.value=X.state.rectArea,Pt.ltc_1.value=X.state.rectAreaLTC1,Pt.ltc_2.value=X.state.rectAreaLTC2,Pt.pointLights.value=X.state.point,Pt.pointLightShadows.value=X.state.pointShadow,Pt.hemisphereLights.value=X.state.hemi,Pt.directionalShadowMap.value=X.state.directionalShadowMap,Pt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Pt.spotShadowMap.value=X.state.spotShadowMap,Pt.spotLightMatrix.value=X.state.spotLightMatrix,Pt.spotLightMap.value=X.state.spotLightMap,Pt.pointShadowMap.value=X.state.pointShadowMap,Pt.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=Xt,Q.uniformsList=null,Xt}function al(E){if(E.uniformsList===null){const $=E.currentProgram.getUniforms();E.uniformsList=xr.seqWithValue($.seq,E.uniforms)}return E.uniformsList}function ol(E,$){const J=nt.get(E);J.outputColorSpace=$.outputColorSpace,J.batching=$.batching,J.batchingColor=$.batchingColor,J.instancing=$.instancing,J.instancingColor=$.instancingColor,J.instancingMorph=$.instancingMorph,J.skinning=$.skinning,J.morphTargets=$.morphTargets,J.morphNormals=$.morphNormals,J.morphColors=$.morphColors,J.morphTargetsCount=$.morphTargetsCount,J.numClippingPlanes=$.numClippingPlanes,J.numIntersection=$.numClipIntersection,J.vertexAlphas=$.vertexAlphas,J.vertexTangents=$.vertexTangents,J.toneMapping=$.toneMapping}function zh(E,$,J,Q,X){$.isScene!==!0&&($=Zt),R.resetTextureUnits();const gt=$.fog,Tt=Q.isMeshStandardMaterial?$.environment:null,Rt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Zi,Ct=(Q.isMeshStandardMaterial?z:b).get(Q.envMap||Tt),Ht=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Xt=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Pt=!!J.morphAttributes.position,Qt=!!J.morphAttributes.normal,ue=!!J.morphAttributes.color;let de=Vn;Q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(de=x.toneMapping);const Fe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,te=Fe!==void 0?Fe.length:0,kt=nt.get(Q),xn=p.state.lights;if(W===!0&&(ht===!0||E!==M)){const Ke=E===M&&Q.id===T;ot.setState(Q,E,Ke)}let ee=!1;Q.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==xn.state.version||kt.outputColorSpace!==Rt||X.isBatchedMesh&&kt.batching===!1||!X.isBatchedMesh&&kt.batching===!0||X.isBatchedMesh&&kt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&kt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&kt.instancing===!1||!X.isInstancedMesh&&kt.instancing===!0||X.isSkinnedMesh&&kt.skinning===!1||!X.isSkinnedMesh&&kt.skinning===!0||X.isInstancedMesh&&kt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&kt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&kt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&kt.instancingMorph===!1&&X.morphTexture!==null||kt.envMap!==Ct||Q.fog===!0&&kt.fog!==gt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ot.numPlanes||kt.numIntersection!==ot.numIntersection)||kt.vertexAlphas!==Ht||kt.vertexTangents!==Xt||kt.morphTargets!==Pt||kt.morphNormals!==Qt||kt.morphColors!==ue||kt.toneMapping!==de||kt.morphTargetsCount!==te)&&(ee=!0):(ee=!0,kt.__version=Q.version);let en=kt.currentProgram;ee===!0&&(en=Is(Q,$,X));let fi=!1,Ve=!1,is=!1;const fe=en.getUniforms(),hn=kt.uniforms;if(tt.useProgram(en.program)&&(fi=!0,Ve=!0,is=!0),Q.id!==T&&(T=Q.id,Ve=!0),fi||M!==E){tt.buffers.depth.getReversed()?(at.copy(E.projectionMatrix),Ru(at),Cu(at),fe.setValue(k,"projectionMatrix",at)):fe.setValue(k,"projectionMatrix",E.projectionMatrix),fe.setValue(k,"viewMatrix",E.matrixWorldInverse);const In=fe.map.cameraPosition;In!==void 0&&In.setValue(k,At.setFromMatrixPosition(E.matrixWorld)),q.logarithmicDepthBuffer&&fe.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&fe.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Ve=!0,is=!0)}if(X.isSkinnedMesh){fe.setOptional(k,X,"bindMatrix"),fe.setOptional(k,X,"bindMatrixInverse");const Ke=X.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),fe.setValue(k,"boneTexture",Ke.boneTexture,R))}X.isBatchedMesh&&(fe.setOptional(k,X,"batchingTexture"),fe.setValue(k,"batchingTexture",X._matricesTexture,R),fe.setOptional(k,X,"batchingIdTexture"),fe.setValue(k,"batchingIdTexture",X._indirectTexture,R),fe.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&fe.setValue(k,"batchingColorTexture",X._colorsTexture,R));const ss=J.morphAttributes;if((ss.position!==void 0||ss.normal!==void 0||ss.color!==void 0)&&vt.update(X,J,en),(Ve||kt.receiveShadow!==X.receiveShadow)&&(kt.receiveShadow=X.receiveShadow,fe.setValue(k,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(hn.envMap.value=Ct,hn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&$.environment!==null&&(hn.envMapIntensity.value=$.environmentIntensity),Ve&&(fe.setValue(k,"toneMappingExposure",x.toneMappingExposure),kt.needsLights&&Oh(hn,is),gt&&Q.fog===!0&&ft.refreshFogUniforms(hn,gt),ft.refreshMaterialUniforms(hn,Q,V,Y,p.state.transmissionRenderTarget[E.id]),xr.upload(k,al(kt),hn,R)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(xr.upload(k,al(kt),hn,R),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&fe.setValue(k,"center",X.center),fe.setValue(k,"modelViewMatrix",X.modelViewMatrix),fe.setValue(k,"normalMatrix",X.normalMatrix),fe.setValue(k,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const Ke=Q.uniformsGroups;for(let In=0,Un=Ke.length;In<Un;In++){const ll=Ke[In];G.update(ll,en),G.bind(ll,en)}}return en}function Oh(E,$){E.ambientLightColor.needsUpdate=$,E.lightProbe.needsUpdate=$,E.directionalLights.needsUpdate=$,E.directionalLightShadows.needsUpdate=$,E.pointLights.needsUpdate=$,E.pointLightShadows.needsUpdate=$,E.spotLights.needsUpdate=$,E.spotLightShadows.needsUpdate=$,E.rectAreaLights.needsUpdate=$,E.hemisphereLights.needsUpdate=$}function Bh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,$,J){nt.get(E.texture).__webglTexture=$,nt.get(E.depthTexture).__webglTexture=J;const Q=nt.get(E);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=J===void 0,Q.__autoAllocateDepthBuffer||Dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,$){const J=nt.get(E);J.__webglFramebuffer=$,J.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(E,$=0,J=0){P=E,S=$,A=J;let Q=!0,X=null,gt=!1,Tt=!1;if(E){const Ct=nt.get(E);if(Ct.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(k.FRAMEBUFFER,null),Q=!1;else if(Ct.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Ct.__hasExternalTextures)R.rebindTextures(E,nt.get(E.texture).__webglTexture,nt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Pt=E.depthTexture;if(Ct.__boundDepthTexture!==Pt){if(Pt!==null&&nt.has(Pt)&&(E.width!==Pt.image.width||E.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}const Ht=E.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Tt=!0);const Xt=nt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xt[$])?X=Xt[$][J]:X=Xt[$],gt=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?X=nt.get(E).__webglMultisampledFramebuffer:Array.isArray(Xt)?X=Xt[J]:X=Xt,C.copy(E.viewport),I.copy(E.scissor),U=E.scissorTest}else C.copy(O).multiplyScalar(V).floor(),I.copy(K).multiplyScalar(V).floor(),U=ut;if(tt.bindFramebuffer(k.FRAMEBUFFER,X)&&Q&&tt.drawBuffers(E,X),tt.viewport(C),tt.scissor(I),tt.setScissorTest(U),gt){const Ct=nt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ct.__webglTexture,J)}else if(Tt){const Ct=nt.get(E.texture),Ht=$||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.__webglTexture,J||0,Ht)}T=-1},this.readRenderTargetPixels=function(E,$,J,Q,X,gt,Tt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(Rt=Rt[Tt]),Rt){tt.bindFramebuffer(k.FRAMEBUFFER,Rt);try{const Ct=E.texture,Ht=Ct.format,Xt=Ct.type;if(!q.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=E.width-Q&&J>=0&&J<=E.height-X&&k.readPixels($,J,Q,X,Ut.convert(Ht),Ut.convert(Xt),gt)}finally{const Ct=P!==null?nt.get(P).__webglFramebuffer:null;tt.bindFramebuffer(k.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(E,$,J,Q,X,gt,Tt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(Rt=Rt[Tt]),Rt){const Ct=E.texture,Ht=Ct.format,Xt=Ct.type;if(!q.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=E.width-Q&&J>=0&&J<=E.height-X){tt.bindFramebuffer(k.FRAMEBUFFER,Rt);const Pt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Pt),k.bufferData(k.PIXEL_PACK_BUFFER,gt.byteLength,k.STREAM_READ),k.readPixels($,J,Q,X,Ut.convert(Ht),Ut.convert(Xt),0);const Qt=P!==null?nt.get(P).__webglFramebuffer:null;tt.bindFramebuffer(k.FRAMEBUFFER,Qt);const ue=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Au(k,ue,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Pt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,gt),k.deleteBuffer(Pt),k.deleteSync(ue),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,$=null,J=0){E.isTexture!==!0&&(ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,E=arguments[1]);const Q=Math.pow(2,-J),X=Math.floor(E.image.width*Q),gt=Math.floor(E.image.height*Q),Tt=$!==null?$.x:0,Rt=$!==null?$.y:0;R.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,Tt,Rt,X,gt),tt.unbindTexture()},this.copyTextureToTexture=function(E,$,J=null,Q=null,X=0){E.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,E=arguments[1],$=arguments[2],X=arguments[3]||0,J=null);let gt,Tt,Rt,Ct,Ht,Xt,Pt,Qt,ue;const de=E.isCompressedTexture?E.mipmaps[X]:E.image;J!==null?(gt=J.max.x-J.min.x,Tt=J.max.y-J.min.y,Rt=J.isBox3?J.max.z-J.min.z:1,Ct=J.min.x,Ht=J.min.y,Xt=J.isBox3?J.min.z:0):(gt=de.width,Tt=de.height,Rt=de.depth||1,Ct=0,Ht=0,Xt=0),Q!==null?(Pt=Q.x,Qt=Q.y,ue=Q.z):(Pt=0,Qt=0,ue=0);const Fe=Ut.convert($.format),te=Ut.convert($.type);let kt;$.isData3DTexture?(R.setTexture3D($,0),kt=k.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(R.setTexture2DArray($,0),kt=k.TEXTURE_2D_ARRAY):(R.setTexture2D($,0),kt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,$.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,$.unpackAlignment);const xn=k.getParameter(k.UNPACK_ROW_LENGTH),ee=k.getParameter(k.UNPACK_IMAGE_HEIGHT),en=k.getParameter(k.UNPACK_SKIP_PIXELS),fi=k.getParameter(k.UNPACK_SKIP_ROWS),Ve=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,de.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,de.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ct),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ht),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Xt);const is=E.isDataArrayTexture||E.isData3DTexture,fe=$.isDataArrayTexture||$.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const hn=nt.get(E),ss=nt.get($),Ke=nt.get(hn.__renderTarget),In=nt.get(ss.__renderTarget);tt.bindFramebuffer(k.READ_FRAMEBUFFER,Ke.__webglFramebuffer),tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let Un=0;Un<Rt;Un++)is&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,nt.get(E).__webglTexture,X,Xt+Un),E.isDepthTexture?(fe&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,nt.get($).__webglTexture,X,ue+Un),k.blitFramebuffer(Ct,Ht,gt,Tt,Pt,Qt,gt,Tt,k.DEPTH_BUFFER_BIT,k.NEAREST)):fe?k.copyTexSubImage3D(kt,X,Pt,Qt,ue+Un,Ct,Ht,gt,Tt):k.copyTexSubImage2D(kt,X,Pt,Qt,ue+Un,Ct,Ht,gt,Tt);tt.bindFramebuffer(k.READ_FRAMEBUFFER,null),tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else fe?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(kt,X,Pt,Qt,ue,gt,Tt,Rt,Fe,te,de.data):$.isCompressedArrayTexture?k.compressedTexSubImage3D(kt,X,Pt,Qt,ue,gt,Tt,Rt,Fe,de.data):k.texSubImage3D(kt,X,Pt,Qt,ue,gt,Tt,Rt,Fe,te,de):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,X,Pt,Qt,gt,Tt,Fe,te,de.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,X,Pt,Qt,de.width,de.height,Fe,de.data):k.texSubImage2D(k.TEXTURE_2D,X,Pt,Qt,gt,Tt,Fe,te,de);k.pixelStorei(k.UNPACK_ROW_LENGTH,xn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ee),k.pixelStorei(k.UNPACK_SKIP_PIXELS,en),k.pixelStorei(k.UNPACK_SKIP_ROWS,fi),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ve),X===0&&$.generateMipmaps&&k.generateMipmap(kt),tt.unbindTexture()},this.copyTextureToTexture3D=function(E,$,J=null,Q=null,X=0){return E.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,Q=arguments[1]||null,E=arguments[2],$=arguments[3],X=arguments[4]||0),ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,$,J,Q,X)},this.initRenderTarget=function(E){nt.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),tt.unbindTexture()},this.resetState=function(){S=0,A=0,P=null,tt.reset(),Kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}class Bo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new Bo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Es extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class O0 extends Ie{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Ye,h=Ye,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pr extends xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ri=new ce,oc=new ce,nr=[],lc=new hi,B0=new ce,hs=new It,us=new ui;class Pi extends It{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,B0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ri),lc.copy(t.boundingBox).applyMatrix4(Ri),this.boundingBox.union(lc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ri),us.copy(t.boundingSphere).applyMatrix4(Ri),this.boundingSphere.union(us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(n),t.ray.intersectsSphere(us)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ri),oc.multiplyMatrices(n,Ri),hs.matrixWorld=oc,hs.raycast(t,nr);for(let a=0,o=nr.length;a<o;a++){const l=nr[a];l.instanceId=r,l.object=this,e.push(l)}nr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new O0(new Float32Array(i*this.count),i,this.count,Io,pn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class yh extends di{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Lr=new H,Dr=new H,cc=new ce,ds=new Fo,ir=new ui,Ma=new H,hc=new H;class H0 extends ve{constructor(t=new oe,e=new yh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Lr.fromBufferAttribute(e,i-1),Dr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Lr.distanceTo(Dr);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(i),ir.radius+=r,t.ray.intersectsSphere(ir)===!1)return;cc.copy(i).invert(),ds.copy(t.ray).applyMatrix4(cc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){const p=h.getX(v),_=h.getX(v+1),y=sr(this,t,ds,l,p,_);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=sr(this,t,ds,l,v,m);p&&e.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){const p=sr(this,t,ds,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=sr(this,t,ds,l,g-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function sr(s,t,e,n,i,r){const a=s.geometry.attributes.position;if(Lr.fromBufferAttribute(a,i),Dr.fromBufferAttribute(a,r),e.distanceSqToSegment(Lr,Dr,Ma,hc)>n)return;Ma.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Ma);if(!(l<t.near||l>t.far))return{distance:l,point:hc.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const uc=new H,dc=new H;class G0 extends H0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)uc.fromBufferAttribute(e,i),dc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+uc.distanceTo(dc);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _r extends di{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const fc=new ce,_o=new Fo,rr=new ui,ar=new H;class Mr extends ve{constructor(t=new oe,e=new _r){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(i),rr.radius+=r,t.ray.intersectsSphere(rr)===!1)return;fc.copy(i).invert(),_o.copy(t.ray).applyMatrix4(fc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f;g<v;g++){const m=c.getX(g);ar.fromBufferAttribute(u,m),pc(ar,m,l,i,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)ar.fromBufferAttribute(u,g),pc(ar,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function pc(s,t,e,n,i,r,a){const o=_o.distanceSqToPoint(s);if(o<e){const l=new H;_o.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ts extends Ie{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ho extends oe{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Le(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new H,d=new Nt,f=new H,g=new H,v=new H;let m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let _=0;_<=e;_++){const y=n+_*h*i,x=Math.sin(y),w=Math.cos(y);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*x,u.y=t[S].y,u.z=t[S].x*w,a.push(u.x,u.y,u.z),d.x=_/e,d.y=S/(t.length-1),o.push(d.x,d.y);const A=l[3*S+0]*x,P=l[3*S+1],T=l[3*S+0]*w;c.push(A,P,T)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){const x=y+_*t.length,w=x,S=x+t.length,A=x+t.length+1,P=x+1;r.push(w,S,P),r.push(A,P,S)}this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("uv",new Wt(o,2)),this.setAttribute("normal",new Wt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ho(t.points,t.segments,t.phiStart,t.phiLength)}}class Go extends oe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new H,h=new Nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(o,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Go(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class He extends oe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(f,2));function _(){const x=new H,w=new H;let S=0;const A=(e-t)/n;for(let P=0;P<=r;P++){const T=[],M=P/r,C=M*(e-t)+t;for(let I=0;I<=i;I++){const U=I/i,L=U*l+o,N=Math.sin(L),F=Math.cos(L);w.x=C*N,w.y=-M*n+m,w.z=C*F,u.push(w.x,w.y,w.z),x.set(N,A,F).normalize(),d.push(x.x,x.y,x.z),f.push(U,1-M),T.push(g++)}v.push(T)}for(let P=0;P<i;P++)for(let T=0;T<r;T++){const M=v[T][P],C=v[T+1][P],I=v[T+1][P+1],U=v[T][P+1];(t>0||T!==0)&&(h.push(M,C,U),S+=3),(e>0||T!==r-1)&&(h.push(C,I,U),S+=3)}c.addGroup(p,S,0),p+=S}function y(x){const w=g,S=new Nt,A=new H;let P=0;const T=x===!0?t:e,M=x===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const C=g;for(let I=0;I<=i;I++){const L=I/i*l+o,N=Math.cos(L),F=Math.sin(L);A.x=T*F,A.y=m*M,A.z=T*N,u.push(A.x,A.y,A.z),d.push(0,M,0),S.x=N*.5+.5,S.y=F*.5*M+.5,f.push(S.x,S.y),g++}for(let I=0;I<i;I++){const U=w+I,L=C+I;x===!0?h.push(L,L+1,U):h.push(L+1,L,U),P+=3}c.addGroup(p,P,x===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Or extends He{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Or(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vo extends oe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const y=new H,x=new H,w=new H;for(let S=0;S<e.length;S+=3)f(e[S+0],y),f(e[S+1],x),f(e[S+2],w),l(y,x,w,_)}function l(_,y,x,w){const S=w+1,A=[];for(let P=0;P<=S;P++){A[P]=[];const T=_.clone().lerp(x,P/S),M=y.clone().lerp(x,P/S),C=S-P;for(let I=0;I<=C;I++)I===0&&P===S?A[P][I]=T:A[P][I]=T.clone().lerp(M,I/C)}for(let P=0;P<S;P++)for(let T=0;T<2*(S-P)-1;T++){const M=Math.floor(T/2);T%2===0?(d(A[P][M+1]),d(A[P+1][M]),d(A[P][M])):(d(A[P][M+1]),d(A[P+1][M+1]),d(A[P+1][M]))}}function c(_){const y=new H;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const _=new H;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const x=m(_)/2/Math.PI+.5,w=p(_)/Math.PI+.5;a.push(x,1-w)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){const y=a[_+0],x=a[_+2],w=a[_+4],S=Math.max(y,x,w),A=Math.min(y,x,w);S>.9&&A<.1&&(y<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,y){const x=_*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const _=new H,y=new H,x=new H,w=new H,S=new Nt,A=new Nt,P=new Nt;for(let T=0,M=0;T<r.length;T+=9,M+=6){_.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),x.set(r[T+6],r[T+7],r[T+8]),S.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),P.set(a[M+4],a[M+5]),w.copy(_).add(y).add(x).divideScalar(3);const C=m(w);v(S,M+0,_,C),v(A,M+2,y,C),v(P,M+4,x,C)}}function v(_,y,x,w){w<0&&_.x===1&&(a[y]=_.x-1),x.x===0&&x.z===0&&(a[y]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vo(t.vertices,t.indices,t.radius,t.details)}}class Wo extends Vo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wo(t.radius,t.detail)}}class $o extends oe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new H,g=new Nt;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const _=p+m,y=_,x=_+n+1,w=_+n+2,S=_+1;o.push(y,x,S),o.push(x,w,S)}}this.setIndex(o),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $o(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ni extends oe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new H,d=new H,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const _=[],y=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){const S=w/e;u.x=-t*Math.cos(i+S*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(i+S*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(S+x,1-y),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const y=h[p][_+1],x=h[p][_],w=h[p+1][_],S=h[p+1][_+1];(p!==0||a>0)&&f.push(y,x,S),(p!==n-1||l<Math.PI)&&f.push(x,w,S)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ni(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qi extends oe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new H,u=new H,d=new H;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,_=(i+1)*f+g;a.push(v,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class V0 extends Me{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Te extends di{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class mc extends Te{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Br extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Sh extends Br{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ba=new ce,gc=new H,vc=new H;class Xo{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zo,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;gc.setFromMatrixPosition(t.matrixWorld),e.position.copy(gc),vc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vc),e.updateMatrixWorld(),ba.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ba),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ba)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class W0 extends Xo{constructor(){super(new De(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Ar*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class wh extends Br{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new W0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const xc=new ce,fs=new H,ya=new H;class $0 extends Xo{constructor(){super(new De(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fs.setFromMatrixPosition(t.matrixWorld),n.position.copy(fs),ya.copy(n.position),ya.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ya),n.updateMatrixWorld(),i.makeTranslation(-fs.x,-fs.y,-fs.z),xc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xc)}}class qo extends Br{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class X0 extends Xo{constructor(){super(new Fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class q0 extends Br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new X0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Y0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=_c(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=_c();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function _c(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ro}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ro);const Th={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class es{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const j0=new Fr(-1,1,1,-1,0,1);class K0 extends oe{constructor(){super(),this.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wt([0,2,0,0,2,0],2))}}const Z0=new K0;class Yo{constructor(t){this._mesh=new It(Z0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,j0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Eh extends es{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Me?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ts.clone(t.uniforms),this.material=new Me({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Yo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Mc extends es{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class J0 extends es{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Q0{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Nt);this._width=n.width,this._height=n.height,e=new je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:cn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Eh(Th),this.copyPass.material.blending=Pn,this.clock=new Y0}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Mc!==void 0&&(a instanceof Mc?n=!0:a instanceof J0&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class tg extends es{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Lt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const eg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Lt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Yi extends es{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Nt(t.x,t.y):new Nt(256,256),this.clearColor=new Lt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new je(r,a,{type:cn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new je(r,a,{type:cn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new je(r,a,{type:cn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=eg;this.highPassUniforms=Ts.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Me({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Nt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Th;this.copyUniforms=Ts.clone(h.uniforms),this.blendMaterial=new Me({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:mn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Lt,this.oldClearAlpha=1,this.basic=new Qe,this.fsQuad=new Yo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Nt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Yi.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Yi.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Me({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Nt(.5,.5)},direction:{value:new Nt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Me({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Yi.BlurDirectionX=new Nt(1,0);Yi.BlurDirectionY=new Nt(0,1);const ng={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class ig extends es{constructor(){super();const t=ng;this.uniforms=Ts.clone(t.uniforms),this.material=new V0({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Yo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Jt.getTransfer(this._outputColorSpace)===se&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Vc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$c?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Co?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Xc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===qc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const pe=(s,t,e,n,i,r)=>({id:s,type:t,name:e,road:n,exit:i,region:r}),bc=[pe("home","garage","Your Garage","5","86","Mission Viejo"),pe("budget","dealer","Crown Valley Cash Cars","5","86","Mission Viejo"),pe("import","dealer","Euclid Import Exchange","405","12","Costa Mesa"),pe("muscle","dealer","Katella Muscle Barn","57","2","Anaheim"),pe("euro","dealer","Bison Euro Werks","73","13","Newport Beach"),pe("salvage","dealer","Harbor Salvage Auction","710","3","Long Beach"),pe("exotic","dealer","Sunset Exotics","101","8A","Hollywood"),pe("garage-lb","garage","Willow Street Unit 9","710","3","Long Beach"),pe("garage-la","garage","Alvarado Workshop","101","4B","Downtown Los Angeles"),pe("garage-irv","garage","Euclid Storage Bay","405","12","Costa Mesa"),pe("meet-sc","meet","Pico Parking Lot Meet","5","76","San Clemente"),pe("meet-irv","meet","Spectrum Night Meet","405","1C","Irvine"),pe("meet-tor","meet","Crenshaw Lot Meet","405","39","Torrance"),pe("gas-sc","gas","Coast Gas","5","76","San Clemente"),pe("gas-irv","gas","Jeffrey Gas","405","4","Irvine"),pe("gas-lf","gas","El Toro Gas","5","91","Laguna Hills"),pe("gas-hb","gas","Beach Blvd Gas","405","16","Huntington Beach"),pe("gas-ana","gas","Katella Gas","57","2","Anaheim"),pe("gas-lb","gas","Lakewood Gas","405","27","Long Beach"),pe("gas-rsm","gas","Santa Margarita Gas","241","19","Rancho Santa Margarita"),pe("gas-tor","gas","Crenshaw Gas","405","39","Torrance"),pe("gas-dow","gas","Florence Gas","710","15","Downey"),pe("gas-hol","gas","Sunset Gas","101","8A","Hollywood"),pe("gas-sm","gas","Bundy Gas","10W","2B","Santa Monica"),pe("gas-yl","gas","Weir Canyon Gas","91","39","Santa Ana Canyon")],ai=3.7,oi=2.4,br=3.2,yc=20,wn=64,sg=16384,Sa=(s,t)=>(s+4096)*sg+(t+4096);function or(s,t,e){const n=[0];for(let h=1;h<s.length;h++)n.push(n[h-1]+Math.hypot(s[h]-s[h-1],t[h]-t[h-1]));const i=n[n.length-1],r=Math.max(2,Math.round(i/e)+1),a=new Float64Array(r),o=new Float64Array(r),l=new Float64Array(r);let c=0;for(let h=0;h<r;h++){const u=i*h/(r-1);for(;c<n.length-2&&n[c+1]<u;)c++;const d=(u-n[c])/(n[c+1]-n[c]||1);a[h]=s[c]+(s[c+1]-s[c])*d,o[h]=t[c]+(t[c+1]-t[c])*d,l[h]=u}return[a,o,l]}function Sc(s){const t=[],e=[],n=s.length,i=r=>r<0?[2*s[0][0]-s[1][0],2*s[0][1]-s[1][1]]:r>=n?[2*s[n-1][0]-s[n-2][0],2*s[n-1][1]-s[n-2][1]]:s[r];for(let r=0;r<n-1;r++){const a=[i(r-1),i(r),i(r+1),i(r+2)],o=[0];for(let c=1;c<4;c++)o.push(o[c-1]+Math.max(1,Math.hypot(a[c][0]-a[c-1][0],a[c][1]-a[c-1][1])**.5));const l=Math.max(2,Math.ceil(Math.hypot(a[2][0]-a[1][0],a[2][1]-a[1][1])/20));for(let c=0;c<l;c++){const h=o[1]+(o[2]-o[1])*c/l,u=(m,p,_,y)=>[(m[0]*(y-h)+p[0]*(h-_))/(y-_),(m[1]*(y-h)+p[1]*(h-_))/(y-_)],d=u(a[0],a[1],o[0],o[1]),f=u(a[1],a[2],o[1],o[2]),g=u(a[2],a[3],o[2],o[3]),v=u(u(d,f,o[0],o[2]),u(f,g,o[1],o[3]),o[1],o[2]);t.push(v[0]),e.push(v[1])}}return t.push(s[n-1][0]),e.push(s[n-1][1]),[t,e]}function wa(s,t){for(let e=0;e<t;e++){let n=s[0];for(let i=1;i<s.length-1;i++){const r=s[i];s[i]=(n+2*r+s[i+1])/4,n=r}}}class rg{strips=[];roads=[];exits=[];junctions=[];signs=[];pois=[];grid=new Map;dg;dgx=0;dgz=0;dgw=0;dgh=0;totalMiles=0;constructor(){this.buildRoads(),this.buildJunctions(),this.buildExits(),this.buildEnds(),this.buildDist()}tangent(t,e){const n=Math.max(0,e-1),i=Math.min(t.n-1,e+1),r=t.x[i]-t.x[n],a=t.z[i]-t.z[n],o=Math.hypot(r,a)||1;return[r/o,a/o]}at(t,e,n=0){const i=Math.max(0,Math.min(t.n-1.0001,e/t.len*(t.n-1))),r=Math.floor(i),a=i-r,[o,l]=this.tangent(t,r),[c,h]=this.tangent(t,r+1);let u=o+(c-o)*a,d=l+(h-l)*a;const f=Math.hypot(u,d)||1;return u/=f,d/=f,{x:t.x[r]+(t.x[r+1]-t.x[r])*a-d*n,z:t.z[r]+(t.z[r+1]-t.z[r])*a+u*n,y:t.y[r]+(t.y[r+1]-t.y[r])*a,tx:u,tz:d,hw:t.hw[r]+(t.hw[r+1]-t.hw[r])*a,i:r}}laneD(t,e,n=0){if(t.kind==="main")return-((t.lanes*ai+oi+br)/2)+oi+ai*(e+.5);const i=this.at(t,n).hw*2-2;return-i/2+i/t.lanes*(e+.5)}add(t,e,n,i,r,a){const o=e.length,l=new Float64Array(o);for(let h=1;h<o;h++)l[h]=l[h-1]+Math.hypot(e[h]-e[h-1],n[h]-n[h-1]);const c={id:this.strips.length,road:-1,dir:1,lanes:1,concrete:!0,oneway:!0,speed:20,out:[],n:o,x:e,z:n,y:i,hw:r,s:l,cs:a??Float32Array.from(l),len:l[o-1],...t};for(let h=0;h<o;h++)c.s[h]=c.len*h/(o-1);this.strips.push(c);for(let h=0;h<o-1;h++){const u=Math.max(r[h],r[h+1])+1,d=Math.floor((Math.min(e[h],e[h+1])-u)/wn),f=Math.floor((Math.max(e[h],e[h+1])+u)/wn),g=Math.floor((Math.min(n[h],n[h+1])-u)/wn),v=Math.floor((Math.max(n[h],n[h+1])+u)/wn);for(let m=d;m<=f;m++)for(let p=g;p<=v;p++){const _=Sa(m,p);let y=this.grid.get(_);y||this.grid.set(_,y=[]),y.push(c.id*65536+h)}}return c}link(t,e,n,i){t.out.push({from:t.id,s0:e,to:n.id,s1:i})}project1(t,e,n,i,r){const a=t.x[e+1]-t.x[e],o=t.z[e+1]-t.z[e],l=a*a+o*o;let c=((n-t.x[e])*a+(i-t.z[e])*o)/l;if(c<(e?-.12:0)||c>(e<t.n-2?1.12:1))return null;c=Math.max(0,Math.min(1,c));const h=Math.sqrt(l),u=a/h,d=o/h,f=-(n-t.x[e])*d+(i-t.z[e])*u,g=t.hw[e]+(t.hw[e+1]-t.hw[e])*c;return Math.abs(f)>g+r?null:{strip:t,seg:e,t:c,s:t.len*(e+c)/(t.n-1),d:f,y:t.y[e]+(t.y[e+1]-t.y[e])*c,hw:g,tx:u,tz:d}}query(t,e,n=NaN,i=3,r=0,a=[]){a.length=0;const o=r>1?Math.ceil(r/wn):0,l=Math.floor(t/wn),c=Math.floor(e/wn);for(let h=l-o;h<=l+o;h++)for(let u=c-o;u<=c+o;u++){const d=this.grid.get(Sa(h,u));if(d)for(const f of d){const g=this.project1(this.strips[Math.floor(f/65536)],f%65536,t,e,r);if(!g||n===n&&Math.abs(g.y-n)>i)continue;const v=a.find(m=>m.strip===g.strip);v?Math.abs(g.d)<Math.abs(v.d)&&(a[a.indexOf(v)]=g):a.push(g)}}return a}tmp=[];covered(t,e,n,i,r=2.4){const a=this.grid.get(Sa(Math.floor(t/wn),Math.floor(e/wn)));if(!a)return!1;for(const o of a){const l=Math.floor(o/65536);if(l===i)continue;const c=this.project1(this.strips[l],o%65536,t,e,0);if(c&&Math.abs(c.y-n)<r)return!0}return!1}buildRoads(){Hh.forEach((e,n)=>{const i=e.pts.map(g=>hr(g[0],g[1])),r=[];i.forEach((g,v)=>{const m=r[r.length-1];!m||v===i.length-1||Math.hypot(g[0]-m[0],g[1]-m[1])>420?r.push(g):Math.hypot(g[0]-m[0],g[1]-m[1])>200&&i[v+1]&&(r[r.length-1]=[(g[0]+m[0])/2,(g[1]+m[1])/2])});const[a,o]=Sc(r);let[l,c]=or(a,o,yc);wa(l,45),wa(c,45);let h;[l,c,h]=or(Array.from(l),Array.from(c),yc);const u=l.length,d=new Float32Array(u);for(let g=0;g<u;g++)d[g]=Math.max(3.5,ii(l[g],c[g]));wa(d,500);const f=.5+e.lanes*ai+oi+br;this.roads.push({def:e,idx:n,cx:l,cz:c,cy:d,cs:h,len:h[u-1],n:u,t0:0,t1:h[u-1],strips:[-1,-1],half:f}),this.totalMiles+=h[u-1]/1609.34});const t=(e,n,i)=>{let r=1/0,a=0;for(let o=0;o<e.n;o++){const l=(e.cx[o]-n)**2+(e.cz[o]-i)**2;l<r&&(r=l,a=o)}return[e.cs[a],Math.sqrt(r)]};for(let e=0;e<this.roads.length;e++)for(let n=e+1;n<this.roads.length;n++){const i=this.roads[e],r=this.roads[n],a=[];for(const l of i.def.pts)for(const c of r.def.pts){if(Math.abs(l[0]-c[0])>6e-4||Math.abs(l[1]-c[1])>6e-4)continue;const[h,u]=hr(l[0],l[1]),[d]=t(i,h,u),[f]=t(r,h,u);a.some(g=>Math.abs(g.sa-d)<1500)||a.push({a:e,b:n,sa:d,sb:f,x:h,z:u})}this.junctions.push(...a);let o=-1e9;for(let l=0;l<i.n-1;l++){const[c,h]=l%6?[0,0]:t(r,i.cx[l],i.cz[l]);if(l%6||h>130)continue;const u=i.cs[l];if(u-o<700)continue;o=u;const d=a.find(p=>Math.abs(p.sa-u)<400),f=d?d.sb:c;if(f<200||f>r.len-200)continue;const g=i.cy[Math.round((d?d.sa:u)/i.len*(i.n-1))],v=Math.round(f/r.len*(r.n-1)),m=Math.max(0,g+7.5-r.cy[v]);for(let p=0;p<r.n;p++){const _=Math.abs(r.cs[p]-f);_<520&&(r.cy[p]+=m*(1-Je(110,520,_)))}}}for(const e of this.junctions)for(const[n,i]of[[e.a,e.sa],[e.b,e.sb]]){const r=this.roads[n];i<260?r.t0=Math.max(r.t0,i+430):i>r.len-260&&(r.t1=Math.min(r.t1,i-430))}for(const e of this.roads)for(const n of[1,-1]){const i=Math.round(e.t0/e.len*(e.n-1)),r=Math.round(e.t1/e.len*(e.n-1)),a=r-i+1,o=new Float64Array(a),l=new Float64Array(a),c=new Float32Array(a),h=new Float32Array(a),u=new Float32Array(a),d=e.def.lanes*ai+oi+br,f=.5+d/2;for(let m=0;m<a;m++){const p=n>0?i+m:r-m,_=Math.max(0,p-1),y=Math.min(e.n-1,p+1);let x=e.cx[y]-e.cx[_],w=e.cz[y]-e.cz[_];const S=Math.hypot(x,w)*n;x/=S,w/=S,o[m]=e.cx[p]-w*f,l[m]=e.cz[p]+x*f,c[m]=e.cy[p],h[m]=d/2,u[m]=e.cs[p]}const g=e.def,v=this.add({kind:"main",name:`${this.label(e.idx)} ${g.dirs[n>0?0:1]}`,road:e.idx,dir:n,lanes:g.lanes,concrete:!!g.concrete,speed:29},o,l,c,h,u);e.strips[n>0?0:1]=v.id}}label(t){const e=this.roads[t].def;return`${e.kind==="i"?"I-":e.kind==="u"?"US-":"SR-"}${e.ref}`}carriage(t,e){return this.strips[this.roads[t].strips[e>0?0:1]]}sOf(t,e){const n=t.cs[0],i=t.cs[t.n-1];return Math.max(0,Math.min(1,(e-n)/(i-n)))*t.len}curve(t,e,n,i,r,a,o,l,c,h,u,d=0){const f=Math.hypot(i.x-n.x,i.z-n.z),g=Math.acos(Math.max(-1,Math.min(1,n.tx*i.tx+n.tz*i.tz))),v=d||f*(.36+.08*(g/1.57)),m=[],p=[];for(let I=0;I<=60;I++){const U=I/60,L=1-U,N=L*L*L,F=3*L*L*U,Y=3*L*U*U,V=U*U*U;m.push(N*n.x+F*(n.x+n.tx*v)+Y*(i.x-i.tx*v)+V*i.x),p.push(N*n.z+F*(n.z+n.tz*v)+Y*(i.z-i.tz*v)+V*i.z)}const[_,y]=or(m,p,11),x=_.length,w=new Float32Array(x),S=new Float32Array(x),A=(I,U)=>{if(!I)return null;const L=this.query(_[U],y[U],NaN,0,2,this.tmp).find(N=>N.strip===I);return L?L.y:null};let P=0,T=x-1,M=n.y,C=i.y;for(let I=0;I<x*.45;I++){const U=A(c,I);if(U===null)break;w[I]=M=U,P=I}for(let I=x-1;I>x*.55;I--){const U=A(h,I);if(U===null)break;w[I]=C=U,T=I}P===0&&(w[0]=M),T===x-1&&(w[x-1]=C);for(let I=P+1;I<T;I++){const U=(I-P)/(T-P);w[I]=M+(C-M)*Je(0,1,U)+l*Je(0,.42,U)*(1-Je(.58,1,U))}for(let I=0;I<x;I++){const U=I/(x-1);S[I]=U<.5?r+(a-r)*Je(0,.45,U):o+(a-o)*(1-Je(.55,1,U))}return this.add({kind:t,name:e,...u},_,y,w,S)}buildJunctions(){const t=new Map,e=[];for(const n of this.junctions){const i=(a,o)=>{let l=1e9;for(const c of this.junctions)for(const[h,u]of[[c.a,c.sa],[c.b,c.sb]])h===a&&Math.abs(u-o)>300&&(l=Math.min(l,Math.abs(u-o)));return Math.max(320,Math.min(500,l*.5))},r=[[n.a,n.sa],[n.b,n.sb]].map(([a,o])=>({r:this.roads[a],s:o,L:i(a,o)}));for(const[a,o]of[[r[0],r[1]],[r[1],r[0]]])for(const l of[1,-1])for(const c of[1,-1]){const h=this.carriage(a.r.idx,l),u=this.carriage(o.r.idx,c),d=a.s-l*a.L,f=o.s+c*o.L,g=l>0?a.s>a.r.len-260:a.s<260,v=c>0?o.s<260:o.s>o.r.len-260;if((l>0?a.s<260:a.s>a.r.len-260)||(c>0?o.s>o.r.len-260:o.s<260))continue;const m=g?h.len-45:this.sOf(h,d),p=v?45:this.sOf(u,f),_=this.at(h,m),y=this.at(u,p),x=_.tx*y.tz-_.tz*y.tx,w=_.tx*y.tx+_.tz*y.tz,S=Math.atan2(x,w);if(Math.abs(S)>2.35)continue;const A={fd:NaN,fw:4.6,td:NaN,tw:4.6},P=_.hw,T=y.hw;g||(A.fd=P-4.6),v||(A.td=T-4.6);const M=()=>{const I=this.at(h,m,A.fd),U=this.at(u,p,A.td),L=S<-.12,N=Math.max(this.yAt(a.r,a.s),this.yAt(o.r,o.s)),F=L?Math.min(.055*Math.hypot(I.x-U.x,I.z-U.z),Math.max(6,N+(a===r[0]?7:13)-(I.y+U.y)/2)):0,Y=o.r.def.cities[c>0?0:1],V=`${this.label(o.r.idx)} ${o.r.def.dirs[c>0?0:1]}`,rt=this.curve("conn",V,I,U,A.fw,Math.max(5.4,Math.min(A.fw,A.tw)),A.tw,F,h,u,{lanes:2,speed:26,road:o.r.idx,dir:c,toName:Y});this.link(h,m,rt,0),this.link(rt,rt.len,u,p),this.signs.push({strip:h.id,s:Math.max(20,m-330),kind:"conn",text:Y,sub:o.r.def.dirs[c>0?0:1],shield:{kind:o.r.def.kind,ref:o.r.def.ref}})},C=(I,U,L,N)=>{const F=`${I.id}${U}`;let Y=t.get(F);Y||t.set(F,Y={st:I,into:U,moves:[]}),Y.moves.push({turn:N,make:L})};g&&C(h,!0,(I,U)=>{A.fd=I,A.fw=U},S),v&&C(u,!1,(I,U)=>{A.td=I,A.tw=U},-S),e.push(M)}}for(const n of t.values()){const i=n.st.hw[0]*2,r=n.moves.length;n.moves.sort((a,o)=>a.turn-o.turn).forEach((a,o)=>a.make(-i/2+i/r*(o+.5),i/r/2))}e.forEach(n=>n())}yAt(t,e){return t.cy[Math.round(e/t.len*(t.n-1))]}buildExits(){const t=(e,n)=>this.junctions.some(i=>i.a===e&&Math.abs(i.sa-n)<960||i.b===e&&Math.abs(i.sb-n)<960);this.roads.forEach((e,n)=>{let i=-1e9;const r=c=>bc.some(h=>h.road===e.def.id&&h.exit===c),o=e.def.pts.filter(c=>c[3]).map(c=>{const[h,u]=hr(c[0],c[1]);let d=1e18,f=0;for(let g=0;g<e.n;g++){const v=(e.cx[g]-h)**2+(e.cz[g]-u)**2;v<d&&(d=v,f=g)}return{s:e.cs[f],label:c[2],name:c[3]}}).filter(c=>c.s>e.t0+420&&c.s<e.t1-420&&!t(n,c.s)),l=[];for(const c of o){if(c.s-i<930)if(r(c.label)&&l.length&&!r(l[l.length-1].label))l.pop();else continue;l.push(c),i=c.s}for(const c of l){const h=this.makeExit(e,n,c.s,c.label,c.name);h&&this.exits.push(h)}})}makeExit(t,e,n,i,r){const a=Math.round(n/t.len*(t.n-1)),o=Math.max(0,a-2),l=Math.min(t.n-1,a+2);let c=t.cx[l]-t.cx[o],h=t.cz[l]-t.cz[o];const u=Math.hypot(c,h);c/=u,h/=u;const d=-h,f=c,g=t.cx[a],v=t.cz[a],m=t.half,p=[1,-1].map(L=>{for(let N=m+30;N<=360;N+=20)for(const F of this.roads){if(F===t)continue;const Y=g+d*N*L,V=v+f*N*L;if(this.query(Y,V,NaN,0,46,this.tmp).some(rt=>rt.strip.road!==e||rt.strip.kind!=="main"))return N-40;break}return 340});if(Math.min(...p)<m+60)return null;const _=t.cy[a],y=Math.round((p[0]+p[1])/10)+1,x=new Float64Array(y),w=new Float64Array(y),S=new Float32Array(y),A=new Float32Array(y).fill(8.5),P=m+40,T=Math.max(3,ii(g+d*p[0],v+f*p[0])),M=Math.max(3,ii(g-d*p[1],v-f*p[1]));for(let L=0;L<y;L++){const N=-p[1]+(p[0]+p[1])*L/(y-1),F=N>0?0:1;x[L]=g+d*N,w[L]=v+f*N,S[L]=_+7+((F?M:T)-_-7)*Je(P+6,Math.max(P+60,p[F]-10),Math.abs(N))}const C=this.add({kind:"street",name:r,lanes:4,oneway:!1,speed:16,concrete:!1},x,w,S,A),I={road:e,label:i,name:r,s:n,x:g,z:v,ramps:[],street:C.id};for(const L of[1,-1]){const N=this.carriage(e,L),F=this.sOf(N,n),Y=L,V=330,rt=(m+34)*Y,B=(rt+p[1])/(p[0]+p[1])*C.len,O={x:g+d*rt,z:v+f*rt,y:this.at(C,B).y,tx:c*L,tz:h*L},K=this.at(N,F-V,N.hw[0]-2.6),ut=this.at(N,F+V,N.hw[0]-2.6),D=this.curve("ramp",r,K,O,2.6,4,5,0,N,C,{lanes:1,speed:15,road:e,dir:L}),W=this.curve("ramp",`${this.label(e)} ${t.def.dirs[L>0?0:1]}`,O,ut,5,4,2.6,0,C,N,{lanes:1,speed:20,road:e,dir:L});this.link(N,F-V,D,0),this.link(D,D.len,C,B),this.link(C,B,W,0),this.link(W,W.len,N,F+V),this.link(D,D.len,W,0),I.ramps.push({dir:L,off:D.id,on:W.id,offS:F-V}),this.signs.push({strip:N.id,s:F-V+15,kind:"exit",label:i,text:r}),F-V>900&&this.signs.push({strip:N.id,s:F-V-805,kind:"pre",label:i,text:r})}const U=bc.filter(L=>L.road===t.def.id&&L.exit===i);return[0,1].forEach(L=>{const N=(p[L]-4)*(L?-1:1),F=g+d*N,Y=v+f*N,V=L?M:T,rt=new Float64Array(7),B=new Float64Array(7),O=new Float32Array(7).fill(V),K=new Float32Array(7).fill(23),ut=L?-1:1;for(let ht=0;ht<7;ht++)rt[ht]=F+c*(ht-3)*10+d*ut*20,B[ht]=Y+h*(ht-3)*10+f*ut*20;const D=U[L],W=this.add({kind:"lot",name:D?D.name:r,lanes:1,oneway:!1,speed:7,concrete:!1},rt,B,O,K);this.link(C,L?0:C.len,W,W.len/2),D&&this.pois.push({id:D.id,type:D.type,name:D.name,x:rt[3],z:B[3],y:V,strip:W.id,heading:Math.atan2(d*ut,-f*ut),region:D.region})}),I}buildEnds(){for(const t of this.roads)for(const e of[0,1]){if(e?t.t1<t.len-100:t.t0>100)continue;const n=e?1:-1,i=this.carriage(t.idx,n),r=this.carriage(t.idx,-n),a=this.at(i,i.len-30,3),o=this.at(r,30,3),l=[[a.x,a.z]],c=-a.tz,h=a.tx,u=52,d=(a.x+o.x)/2+a.tx*150,f=(a.z+o.z)/2+a.tz*150;for(let S=0;S<=8;S++){const A=(-.18+S/8*1.36)*Math.PI;l.push([d+c*Math.cos(A)*u+a.tx*Math.sin(A)*u,f+h*Math.cos(A)*u+a.tz*Math.sin(A)*u])}l.push([o.x,o.z]);const[g,v]=Sc(l),[m,p]=or(g,v,8),_=m.length,y=new Float32Array(_),x=new Float32Array(_);for(let S=0;S<_;S++)y[S]=a.y+(o.y-a.y)*(S/(_-1)),x[S]=Math.max(9,i.hw[0]-Math.min(S,_-1-S)*.8);const w=this.add({kind:"uturn",name:"Turnaround",lanes:2,speed:13,road:t.idx,dir:n},m,p,y,x);this.link(i,i.len-30,w,0),this.link(w,w.len,r,30)}}buildDist(){let t=1e9,e=-1e9,n=1e9,i=-1e9;for(const u of this.strips)for(let d=0;d<u.n;d++)t=Math.min(t,u.x[d]),e=Math.max(e,u.x[d]),n=Math.min(n,u.z[d]),i=Math.max(i,u.z[d]);const r=100,a=this.dgw=Math.ceil((e-t)/r)+40,o=this.dgh=Math.ceil((i-n)/r)+40;this.dgx=t-20*r,this.dgz=n-20*r;const l=this.dg=new Float32Array(a*o).fill(1e6);for(const u of this.strips)for(let d=0;d<u.n;d++){const f=(u.x[d]-this.dgx)/r,g=(u.z[d]-this.dgz)/r,v=Math.floor(f),m=Math.floor(g);for(const[p,_]of[[v,m],[v+1,m],[v,m+1],[v+1,m+1]]){const y=Math.max(0,Math.hypot(f-p,g-_)*r-u.hw[d]);y<l[_*a+p]&&(l[_*a+p]=y)}}const c=r,h=r*1.4142;for(let u=1;u<o;u++)for(let d=1;d<a-1;d++){const f=u*a+d;l[f]=Math.min(l[f],l[f-1]+c,l[f-a]+c,l[f-a-1]+h,l[f-a+1]+h)}for(let u=o-2;u>=0;u--)for(let d=a-2;d>0;d--){const f=u*a+d;l[f]=Math.min(l[f],l[f+1]+c,l[f+a]+c,l[f+a+1]+h,l[f+a-1]+h)}}roadDist(t,e){const n=(t-this.dgx)/100,i=(e-this.dgz)/100,r=Math.floor(n),a=Math.floor(i);if(r<0||a<0||r>=this.dgw-1||a>=this.dgh-1)return 5e3;const o=n-r,l=i-a,c=this.dg,h=a*this.dgw+r;return(c[h]*(1-o)+c[h+1]*o)*(1-l)+(c[h+this.dgw]*(1-o)+c[h+this.dgw+1]*o)*l}}function ci(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new oe;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=wc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);const g=wc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function wc(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new xe(a,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const v=h.getComponent(d,g);o.setComponent(d+u,g,v)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}const ag={hatch:{nose:.66,hood:.9,cowl:.27,rf:.42,rr:.8,deckT:.965,deck:.95,tail:.93,belt:.9,roofW:.74,taperF:.83,taperR:.9,cp:.76,bulge:.018,clear:.2,crown:.045,rake:.25,rearRake:.08,doors:2},coupe:{nose:.64,hood:.9,cowl:.29,rf:.44,rr:.68,deckT:.85,deck:.95,tail:.93,belt:.9,roofW:.72,taperF:.8,taperR:.86,cp:.69,bulge:.022,clear:.19,crown:.05,rake:.3,rearRake:.14,doors:2},fastback:{nose:.6,hood:.87,cowl:.31,rf:.46,rr:.62,deckT:.93,deck:.92,tail:.89,belt:.87,roofW:.68,taperF:.79,taperR:.84,cp:.7,bulge:.03,clear:.17,crown:.055,rake:.36,rearRake:.14,doors:2},roadster:{nose:.58,hood:.84,cowl:.36,rf:.47,rr:.6,deckT:.7,deck:.87,tail:.8,belt:.84,roofW:.7,taperF:.76,taperR:.78,cp:.6,bulge:.03,clear:.17,crown:.05,rake:.34,rearRake:.2,doors:2,soft:!0},sedan:{nose:.68,hood:.94,cowl:.28,rf:.42,rr:.7,deckT:.84,deck:1,tail:.98,belt:.94,roofW:.76,taperF:.84,taperR:.88,cp:.76,bulge:.014,clear:.2,crown:.04,rake:.22,rearRake:.1,doors:4},notch:{nose:.7,hood:.92,cowl:.32,rf:.45,rr:.66,deckT:.79,deck:.97,tail:.95,belt:.92,roofW:.74,taperF:.88,taperR:.93,cp:.69,bulge:.008,clear:.2,crown:.03,rake:.2,rearRake:.08,doors:2},muscle:{nose:.78,hood:.92,cowl:.37,rf:.48,rr:.64,deckT:.84,deck:.97,tail:.92,belt:.91,roofW:.69,taperF:.9,taperR:.86,cp:.67,bulge:.035,clear:.21,crown:.05,rake:-.12,rearRake:-.06,doors:2},wedge:{nose:.5,hood:.8,cowl:.29,rf:.45,rr:.57,deckT:.8,deck:.9,tail:.87,belt:.82,roofW:.62,taperF:.78,taperR:.93,cp:.6,bulge:.035,clear:.13,crown:.04,rake:.42,rearRake:.1,doors:2},rear:{nose:.58,hood:.84,cowl:.3,rf:.42,rr:.6,deckT:.87,deck:.84,tail:.7,belt:.88,roofW:.66,taperF:.74,taperR:.82,cp:.72,bulge:.045,clear:.16,crown:.07,rake:.4,rearRake:.3,doors:2},suv:{nose:.9,hood:1.12,cowl:.25,rf:.36,rr:.93,deckT:.985,deck:1.1,tail:1.08,belt:1.12,roofW:.84,taperF:.9,taperR:.94,cp:.82,bulge:.01,clear:.28,crown:.03,rake:.1,rearRake:.06,doors:4},pickup:{nose:.92,hood:1.12,cowl:.27,rf:.37,rr:.55,deckT:.575,deck:1.1,tail:1.1,belt:1.12,roofW:.8,taperF:.92,taperR:.98,cp:.54,bulge:.006,clear:.3,crown:.02,rake:.08,rearRake:0,doors:2,bed:!0},van:{nose:.95,hood:1.18,cowl:.13,rf:.27,rr:.95,deckT:.99,deck:1.2,tail:1.18,belt:1.18,roofW:.88,taperF:.88,taperR:.97,cp:.42,bulge:.006,clear:.24,crown:.03,rake:.16,rearRake:.03,doors:4,box:!0}},Tn=(s,t,e)=>new H(s,t,e),Oe=(s,t,e)=>{const n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)};function an(s,t=!1){const e=s.length,n=s[0].length,i=new Float32Array(e*n*3),r=new Float32Array(e*n*2),a=[];s.forEach((h,u)=>h.forEach((d,f)=>{i.set([d.x,d.y,d.z],(u*n+f)*3),r.set([f/(n-1),u/(e-1)],(u*n+f)*2)}));for(let h=0;h<e-1;h++)for(let u=0;u<n-1;u++){const d=h*n+u,f=d+1,g=d+n,v=g+1;a.push(d,g,f,f,g,v)}const o=new oe;o.setAttribute("position",new xe(i,3)),o.setAttribute("uv",new xe(r,2)),o.setIndex(a),o.computeVertexNormals();let l=0;const c=o.attributes.normal;for(let h=0;h<c.count;h++)l+=c.getX(h)*i[h*3]+c.getY(h)*(i[h*3+1]-.45)+c.getZ(h)*i[h*3+2]*.3;if(l<0){for(let h=0;h<a.length;h+=3){const u=a[h];a[h]=a[h+1],a[h+1]=u}o.setIndex(a),o.computeVertexNormals()}return o}const Vt=(s,t,e,n,i,r,a=0,o=0)=>{const l=new ae(s,t,e);return a&&l.rotateX(a),o&&l.rotateY(o),l.translate(n,i,r),l},Xe=(s,t,e,n,i,r=20,a=Math.PI/2)=>{const o=new He(s,s,t,r);return a&&o.rotateX(a),o.translate(e,n,i),o},ji=.315;function Ah(s,t){if(s.body==="semi")return og();const e=ag[s.body],n=[],i=(q,tt)=>n.push({key:q,geo:(tt.index,tt)}),r=t.detail>0,a=t.look,o=a?.kit??0,l=o===2?.055:0,c=s.L,h=s.W/2,u=s.H,d=-c/2,f=(c-s.wb)*(s.body==="rear"?.52:s.body==="wedge"?.56:.47),g=d+f,v=g+s.wb,m=ji+(s.body==="suv"||s.body==="pickup"?.1:.05),p=ji,_=(g+v)/2,y=q=>d+q*c-_,x=g-_,w=v-_,S=u/{suv:1.78,pickup:1.8,van:1.95}[s.body]||1,A=isFinite(S)?S:u/1.33*.25+.75,P=e.nose*A,T=e.hood*A,M=e.belt*A,C=e.deck*A,I=e.tail*A,U=q=>q<e.cowl?P+(T-P)*Math.pow(Oe(-.12,e.cowl*1.15,q),.8)/Math.pow(Oe(-.12,e.cowl*1.15,e.cowl),.8):q<e.deckT?M+(T-M)*(1-Oe(e.cowl,e.cowl+.08,q))+(C-M)*Oe(e.deckT-.12,e.deckT,q):C+(I-C)*Oe(e.deckT,1,q),L=q=>Math.max(0,1-Math.abs(q-x)/(m*1.7))**.7*(e.bulge+l*.9)+Math.max(0,1-Math.abs(q-w)/(m*1.8))**.7*(e.bulge*1.15+l*1.1),N=q=>{const tt=e.taperF+(1-e.taperF)*Math.pow(Oe(-.02,.2,q),.6),dt=e.taperR+(1-e.taperR)*Math.pow(1-Oe(.82,1.02,q),.6);return(h-e.bulge*.6)*tt*dt*(1-(q<.012?.035:0)-(q>.988?.03:0))},F=q=>{let tt=0;for(const dt of[x,w]){const nt=q-dt;Math.abs(nt)<m&&(tt=Math.max(tt,p+Math.sqrt(m*m-nt*nt)))}return tt},Y=[0,.006,.02,.045],V=r?34:16;for(let q=1;q<V;q++)Y.push(.045+.91*q/V);Y.push(.955,.98,.994,1);for(const q of[x,w])for(let tt=0;tt<=(r?14:8);tt++){const dt=q+m*.9995*Math.cos(Math.PI*tt/(r?14:8));Y.push((dt+_-d)/c)}for(const q of[x,w])for(const tt of[-1,1])Y.push((q+tt*(m+.006)+_-d)/c);Y.sort((q,tt)=>q-tt);const rt=Y.filter((q,tt)=>tt===0||q-Y[tt-1]>8e-4),B=e.clear*(o?.8:1),O=q=>{const tt=y(q),dt=N(q)+L(tt),nt=U(q),R=B+.05*(1-Oe(0,.06,q))+.1*Oe(.9,1,q),b=F(tt),z=st=>Math.max(st,b),Z=nt-R;return[[dt*.93,z(R)],[dt*.985,z(R+Z*.13)],[dt,z(R+Z*.42)],[dt*.992,z(R+Z*.66)],[dt*.972,Math.max(b+.01,nt-Z*.14)],[dt*.945,Math.max(b+.015,nt-Z*.055)],[dt*.885,Math.max(b+.018,nt-Z*.008)],[dt*.6,Math.max(b+.02,nt+e.crown*.62)],[dt*.3,Math.max(b+.022,nt+e.crown*.92)],[0,Math.max(b+.022,nt+e.crown)]]},K=(q,tt)=>e.rake*Math.max(0,tt-.46)*(1-Oe(0,.11,q))+.1*Math.max(0,.36-tt)*(1-Oe(0,.08,q))-e.rearRake*Math.max(0,tt-.55)*Oe(.9,1,q)-.25*Math.max(0,.42-tt)*Oe(.92,1,q),ut=(q,[tt,dt],nt=1,R=0)=>Tn((tt+R)*nt,dt,y(q)+K(q,dt)),D=rt.map(q=>{const tt=O(q);return[...tt.map(dt=>ut(q,dt)),...tt.slice(0,-1).reverse().map(dt=>ut(q,dt,-1))]});i("paint",an(D));for(const q of[0,1]){const tt=O(q).map(nt=>nt),dt=tt.map(nt=>[-1,-.5,0,.5,1].map(R=>{const b=ut(q,nt);return Tn(b.x*R,b.y,b.z-(q?-1:1)*.035*(1-R*R))}));i("paint",an(dt,q===1))}i("black",Vt(h*1.6,.1,c*.84,0,B+.06,0));for(const q of[x,w])i("black",Vt(h*1.7,m+.12,m*2.1,0,p+m*.42,q));const W=(q,tt,dt,nt=.003)=>{const R=O(q),b=Math.min(R.length-1.001,Math.max(0,tt)),z=Math.floor(b),Z=b-z;return ut(q,[R[z][0]+(R[z+1][0]-R[z][0])*Z,R[z][1]+(R[z+1][1]-R[z][1])*Z+(tt>5?nt:0)],dt,tt>5?0:nt)},ht=(q,tt,dt,nt)=>{const R=an(Array.from({length:nt+1},(b,z)=>[tt(z/nt),dt(z/nt)]));R.setIndex([...Array.from(R.index.array),...Array.from(R.index.array).reverse()]),i(q,R)};{const q=e.cowl-.012,tt=j=>N(j)*.925,dt=[q,e.rf,(e.rf+e.rr)/2,e.rr,e.deckT+.008],nt=u-.012,R=j=>j<=e.rf?U(q)-.02+(nt-U(q)-.02)*Math.pow((j-q)/(e.rf-q),.92):j<=e.rr?nt+.018*Math.sin((j-e.rf)/(e.rr-e.rf)*Math.PI)-.02*Oe(e.rr-.08,e.rr,j):nt-.02+(U(e.deckT)-.015-nt+.02)*Math.pow((j-e.rr)/(dt[4]-e.rr),1.12),b=(j,mt)=>{const vt=U(j)-.02,ct=Math.max(0,Math.min(1,(mt-vt)/Math.max(.05,nt-vt)));return tt(j)*(1-(1-e.roofW/.925)*(ct*.82+ct*ct*.18))},z=[];for(let j=0;j<=(r?10:4);j++)z.push(q+(e.rf-q)*j/(r?10:4));for(let j=1;j<=(r?8:3);j++)z.push(e.rf+(e.rr-e.rf)*j/(r?8:3));for(let j=1;j<=(r?10:4);j++)z.push(e.rr+(dt[4]-e.rr)*j/(r?10:4));const Z=(j,mt)=>(j<=e.rf?-.09*(1-(j-q)/(e.rf-q)*.45):j>=e.rr?.06:-.05+.11*((j-e.rf)/(e.rr-e.rf)))*(1-mt*mt),st=(j,mt,vt=0)=>{const ct=R(j);return Tn(b(j,ct)*mt,ct+.035*(1-mt*mt)+vt,y(j)+Z(j,mt))},it=(j,mt,vt,ct=0)=>{const zt=U(j)-.02,Ut=zt+(R(j)-zt)*mt;return Tn((b(j,Ut)+.012*Math.sin(mt*Math.PI)+ct)*vt,Ut,y(j))},Et=[-1,-.75,-.4,0,.4,.75,1],ft=[0,.33,.66,1],bt=e.soft?"interior":"glass";z.filter(j=>!e.box||j<=e.cp+.001),i(bt,an(z.map(j=>Et.map(mt=>st(j,mt))),!0));for(const j of[1,-1])i("glass",an(z.map(mt=>ft.map(vt=>it(mt,vt,j))),j<0));e.soft&&i("glass",an(z.filter(j=>j<=e.rf+.001).map(j=>Et.map(mt=>st(j,mt*.96,.004))),!0));const wt=e.soft?"interior":"roof",ot=(j,mt,vt)=>Array.from({length:vt+1},(ct,zt)=>j+(mt-j)*zt/vt);i(wt,an(ot(e.rf+.006,e.rr-.004,r?8:3).map(j=>Et.map(mt=>st(j,mt*1.004,.005))),!0));for(const j of[1,-1]){const mt=.052/(h*.7);i(wt,an(z.map(ct=>[st(ct,j*1.004,.004),st(ct,j*(1-mt*(ct>e.rr?2.2:1)),.006)]),j>0)),i(wt,an(z.map(ct=>[it(ct,1.004,j,.004),it(ct,Math.max(0,1-.05/Math.max(.06,R(ct)-U(ct)+.02)),j,.005)]),j>0));const vt=ot(e.cp,dt[4],r?8:4);i(wt,an(vt.map((ct,zt)=>[0,.33,.66,1].map(Ut=>it(ct+(1-Ut)*(zt===0?.025:0),Ut,j,.006))),j<0));for(const ct of e.doors===4?[(e.cowl+e.cp)/2+.06]:[e.box?.3:e.cp-.045])i("black",an(ot(ct-.008,ct+.008,1).map(zt=>ft.map(Ut=>it(zt,Ut,j,.004))),j<0));if(r){ht("black",pt=>it(e.cowl+(e.cp-e.cowl)*pt,0,j,.008),pt=>it(e.cowl+(e.cp-e.cowl)*pt,.05,j,.008),10);const ct=e.cowl+.045,zt=e.doors===4?(e.cowl+e.cp)/2+.055:Math.min(e.cp-.02,(w-m+_-d)/c+.01),Ut=e.doors===4?Math.min(e.cp,(w-m*.3+_-d)/c):0;for(const pt of[ct,zt,Ut].filter(Boolean))ht("black",et=>W(pt,.3+et*5.4,j),et=>W(pt+.0022,.3+et*5.4,j),14);ht("black",pt=>W(ct+(Math.max(zt,Ut)-ct)*pt,.3,j),pt=>W(ct+(Math.max(zt,Ut)-ct)*pt,.36,j),16);for(const pt of[zt-.035,Ut?Ut-.035:0].filter(Boolean)){const et=W(pt,3.75,j,.012);i("black",Vt(.025,.03,.15,et.x,et.y,et.z))}const Kt=it(e.cowl+.055,.08,j,.1);i("paint",Vt(.2,.115,.1,Kt.x,Kt.y+.07,Kt.z)),i("black",Vt(.17,.09,.012,Kt.x,Kt.y+.07,Kt.z+.052)),i("black",Vt(.12,.03,.05,Kt.x-j*.09,Kt.y,Kt.z));const G=W(.5,.2,j);i(o?"paint":"black",Vt(.05,.09+o*.02,s.wb-m*2.2,G.x,G.y-.03,0));for(const pt of[x,w])ht("black",lt=>{const yt=Math.PI*lt,_t=pt-Math.cos(yt)*(m-.002),Bt=(_t+_-d)/c,ge=N(Bt)+L(_t)+.004;return Tn(ge*j,p+Math.sin(yt)*(m-.002),_t)},lt=>{const yt=Math.PI*lt,_t=pt-Math.cos(yt)*(m+.018),Bt=(_t+_-d)/c;return Tn((N(Bt)+L(_t)+.004)*j,p+Math.sin(yt)*(m+.018),_t)},14)}}if(r&&a?.stripe)for(const j of[-1,1]){const mt=(vt,ct)=>{const zt=W(vt,9,1,.004);return Tn(j*(.1+ct*.22),zt.y-.002-(j*.2)**2*e.crown,zt.z)};ht("accent",vt=>mt(.02+(e.cowl-.035)*vt,0),vt=>mt(.02+(e.cowl-.035)*vt,1),12),ht("accent",vt=>st(e.rf+.01+(e.rr-e.rf-.02)*vt,j*.1/(h*.7),.01),vt=>st(e.rf+.01+(e.rr-e.rf-.02)*vt,j*.32/(h*.7),.01),8),ht("accent",vt=>mt(e.deckT+.02+(.97-e.deckT)*vt,0),vt=>mt(e.deckT+.02+(.97-e.deckT)*vt,1),4)}if(r){for(const j of[-1,1]){const mt=vt=>N(vt)*.8*j;ht("black",vt=>{const ct=.03+(e.cowl-.05)*vt;return Tn(mt(ct),U(ct)+e.crown*.28+.004,y(ct)+K(ct,U(ct)))},vt=>{const ct=.03+(e.cowl-.05)*vt;return Tn(mt(ct)+.007*j,U(ct)+e.crown*.27+.004,y(ct)+K(ct,U(ct)))},12)}if(a?.hood){const j=e.cowl*.55,mt=U(j)+e.crown;i(a.hood===2?"black":"paint",Vt(.5,.06,.55,0,mt+.015,y(j),.04)),i("black",Vt(.42,.035,.02,0,mt+.02,y(j)-.28))}e.bed&&i("black",Vt(h*1.7,.03,c*.36,0,U(.8)+.03,y(.79)))}}const at=P,xt=q=>y(0)+K(0,q)-.036,At=N(0)*.72,Ft=t.lights??"square";i("black",Vt(N(0)*1.15,o?.17:.12,.05,0,B+.17,xt(B+.17)+.012)),s.body!=="wedge"&&s.body!=="roadster"&&Ft!=="pop"&&i("black",Vt(N(0)*.8,at*.11,.04,0,at*.86,xt(at*.86)+.012));const Zt=(q,tt,dt,nt)=>{i("chrome",Vt(tt+.03,dt+.03,.05,q,nt,xt(nt)+.036)),i("head",Vt(tt,dt,.05,q,nt,xt(nt)+.03))};for(const q of[1,-1]){if(Ft==="square")Zt(q*At,.33,.125,at*.87);else if(Ft==="slim")Zt(q*At,.4,.085,at*.9);else if(Ft==="round"){const tt=s.body==="rear"?at+.05:at*.87;i("chrome",Xe(.115,.1,q*At,tt,xt(tt)+(s.body==="rear"?.12:.05))),i("head",Xe(.095,.1,q*At,tt,xt(tt)+(s.body==="rear"?.108:.038)))}else if(Ft==="quad")for(const tt of[0,1]){const dt=at*.86,nt=q*(At+.08-tt*.2);i("chrome",Xe(.088,.07,nt,dt,xt(dt)+.036)),i("head",Xe(.073,.07,nt,dt,xt(dt)+.026))}else{const dt=U(.055)+.055;i("paint",Vt(.3,.13,.2,q*At*.93,dt,y(.055)+K(.055,dt)+.03,.06)),i("head",Vt(.25,.095,.02,q*At*.93,dt,y(.055)+K(.055,dt)-.075,.06))}i("amber",Vt(.16,.045,.03,q*At,B+.3,xt(B+.3)+.022))}r&&o&&i("black",Vt(N(0)*1.9,.025,.2,0,B+.02,y(0)+.06));const Mt=I,$t=q=>y(1)+K(1,q)+.036,k=N(1)*.7,Gt=t.tails??"block";if(Gt==="bar"){i("black",Vt(k*2.5,.13,.04,0,Mt*.87,$t(Mt*.87)-.02));for(const q of[1,-1])i("tail",Vt(k*.72,.09,.04,q*k*.82,Mt*.87,$t(Mt*.87)-.008));i("tail",Vt(k*.7,.022,.04,0,Mt*.87,$t(Mt*.87)-.008))}else for(const q of[1,-1])if(Gt==="round2"||Gt==="round3"){const tt=Gt==="round2"?2:3,dt=tt===2?.078:.062;i("black",Vt(tt*dt*2.5,dt*2.7,.03,q*(k+.05-(tt-1)*dt*1.15),Mt*.86,$t(Mt*.86)-.022));for(let nt=0;nt<tt;nt++){const R=q*(k+.05-nt*dt*2.3);i("tail",Xe(dt,.05,R,Mt*.86,$t(Mt*.86)-.015)),r&&i("black",Xe(dt*.42,.054,R,Mt*.86,$t(Mt*.86)-.015))}}else Gt==="tall"?i("tail",Vt(.12,.42,.05,q*N(1)*.88,Mt*.95,$t(Mt*.8)-.02)):(i("black",Vt(.4,.16,.03,q*k,Mt*.86,$t(Mt*.86)-.022)),i("tail",Vt(.36,.125,.04,q*k,Mt*.86,$t(Mt*.86)-.012)));if(r){i("black",Vt(N(1)*1.5,.1,.04,0,B+.16,$t(B+.16)-.01));const q=new Ee(.31,.155);q.translate(0,Mt*.62,$t(Mt*.62)+.006),i("plate",q);const tt=s.body==="muscle"||s.body==="sedan"||s.body==="wedge"?[1,-1]:[1];for(const dt of tt)i("chrome",Xe(.048,.16,dt*h*.55,B+.09,y(1)-.05)),i("black",Xe(.038,.162,dt*h*.55,B+.09,y(1)-.046))}const Dt=a?.wing??0;if(Dt){const q=U(.95)+e.crown*.5,tt=y(.955);if(Dt===1){i("paint",Vt(h*1.55,.035,.17,0,q+.15,tt,-.1));for(const dt of[1,-1])i("paint",Vt(.06,.16,.13,dt*h*.72,q+.07,tt))}else{i("black",Vt(h*1.75,.03,.27,0,q+.33,tt-.02,-.14));for(const dt of[1,-1])i("black",Vt(.03,.34,.14,dt*h*.5,q+.16,tt)),i("black",Vt(.015,.17,.3,dt*h*.875,q+.33,tt-.02))}}return n}function Rh(s,t=.2,e=1){const n=ji,i=n*.72,r=e?32:14,a=h=>{const u=new Ho(h.map(([d,f])=>new Nt(d,f)),r);return u.rotateZ(-Math.PI/2),u},o=[{key:"black",geo:a([[i,-t/2],[n*.95,-t/2],[n,-t*.36],[n,t*.36],[n*.95,t/2],[i,t/2]])},{key:"chrome",geo:a([[i*.3,-t*.1],[i*.86,-t*.05],[i*.93,t*.4],[i*1.01,t*.5]])}];if(!e)return o.push({key:"chrome",geo:Xe(i*.85,.02,0,0,0,10,0).rotateZ(Math.PI/2).translate(t*.3,0,0)}),o;o.push({key:"interior",geo:Xe(i*.82,.02,0,0,0,24,0).rotateZ(Math.PI/2).translate(-t*.02,0,0)});const l=[5,6,10,8][s]??5,c=[.075,.05,.024,.04][s]??.06;for(let h=0;h<l;h++){const u=new ae(.03,i*.86,c);u.translate(0,i*.5,0);const d=u.attributes.position;for(let f=0;f<d.count;f++){const g=d.getY(f)/i;d.setX(f,d.getX(f)+t*(.4-.18*(1-g))),s===0&&g<.3&&d.setZ(f,d.getZ(f)*.7)}u.rotateX(h/l*Math.PI*2),u.computeVertexNormals(),o.push({key:"accent",geo:u})}return o.push({key:"accent",geo:Xe(i*.19,.05,0,0,0,16,0).rotateZ(Math.PI/2).translate(t*.22,0,0)}),o}function og(){const s=[],t=(e,n)=>s.push({key:e,geo:n});t("roof",Vt(2.55,2.75,14.2,0,2.62,2.6)),t("black",Vt(2.3,.25,13.8,0,1.12,2.6)),t("paint",Vt(2.4,1.5,2,0,2.2,-6.3)),t("paint",Vt(2.3,1.1,1.3,0,3.4,-6)),t("paint",Vt(1.7,1.15,1.9,0,1.55,-8)),t("glass",Vt(2.25,.75,.06,0,2.55,-7.33,-.12)),t("chrome",Vt(1.3,.9,.06,0,1.45,-8.98)),t("chrome",Vt(2.4,.32,.25,0,.65,-9)),t("black",Vt(1.1,.5,8.5,0,.85,-4.6));for(const e of[1,-1]){t("head",Vt(.3,.2,.05,e*.95,1.15,-9)),t("tail",Vt(.35,.14,.05,e*.95,1.12,9.72)),t("chrome",Xe(.09,3,e*1.2,2.6,-5,10,0));for(const n of[-8,-5.3,-4,7.2,8.5])t("black",Xe(.5,.35,0,0,0,14,0).rotateZ(Math.PI/2).translate(e*1.03,.5,n));for(let n=0;n<6;n++)t("amber",Vt(.03,.06,.12,e*1.29,1.3,-4+n*2.6))}return s}function Mo(s){const t=new Map;for(const n of s){const i=n.geo.index?n.geo.toNonIndexed():n.geo;for(const r of Object.keys(i.attributes))["position","normal","uv"].includes(r)||i.deleteAttribute(r);(t.get(n.key)??t.set(n.key,[]).get(n.key)).push(i)}const e=new Map;for(const[n,i]of t)e.set(n,ci(i));return e}function lg(s){const t=document.createElement("canvas");t.width=256,t.height=128;const e=t.getContext("2d");e.fillStyle="#f2f3ee",e.fillRect(0,0,256,128),e.fillStyle="#b3262e",e.font="italic 700 26px Overpass, sans-serif",e.textAlign="center",e.fillText("SoCal",128,28),e.fillStyle="#1b2c63",e.font='700 72px "Saira Condensed", sans-serif',e.fillText(s.slice(0,7),128,100,236),e.strokeStyle="#8a8f98",e.lineWidth=4,e.strokeRect(3,3,250,122);const n=new ts(t);return n.colorSpace=Pe,n}class bo{constructor(t,e,n=!0){this.m=t;const i=e.finish==="metallic"?.55:e.finish==="matte"?.15:.1,r=e.finish==="matte"?.62:.28,a=f=>new mc({color:f,metalness:i,roughness:r,clearcoat:e.finish==="matte"?0:1,clearcoatRoughness:.06,envMapIntensity:1.25}),o=(f,g,v=0)=>new Te({color:f,roughness:g,metalness:v}),l=a(e.paint);this.mats={paint:l,roof:e.hood===2?o(1052947,.35):l,glass:new mc({color:461068,roughness:.05,metalness:.2,envMapIntensity:1.5,transparent:e.tint<.5,opacity:.9}),black:o(789775,.75),interior:o(1381914,.9),chrome:o(13159634,.18,1),head:o(16777215,.2),tail:o(7996424,.25),amber:o(13658640,.3),accent:o(e.stripe||e.rim,.3,e.stripe?0:.85),plate:o(16777215,.5)},this.mats.head.emissive.set("#fff1d6"),this.mats.tail.emissive.set("#ff1008"),this.mats.amber.emissive.set("#ff7a10"),this.mats.plate.map=lg(e.plate),e.hood===2&&(this.mats.roof=l);for(const[f,g]of Mo(Ah(t,{detail:1,look:e,lights:t.lights,tails:t.tails})))this.body.add(new It(g,this.mats[f]));this.group.add(this.body);const c=o(e.rim,.25,.9),h=e.kit===2?.05:0,u=Mo(Rh(e.wheel,.2+h*.8)),d=t.W/2-.1+h*.8;for(const[f,g]of[[-1,1],[-1,-1],[1,1],[1,-1]]){const v=new me,m=new me;for(const[p,_]of u)m.add(new It(_,p==="accent"||p==="chrome"?c:this.mats[p]));g<0&&(m.scale.x=-1),v.add(m),v.position.set(d*g,ji,f*t.wb/2),this.group.add(v),this.wheels.push(v)}this.shadow=new It(new Ee(t.W*1.35,t.L*1.14).rotateX(-Math.PI/2),new Qe({map:yo(),transparent:!0,depthWrite:!1,color:0,opacity:.8})),this.shadow.position.y=.03,this.shadow.renderOrder=1,this.group.add(this.shadow),e.glow&&(this.glowPlane=new It(new Ee(t.W*2.2,t.L*1.45).rotateX(-Math.PI/2),new Qe({map:yo(),color:e.glow,transparent:!0,blending:mn,depthWrite:!1})),this.glowPlane.position.y=.05,this.glowPlane.renderOrder=2,this.group.add(this.glowPlane))}group=new me;body=new me;wheels=[];mats;glowPlane;shadow;spin=0;update(t,e,n,i,r,a,o=!1){this.spin=(this.spin+e/ji)%(Math.PI*2),this.wheels.forEach((l,c)=>{l.rotation.y=c<2?-t:0,l.children[0].rotation.x=-this.spin}),this.body.rotation.x=-n,this.body.rotation.z=-i,this.mats.head.emissiveIntensity=o?9:.12+a*3,this.mats.tail.emissiveIntensity=r?4.5:.1+a*1.5,this.mats.amber.emissiveIntensity=a*.7,this.glowPlane&&(this.glowPlane.material.opacity=.1+a*.75)}dispose(){this.group.traverse(t=>{const e=t;e.isMesh&&e.geometry.dispose()}),this.mats.plate.map?.dispose()}}let Ta=null;function yo(){if(Ta)return Ta;const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createImageData(128,128);for(let n=0;n<128;n++)for(let i=0;i<128;i++){const r=Math.abs(i-63.5)/64,a=Math.abs(n-63.5)/64,o=Math.pow(r**4+a**4,.25),l=Math.max(0,Math.min(1,(1-o)/.4)),c=(n*128+i)*4;e.data[c]=e.data[c+1]=e.data[c+2]=255,e.data[c+3]=l*l*(3-2*l)*255}return t.putImageData(e,0,0),Ta=new ts(s)}let Ea=null;function yr(){if(Ea)return Ea;const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,.55)"),e.addColorStop(.5,"rgba(255,255,255,.12)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ea=new ts(s)}function jo(s,t,e,n,i,r){s.save(),s.translate(n,i),s.textAlign="center",s.textBaseline="middle",t==="i"?(s.beginPath(),s.moveTo(-r*.82,-r*.78),s.quadraticCurveTo(-r*.4,-r*.6,0,-r*.86),s.quadraticCurveTo(r*.4,-r*.6,r*.82,-r*.78),s.quadraticCurveTo(r*1.35,r*.3,0,r),s.quadraticCurveTo(-r*1.35,r*.3,-r*.82,-r*.78),s.closePath(),s.fillStyle="#1b4a9c",s.fill(),s.save(),s.clip(),s.fillStyle="#bd2130",s.fillRect(-r*1.4,-r,r*2.8,r*.56),s.restore(),s.strokeStyle="#fff",s.lineWidth=r*.09,s.stroke()):t==="s"?(s.beginPath(),s.moveTo(0,-r),s.bezierCurveTo(r*.5,-r*.45,r,-r*.1,r*.92,r*.55),s.quadraticCurveTo(r*.5,r*.95,0,r*.92),s.quadraticCurveTo(-r*.5,r*.95,-r*.92,r*.55),s.bezierCurveTo(-r,-r*.1,-r*.5,-r*.45,0,-r),s.fillStyle="#0c6b45",s.fill(),s.strokeStyle="#fff",s.lineWidth=r*.09,s.stroke()):(s.beginPath(),s.moveTo(-r*.8,-r*.8),s.quadraticCurveTo(0,-r*.55,r*.8,-r*.8),s.quadraticCurveTo(r*1.35,r*.25,0,r),s.quadraticCurveTo(-r*1.35,r*.25,-r*.8,-r*.8),s.fillStyle="#fff",s.fill(),s.strokeStyle="#111",s.lineWidth=r*.07,s.stroke()),s.fillStyle=t==="u"?"#111":"#fff",s.font=`700 ${r*(e.length>2?.78:.98)}px Overpass, sans-serif`,s.fillText(e,0,r*.2),s.restore()}function cg(s){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d");e.fillStyle="#0a5a3c",e.fillRect(0,0,512,256),e.strokeStyle="#eef3ee",e.lineWidth=7,e.beginPath(),e.roundRect(9,9,494,238,22),e.stroke(),e.fillStyle="#f3f6f1",e.textBaseline="middle";const n=(r,a,o,l,c,h=700)=>{e.font=`${h} ${o}px Overpass, sans-serif`,e.textAlign="center",e.fillText(r,l,a,c)};if(s.kind==="conn")jo(e,s.shield.kind,s.shield.ref,96,92,62),n(s.sub.toUpperCase(),84,56,330,300),n(s.text,184,62,230,380),Tc(e,452,184,30,.55);else{const r=s.text.split(" "),a=r.length>2?r.slice(-1)[0]:r[r.length-1],o=r.slice(0,-1).join(" ")||s.text,l=a.replace("Boulevard","Blvd").replace("Parkway","Pkwy").replace("Avenue","Ave").replace("Road","Rd").replace("Street","St").replace("Drive","Dr").replace("Highway","Hwy");n(r.length>1?`${o} ${l}`:s.text,84,66,256,466),s.kind==="pre"?n("1/2 MILE",178,60,256,440):(n("EXIT "+s.label,178,60,210,300),Tc(e,430,176,36,.7))}const i=new ts(t);return i.colorSpace=Pe,i.anisotropy=4,i}function Tc(s,t,e,n,i){s.save(),s.translate(t,e),s.rotate(i),s.beginPath(),s.moveTo(0,-n),s.lineTo(n*.8,n*.05),s.lineTo(n*.28,n*.05),s.lineTo(n*.28,n),s.lineTo(-n*.28,n),s.lineTo(-n*.28,n*.05),s.lineTo(-n*.8,n*.05),s.closePath(),s.fill(),s.restore()}const he=320,Ir=55,Fi={uNight:{value:0},uWet:{value:0},uTime:{value:0}};function Aa(s){const t=new Te({color:16777215,roughness:.82,metalness:0,polygonOffset:!0,polygonOffsetFactor:-s,polygonOffsetUnits:-s*2});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,Fi),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aR;attribute vec4 aK;varying vec4 vR;varying vec4 vK;varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aR;vK=aK;vW=position.xz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
      varying vec4 vR;varying vec4 vK;varying vec2 vW;uniform float uNight,uWet;vec3 pool;
      float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
      float ln(float x,float c,float w){float a=fwidth(x)*.75+.002;float k=1.-smoothstep(w*.5-a,w*.5+a,abs(x-c));return k*min(1.,w/(a*1.6));}`).replace("#include <color_fragment>",`
      float u=vR.x,sL=vR.y,w=vR.z,lanes=vR.w,kind=vK.x,conc=vK.y,gore=vK.z,lit=vK.w;
      float far=clamp(fwidth(u)*1.4,0.,1.);
      float g=nn(vW*1.7)*.5+nn(vW*.23)*.5,fine=mix(hh(floor(vW*38.)),.5,far);
      vec3 base=mix(vec3(.052,.053,.058),vec3(.175,.17,.158),conc);
      base*=.84+g*.26+(fine-.5)*.2;
      float mk=0.,yl=0.;
      if(kind<.5){float lx=(u-${oi.toFixed(2)})/${ai.toFixed(2)};float inl=step(0.,lx)*step(lx,lanes);
        float tr=abs(fract(lx)-.5);base*=1.-.17*inl*(1.-smoothstep(.05,.2,abs(tr-.23)))*(1.-far*.5);base*=1.-.1*inl*exp(-tr*tr*70.);
        float d=fract(sL/14.6);float dash=smoothstep(0.,.01,d)*(1.-smoothstep(.25,.26,d));float k=floor(lx+.5);if(k>.5&&k<lanes-.5)mk=max(mk,ln(u,${oi.toFixed(2)}+k*${ai.toFixed(2)},.14)*dash);
        yl=ln(u,${(oi-.15).toFixed(2)},.15);float gd=fract(sL/5.);mk=max(mk,ln(u,w-${br.toFixed(2)},.17)*mix(1.,step(gd,.45),gore));
        if(conc>.5){float j=ln(fract(sL/4.6)*4.6,2.3,.035)+ln(fract(lx)*${ai.toFixed(2)},.18,.03);base*=1.-.2*clamp(j,0.,1.)*(1.-far);base*=1.+.05*sin(u*330.)*(1.-smoothstep(0.,.006,fwidth(u)));}
        base*=mix(1.,.86,1.-inl);
      }else if(kind<1.5){mk=ln(u,w-.75,.15);yl=ln(u,.75,.15);if(lanes>1.5){float d=fract(sL/14.6);mk=max(mk,ln(u,w*.5,.14)*step(d,.26));}}
      else if(kind<2.5){yl=max(ln(u,w*.5-.13,.11),ln(u,w*.5+.13,.11));float d=fract(sL/12.);mk=max(ln(u,w*.25+.2,.12),ln(u,w*.75-.2,.12))*step(d,.28);float cb=smoothstep(1.25,1.2,min(u,w-u));base=mix(base,vec3(.21,.205,.19)*(.8+.3*g),cb);mk*=1.-cb;}
      else{float d=abs(fract(sL/2.75)-.5)*2.75;mk=(1.-smoothstep(.05,.07,1.375-d))*step(5.,abs(u-w*.5))*step(abs(u-w*.5),10.5);}
      float worn=.62+.38*smoothstep(.2,.55,nn(vW*3.1));
      diffuseColor.rgb=mix(base,vec3(.74,.75,.72),mk*worn);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.47,.05),yl*worn);
      float puddle=smoothstep(.42,.72,nn(vW*.31)+.12*nn(vW*2.));diffuseColor.rgb*=1.-uWet*(.42+.2*puddle);
      float ds=(fract(sL/${Ir}.+.5)-.5)*${Ir}.;float lat=kind<.5?u:abs(u-w*.5)*.5;float pl=exp(-ds*ds/330.)*exp(-lat*lat/(kind<.5?520.:180.));float far2=exp(-ds*ds/60.)*exp(-lat*lat/90.);
      pool=vec3(1.,.56,.24)*(pl*.42+far2*.5+.02)*lit*uNight*(kind>2.5?1.2:1.);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness-.18*(1.-conc),mix(.3,.07,puddle),uWet*.93);roughnessFactor=mix(roughnessFactor,.5,mk*.4*(1.-uWet));").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*pool*1.45+pool*uWet*.1*puddle;")},t}function Ec(s=.9,t=.34){const e=new Te({vertexColors:!0,roughness:s});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,Fi),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLp=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLp;uniform float uNight;`).replace("#include <emissivemap_fragment>",`float bl=.5+.5*sin((vLp.x+vLp.z)*.1142);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.56,.24)*uNight*${t.toFixed(2)}*(.35+.65*bl);`)},e.customProgramCacheKey=()=>"lit"+t,e}function hg(){const s=new Te({color:16777215,roughness:.75});return s.onBeforeCompile=t=>{Object.assign(t.uniforms,Fi),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aB;varying vec3 vP;varying vec3 vN2;flat varying vec2 vB;varying vec3 vS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vP=vec3(position.x*vS.x,position.y*vS.y,position.z*vS.z);vN2=normal;vB=aB;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vP;varying vec3 vN2;flat varying vec2 vB;varying vec3 vS;uniform float uNight;float h1(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}float winG;vec3 winC;`).replace("#include <color_fragment>",`#include <color_fragment>
      winG=0.;winC=vec3(0.);if(abs(vN2.y)<.5){float hx=abs(vN2.x)>.5?vP.z+vS.z*.5:vP.x+vS.x*.5;float style=vB.y;float cw=style>1.5?1.6:style>.5?2.6:3.8,chh=style>1.5?3.9:3.4;vec2 q=vec2(hx/cw,(vP.y)/chh);vec2 id=floor(q),f=fract(q);float aa=clamp(fwidth(q.x)*1.2,0.,1.);
        vec2 mrg=style>1.5?vec2(.05,.1):style>.5?vec2(.16,.24):vec2(.27,.3);float in1=step(mrg.x,f.x)*step(f.x,1.-mrg.x)*step(mrg.y,f.y)*step(f.y,1.-mrg.y);float avg=(1.-2.*mrg.x)*(1.-2.*mrg.y);winG=mix(in1,avg,smoothstep(.35,1.,aa));winG*=step(.35,q.y)*step(vP.y,vS.y-.9);
        float r=h1(vec3(id,floor(vB.x*91.)+floor(vN2.x*2.+vN2.z*5.+.5)));float on=step(style>1.5?.62:.72,r);float rowOn=step(.8,h1(vec3(id.y,vB.x*17.,3.)));if(style>1.5)on=max(on*.8,rowOn);vec3 warm=mix(vec3(1.,.72,.42),vec3(.78,.88,1.),step(.55,h1(vec3(vB.x*7.,id.y*step(1.5,style),1.))));winC=warm*mix(on*(.35+.65*h1(vec3(id.yx,vB.x*3.))),.17,smoothstep(.5,1.4,aa));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.035,.05,.07),winG*.9);}else{diffuseColor.rgb*=.55;}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.12,winG);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=winG*winC*uNight*1.15;")},s}const Ge=(s,t)=>{const e=s.index?s.toNonIndexed():s,n=e.attributes.position,i=new Float32Array(n.count*3),r=new Lt;for(let a=0;a<n.count;a++)r.set(typeof t=="string"?t:t(n.getX(a),n.getY(a),n.getZ(a))),i.set([r.r,r.g,r.b],a*3);return e.setAttribute("color",new xe(i,3)),e.deleteAttribute("uv"),e};function ug(){const s=[],e=new He(.011,.017,1,6,5,!0);e.translate(0,1/2,0);const n=e.attributes.position;for(let r=0;r<n.count;r++)n.setX(r,n.getX(r)+Math.sin(n.getY(r)*1.7)*.022);e.computeVertexNormals(),s.push(Ge(e,"#4a3c2e"));const i=new Or(.05,.14,7,1,!0);i.translate(.022,.93,0),s.push(Ge(i,"#54432c"));for(let r=0;r<15;r++){const a=r*2.4,o=.1+r%5*.055-.1*(r%3),l=.2+.045*(r%3),c=[],h=4;for(let d=0;d<h;d++){const f=x=>{const w=l*x,S=1+o*x*1.6-.38*x*x*l*4.2*.28;return[w,S]},[g,v]=f(d/h),[m,p]=f((d+1)/h),_=.03*Math.sin(Math.PI*Math.min(1,.15+d/h*.85)),y=.03*Math.sin(Math.PI*Math.min(1,.15+(d+1)/h*.85));for(const x of[-1,1]){const w=(A,P,T)=>[A*Math.cos(a)-T*x*Math.sin(a)+.022,P-Math.abs(T)*.55,A*Math.sin(a)+T*x*Math.cos(a)],S=(A,P)=>[A*Math.cos(a)+.022,P,A*Math.sin(a)];c.push(...S(g,v),...w(g,v,_),...S(m,p),...S(m,p),...w(g,v,_),...w(m,p,y))}}const u=new oe;u.setAttribute("position",new Wt(c,3)),u.computeVertexNormals(),s.push(Ge(u,(d,f,g)=>Math.hypot(d,g)>.16?"#4d5a2a":"#33491f"))}return ci(s)}function dg(){const s=[Ge(new He(.03,.05,.5,5).translate(0,.25,0),"#3f3226")];for(const[t,e,n,i]of[[0,.68,0,.3],[.17,.56,.1,.22],[-.15,.6,-.12,.23],[.03,.85,-.04,.2]]){const r=new Wo(i,1),a=r.attributes.position;for(let o=0;o<a.count;o++){const l=1+(Be(Math.round(a.getX(o)*90),Math.round(a.getZ(o)*90+a.getY(o)*50))-.5)*.4;a.setXYZ(o,a.getX(o)*l,a.getY(o)*l*.85,a.getZ(o)*l)}r.computeVertexNormals(),r.translate(t,e,n),s.push(Ge(r,(o,l)=>l>.7?"#44542c":"#2e3d20"))}return ci(s.map(t=>(t.deleteAttribute("uv"),t)))}function fg(){const s=new ae(1,.55,1).translate(0,.275,0),t=new oe,e=[[-.56,.54,-.56],[.56,.54,-.56],[.56,.54,.56],[-.56,.54,.56],[-.2,.92,0],[.2,.92,0]],n=[[0,4,1],[1,4,5],[1,5,2],[2,5,4],[2,4,3],[3,4,0]];return t.setAttribute("position",new Wt(n.flat().flatMap(i=>e[i]),3)),t.computeVertexNormals(),ci([Ge(s,"#cbbda2"),Ge(t,"#8c4a30")])}function pg(){const s=[new He(.09,.14,11.5,6).translate(0,5.75,0)];for(const t of[-1,1])s.push(new ae(3.6,.1,.1).rotateZ(t*.12).translate(t*1.8,11.6,0)),s.push(new ae(.75,.14,.32).translate(t*3.7,11.8,0));return ci(s.map(t=>Ge(t,"#6d7278")))}const Ac={hills:["#c9b89a"],beach:["#e2dccd","#cdb99c","#b8c4c6"],suburb:["#c8b598","#b99f80","#d6cdbb","#a8a190"],office:["#8fa0ab","#c9c6bd","#6f7d86","#a6927c"],industrial:["#8f8d86","#a59c8b","#6f7a7d","#9a7b64"],urban:["#a08e7a","#8a7565","#b5a994","#75706b","#94614c"]};class mg{constructor(t,e){this.net=t,this.q=e,this.mains=[Aa(0),Aa(1),Aa(2)],this.glow=new _r({map:yr(),color:"#ffa552",size:9,transparent:!0,depthWrite:!1,blending:mn,opacity:0,fog:!1}),this.dots=new _r({map:yr(),vertexColors:!0,size:5,transparent:!0,depthWrite:!1,blending:mn,opacity:0});for(const n of t.strips)for(let i=0;i<n.n-1;i++){const r=`${Math.floor((n.x[i]+n.x[i+1])/2/he)},${Math.floor((n.z[i]+n.z[i+1])/2/he)}`;(this.segs.get(r)??this.segs.set(r,[]).get(r)).push(n.id*65536+i)}for(const n of t.signs){const i=t.at(t.strips[n.strip],n.s),r=`${Math.floor(i.x/he)},${Math.floor(i.z/he)}`;(this.signs.get(r)??this.signs.set(r,[]).get(r)).push(n)}this.ocean=new It(new Ee(3e4,3e4).rotateX(-Math.PI/2),new Te({color:"#0c2a3a",roughness:.16,metalness:.3})),this.ocean.position.y=.4,this.root.add(this.ocean),this.buildLandmarks()}root=new me;ox=0;oz=0;chunks=new Map;queue=[];signs=new Map;segs=new Map;mains;wall=Ec();terr=new Te({vertexColors:!0,roughness:1});bmat=hg();veg=new Te({vertexColors:!0,roughness:.95,side:dn});prop=Ec(.7,.2);glow;dots;palm=ug();tree=dg();house=fg();lamp=pg();unit=new ae(1,1,1).translate(0,.5,0);landmarks=[];ocean;onRebase=()=>{};built=0;ground(t,e,n=!0){const i=this.net.roadDist(t,e),r=ur(t,e),a=vs(t,e),o=ii(t,e),l=a.zone==="hills"?95:a.area==="South OC"?42:a.zone==="beach"?24:5;let c=Math.max(2.5,o)-1.1+l*Je(70,620,i)*Math.max(0,cl(t/900+3,e/900)*1.5-.42)+hl(t/60,e/60)*1.2*Je(30,120,i);if(r<260&&(c=c*Je(-20,260,r)+-6*(1-Je(-20,260,r))),n&&i<60)for(const h of this.net.query(t,e,NaN,0,30,this.hits))c=Math.min(c,h.y-.75);return c}hits=[];update(t,e,n,i,r,a=1){if(Fi.uNight.value=n,Fi.uWet.value=i,Fi.uTime.value+=r,this.glow.opacity=n*.85,this.dots.opacity=n*.75,this.wall.roughness=.9-i*.4,Math.hypot(t-this.ox,e-this.oz)>1600){const u=Math.round(t/he)*he,d=Math.round(e/he)*he,f=u-this.ox,g=d-this.oz;this.ox=u,this.oz=d;for(const v of this.chunks.values())v.g.position.set(v.cx*he-u,0,v.cz*he-d);this.onRebase(f,g)}this.ocean.position.set(t-this.ox,.4,e-this.oz);const o=this.q.radius,l=Math.floor(t/he),c=Math.floor(e/he);for(const[u,d]of this.chunks)Math.max(Math.abs(d.cx-l),Math.abs(d.cz-c))>o+1&&(this.drop(d),this.chunks.delete(u));this.queue.length=0;for(let u=-o;u<=o;u++)for(let d=-o;d<=o;d++){const f=u*u+d*d;if(f>(o+.5)**2)continue;const g=`${l+u},${c+d}`;this.chunks.has(g)||this.queue.push([l+u,c+d,f])}this.queue.sort((u,d)=>u[2]-d[2]);const h=performance.now();for(let u=0;u<this.queue.length&&(u<1||performance.now()-h<3*a)&&u<a*3;u++)this.make(this.queue[u][0],this.queue[u][1]);for(const u of this.landmarks){const d=Math.hypot(u.x-t,u.z-e);if(u.g.visible=d<u.r,u.g.visible){u.g.position.set(u.x-this.ox,u.g.position.y,u.z-this.oz),u.spin&&(u.spin.rotation.z+=r*.05);const f=Math.min(.86,d/u.r*1);u.g.traverse(g=>{const v=g.material;v?.userData.haze&&(v.userData.haze.value=f*(1-n*.25))})}}}get pending(){return this.queue.length}drop(t){this.root.remove(t.g),t.g.traverse(e=>{const n=e;n.isInstancedMesh?(n.dispose(),n.userData.own&&n.geometry.dispose()):n.geometry&&n.geometry.dispose(),n.userData.mat&&n.material.dispose()}),t.tex.forEach(e=>e.dispose())}clear(){for(const t of this.chunks.values())this.drop(t);this.chunks.clear()}make(t,e){const n=new me,i=t*he,r=e*he,a=`${t},${e}`,o={g:n,cx:t,cz:e,tex:[]};n.position.set(i-this.ox,0,r-this.oz),this.chunks.set(a,o),this.built++;const l=vs(i+he/2,r+he/2),c=this.net,h=this.segs.get(a)??[],u=[0,1,2].map(()=>({p:[],r:[],k:[],n:[]})),d={p:[],c:[]},f=[],g=new Lt,v=(B,O,K,ut,D)=>{d.p.push(...B,...O,...K,...K,...O,...ut),g.set(D);for(let W=0;W<6;W++)d.c.push(g.r,g.g,g.b)},m=l.zone!=="hills";for(const B of h){const O=c.strips[Math.floor(B/65536)],K=B%65536,ut=k=>{const[Gt,Dt]=c.tangent(O,k),q=O.hw[k];return{lx:O.x[k]+Dt*q,lz:O.z[k]-Gt*q,rx:O.x[k]-Dt*q,rz:O.z[k]+Gt*q,y:O.y[k],tx:Gt,tz:Dt,h:q,s:O.kind==="main"?O.cs[k]:O.s[k]}},D=ut(K),W=ut(K+1),ht=(O.kind==="conn"||O.kind==="ramp")&&[[D.lx,D.lz,D.y],[D.rx,D.rz,D.y],[W.lx,W.lz,W.y],[W.rx,W.rz,W.y]].every(k=>c.query(k[0],k[1],k[2],1.2,.1,this.hits).some(Gt=>Gt.strip.kind==="main")),at=u[O.kind==="main"?0:O.kind==="street"||O.kind==="lot"?1:2],xt=O.kind==="main"?0:O.kind==="street"?2:O.kind==="lot"?3:1,At=O.kind==="main"&&c.covered((D.rx+W.rx)/2-D.tz*.7,(D.rz+W.rz)/2+D.tx*.7,D.y,O.id)?1:0,Ft=m||O.kind!=="main"?1:0;if(!ht){const k=O.kind==="main"?0:.02,Gt=[[D.lx,D.y,D.lz,0,D.s,D.h*2],[D.rx,D.y,D.rz,D.h*2,D.s,D.h*2],[W.lx,W.y,W.lz,0,W.s,W.h*2],[W.rx,W.y,W.rz,W.h*2,W.s,W.h*2]];for(const Dt of[0,1,2,2,1,3]){const q=Gt[Dt];at.p.push(q[0]-i,q[1]+k,q[2]-r),at.r.push(q[3],q[4],q[5],O.lanes),at.k.push(xt,O.concrete&&O.kind!=="street"?1:0,At,Ft)}}const Zt=this.gAt(D.lx,D.lz),Mt=D.y-Zt>3.2||W.y-this.gAt(W.lx,W.lz)>3.2,$t=O.kind==="main"?4:2;if(!(O.kind==="conn"&&ht)){for(const k of[-1,1])for(let Gt=0;Gt<$t;Gt++){const Dt=Gt/$t,q=(Gt+1)/$t,tt=(ot,j)=>{const mt=D.h+(W.h-D.h)*ot+j,vt=D.tx+(W.tx-D.tx)*ot,ct=D.tz+(W.tz-D.tz)*ot,zt=O.x[K]+(O.x[K+1]-O.x[K])*ot,Ut=O.z[K]+(O.z[K+1]-O.z[K])*ot;return[zt-ct*mt*k,D.y+(W.y-D.y)*ot,Ut+vt*mt*k]},dt=tt((Dt+q)/2,.5);if(c.covered(dt[0],dt[2],dt[1],O.id))continue;const nt=(ot,j)=>[ot[0]-i,ot[1]+j,ot[2]-r],R=tt(Dt,0),b=tt(q,0),z=tt(Dt,.45),Z=tt(q,.45),st=O.kind==="main"&&k<0,it=O.kind==="street"||O.kind==="lot",Et=O.kind==="main"&&k>0&&!Mt&&(l.zone==="suburb"||l.zone==="urban")&&Be(Math.floor(D.s/700),O.id)>.42,ft=it&&!Mt?.16:Et?4.1:.86,bt=Et?Be(Math.floor(D.s/700),5)>.5?"#8d7a66":"#9c958a":it?"#8d8b85":Mt?"#8f8c86":"#99968e",wt=Mt?-1.5:-2.4;k>0?(v(nt(R,-.05),nt(b,-.05),nt(R,ft),nt(b,ft),bt),v(nt(R,ft),nt(b,ft),nt(z,ft),nt(Z,ft),bt),st||v(nt(z,ft),nt(Z,ft),nt(z,wt),nt(Z,wt),Mt?"#7e7b76":bt)):(v(nt(b,-.05),nt(R,-.05),nt(b,ft),nt(R,ft),bt),v(nt(b,ft),nt(R,ft),nt(Z,ft),nt(z,ft),bt),st||v(nt(Z,ft),nt(z,ft),nt(Z,wt),nt(z,wt),Mt?"#7e7b76":bt))}if(Mt){const k=(Dt,q,tt)=>[Dt-i,tt-1.5,q-r];v(k(D.lx,D.lz,D.y),k(W.lx,W.lz,W.y),k(D.rx,D.rz,D.y),k(W.rx,W.rz,W.y),"#5f5d59");const Gt=O.kind==="main"?2:4;if(K%Gt===0)for(const Dt of O.kind==="main"||O.kind==="street"?[-.55,.55]:[0]){const q=O.x[K]-D.tz*D.h*Dt,tt=O.z[K]+D.tx*D.h*Dt,dt=this.gAt(q,tt)-1;if(c.query(q,tt,NaN,0,1.2,this.hits).some(b=>b.strip!==O&&b.y<D.y-3))continue;const nt=.95,R=[[-nt,-nt],[nt,-nt],[nt,nt],[-nt,nt]];for(let b=0;b<4;b++){const z=R[b],Z=R[(b+1)%4];v([q+Z[0]-i,dt,tt+Z[1]-r],[q+z[0]-i,dt,tt+z[1]-r],[q+Z[0]-i,D.y-1.4,tt+Z[1]-r],[q+z[0]-i,D.y-1.4,tt+z[1]-r],"#87847d")}}}if(m&&O.kind==="main"&&O.dir===1){const k=Math.ceil(D.s/Ir)*Ir;if(k<W.s){const Gt=(k-D.s)/(W.s-D.s);f.push([D.lx+(W.lx-D.lx)*Gt+D.tz*.5,D.y+(W.y-D.y)*Gt+.8,D.lz+(W.lz-D.lz)*Gt-D.tx*.5,Math.atan2(-D.tz,D.tx)+Math.PI/2])}}O.kind==="lot"&&(K===1||K===4)&&f.push([D.lx,D.y,D.lz,Math.atan2(D.tz,D.tx)])}}if(u.forEach((B,O)=>{if(!B.p.length)return;const K=new oe;K.setAttribute("position",new Wt(B.p,3)),K.setAttribute("aR",new Wt(B.r,4)),K.setAttribute("aK",new Wt(B.k,4)),K.computeVertexNormals(),this.face(K,!1),n.add(new It(K,this.mains[O]))}),d.p.length){const B=new oe;B.setAttribute("position",new Wt(d.p,3)),B.setAttribute("color",new Wt(d.c,3)),B.computeVertexNormals();const O=new It(B,this.wall);n.add(O)}const p=16,_=new Float32Array((p+1)**2*3),y=new Float32Array((p+1)**2*3),x=new Float32Array((p+1)**2);for(let B=0;B<=p;B++)for(let O=0;O<=p;O++){const K=i+O*he/p,ut=r+B*he/p,D=B*(p+1)+O,W=x[D]=this.ground(K,ut);_.set([K-i,W,ut-r],D*3);const ht=cl(K/130,ut/130),at=l.zone;g.set(W<3.4&&ur(K,ut)<200?"#b7a27c":at==="hills"?"#8a7748":at==="suburb"||at==="beach"?"#6f6b46":at==="office"?"#5d6644":"#625e54").multiplyScalar(.45+ht*.6),(at==="hills"||l.area==="South OC")&&g.lerp(new Lt("#3d4426"),Je(.55,.72,hl(K/46,ut/46))*.75),y.set([g.r,g.g,g.b],D*3)}const w=[];for(let B=0;B<p;B++)for(let O=0;O<p;O++){const K=B*(p+1)+O;w.push(K,K+p+1,K+1,K+1,K+p+1,K+p+2)}const S=new oe;S.setAttribute("position",new xe(_,3)),S.setAttribute("color",new xe(y,3)),S.setIndex(w),S.computeVertexNormals(),n.add(new It(S,this.terr));const A=(B,O)=>{const K=Math.min(p-.001,Math.max(0,(B-i)/he*p)),ut=Math.min(p-.001,Math.max(0,(O-r)/he*p)),D=Math.floor(K),W=Math.floor(ut),ht=K-D,at=ut-W,xt=W*(p+1)+D;return(x[xt]*(1-ht)+x[xt+1]*ht)*(1-at)+(x[xt+p+1]*(1-ht)+x[xt+p+2]*ht)*at},P=[],T=[],M=[],C=[],I=[],U=[],L=l.zone,N=this.q.density,F=L==="suburb"||L==="beach"?26:L==="hills"?40:46,Y=Math.floor(he/F),V=(B,O,K)=>c.roadDist(B,O)>K*.7&&!c.query(B,O,NaN,0,K,this.hits).length;if(ur(i+he/2,r+he/2)>60)for(let B=0;B<Y;B++)for(let O=0;O<Y;O++){const K=Be(t*97+B,e*89+O),ut=Be(t*31+B*7,e*53+O*3),D=Be(t*11+B*17,e*5+O*29);if(K>N*(L==="hills"?.55:.86))continue;const W=i+(B+.3+ut*.4)*F,ht=r+(O+.3+D*.4)*F,at=A(W,ht);if(L==="hills"){D<.72&&V(W,ht,8)&&C.push([W,at-.3,ht,3+ut*4,D*6]);continue}if(L==="suburb"||L==="beach"){if(D<.74){const Mt=10+ut*5;V(W,ht,Mt)&&T.push([W,at-.8,ht,Mt,6+K*3.5,Mt*.85,Math.round(ut*4)*Math.PI/2+.1,K])}else V(W,ht,5)&&(ut>.5?M:C).push([W,at-.2,ht,ut>.5?11+K*8:5+K*4,D*6]);continue}const xt=L==="office"?24+ut*18:L==="industrial"?28+ut*14:14+ut*18,At=L==="office"?22+D*14:16+D*22,Ft=L==="office"?9+K*K*48:L==="industrial"?7+K*6:6+K*K*22,Zt=l.name==="Downtown Los Angeles"?1.9:l.name==="Hollywood"?1.4:1;V(W,ht,Math.hypot(xt,At)/2+2)?P.push([W,at-2,ht,xt,Ft*Zt+2,At,0,ut,L==="office"?2:L==="industrial"?0:1,D]):ut>.35&&V(W,ht,4)&&M.push([W,at-.2,ht,12+K*9,D*6])}for(const B of h){const O=c.strips[Math.floor(B/65536)],K=B%65536;if(O.kind!=="main"&&O.kind!=="street"||Be(K,O.id)>(O.kind==="street"?.5:L==="hills"?.12:.3)*N)continue;const[ut,D]=c.tangent(O,K),W=O.hw[K]+5+Be(K,7)*9;for(const ht of O.kind==="street"?[-1,1]:[1]){const at=O.x[K]-D*W*ht,xt=O.z[K]+ut*W*ht;V(at,xt,2.2)&&Math.abs(O.y[K]-this.ground(at,xt))<5&&(L==="hills"?C:M).push([at,this.ground(at,xt)-.2,xt,L==="hills"?4+Be(K,3)*3:11+Be(K,9)*9,Be(K,2)*6])}}for(let B=0;B<(L==="hills"?3:34)*N;B++){const O=i+Be(t*7+B,e)*he,K=r+Be(e*7+B,t)*he,ut=Be(B,t*3+e);if(c.roadDist(O,K)<25)continue;I.push(O-i,A(O,K)+5+ut*3,K-r);const D=ut>.75?[.75,.85,1]:ut>.12?[1,.62,.28]:[1,.25,.2];U.push(...D)}const rt=(B,O,K,ut,D)=>{if(!K.length)return;const W=new Pi(B,O,K.length),ht=new ve;return K.forEach((at,xt)=>{ht.rotation.set(0,0,0),ht.scale.setScalar(1),ut(at,ht),ht.updateMatrix(),W.setMatrixAt(xt,ht.matrix),D&&W.setColorAt(xt,g.set(D(at)))}),W.computeBoundingSphere(),n.add(W),W};if(P.length){const B=this.unit.clone(),O=new Float32Array(P.length*2);P.forEach((ut,D)=>O.set([ut[7],ut[8]],D*2)),B.setAttribute("aB",new Pr(O,2));const K=rt(B,this.bmat,P,(ut,D)=>{D.position.set(ut[0]-i,ut[1],ut[2]-r),D.scale.set(ut[3],ut[4],ut[5])},ut=>Ac[L][Math.floor(ut[9]*Ac[L].length)]);K.userData.own=!0}if(rt(this.house,this.prop,T,(B,O)=>{O.position.set(B[0]-i,B[1],B[2]-r),O.scale.set(B[3],B[4],B[5]),O.rotation.y=B[6]},B=>["#ffffff","#e6d3b8","#cfd6d6","#e9c9a4"][Math.floor(B[7]*4)]),rt(this.palm,this.veg,M,(B,O)=>{O.position.set(B[0]-i,B[1],B[2]-r),O.scale.set(B[3]*1.15,B[3],B[3]*1.15),O.rotation.y=B[4]}),rt(this.tree,this.veg,C,(B,O)=>{O.position.set(B[0]-i,B[1],B[2]-r),O.scale.set(B[3]*1.3,B[3],B[3]*1.3),O.rotation.y=B[4]}),rt(this.lamp,this.prop,f,(B,O)=>{O.position.set(B[0]-i,B[1],B[2]-r),O.rotation.y=-B[3]}),f.length){const B=[];for(const K of f)for(const ut of[-1,1])B.push(K[0]-i+Math.cos(K[3])*3.7*ut,K[1]+11.7,K[2]-r+Math.sin(K[3])*3.7*ut);const O=new oe;O.setAttribute("position",new Wt(B,3)),n.add(new Mr(O,this.glow))}if(I.length){const B=new oe;B.setAttribute("position",new Wt(I,3)),B.setAttribute("color",new Wt(U,3)),n.add(new Mr(B,this.dots))}for(const B of this.signs.get(a)??[])this.sign(o,B,i,r);this.pois(o,i,r),this.root.add(n)}gc=new Map;gAt(t,e){const n=Math.round(t/12)*1e6+Math.round(e/12);let i=this.gc.get(n);return i===void 0&&(this.gc.size>6e4&&this.gc.clear(),i=Math.max(2.5,ii(t,e))-1.1,this.gc.set(n,i)),i}face(t,e){const n=t.attributes.normal,i=t.attributes.position;for(let r=0;r<i.count;r+=3)if(n.getY(r)<0)for(const a of Object.keys(t.attributes)){const o=t.attributes[a];for(let l=0;l<o.itemSize;l++){const c=o.getComponent(r+1,l);o.setComponent(r+1,l,o.getComponent(r+2,l)),o.setComponent(r+2,l,c)}}t.computeVertexNormals()}sign(t,e,n,i){const r=this.net.strips[e.strip],a=this.net.at(r,e.s),o=7.6,l=3.8,c=new me,h=cg(e);t.tex.push(h),c.position.set(a.x-n,a.y,a.z-i),c.rotation.y=-Math.atan2(a.tx,-a.tz);const u=new Te({map:h,emissiveMap:h,emissive:16777215,emissiveIntensity:.28,roughness:.5}),d=new It(new Ee(o,l),u);d.userData.mat=!0;const f=a.hw-o/2-.4;d.position.set(f,7.6,.02),c.add(d);const g=[new ae(o,l,.1).translate(f,7.6,-.06),new He(.24,.28,9.6,8).translate(a.hw+.7,4.4,-.3),new ae(o+1.4,.22,.22).translate(f+.5,8.9,-.3),new ae(o+1.4,.22,.22).translate(f+.5,6.6,-.3)];c.add(new It(ci(g.map(v=>Ge(v,"#7b8087"))),this.prop)),t.g.add(c)}pois(t,e,n){for(const i of this.net.pois){if(i.x<e||i.x>=e+he||i.z<n||i.z>=n+he)continue;const r=new me;r.position.set(i.x-e,i.y,i.z-n),r.rotation.y=-i.heading;const a=document.createElement("canvas");a.width=1024,a.height=192;const o=a.getContext("2d"),l={dealer:"#b81f2d",garage:"#15181f",gas:"#f2f0ea",meet:"#1c1030"}[i.type]??"#222";o.fillStyle=l,o.fillRect(0,0,1024,192),o.fillStyle=i.type==="gas"?"#c22a1e":i.type==="garage"?"#ffb14a":"#fff",o.font="800 108px Overpass, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(i.name,512,104,960);const c=new ts(a);c.colorSpace=Pe,t.tex.push(c);const h=new Te({map:c,emissiveMap:c,emissive:16777215,emissiveIntensity:.75}),u=i.type==="gas"?15:30,d=i.type==="gas"?5.6:6.4,f=new It(new Ee(u*.8,u*.15),h);f.userData.mat=!0,f.position.set(0,d,i.type==="gas"?-10.4:-23.85),r.add(f);const g=[];if(i.type==="gas"){g.push(Ge(new ae(16,1.1,10).translate(0,5.6,-15.5),"#e8e5dd"));for(const v of[-6,6])g.push(Ge(new ae(.4,5.2,.4).translate(v,2.6,-15.5),"#c9c6bf")),g.push(Ge(new ae(.8,1.7,.6).translate(v*.5,.9,-15.5),"#b8261c"))}else if(i.type!=="meet"){g.push(Ge(new ae(32,8,11).translate(0,4,-29.5),i.type==="garage"?"#6d6a66":"#d8d3c8"));for(const v of i.type==="garage"?[-9,0,9]:[-10,-3.4,3.4,10])g.push(Ge(new ae(i.type==="garage"?6.5:5.6,4,.1).translate(v,2.05,-23.95),i.type==="garage"?"#a9a59c":"#1a2530"))}g.length&&r.add(new It(ci(g),this.prop)),t.g.add(r)}}hazeMat(t){const e=t.clone(),n={value:0},i=t.onBeforeCompile;return e.onBeforeCompile=(r,a)=>{i.call(e,r,a),r.uniforms.uHz=n,r.fragmentShader=r.fragmentShader.replace("#include <fog_pars_fragment>",`#include <fog_pars_fragment>
uniform float uHz;`).replace("#include <fog_fragment>","gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,uHz);")},e.customProgramCacheKey=()=>"haze"+t.uuid,e.userData.haze=n,e}buildLandmarks(){const t=(a,o)=>hr(a,o),e=(a,o,l,c,h)=>{const[u,d]=t(a,o),f=this.unit.clone(),g=new Float32Array(l.length*2),v=ii(u,d);l.forEach((S,A)=>g.set([A*.137%1,S[5]??c],A*2)),f.setAttribute("aB",new Pr(g,2));const m=new Pi(f,this.hazeMat(this.bmat),l.length),p=new ve,_=new Lt,y=["#6b7883","#8d8478","#54616c","#a59a88","#3f4a55"];l.forEach((S,A)=>{p.position.set(S[0],-6,S[1]),p.scale.set(S[2],S[4],S[3]),p.updateMatrix(),m.setMatrixAt(A,p.matrix),m.setColorAt(A,_.set(y[A%5]))}),m.computeBoundingSphere();const x=new me;x.add(m),x.position.y=v;const w=[];if(l.forEach(S=>{if(S[4]>120)for(const A of[-1,1])w.push(S[0]+A*S[2]*.45,S[4]-4,S[1]+A*S[3]*.45)}),w.length){const S=new oe;S.setAttribute("position",new Wt(w,3)),x.add(new Mr(S,new _r({map:yr(),color:"#ff4a3a",size:30,transparent:!0,depthWrite:!1,blending:mn,fog:!1})))}this.landmarks.push({g:x,x:u,z:d,r:h}),this.root.add(x)};e(34.0508,-118.2565,[[0,0,48,48,316],[0,0,36,36,338],[-160,130,52,42,262],[130,170,46,50,229],[-250,-40,44,44,224],[90,-150,50,40,219],[-90,260,56,40,212],[230,20,42,42,190],[-330,160,46,46,186],[-20,-260,60,34,168],[200,300,48,38,164],[-210,-190,40,52,150],[330,160,44,44,132],[-420,20,48,36,126],[60,380,50,40,118],[310,-170,40,40,108],[-120,-390,60,40,96],[-380,330,42,42,92],[420,330,50,36,82],[170,-380,44,44,78],[-520,190,50,40,72],[480,-40,44,36,66],[-270,470,50,44,60],[280,480,46,46,58]].map(a=>[...a,2]),2,15e3),e(33.768,-118.193,[[0,0,40,40,128],[120,60,46,36,112],[-140,30,40,40,94],[60,170,50,40,82],[-60,-130,60,30,70],[220,-40,40,34,62]],2,9e3),e(33.6865,-117.878,[[0,0,46,46,92],[150,90,44,44,88],[-170,60,40,60,70],[90,-170,46,46,86],[-60,220,60,36,58]],2,7e3),e(33.6615,-117.7455,[[260,-240,44,44,86],[340,-160,44,44,86],[-420,330,60,40,48]],2,6e3),e(34.058,-118.416,[[0,0,44,44,175],[90,60,44,44,175],[-160,30,50,40,148],[60,-170,46,46,140],[-90,190,50,36,110]],2,9e3),e(34.061,-118.3,[[0,0,46,40,134],[260,30,44,44,108],[-300,-20,40,40,96],[520,50,44,44,88]],2,8e3);const i=(a,o=0)=>this.hazeMat(new Te({color:a,roughness:.8,emissive:o?a:0,emissiveIntensity:o})),r=(a,o,l,c,h,u)=>{const[d,f]=t(a,o);h.position.y=ii(d,f)+c,this.landmarks.push({g:h,x:d,z:f,r:l,spin:u}),this.root.add(h)};{const a=new me,o=new me,l=25,c=i("#ffffff",.25),h=i("#ff5fa2",1.4);o.add(new It(new qi(l,.35,6,60),h),new It(new qi(l*.55,.2,5,40),h));for(let u=0;u<18;u++){const d=new It(new ae(.18,l,.18).translate(0,l/2,0),u%2?c:i("#ffb14a",1.2));d.rotation.z=u/18*Math.PI*2,o.add(d)}o.position.y=l+6,a.add(o);for(const u of[-1,1])for(const d of[-1,1]){const f=new It(new ae(.7,34,.7).translate(0,-16,0),c);f.position.set(0,l+6,u*2.5),f.rotation.z=d*.35,a.add(f)}a.rotation.y=.7,r(33.6515,-117.7455,6e3,0,a,o)}{const a=new me,o=i("#e8e1d0",.45),l=i("#38423f");a.add(new It(new ae(62,9,14).translate(0,4,0),o),new It(new He(10,10,14,20).translate(0,7,0),o),new It(new Ni(10.5,20,10,0,7,0,1.571).translate(0,14,0),l));for(const h of[-1,1])a.add(new It(new He(5,5,11,14).translate(h*30,5,0),o),new It(new Ni(5.2,14,8,0,7,0,1.571).translate(h*30,10.5,0),l));const c=new It(new Or(700,170,24,1).translate(0,-86,0),i("#3a3a26"));a.add(c),r(34.1184,-118.3004,9e3,165,a)}{const a=new me,o=i("#b84432"),l=i("#2f5f8f");for(let c=0;c<9;c++){const h=new me,u=c%2?o:l;for(const[d,f,g,v,m,p]of[[2,48,2,-9,24,-9],[2,48,2,9,24,-9],[2,48,2,-9,24,9],[2,48,2,9,24,9],[22,3,22,0,46,0],[3,3,105,0,49,-22],[2,26,2,0,62,4]])h.add(new It(new ae(d,f,g).translate(v,m,p),u));h.position.set(c*115-460,0,c%3*40),a.add(h)}r(33.7485,-118.2235,9e3,-2,a)}{const a=new me,o=i("#b8b4aa"),l=i("#c4c0b6",.1);for(let h=0;h<12;h++)a.add(new It(new He(3,3.6,40+h*37%48,10).translate(h%4*46-70,24,Math.floor(h/4)*60),h%3?o:l)),a.add(new It(new He(17,17,12,18).translate(h%6*48-120,5,230+Math.floor(h/6)*50),o));const c=new qo("#ff8a2a",0);a.add(c),r(33.808,-118.236,7e3,0,a)}{const a=new me,o=i("#7d776b");for(const l of[0,1]){const c=new It(new He(52,52,330,24,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2),o);c.scale.y=1.05,c.position.set(0,0,l*260),a.add(c)}r(33.7065,-117.8275,7e3,-1,a)}{const a=new me,o=i("#f07818",.35);a.add(new It(new Ni(18,24,18).translate(0,120,0),o),new It(new He(4,3,3,12).translate(0,88,0),i("#ddd"))),r(33.6745,-117.7405,6500,0,a)}}}const Ra=[[0,"#05070f","#0a0f1f","#1c1a2a","#8ea6d8",.22,.32],[4.7,"#070a16","#121a33","#2a2438","#8ea6d8",.22,.32],[5.8,"#1c2a55","#6a5a86","#f08a5a","#ffb080",.7,.6],[7,"#3b6fb0","#8fb4d6","#f6d2a8","#ffdcae",2.2,1],[12,"#2a6cc0","#7db3e3","#d3e3ec","#fff4e2",3.1,1.25],[16.4,"#2f68b4","#8bb2d8","#f0d9b4","#ffe6bd",2.7,1.1],[18.2,"#2b3f86","#a8668f","#ff9648","#ff9d52",1.7,.8],[19.1,"#1d2057","#7a3a78","#f2613c","#ff7a4a",.75,.62],[20.1,"#0b0d26","#2a1c48","#6a3040","#93a4d8",.26,.42],[21.3,"#05070f","#0b1022","#241d30","#8ea6d8",.22,.32],[24,"#05070f","#0a0f1f","#1c1a2a","#8ea6d8",.22,.32]],gg=new Lt,vg=new Lt,lr=(s,t,e,n)=>n.copy(gg.set(s)).lerp(vg.set(t),e);class xg{constructor(t,e){this.scene=t,this.mat=new Me({side:Ne,depthWrite:!1,fog:!1,uniforms:{zen:{value:this.zen},mid:{value:this.mid},hor:{value:this.hor},sunC:{value:this.sunC},sd:{value:this.sunDir},night:{value:0},t:{value:0},cloud:{value:.5}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 zen,mid,hor,sunC,sd;uniform float night,t,cloud;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return n(p)*.5+n(p*2.1+3.)*.27+n(p*4.3)*.15+n(p*8.9)*.08;}
      void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,mid,smoothstep(0.,.22,y));c=mix(c,zen,smoothstep(.12,.75,y));float s=max(dot(v,sd),0.);if(night<.97){c+=sunC*(pow(s,900.)*4.+pow(s,24.)*.28+pow(s,5.)*.12)*(1.-night);}else{float m=smoothstep(.99965,.9998,s);c+=vec3(.85,.9,1.)*(m*1.3+pow(s,300.)*.18+pow(s,30.)*.05);vec2 g=floor(v.xz/(y+.25)*150.);float st=step(.9965,h(g));c+=st*h(g+7.)*.55*smoothstep(.08,.4,y)*night;}
      if(v.y>.015){vec2 q=v.xz/(v.y+.09)*1.1;float f=fb(q*1.6+t*.004);float b=fb(q*vec2(3.,1.2)+9.);float k=smoothstep(1.02-cloud*.75,1.2-cloud*.45,f+b*.42)*smoothstep(.015,.12,v.y);vec3 cc=mix(mix(hor,sunC,.45),mid*1.3,smoothstep(.0,.5,y));cc=mix(cc,hor*1.6+.015,night);c=mix(c,cc,k*.62);}
      c+=hor*night*exp(-y*13.)*.55;gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}),this.mesh=new It(new Ni(10,32,20),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,t.add(this.mesh,this.sun,this.sun.target,this.hemi),this.pm=new Cr(e),this.envSky=new It(this.mesh.geometry,this.mat),this.envScene.add(this.envSky),this.lamps=new Qe({color:16752714});for(let i=0;i<9;i++){const r=new It(new ae(.5,.06,.16),this.lamps);r.position.set((i%3-1)*3.4,2.2,(Math.floor(i/3)-1)*3.6),this.envScene.add(r)}const n=new It(new Go(9,24).rotateX(-Math.PI/2),new Qe({color:1381658}));n.position.y=-.6,this.envScene.add(n),t.fog=new Bo(2236979,5e-4)}zen=new Lt;mid=new Lt;hor=new Lt;sunC=new Lt;sunDir=new H;night=1;wet=0;fogD=0;mesh;sun=new q0(16777215,1);hemi=new Sh(16777215,3353122,1);mat;envScene=new Es;envSky;pm;envRT=null;lastEnv=-1;lamps;update(t,e,n,i,r,a=!1){const o=t/60%24;let l=0;for(;Ra[l+1][0]<=o;)l++;const c=Ra[l],h=Ra[l+1],u=(o-c[0])/(h[0]-c[0]);lr(c[1],h[1],u,this.zen),lr(c[2],h[2],u,this.mid),lr(c[3],h[3],u,this.hor),lr(c[4],h[4],u,this.sunC);let d=c[5]+(h[5]-c[5])*u,f=c[6]+(h[6]-c[6])*u;this.night=Math.max(0,Math.min(1,o<12?(6.7-o)/1.1:(o-18.3)/1.2));const g=(o-6)/13,v=Math.sin(g*Math.PI);v>-.03?this.sunDir.set(Math.cos(g*Math.PI)*.92,Math.max(.035,v*.85),.42).normalize():this.sunDir.set(-.45,.5,-.65).normalize();const m=e==="rain"?1:0;this.wet+=(m-this.wet)*Math.min(1,n*.25+(a?1:0));const p=Math.max(this.wet*.75,e==="fog"?.5:0);if(p){const S=new Lt().copy(this.mid).lerp(this.hor,.5),A=S.getHSL({h:0,s:0,l:0}).l;S.setHSL(.6,.12,A*.85),this.zen.lerp(S,p*.8),this.mid.lerp(S,p*.8),this.hor.lerp(S,p*.6),d*=1-p*.75}const _=e==="fog"?.0019*(.45+.55*i):e==="rain"?.0011:34e-5+12e-5*this.night;this.fogD+=(_-this.fogD)*(a?1:Math.min(1,n*.2));const y=this.scene.fog;y.density=this.fogD,y.color.copy(this.hor).lerp(this.mid,.3).multiplyScalar(1-this.night*.28),this.sun.color.copy(this.sunC),this.sun.intensity=d,this.hemi.color.copy(this.mid).lerp(this.zen,.3).lerp(new Lt("#ffffff"),.42),this.hemi.groundColor.copy(this.hor).multiplyScalar(.35),this.hemi.intensity=f*1.35+this.night*.5;const x=this.mat.uniforms;x.night.value=this.night,x.t.value+=n,x.cloud.value=e==="clear"?.52:1.05;const w=Math.floor(t/12)+(e==="rain"?1e5:e==="fog"?2e5:0);if(w!==this.lastEnv||a){this.lastEnv=w,this.lamps.color.set("#ffa04a").multiplyScalar(this.night*16);const S=this.pm.fromScene(this.envScene,0,.1,50);this.scene.environment=S.texture,this.envRT?.dispose(),this.envRT=S}this.scene.environmentIntensity=.95+.55*this.night}follow(t){this.sun.position.copy(t).addScaledVector(this.sunDir,100),this.sun.target.position.copy(t)}}const xs=[{body:"sedan",L:4.75,W:1.8,H:1.42,wb:2.75,w:.34},{body:"suv",L:4.75,W:1.9,H:1.78,wb:2.75,w:.24},{body:"hatch",L:4.1,W:1.7,H:1.42,wb:2.55,w:.14},{body:"pickup",L:5.5,W:1.98,H:1.82,wb:3.45,w:.14},{body:"van",L:4.95,W:1.96,H:1.92,wb:3,w:.08},{body:"semi",L:18.6,W:2.6,H:4,wb:10,w:.06}];function _g(s,t,e){const n=[.16,.12,.1,.1,.14,.32,.72,1,.95,.72,.62,.62,.66,.66,.74,.9,1,1,.92,.7,.5,.42,.32,.22],i=Math.floor(s)%24,r=s-Math.floor(s);return(n[i]*(1-r)+n[(i+1)%24]*r)*(t==="hills"?.45:t==="beach"?.7:1)*(1-e*.2)}class Mg{constructor(t,e=Math.random){this.net=t,this.rnd=e}cars=[];max=30;t=0;clear(){this.cars.length=0}pose(t){const e=this.net.at(t.st,t.s,t.d);t.x=e.x,t.z=e.z,t.y=e.y,t.h=Math.atan2(e.tx,-e.tz),t.vx=e.tx*t.v,t.vz=e.tz*t.v;const n=e.i;t.pitch=Math.atan((t.st.y[n+1]-t.st.y[n])/(t.st.len/(t.st.n-1)))}update(t,e,n,i){const r=this.net,a=Math.round(this.max*i);this.t-=t;for(let l=this.cars.length-1;l>=0;l--){const c=this.cars[l],h=Math.hypot(c.x-e.x,c.z-e.z),u=(c.x-e.x)*Math.sin(e.h)-(c.z-e.z)*Math.cos(e.h);(h>1e3||u<-330&&h>330)&&this.cars.splice(l,1)}if(this.t<=0&&this.cars.length<a){this.t=.06;for(let l=0;l<3&&this.cars.length<a;l++)this.spawn(e,n)}const o=new Map;for(const l of this.cars)(o.get(l.st.id)??o.set(l.st.id,[]).get(l.st.id)).push(l);for(const l of o.values())l.sort((c,h)=>c.s-h.s);for(const l of this.cars){const c=o.get(l.st.id);let h=1e9,u=40;const d=(m,p,_,y,x)=>{const w=m-l.s-(y+l.L)/2;m>l.s&&w<h&&Math.abs(p-l.d)<(x+l.W)/2+.35&&(h=w,u=_)};for(const m of c)m!==l&&m.s>l.s&&m.s-l.s<120&&d(m.s,m.d,m.v,m.L,m.W);for(const m of n)m.strip===l.st&&m.s-l.s<120&&d(m.s,m.d,m.speed,m.L,m.W);if(l.hit>0)l.hit-=t,l.v=Math.max(0,l.v-5*t);else{const p=4+l.v*1.05+l.v*(l.v-u)/(2*Math.sqrt(5.1)),_=1.7*(1-(l.v/Math.max(1,l.want))**4-(h<200?(Math.max(0,p)/Math.max(.6,h))**2:0));l.v=Math.max(0,l.v+Math.max(-8.5,_)*t),l.brake=_<-1.2}l.cool-=t;const f=r.laneD(l.st,l.lane,l.s);if(l.cool<0&&l.st.kind==="main"&&l.hit<=0&&(l.cool=1.2+this.rnd()*2.5,h<45&&u<l.want-2.5||this.rnd()<.05))for(const p of this.rnd()<.5?[l.lane-1,l.lane+1]:[l.lane+1,l.lane-1]){if(p<0||p>=l.st.lanes||l.type===5&&p<l.st.lanes-2)continue;const _=r.laneD(l.st,p);if([...c.filter(x=>x!==l).map(x=>[x.s,x.d,x.v,x.L]),...n.filter(x=>x.strip===l.st).map(x=>[x.s,x.d,x.speed,x.L])].every(([x,w,S,A])=>Math.abs(w-_)>2.4||(x>l.s?x-l.s>14+A/2+l.L/2:l.s-x>10+(A+l.L)/2+Math.max(0,S-l.v)*2.6))){l.lane=p,l.blink=Math.sign(_-l.d);break}}const g=f-l.d;Math.abs(g)>.06?l.d+=Math.sign(g)*Math.min(Math.abs(g),1.35*t*Math.min(1,l.v/8)):l.blink=0,l.s+=l.v*t;const v=l.st;if(v.out.length&&l.s>v.len-50&&(v.kind!=="main"||v.out.some(m=>m.s0>v.len-60))){const m=v.out.filter(p=>p.s0>v.len-60);if(m.length&&l.s>=m[0].s0-.5){const p=m[(l.type*7+l.color)%m.length],_=r.strips[p.to],y=[l.x,l.z];l.st=_,l.s=p.s1+.5;const x=r.at(_,l.s);l.d=Math.max(-x.hw+1.4,Math.min(x.hw-1.4,-(y[0]-x.x)*x.tz+(y[1]-x.z)*x.tx)),l.lane=_.kind==="main"?Math.max(0,Math.min(_.lanes-1,Math.round((l.d+(_.lanes*3.7+5.6)/2-2.4)/3.7-.5))):Math.min(_.lanes-1,l.lane%_.lanes)}}l.s>=l.st.len&&(l.s=l.st.len-.1),this.pose(l)}}spawn(t,e){let n=t.strip;if(!n)return;if(n.kind!=="main"){if(n=this.net.query(t.x,t.z,NaN,0,90).find(y=>y.strip.kind==="main")?.strip??null,!n)return;const _=this.net.query(t.x,t.z,NaN,0,90).find(y=>y.strip===n);t={...t,strip:n,s:_.s}}const i=this.rnd()<.68,r=i?n:this.net.carriage(n.road,-n.dir),a=i?t.s:this.net.sOf(r,n.cs[Math.min(n.n-1,Math.round(t.s/n.len*(n.n-1)))]),o=t.speed>24,l=i?(o?1:-1)*(240+this.rnd()*560)*(this.rnd()<.82?1:-.6):330+this.rnd()*560,c=a+(i?l:-l);if(c<5||c>r.len-70)return;let h=this.rnd(),u=0;for(let p=0;p<xs.length;p++)if(h-=xs[p].w,h<=0){u=p;break}const d=xs[u],f=u===5?r.lanes-1-(this.rnd()<.3?1:0):Math.floor(this.rnd()*r.lanes),g=this.net.laneD(r,f);if(this.cars.some(p=>p.st===r&&Math.abs(p.d-g)<3&&Math.abs(p.s-c)<26+(p.L+d.L)/2)||e.some(p=>p.strip===r&&Math.abs(p.s-c)<60))return;const v=u===5?24.5:31.5-f*1.25+this.rnd()*3.2,m={st:r,s:c,lane:f,d:g,v:v*.95,want:v,type:u,color:Math.floor(this.rnd()*12),x:0,z:0,y:0,h:0,pitch:0,brake:!1,blink:0,cool:this.rnd()*3,L:d.L,W:d.W,hit:0,vx:0,vz:0};this.pose(m),!(Math.hypot(m.x-t.x,m.z-t.z)<190)&&this.cars.push(m)}}function Rc(s,t,e,n,i,r,a,o,l,c){const h=s-r,u=t-a;if(h*h+u*u>((n+l)/2+1)**2)return null;const d=[[Math.sin(e),-Math.cos(e),n/2],[Math.cos(e),Math.sin(e),i/2]],f=[[Math.sin(o),-Math.cos(o),l/2],[Math.cos(o),Math.sin(o),c/2]];let g=1e9,v=0,m=0;for(const[p,_]of[...d,...f]){const y=S=>S.reduce((A,P)=>A+Math.abs(P[0]*p+P[1]*_)*P[2],0),x=h*p+u*_,w=y(d)+y(f)-Math.abs(x);if(w<=0)return null;if(w<g){g=w;const S=x<0?-1:1;v=p*S,m=_*S}}return{nx:v,nz:m,pen:g}}const bg=["#d9dadb","#d9dadb","#1a1b1e","#1a1b1e","#8d9196","#8d9196","#54585e","#7c1a1e","#1c335c","#3e4b3c","#b5a88f","#2b4a63"];class yg{group=new me;im=[];shadows;pts;pos;col;size;refl;d=new ve;c=new Lt;headM;tailM;MAX=44;RP=160;pm;beam;constructor(){const t=(a,o,l=0)=>new Te({color:a,roughness:o,metalness:l});this.headM=t("#fff",.3),this.headM.emissive.set("#fff1d6"),this.tailM=t("#6a0508",.3),this.tailM.emissive.set("#ff1408");const e={paint:t("#fff",.32,.35),roof:t("#fff",.32,.35),glass:t("#06080b",.08,.3),black:t("#0c0d0f",.8),interior:t("#141518",.9),chrome:t("#a9aeb5",.3,.9),head:this.headM,tail:this.tailM,amber:t("#a85a18",.4),accent:t("#999",.4,.8),plate:t("#ddd",.5)};xs.forEach((a,o)=>{const l=Ah(a,{detail:0,lights:"square",tails:a.body==="suv"||a.body==="van"?"tall":"block"});if(a.body!=="semi")for(const h of[-1,1])for(const u of[-1,1])for(const d of Rh(0,.2,0)){const f=d.geo.clone();u<0&&f.rotateY(Math.PI);const g=a.body==="suv"||a.body==="pickup"?1.16:1;f.scale(1,g,g),f.translate((a.W/2-.11)*u,ji*g,h*a.wb/2),l.push({key:d.key,geo:f})}const c=Mo(l);for(const[h,u]of c){const d=new Pi(u,e[h],this.MAX);d.count=0,d.frustumCulled=!1,this.im.push({type:o,key:h,m:d}),this.group.add(d)}}),this.shadows=new Pi(new Ee(1,1).rotateX(-Math.PI/2),new Qe({map:yo(),color:0,transparent:!0,opacity:.75,depthWrite:!1}),this.MAX),this.shadows.frustumCulled=!1,this.shadows.renderOrder=1,this.group.add(this.shadows);const n=(this.MAX+4)*4;this.pos=new Float32Array(n*3),this.col=new Float32Array(n*3),this.size=new Float32Array(n);const i=new oe;i.setAttribute("position",new xe(this.pos,3)),i.setAttribute("color",new xe(this.col,3)),i.setAttribute("size",new xe(this.size,1)),this.pm=new Me({transparent:!0,depthWrite:!1,blending:mn,uniforms:{map:{value:yr()},h:{value:800}},vertexShader:"attribute float size;attribute vec3 color;varying vec3 c;uniform float h;void main(){c=color;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(size*h/-p.z,260.);p.z+=.25;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform sampler2D map;varying vec3 c;void main(){gl_FragColor=vec4(c*texture2D(map,gl_PointCoord).a,1.);}"}),this.pts=new Mr(i,this.pm),this.pts.frustumCulled=!1,this.pts.renderOrder=6,this.group.add(this.pts);const r=new Me({transparent:!0,depthWrite:!1,blending:mn,vertexShader:"varying vec2 u;varying vec3 c;void main(){u=uv;c=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;varying vec3 c;void main(){float x=abs(u.x-.5)*2.;float a=pow(max(0.,1.-x),1.6)*pow(max(0.,1.-u.y),1.8)*smoothstep(0.,.05,u.y);a*=.75+.25*sin(u.y*90.+u.x*7.)*sin(u.y*37.);gl_FragColor=vec4(c*a,1.);}"});this.refl=new Pi(new Ee(1,1).rotateX(-Math.PI/2).translate(0,0,-.5),r,this.RP),this.refl.setColorAt(0,this.c),this.refl.frustumCulled=!1,this.refl.renderOrder=3,this.group.add(this.refl),this.beam=new Pi(new Ee(1,1).rotateX(-Math.PI/2).translate(0,0,-.5),new Me({transparent:!0,depthWrite:!1,blending:mn,uniforms:{k:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float k;void main(){float w=.18+u.y*.75;float x=abs(u.x-.5)*2./w;float a=max(0.,1.-x*x)*exp(-pow((u.y-.18)/.26,2.))*smoothstep(0.,.08,u.y);gl_FragColor=vec4(vec3(1.,.93,.78)*a*k,1.);}"}),this.MAX+4),this.beam.frustumCulled=!1,this.beam.renderOrder=2,this.group.add(this.beam)}glowHeight(t){this.pm.uniforms.h.value=t}update(t,e,n,i,r,a,o,l,c,h=[]){const u=xs.map(()=>0),d=this.d,f=t.slice(0,this.MAX);this.pm.uniforms.h.value=l*c,f.forEach((x,w)=>{d.position.set(x.x-n,x.y,x.z-i),d.rotation.set(0,-x.h,0),d.rotateX(x.pitch),d.scale.setScalar(1),d.updateMatrix();const S=u[x.type]++;for(const A of this.im)A.type===x.type&&(A.m.setMatrixAt(S,d.matrix),(A.key==="paint"||A.key==="roof")&&A.m.setColorAt(S,this.c.set(x.type===5&&A.key==="roof"?"#d6d4cd":bg[x.color])));d.translateY(.03),d.scale.set(x.W*1.35,1,x.L*1.12),d.updateMatrix(),this.shadows.setMatrixAt(w,d.matrix)});for(const x of this.im)x.m.count=u[x.type],x.m.instanceMatrix.needsUpdate=!0,x.m.instanceColor&&(x.m.instanceColor.needsUpdate=!0);this.shadows.count=f.length,this.shadows.instanceMatrix.needsUpdate=!0,this.headM.emissiveIntensity=.15+a*3,this.tailM.emissiveIntensity=.15+a*1.6;const g=[...f.map(x=>({x:x.x,y:x.y,z:x.z,h:x.h,L:x.L,W:x.W,brake:x.brake,blink:x.blink,hi:0})),...e];let v=0,m=0,p=0;const _=performance.now()%700<350;for(const x of g){const w=Math.sin(x.h),S=-Math.cos(x.h),A=Math.cos(x.h),P=Math.sin(x.h),T=x.x-n,M=x.z-i,C=r.x-T,I=r.z-M,U=Math.hypot(C,I),L=(C*w+I*S)/(U||1),N=x.y+(x.L>10?1.1:.78);for(const F of[-1,1]){const Y=L>0,V=T+(Y?w:-w)*x.L/2+A*F*x.W*.36,rt=M+(Y?S:-S)*x.L/2+P*F*x.W*.36,B=Y?a*(.25+L*.9)+x.hi:(a*.55+(x.brake?1.1:0))*(.3+Math.abs(L)*.7);if(B>.02){this.pos.set([V,N,rt],v*3);const O=Y?[1*B,.92*B,.76*B]:[1*B,.06*B,.03*B];if(this.col.set(O,v*3),this.size[v++]=Y?1.5+x.hi*2.5:x.brake?1.25:.8,m<this.RP&&U<170){const K=(Y?11:8)*(.35+o*.9),ut=B*(.1+o*.5);d.position.set(V,x.y+.045,rt),d.rotation.set(0,Math.atan2(-C,-I),0),d.scale.set(Y?.85:.7,1,K),d.updateMatrix(),this.refl.setMatrixAt(m,d.matrix),this.refl.setColorAt(m++,this.c.setRGB(O[0]*ut,O[1]*ut,O[2]*ut))}}x.blink&&_&&F===Math.sign(x.blink)&&(this.pos.set([T-w*x.L/2+A*F*x.W*.45,N,M-S*x.L/2+P*F*x.W*.45],v*3),this.col.set([1,.45,.05],v*3),this.size[v++]=.9)}a>.1&&U<260&&p<this.MAX+4&&(d.position.set(T+w*x.L*.46,x.y+.05,M+S*x.L*.46),d.rotation.set(0,-x.h,0),d.scale.set(9,1,30),d.updateMatrix(),this.beam.setMatrixAt(p++,d.matrix))}for(const[x,w,S]of h){if(m>=this.RP||o<.05)break;const A=x-r.x,P=S-r.z,T=r.y-(w-12),M=T/(T+12),C=Math.hypot(A,P);if(C>420)continue;d.position.set(r.x+A*Math.min(.8,M*3.4),w-12+.05,r.z+P*Math.min(.8,M*3.4)),d.rotation.set(0,Math.atan2(-A,-P)+Math.PI,0),d.scale.set(.5+C*.006,1,C*Math.min(.62,M*2.9)),d.updateMatrix(),this.refl.setMatrixAt(m,d.matrix);const I=o*a*.5*Math.min(1,Math.max(0,C-25)/60);this.refl.setColorAt(m++,this.c.setRGB(I,I*.56,I*.2))}this.beam.material.uniforms.k.value=a*.16,this.beam.count=p,this.beam.instanceMatrix.needsUpdate=!0,this.refl.count=m,this.refl.instanceMatrix.needsUpdate=!0,this.refl.instanceColor&&(this.refl.instanceColor.needsUpdate=!0);const y=this.pts.geometry;y.setDrawRange(0,v);for(const x of["position","color","size"])y.attributes[x].needsUpdate=!0}}const Cc=.6;class Sg{rt=new je(480,162,{type:cn});cam=new De(23,480/162,.3,800);scene=new Es;ortho=new Fr(0,1,1,0,-1,1);q;n=0;every=2;constructor(){this.q=[0,1].map(t=>{const e=new It(new Ee(1,1).translate(.5,.5,0),new Me({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{t:{value:this.rt.texture},o:{value:t?1-Cc:0},px:{value:new Nt(1,1)}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D t;uniform float o;uniform vec2 px;void main(){vec2 p=(u-.5)*px,b=px*.5-1.;float r=px.y*.3;vec2 q=abs(p)-b+r;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-r;float a=1.-smoothstep(-.8,.8,d);if(a<=0.)discard;vec3 c=texture2D(t,vec2(1.-(o+u.x*${Cc}),u.y)).rgb*1.25;c=mix(c,vec3(.018,.017,.022),smoothstep(-4.2,-3.2,d));c+=vec3(.5,.52,.58)*smoothstep(-1.9,-1.1,d);gl_FragColor=vec4(c,a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));return e.frustumCulled=!1,this.scene.add(e),e})}render(t,e,n,i,r,a,o,l,c){if(this.n++%this.every===0){const u=Math.sin(i),d=-Math.cos(i);this.cam.position.set(n.x-u*(a/2+.7),n.y+1.25,n.z-d*(a/2+.7)),this.cam.lookAt(n.x-u*40,n.y+.9-Math.sin(r)*38,n.z-d*40),t.setRenderTarget(this.rt),t.clear(),t.render(e,this.cam),t.setRenderTarget(null)}this.ortho.right=l,this.ortho.top=c,this.ortho.updateProjectionMatrix(),this.q.forEach((u,d)=>{const f=o[d];u.position.set(f.x,c-f.y-f.h,0),u.scale.set(f.w,f.h,1),u.material.uniforms.px.value.set(f.w,f.h)});const h=t.autoClear;t.autoClear=!1,t.render(this.scene,this.ortho),t.autoClear=h}}class wg{scene=new Es;cam=new De(34,1,.1,60);car=null;yaw=.65;pitch=.16;dist=7;idle=0;key="";walls;tubes;spin=0;constructor(t){const e=this.scene;e.background=new Lt("#0d0b12"),this.walls=new Te({color:"#57534e",roughness:.92});const n=document.createElement("canvas");n.width=n.height=512;const i=n.getContext("2d");i.fillStyle="#6a6864",i.fillRect(0,0,512,512);for(let g=0;g<2600;g++){const v=Math.random();i.fillStyle=`rgba(${v>.5?"20,18,16":"190,185,175"},${Math.random()*.09})`;const m=Math.random()*60;i.beginPath(),i.ellipse(Math.random()*512,Math.random()*512,m,m*.5,v*6,0,7),i.fill()}i.strokeStyle="rgba(20,18,16,.55)",i.lineWidth=2,i.strokeRect(0,0,512,512);const r=new ts(n);r.wrapS=r.wrapT=Tr,r.repeat.set(5,5),r.colorSpace=Pe;const a=new It(new Ee(26,26).rotateX(-Math.PI/2),new Te({map:r,roughness:.34,metalness:.1}));e.add(a);for(const[g,v,m]of[[0,-9,0],[0,9,Math.PI],[-9,0,Math.PI/2],[9,0,-Math.PI/2]]){const p=new It(new Ee(26,6),this.walls);p.position.set(g,3,v),p.rotation.y=m,e.add(p)}const o=new It(new Ee(6,4),new Te({color:"#8b867c",roughness:.6}));o.position.set(0,2,8.95),o.rotation.y=Math.PI,e.add(o);const l=new Te({color:"#9c1f28",roughness:.4,metalness:.3});for(const[g,v,m,p]of[[-7.6,-7.9,1.3,1.7],[-5.6,-8.1,.95,1.5],[7.4,-8,1.6,1.3]]){const _=new It(new ae(p,m,.7),l);_.position.set(g,m/2,v),e.add(_)}const c=new Te({color:"#111214",roughness:.85});for(let g=0;g<8;g++){const v=new It(new qi(.24,.1,8,20).rotateX(Math.PI/2),c);v.position.set(g<4?5.4:6.1,.11+g%4*.21,-7.9),e.add(v)}this.tubes=new Qe({color:"#fff3e0"});for(const[g,v]of[[-2.7,0],[2.7,0],[-6,0],[6,0]]){const m=new It(new ae(.22,.06,8),this.tubes);m.position.set(g,4.3,v),e.add(m)}const h=new Es;h.background=new Lt("#17151c");for(const[g,v,m,p,_,y]of[[-2.7,4.3,0,.55,9,9],[2.7,4.3,0,.55,9,9],[-6,3.4,0,.4,9,5],[6,3.4,0,.4,9,5],[0,2,9,7,.1,1.1]]){const x=new It(new ae(p,y<2?3:.1,_),new Qe({color:new Lt("#fff1dd").multiplyScalar(y)}));x.position.set(g,v,m),h.add(x)}const u=new It(new Ee(26,26).rotateX(-Math.PI/2),new Qe({color:"#2a2826"}));u.position.y=-.5,h.add(u),e.environment=new Cr(t).fromScene(h,.01).texture,e.environmentIntensity=1.35;const d=new wh("#fff0dc",130,16,.9,.8);d.position.set(0,6,1),e.add(d,d.target);const f=new qo("#ff9a4a",14,14);f.position.set(-6,2.5,5),e.add(f),e.add(new Sh("#cfd6e2","#5b5048",1.1))}show(t,e,n){const i=n+JSON.stringify(e);if(i===this.key)return;this.key=i,this.car&&(this.scene.remove(this.car.group),this.car.dispose());const r=re(t);this.car=new bo(r,e),this.car.update(-.3,0,0,0,!1,.35),this.scene.add(this.car.group),this.dist=4.6+r.L*.62}mood(t){this.walls.color.set({budget:"#77694f",import:"#4f5d68",muscle:"#6b4a3a",euro:"#5b5f63",salvage:"#4d4a40",exotic:"#4a3a52"}[t]??"#57534e")}spinWheels(t){this.spin=t?1:0}drag(t,e){this.yaw-=t*.008,this.pitch=Math.max(.03,Math.min(1.1,this.pitch+e*.005)),this.idle=-4}render(t,e,n){this.idle+=e,this.idle>0&&(this.yaw+=e*.09),this.car&&this.car.update(-.3*(1-this.spin),this.spin*e*24,0,0,!1,.35);const i=n.w/Math.max(1,n.h),r=this.dist*(i<1.4?1.4/i:1);this.cam.aspect=i,this.cam.position.set(Math.sin(this.yaw)*Math.cos(this.pitch)*r,.55+Math.sin(this.pitch)*r,-Math.cos(this.yaw)*Math.cos(this.pitch)*r);const a=8.7;this.cam.position.x=Math.max(-a,Math.min(a,this.cam.position.x)),this.cam.position.z=Math.max(-a,Math.min(a,this.cam.position.z)),this.cam.lookAt(0,.55,0),this.cam.updateProjectionMatrix(),t.setScissorTest(!0),t.setViewport(n.x,n.y,n.w,n.h),t.setScissor(n.x,n.y,n.w,n.h),t.toneMappingExposure=1,t.render(this.scene,this.cam),t.setScissorTest(!1)}}const Ch={auto:!0,tcs:!0,abs:!0,stability:1,lane:.5},cr=9.81,Tg=1.3558;class Ca{constructor(t,e={...Ch}){this.spec=t,this.assists=e}x=0;z=0;y=0;h=0;vx=0;vy=0;r=0;steer=0;gear=1;rpm=900;boost=0;shiftT=0;temp=86;tireWear=0;limp=!1;ax=0;ay=0;pitch=0;roll=0;slipF=0;slipR=0;spin=0;grade=0;bank=0;strip=null;hit=null;odo=0;fuel=45;wallHit=0;wallSide=0;blowoff=0;shifted=0;engDamage=0;bodyDamage=0;throttle=0;braking=0;hits=[];get speed(){return Math.hypot(this.vx,this.vy)}get mph(){return this.speed*2.23694}get velX(){return Math.sin(this.h)*this.vx+Math.cos(this.h)*this.vy}get velZ(){return-Math.cos(this.h)*this.vx+Math.sin(this.h)*this.vy}setVel(t,e){const n=Math.sin(this.h),i=Math.cos(this.h);this.vx=t*n-e*i,this.vy=t*i+e*n}place(t,e,n,i,r=0,a=!1){const o=t.at(e,n,i);if(this.x=o.x,this.z=o.z,this.y=o.y,this.h=Math.atan2(o.tx,-o.tz)+(a?Math.PI:0),this.vx=r,this.vy=this.r=this.steer=this.ax=this.ay=0,this.strip=e,this.hit=null,this.gear=1,this.boost=0,r>3)for(let l=1;l<=this.spec.gears.length&&(this.gear=l,!(this.rpmAt(r,l)<this.spec.redline*.62));l++);this.locate(t)}rpmAt(t,e){return Math.abs(t)/this.spec.rw*9.549*this.spec.gears[e-1]*this.spec.final}topGearSpeed(t){return this.spec.redline/9.549/this.spec.gears[t-1]/this.spec.final*this.spec.rw}step(t,e,n,i=1){const r=this.spec,a=Math.max(0,this.vx),o=r.kg*cr;this.throttle=e.throttle,this.braking=e.brake,this.wallHit=0,this.blowoff=0,this.shifted=0;const l=i<.9?i*r.wetF/.8:i,c=r.gears.length;let h=this.gear>0?this.rpmAt(this.vx,this.gear):this.rpmAt(this.vx,1);if(this.shiftT>0)this.shiftT-=t;else if(this.gear>0){let wt=this.gear;if(this.assists.auto){const ot=r.redline*(.62+.355*Math.min(1,e.throttle*1.05));h>ot&&wt<c&&this.spin<.3?wt++:wt>1&&this.rpmAt(this.vx,wt-1)<r.redline*(e.throttle>.9?.86:e.brake>.2?.7:.42)&&wt--}else e.up&&wt<c&&wt++,e.down&&wt>1&&this.rpmAt(this.vx,wt-1)<r.redline*1.05&&wt--;wt!==this.gear&&(this.shifted=wt>this.gear?1:-1,this.boost>.45&&wt>this.gear&&(this.blowoff=this.boost),this.gear=wt,this.shiftT=r.shift*(wt<this.gear?.6:1),h=this.rpmAt(this.vx,wt))}this.gear>0&&this.vx<.6&&e.brake>.3&&e.throttle<.1&&(this.gear=-1),this.gear<0&&(e.throttle>.1||e.brake<.05&&this.vx>-.3)&&(this.gear=1);const u=this.gear<0,d=u?e.brake:e.throttle,f=1+this.spin*.5,g=a<9&&!u?r.idle+d*(Math.min(4200,r.redline*.55)-r.idle):r.idle,v=Math.min(r.redline*1.02,Math.max(g,h*f));if(this.rpm+=(v-this.rpm)*Math.min(1,t*16/r.inertia),r.boostMax>0){const wt=d>.3?Math.max(0,Math.min(1,(this.rpm-r.boostRpm*.68)/(r.boostRpm*.36)))*d:0;wt<this.boost-.5&&this.boost>.5&&d<.2&&(this.blowoff=this.boost),this.boost+=(wt-this.boost)*Math.min(1,t/(wt>this.boost?r.lag:.16))}let m=this.rpm>=r.redline?0:r.torque(this.rpm,this.boost)*Tg*d;this.shiftT>0&&(m=0),(this.limp||this.fuel<=0)&&(m*=.35);const p=u?-3.2*r.final:r.gears[this.gear-1]*r.final;let _=m*p*r.eff/r.rw;d<.05&&!u&&this.vx>2&&(_-=160+this.rpm*.05*r.gears[this.gear-1]);const y=.5*1.2*r.clA*a*a,x=r.kg*this.ax*r.h/r.wb,w=Math.max(o*.12,o*r.b/r.wb-x+y*.4),S=Math.max(o*.12,o*r.a/r.wb+x+y*.6),A=(wt,ot)=>1-.08*(wt/ot-1),P=Math.min(.12,Math.abs(this.ay)/cr*(r.h/r.track)*.16),T=1-r.bumpy*Math.min(1,a/40),M=r.muF*l*A(w,o/2)*(1-P*r.rollF*2)*T*(1-this.tireWear*.15),C=r.muR*l*A(S,o/2)*(1-P*(1-r.rollF)*2)*T*(1-this.tireWear*.15),I=u?e.throttle:e.brake,U=I*r.brake*o*1.02*l*(this.vx>.1?-1:this.vx<-.1?1:0);let L=U*r.bias,N=U*(1-r.bias);e.handbrake&&Math.abs(this.vx)>.5&&(N-=Math.sign(this.vx)*C*S*.85);let F=_*r.driveF,Y=_*(1-r.driveF);const V=1-(1-r.lock)*Math.min(.35,Math.abs(this.ay)/cr*.4),rt=M*w*V*1.12,B=C*S*V*1.16;let O=0;Math.abs(F)>rt&&(O=Math.max(O,Math.abs(F)/rt-1),F=Math.sign(F)*rt*(this.assists.tcs?.97:.86)),Math.abs(Y)>B&&(O=Math.max(O,Math.abs(Y)/B-1),Y=Math.sign(Y)*B*(this.assists.tcs?.97:.86)),this.assists.tcs&&(O*=.25),this.spin+=(Math.min(1.2,O)-this.spin)*Math.min(1,t*10),L+=F,N+=Y;const K=this.assists.abs?.98:.8,ut=M*w*1.12,D=C*S*1.16;Math.abs(L)>ut&&(L=Math.sign(L)*ut*K),Math.abs(N)>D&&(N=Math.sign(N)*D*K);const W=M*cr,ht=1.1/r.stiff,at=Math.min(.58,Math.atan(r.wb*W/Math.max(20,a*a))+ht*1.15),xt=Math.atan2(this.vy,Math.max(4,a));let At=e.steer*at;At+=xt*.55*this.assists.stability,At=Math.max(-.6,Math.min(.6,At));const Ft=(a<12?2.6:1.7)*r.respond;this.steer+=Math.max(-Ft*t,Math.min(Ft*t,At-this.steer));const Zt=Math.abs(this.vx)<4,Mt=Math.max(4,Math.abs(this.vx)),$t=this.vx>=-.2?1:-1,k=Math.atan((this.vy+r.a*this.r)/Mt)-this.steer*$t,Gt=Math.atan((this.vy-r.b*this.r)/Mt),Dt=wt=>Math.sin(1.45*Math.atan(r.stiff*wt)),q=(wt,ot)=>Math.sqrt(Math.max(.05,1-Math.min(1,wt/ot)**2*.92));let tt=-M*w*Dt(k)*q(L,ut),dt=-C*S*Dt(Gt)*q(N,D)*(1-this.spin*.3*(1-r.driveF))*(e.handbrake?.55:1);r.driveF>.3&&(tt*=1-this.spin*.25*r.driveF),this.slipF=Math.abs(k),this.slipR=Math.abs(Gt);const nt=.5*1.2*r.cdA*this.vx*Math.abs(this.vx)+(o*.011+r.toeDrag)*Math.sign(this.vx)*Math.min(1,Math.abs(this.vx)),R=o*this.grade,b=L+N-nt-R-tt*Math.sin(this.steer)*.8,z=b/r.kg;let Z=(tt+dt)/r.kg;if(Zt){this.vx+=z*t;const wt=this.vx*Math.tan(this.steer)/r.wb;this.r+=(wt-this.r)*Math.min(1,t*12),this.vy+=(this.r*r.b*.5-this.vy)*Math.min(1,t*10),Z=this.vx*this.r,I>.1&&Math.abs(this.vx)<.25&&(this.vx=0),!d&&!I&&Math.abs(this.vx)<.15&&(this.vx*=.9)}else{const wt=r.a*tt-r.b*dt;this.vx+=(z+this.vy*this.r)*t,this.vy+=(Z-this.vx*this.r)*t,this.r+=wt/r.iz*t;const ot=this.assists.stability;if(ot){const j=Math.max(-W/Mt,Math.min(W/Mt,this.vx*Math.tan(this.steer)/(r.wb*(1+(a/32)**2))));e.handbrake||(this.r+=(j-this.r)*t*1.6*ot,this.vy*=1-t*.5*ot*Math.min(1,Math.abs(xt)*6))}}this.ax+=(z-this.ax)*Math.min(1,t*9),this.ay+=(Z-this.ay)*Math.min(1,t*9),this.h+=this.r*t;const st=this.velX,it=this.velZ;this.x+=st*t,this.z+=it*t;const Et=Math.hypot(st,it)*t;this.odo+=Et,this.pitch+=(-this.ax*.0045-this.pitch)*Math.min(1,t*7),this.roll+=(this.ay*.0055*(11/r.stiff)-this.roll)*Math.min(1,t*7);const ft=d*(this.rpm/r.redline)**2*(6+5.5*r.heat)*(1+this.boost*.25),bt=(this.temp-58)*(.045+.0045*Math.min(60,a))*r.cool;this.temp+=(ft-bt*1.05)*t*.6,this.temp<80&&(this.temp+=t*2),this.temp>118&&(this.engDamage+=t*(this.temp-118)*12e-5,this.temp=Math.min(this.temp,135)),r.stress>0&&d>.8&&this.rpm>r.redline*.55&&(this.engDamage+=t*r.stress*.0032),this.tireWear=Math.min(1,this.tireWear+Et/9e5*(1+Math.min(1,(this.slipF+this.slipR)*5)*14+this.spin*12)),this.fuel=Math.max(0,this.fuel-(d*this.rpm/6e3*r.peakHp/200*.0045+3e-4)*t),n&&this.contain(n)}contain(t){if(this.locate(t),this.hit){const f=this.hit.hw-this.spec.W*.5;if(Math.abs(this.hit.d)<=f)return;const g=Math.sign(this.hit.d),v=-this.hit.tz*g,m=this.hit.tx*g,p=this.x+v*this.spec.W*.5,_=this.z+m*this.spec.W*.5;if(t.covered(p,_,this.y,this.hit.strip.id))return;this.bounce(Math.abs(this.hit.d)-f,v,m);return}const e=this.strip;if(!e)return;let n=1e18,i=0;const r=this.lastSeg;for(let f=Math.max(0,r-6);f<Math.min(e.n-1,r+7);f++){const g=((e.x[f]+e.x[f+1])/2-this.x)**2+((e.z[f]+e.z[f+1])/2-this.z)**2;g<n&&(n=g,i=f)}const[a,o]=t.tangent(e,i),l=e.len/(e.n-1);let c=(this.x-e.x[i])*a+(this.z-e.z[i])*o;const h=-(this.x-e.x[i])*o+(this.z-e.z[i])*a,u=e.hw[i]-this.spec.W*.5,d=Math.sign(h);Math.abs(h)>u&&this.bounce(Math.abs(h)-u,-o*d,a*d),i===0&&c<0?this.bounce(-c+.3,-a,-o):i===e.n-2&&c>l&&this.bounce(c-l+.3,a,o)}lastSeg=0;bounce(t,e,n){this.x-=e*t,this.z-=n*t;const i=this.velX,r=this.velZ,a=i*e+r*n;if(a<=0)return;const o=-n,l=e,c=i*o+r*l,h=Math.max(0,1-a*.035-.004);this.wallHit=a,this.wallSide=e*Math.cos(this.h)+n*Math.sin(this.h),a>3&&(this.bodyDamage+=Math.min(.12,(a-3)*.008)),this.setVel(o*c*h-e*a*.12,l*c*h-n*a*.12);let d=Math.atan2(o*Math.sign(c),-l*Math.sign(c))-this.h;d=Math.atan2(Math.sin(d),Math.cos(d)),Math.abs(c)>2&&(this.h+=d*.22,this.r*=.3,this.vy*=.4)}locate(t){const e=t.query(this.x,this.z,this.y,3.2,0,this.hits);if(!e.length){this.hit=null;return}const n=Math.sin(this.h),i=-Math.cos(this.h);let r=e[0],a=-1e9;for(const u of e){const d=u.tx*n+u.tz*i;let f=(u.strip.oneway?d:Math.abs(d))*2-Math.abs(u.y-this.y)*.5+(u.strip===this.strip?.22:0)-Math.abs(u.d)/u.hw*.15;u.strip.kind==="main"&&(f+=.03),f>a&&(a=f,r=u)}this.hit=r,this.strip=r.strip,this.lastSeg=r.seg,this.y+=(r.y-this.y)*(Math.abs(r.y-this.y)>1.2?.5:.85);const o=r.strip,l=r.seg,c=o.len/(o.n-1),h=r.tx*n+r.tz*i;this.grade=(o.y[l+1]-o.y[l])/c*h}}const Ot=(s,t,e)=>({name:s,price:t,note:e}),_s=[{id:"intake",cat:"engine",name:"Air intake",levels:[Ot("Panel filter",90,"A little top-end air"),Ot("Cold air intake",260,"Better breathing up high"),Ot("Throttle bodies",1900,"Race-spec airflow")]},{id:"exhaust",cat:"engine",name:"Exhaust",levels:[Ot("Cat-back",420,"Less back-pressure, 6 kg lighter"),Ot("Full 3-inch",980,"Loud, helps turbos spool"),Ot("Titanium race",3200,"14 kg lighter")]},{id:"header",cat:"engine",name:"Headers",levels:[Ot("4-1 header",480,"Top-end power"),Ot("Equal-length race",1500,"More, everywhere")]},{id:"cams",cat:"engine",name:"Camshafts",levels:[Ot("Street cams",650,"Moves power up 300 rpm"),Ot("Race cams",1700,"Moves power up 700 rpm, weak down low")]},{id:"pistons",cat:"engine",name:"Pistons",levels:[Ot("Forged pistons",1400,"Handles far more power"),Ot("Billet race set",4200,"Nearly unbreakable")]},{id:"rods",cat:"engine",name:"Connecting rods",levels:[Ot("H-beam rods",1100,"Handles more torque and 400 more rpm")]},{id:"fuel",cat:"engine",name:"Injectors and pump",levels:[Ot("High-flow set",520,"Fuel for up to 1.7x stock power"),Ot("Race fuel system",1800,"Fuel for up to 4x stock power")]},{id:"ecu",cat:"engine",name:"ECU",levels:[Ot("Chip tune",380,"Sharper timing"),Ot("Standalone",1900,"Unlocks boost control and full timing")]},{id:"cooling",cat:"engine",name:"Cooling",levels:[Ot("Aluminium radiator",320,"Runs cooler at speed"),Ot("Race cooling pack",1100,"Holds temperature flat out")]},{id:"swap",cat:"engine",name:"Engine swap",levels:[Ot("Bigger donor engine",5200,"About 45% more displacement, 45 kg heavier")]},{id:"turbo",cat:"boost",name:"Turbocharger",levels:[Ot("Small street turbo",1900,"0.55 bar, quick to spool"),Ot("Mid-frame turbo",4200,"1.0 bar, builds from the middle"),Ot("Big single",8800,"1.6 bar, laggy, enormous"),Ot("Twin-turbo conversion",13500,"1.5 bar with less lag, 35 kg")]},{id:"super",cat:"boost",name:"Supercharger",levels:[Ot("Roots blower",3900,"0.5 bar from idle, 25 kg")]},{id:"inter",cat:"boost",name:"Intercooler",levels:[Ot("Street front-mount",520,"Denser charge, cooler running"),Ot("Race front-mount",1500,"Keeps power lap after lap")]},{id:"clutch",cat:"drivetrain",name:"Clutch",levels:[Ot("Sport clutch",380,"Faster shifts"),Ot("Twin-plate",1400,"Fastest shifts, holds big torque")]},{id:"flywheel",cat:"drivetrain",name:"Flywheel",levels:[Ot("Lightweight",340,"Engine revs more freely")]},{id:"gearbox",cat:"drivetrain",name:"Gearbox",levels:[Ot("Close-ratio set",1300,"Unlocks gear spread and final drive"),Ot("Sequential 6-speed",6200,"Six ratios, near-instant shifts")]},{id:"diff",cat:"drivetrain",name:"Differential",levels:[Ot("Limited-slip",720,"Puts power down out of corners"),Ot("Race LSD",2100,"Locks harder, a little more push")]},{id:"susp",cat:"chassis",name:"Suspension",levels:[Ot("Sport springs",340,"25 mm lower, less roll"),Ot("Coilovers",1300,"Adjustable height, springs, camber and toe"),Ot("Race dampers",4300,"Full control")]},{id:"arb",cat:"chassis",name:"Anti-roll bars",levels:[Ot("Adjustable bars",420,"Tune understeer and oversteer")]},{id:"brakes",cat:"chassis",name:"Brakes",levels:[Ot("Pads and lines",260,"Firmer and shorter stops"),Ot("Big brake kit",1700,"Adjustable bias"),Ot("Race calipers",4400,"Hardest stops")]},{id:"tires",cat:"chassis",name:"Tires",levels:[Ot("Performance",420,"Good grip, wet or dry"),Ot("Sport",880,"Strong dry grip"),Ot("Semi-slick",1700,"Huge dry grip, poor in rain")]},{id:"wheels",cat:"chassis",name:"Wheel width",levels:[Ot("+1 inch wide",700,"More rubber on the road"),Ot("Forged wide",2400,"Even more rubber, 10 kg lighter")]},{id:"weight",cat:"chassis",name:"Weight reduction",levels:[Ot("Strip interior",280,"4% lighter"),Ot("Carbon panels",2200,"9% lighter"),Ot("Full race shell",6800,"15% lighter")]},{id:"brace",cat:"chassis",name:"Chassis bracing",levels:[Ot("Strut bars",220,"Quicker response"),Ot("Seam weld and cage",2600,"Rigid shell, 25 kg heavier")]}],Ko=s=>_s.find(t=>t.id===s),Ls={final:1,spread:1,ride:0,springF:1,springR:1,arbF:1,arbR:1,camber:.5,toe:0,bias:.62,boost:1},Pa=[{k:"boost",name:"Boost",min:.5,max:1.4,step:.05,need:["ecu",2],fmt:s=>`${Math.round(s*100)}%`,hint:"More power, more heat, more risk"},{k:"final",name:"Final drive",min:.75,max:1.3,step:.01,need:["gearbox",1],fmt:s=>`${s.toFixed(2)}x`,hint:"Higher accelerates harder, lower tops out faster"},{k:"spread",name:"Gear spread",min:.85,max:1.15,step:.01,need:["gearbox",1],fmt:s=>`${s.toFixed(2)}x`,hint:"Lower packs the ratios closer together"},{k:"ride",name:"Ride height",min:-60,max:20,step:5,need:["susp",2],fmt:s=>`${s} mm`,hint:"Lower cuts roll and drag. Too low skips over bumps"},{k:"springF",name:"Front springs",min:.7,max:2,step:.05,need:["susp",2],fmt:s=>`${s.toFixed(2)}x`,hint:"Stiffer front adds understeer"},{k:"springR",name:"Rear springs",min:.7,max:2,step:.05,need:["susp",2],fmt:s=>`${s.toFixed(2)}x`,hint:"Stiffer rear adds oversteer"},{k:"camber",name:"Camber",min:0,max:4,step:.1,need:["susp",2],fmt:s=>`-${s.toFixed(1)}°`,hint:"Around -2° corners best. More hurts braking and launch"},{k:"toe",name:"Toe",min:-.4,max:.4,step:.05,need:["susp",2],fmt:s=>`${s.toFixed(2)}°`,hint:"Out turns in faster, in is calmer. Both scrub speed"},{k:"arbF",name:"Front anti-roll bar",min:.5,max:2,step:.05,need:["arb",1],fmt:s=>`${s.toFixed(2)}x`,hint:"Stiffer front adds understeer"},{k:"arbR",name:"Rear anti-roll bar",min:.5,max:2,step:.05,need:["arb",1],fmt:s=>`${s.toFixed(2)}x`,hint:"Stiffer rear adds oversteer"},{k:"bias",name:"Brake balance",min:.45,max:.8,step:.01,need:["brakes",2],fmt:s=>`${Math.round(s*100)}% front`,hint:"Too far rearward and it swaps ends"}],Eg={i4:[.62,.62,.78],i4hi:[.55,.74,.86],i6:[.68,.6,.8],v6:[.62,.7,.84],v8:[.82,.55,.76],v8old:[.88,.5,.68],rotary:[.45,.72,.88],flat4:[.6,.58,.76],flat6:[.6,.66,.82],v12:[.64,.7,.88]},jt=(s,t)=>s[t]??0;function Rn(s){const t=re(s.model),e=s.parts,n=s.setup,i=s.cond,[r,a,o]=Eg[t.eng],l=a+[0,.035,.085][jt(e,"cams")],c=jt(e,"cams"),h=t.redline+c*250+(jt(e,"rods")?400:0)+(jt(e,"swap")?-200:0),u=t.eng==="i4hi"?850:750,d=b=>{const z=b/h,Z=r*(1-c*.05);return z<l?Z+(1-Z)*Math.sin(Math.max(0,z)/l*Math.PI/2)**1.15:1-(1-o)*((z-l)/(1-l))**1.8*(1-c*.15)};let f=0;const g=b=>{const z=b/t.redline;return z<a?r+(1-r)*Math.sin(z/a*Math.PI/2)**1.15:1-(1-o)*((z-a)/(1-a))**1.8};for(let b=1e3;b<=t.redline;b+=100)f=Math.max(f,g(b)*b);const v=t.hp*5252/f,m=(1+[0,.015,.035,.09][jt(e,"intake")])*(1+[0,.03,.055,.08][jt(e,"exhaust")])*(1+[0,.03,.06][jt(e,"header")])*(1+[0,.025,.05][c])*(1+[0,.035,.07][jt(e,"ecu")])*(jt(e,"swap")?1.45:1),p=.72+.28*i.engine,_=jt(e,"turbo"),y=jt(e,"super"),x=jt(e,"inter"),w=[0,.55,1,1.6,1.5][_],S=(_?Math.max(w,t.boost?t.boost+w*.45:w):t.boost)*n.boost,A=[1.28,1.75,4.2][jt(e,"fuel")],P=[.78,.88,.96][x],T=b=>1+b*P*.82,M=t.boost?1+t.boost*.78*.82:1,C=y&&!_?.5:0,I=(b,z)=>{const Z=d(b)*m*p*(T(z*S+C)/M),st=A*1;return v*Math.min(Z,st)},U=(b,z)=>b<400?0:I(b,z);let L=0,N=0,F=0,Y=0;for(let b=1200;b<=h;b+=50){const z=U(b,b>1200?rt(b):0),Z=z*b/5252;Z>L&&(L=Z,N=b),z>F&&(F=z,Y=b)}const V=h*[t.boost?.44:.4,.36,.46,.6,.47][_];function rt(b){return S>0?Math.min(1,Math.max(0,(b-h*[(t.boost,.3),.22,.32,.44,.33][_])/(h*.16))):0}const B=t.kg*(1-[0,.04,.09,.15][jt(e,"weight")])+(jt(e,"swap")?45:0)+[0,12,18,26,35][_]+(y?25:0)+(jt(e,"brace")===2?25:0)-[0,6,9,14][jt(e,"exhaust")]-[0,0,10][jt(e,"wheels")]+75,O=jt(e,"susp"),K=O>=2?n.ride:[0,-25][O]??0,ut=t.front+(jt(e,"swap")?.012:0),D=[t.tire,Math.max(t.tire,.96),1.06,1.2][jt(e,"tires")]+[0,.025,.05][jt(e,"wheels")],W=O>=2?n.camber:.5,ht=1-.018*(W-2)**2,at=.8+.2*i.tires,xt=.93+.07*i.susp+[0,.015,.03,.05][O],At=D*ht*at*xt,Ft=(O>=2?n.springF:1)+(jt(e,"arb")?n.arbF:1)*.8,Zt=(O>=2?n.springR:1)+(jt(e,"arb")?n.arbR:1)*.8,Mt=Math.max(-.1,Math.min(.1,(Ft-Zt)*.055)),$t=t.drive==="FWD"?1:t.drive==="RWD"?0:.42;F*(L/t.hp);const k=1.32+[0,.8,2.2][jt(e,"pistons")]+(jt(e,"rods")?.55:0)+(["suprema","gtx"].includes(t.id)?.7:0),Gt=Math.max(0,L/(t.hp*k)-1),Dt=.02,q=jt(e,"gearbox")===2?[3.1,2.15,1.62,1.28,1.05,.87]:t.gears,tt=jt(e,"gearbox")>0,dt=tt?q.map((b,z)=>b*Math.pow(n.spread,q.length-1-z)):q,nt=Math.max(-60,K),R=Math.max(0,(-nt-45)/15)*.05+(Ft+Zt>4.6?.025:0);return{kg:B,wb:t.wb,a:t.wb*(1-ut),b:t.wb*ut,h:.5+K/1e3*.8+(t.H-1.3)*.35,iz:B*(t.wb*t.wb*.27+.35),track:t.W-.22,L:t.L,W:t.W,torque:U,idle:u,redline:h,peakHp:L,peakHpRpm:N,peakTq:F,peakTqRpm:Y,boostMax:S+C,boostRpm:V,lag:[.45,.28,.6,1.25,.7][_]*(jt(e,"exhaust")>=2?.85:1),gears:dt,final:t.final*(tt?n.final:1),rw:.305+(t.W>1.8?.015:0),shift:[.42,.3,.2][jt(e,"clutch")]*(jt(e,"gearbox")===2?.45:1)*(1.35-.35*i.trans),inertia:jt(e,"flywheel")?.7:1,muF:At*(1-Mt*.8),muR:At*(1+Mt*.5)*(t.drive==="RWD"?1.035:1.02),wetF:[.8,.86,.8,.62][jt(e,"tires")],stiff:9.5+[0,1,2.2,3][O]+jt(e,"brace")*.8,rollF:.5+Mt,respond:1+.1*O+.08*jt(e,"brace")+(O>=2?-n.toe*.25:0),toeDrag:O>=2?Math.abs(n.toe)*60:0,brake:[.94,1.02,1.12,1.2][jt(e,"brakes")]*At*(1-Math.max(0,W-2)*.03),bias:jt(e,"brakes")>=2?n.bias:.62,bumpy:R,driveF:$t,lock:[.35,.7,.92][jt(e,"diff")],cdA:t.cd*t.W*t.H*.82*(1+K/1e3*.9)*(1.06-.06*i.body),clA:Dt*10,cool:1+[0,.28,.6][jt(e,"cooling")]+[0,.06,.14][x],heat:L/t.hp,stress:Gt,eff:.86*(.93+.07*i.trans),drive:t.drive,eng:t.eng,reliability:Math.max(5,Math.round(100*(.35+.4*i.engine+.15*i.trans+.1*i.susp)-Gt*90)),cond:i}}const Ag=(s,t)=>s.boostMax>0?Math.max(0,Math.min(1,(t-s.boostRpm*.68)/(s.boostRpm*.36))):0;function Rg(s){const t=[];for(let e=1500;e<=s.redline;e+=125){const n=s.torque(e,Ag(s,e));t.push({rpm:e,tq:n,hp:n*e/5252})}return t}const Cg=s=>({model:s,parts:{},setup:{...Ls},cond:{engine:1,trans:1,susp:1,body:1,tires:1}}),La=9.81;class Pc{constructor(t,e,n,i,r=Math.random){this.car=t,this.net=e,this.skill=n,this.aggro=i,this.rnd=r}st;s=0;d=0;lane=0;target=0;racing=!1;cruise=30;trail=[];next=null;think=0;err=0;blocked=1e9;bv=0;stuck=0;laneT=0;start(t,e,n,i){this.st=t,this.s=e,this.lane=n,this.target=this.d=this.net.laneD(t,n,e),this.car.place(this.net,t,e,this.d,i),this.next=null,this.trail=[t.id]}pick(t){const e=this.st.out.filter(r=>this.net.strips[r.to].kind!=="ramp"&&this.net.strips[r.to].kind!=="lot"&&r.s0>this.s+5),n=e.find(r=>t.includes(r.to)&&!this.trail.includes(r.to));if(n)return n;const i=e.filter(r=>r.s0>this.st.len-60);return i.length?i[Math.floor(this.rnd()*i.length)]:null}ahead(t,e){let n=this.st,i=this.s+t,r=e;const a=this.next;if(a&&i>a.s0){const o=this.net.strips[a.to];i=a.s1+(i-a.s0),n=o,r=o.kind==="main"?this.net.laneD(o,o.lanes-1):0,i>o.len&&o.out[0]&&(i=o.out[0].s1+(i-o.len),n=this.net.strips[o.out[0].to],r=this.net.laneD(n,n.lanes-1))}return{p:this.net.at(n,Math.min(i,n.len-.01),Math.max(-1e3,r)),st:n,s:i}}update(t,e,n,i=[],r=1){const a=this.car,o=this.net,l=Math.max(1,a.vx),c=o.query(a.x,a.z,a.y,4,3).find(L=>L.strip===this.st);if(c&&(this.s=c.s,this.d=c.d),this.next&&this.s>=this.next.s0-(this.st.kind==="main"?0:6)&&(this.st=o.strips[this.next.to],this.s=this.next.s1+Math.max(0,this.s-this.next.s0),this.trail.push(this.st.id),this.trail.length>14&&this.trail.shift(),this.next=null,this.lane=this.st.kind==="main"?this.st.lanes-1:0,this.target=this.st.kind==="main"?o.laneD(this.st,this.lane):0,this.think=.8),!this.next||this.think<=0&&i.length){const L=this.pick(i);L&&L.s0-this.s<900&&(this.next=L)}this.think-=t,this.laneT-=t;const h=[];for(const L of e.cars)L.st===this.st&&L.s>this.s-12&&L.s-this.s<230&&h.push([L.s,L.d,L.v,L.L,L.W]);for(const L of n)L.strip===this.st&&L.s>this.s-8&&L.s-this.s<120&&h.push([L.s,L.d,L.speed,L.L,L.W]);const u=L=>{let N=1e9,F=60;for(const[Y,V,rt,B,O]of h){if(Math.abs(V-L)>(O+a.spec.W)/2+.45)continue;const K=Y-this.s-(B+a.spec.L)/2;K<-B-4||K<N&&(N=K,F=rt)}return[N,F]};if(this.st.kind==="main"){if(this.think<=0){this.think=.1+(1-this.skill)*.35,this.err=(this.rnd()-.5)*(1-this.skill)*.8;const L=this.next?this.next.s0-this.s:1e9;let N=-1e9,F=this.lane;for(let Y=0;Y<this.st.lanes;Y++){const V=o.laneD(this.st,Y),[rt,B]=u(V),O=Math.max(.1,l-B),K=rt/O;o.laneD(this.st,this.lane);let ut=(this.racing?1:.6)*Math.min(6,B>l?6:K)+Math.min(rt,220)/70-Math.abs(Y-this.lane)*(this.racing?.55:1.6);for(let D=Math.min(Y,this.lane);D<=Math.max(Y,this.lane);D++){const[W]=u(o.laneD(this.st,D));D!==this.lane&&W<7&&(ut-=14)}L<420&&(ut-=Math.abs(Y-(this.st.lanes-1))*(420-L)/60*(this.next.s0>this.st.len-60?.2:1)),ut>N+(Y===this.lane?0:.35)&&(N=ut,F=Y)}F!==this.lane&&this.laneT<=0&&(this.lane=F,this.laneT=.35)}this.target=o.laneD(this.st,this.lane)+this.err}[this.blocked,this.bv]=u(this.d);const d=9+l*(.5+.12*this.skill),f=Math.min(1,d/Math.max(18,l*1.35)),g=this.d+(this.target-this.d)*f,v=this.ahead(d,g).p,m=v.x-a.x,p=v.z-a.z,_=Math.sin(a.h),y=-Math.cos(a.h),x=m*-y+p*_,w=m*_+p*y,S=Math.atan2(x,w),A=Math.atan2(2*a.spec.wb*Math.sin(S),Math.hypot(m,p))*(1+(l/32)**2*.35),P=1.1/a.spec.stiff,T=Math.min(.58,Math.atan(a.spec.wb*a.spec.muF*La/Math.max(20,l*l))+P*1.15);let M=this.racing?200:this.cruise;const C=Math.min(a.spec.muF,a.spec.muR)*r*La*(.62+.3*this.skill),I=a.spec.brake*r*La*(.55+.25*this.skill);for(let L=0;L<Math.max(60,l*l/I*.62+30);L+=14){const N=this.ahead(L,this.target).p,F=this.ahead(L+16,this.target).p,Y=Math.abs(N.tx*F.tz-N.tz*F.tx)/16;Y>5e-4&&(M=Math.min(M,Math.sqrt(C/Y+2*I*L)))}if(this.blocked<180){const L=4+l*.1;M=Math.min(M,Math.sqrt(Math.max(0,this.bv*this.bv+2*I*.8*Math.max(0,this.blocked-L)))),this.blocked<L&&(M=Math.min(M,this.bv*.92))}a.temp>124&&this.racing&&(M=Math.min(M,l*.99));const U=M-l;return l<2&&this.racing?this.stuck+=t:this.stuck=0,{throttle:U>1?1:U>-.5?Math.max(0,.45+U*.5):0,brake:U<-1?Math.min(1,-U*.22):0,steer:Math.max(-1,Math.min(1,A/T)),handbrake:!1}}}const Ph=4828;class Ur{constructor(t,e,n,i){this.mode=t,this.me=e,this.them=n,this.net=i,e.sp=n.sp=100,e.progress=n.progress=0,e.trail=e.strip?[e.strip.id]:[],n.trail=n.strip?[n.strip.id]:[]}time=0;count=3;gap=0;done=null;why="";off=0;last=0;static note(t){t.strip&&t.trail[t.trail.length-1]!==t.strip.id&&(t.trail.push(t.strip.id),t.trail.length>24&&t.trail.shift())}lead(){const t=this.me,e=this.them,n=Math.hypot(t.x-e.x,t.z-e.z);if(!t.strip||!e.strip)return this.gap;if(t.strip===e.strip)return t.s-e.s;const i=this.net.query(t.x,t.z,NaN,0,0).find(l=>l.strip===e.strip);if(i)return i.s-e.s;const r=this.net.query(e.x,e.z,NaN,0,0).find(l=>l.strip===t.strip);if(r)return t.s-r.s;const a=e.trail.lastIndexOf(t.strip.id),o=t.trail.lastIndexOf(e.strip.id);return o>=0&&o<t.trail.length-1&&(a<0||this.gap>=0)?Math.max(n,1):a>=0&&a<e.trail.length-1?-Math.max(n,1):this.gap>=0?n:-n}update(t,e,n,i){if(Ur.note(this.me),Ur.note(this.them),this.count>0){this.count-=t,this.gap=this.lead();return}if(this.done)return;this.time+=t,this.gap=this.lead(),this.me.progress+=e,this.them.progress+=n;const r=Math.abs(this.gap),a=this.me.strip?.kind;if(this.off=a==="ramp"||a==="street"||a==="lot"?this.off+t:Math.max(0,this.off-t*2),this.off>6){this.done="them",this.why="You left the freeway.";return}if(r>900){this.done=this.gap>0?"me":"them",this.why=this.gap>0?"You dropped them.":"They are gone.";return}if(this.mode==="spirit"){const o=Math.min(15,Math.max(0,r-14)*.06)*t;this.gap>0?this.them.sp-=o:this.me.sp-=o,this.me.sp=Math.max(0,this.me.sp-i.me),this.them.sp=Math.max(0,this.them.sp-i.them),this.me.sp<=0?(this.done="them",this.why="Your spirit broke."):this.them.sp<=0?(this.done="me",this.why="Their spirit broke."):this.time>420&&(this.done=this.me.sp>=this.them.sp?"me":"them",this.why="Judged on spirit.")}else(this.gap>=0?this.me:this.them).progress>=Ph&&(this.done=this.gap>=0?"me":"them",this.why="Three miles, done.");this.last=this.gap,this.last}}class Pg{constructor(t){this.net=t,this.out=t.strips.map(()=>[]);for(const e of t.strips)for(const n of e.out)this.out[e.id].push(n),!e.oneway&&!t.strips[n.to].oneway&&this.out[n.to].push({from:n.to,s0:n.s1,to:n.from,s1:n.s0})}out;route(t,e,n,i=!1){const r=d=>`${d.from}:${Math.round(d.s0)}:${d.to}`,a=new Map,o=new Map,l=[],c=(d,f)=>{l.push([d,f]);let g=l.length-1;for(;g;){const v=g-1>>1;if(l[v][0]<=l[g][0])break;[l[v],l[g]]=[l[g],l[v]],g=v}},h=()=>{const d=l[0],f=l.pop();if(l.length){l[0]=f;let g=0;for(;;){let v=g;const m=2*g+1,p=m+1;if(m<l.length&&l[m][0]<l[v][0]&&(v=m),p<l.length&&l[p][0]<l[v][0]&&(v=p),v===g)break;[l[v],l[g]]=[l[g],l[v]],g=v}}return d};if(t===n)return[{strip:t,a:e,b:this.net.strips[n].len/2}];const u=(d,f,g,v)=>{const m=this.net.strips[d],p=Math.max(8,m.speed);for(const _ of this.out[d]){const y=_.s0-f;if(m.oneway&&y<-.5)continue;const x=g+Math.abs(y)/p+(this.net.strips[_.to].kind==="uturn"?40:this.net.strips[_.to].kind==="ramp"?6:0)+0,w=r(_);x<(a.get(w)??1e18)&&(a.set(w,x),o.set(w,v),c(x,_))}};for(u(t,e,0,null);l.length;){const[d,f]=h();if(!(d>(a.get(r(f))??1e18))){if(f.to===n){const g=[];let v=f;for(;v;)g.push(v),v=o.get(r(v))??null;g.reverse();const m=[];let p=e;for(const _ of g)m.push({strip:_.from,a:p,b:_.s0}),p=_.s1;return m.push({strip:n,a:p,b:this.net.strips[n].len/2}),m}u(f.to,f.s1,d,f)}}return null}static length(t){return t.reduce((e,n)=>e+Math.abs(n.b-n.a),0)}next(t){let e=0;for(let n=0;n<t.length;n++){e+=Math.abs(t[n].b-t[n].a);const i=t[n+1]&&this.net.strips[t[n+1].strip];if(!i)return{dist:e,text:"Arrive",kind:"arrive"};if(!(i.kind==="street"||i.kind==="lot"||i.kind==="main"&&this.net.strips[t[n].strip].kind!=="main"))return{dist:e,text:i.kind==="ramp"?i.name:i.kind==="conn"?`${i.name}`:i.kind==="uturn"?"Turn around":i.name,kind:i.kind}}return{dist:e,text:"Arrive",kind:"arrive"}}}class zi{constructor(t){this.s=t,this.s=t>>>0||1}next(){this.s=this.s+1831565813>>>0;let t=this.s;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}pick(t){return t[Math.floor(this.next()*t.length)]}}const Oi=s=>{let t=2166136261;for(const e of s)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0},Lg=[{id:"budget",name:"Crown Valley Cash Cars",kind:"Budget lot",pitch:"No credit, no problem, no refunds.",classes:["budget"],size:9,cond:[.35,.9],markup:1,max:9e3,rep:0},{id:"import",name:"Euclid Import Exchange",kind:"Japanese import specialist",pitch:"Containers land Thursday.",classes:["import"],size:8,cond:[.55,.97],markup:1.06,max:6e4,rep:0},{id:"muscle",name:"Katella Muscle Barn",kind:"American muscle dealer",pitch:"If it does not shake, we fix it.",classes:["muscle"],size:7,cond:[.45,.95],markup:1.04,max:45e3,rep:0},{id:"euro",name:"Bison Euro Werks",kind:"European performance dealer",pitch:"Full service history, mostly.",classes:["euro"],size:6,cond:[.6,.98],markup:1.12,max:8e4,rep:0},{id:"salvage",name:"Harbor Salvage Auction",kind:"Salvage auction",pitch:"Sold as is, where is, if it is.",classes:["budget","import","muscle","euro"],size:8,cond:[.08,.5],markup:.62,max:6e4,rep:0},{id:"exotic",name:"Sunset Exotics",kind:"Exotic dealership",pitch:"By appointment. You are the appointment.",classes:["exotic"],size:5,cond:[.75,.99],markup:1.1,max:2e5,rep:6}],So=s=>Lg.find(t=>t.id===s),Dg=s=>`${s.int(1,8)}${String.fromCharCode(...[0,0,0].map(()=>65+s.int(0,25)))}${s.int(100,999)}`,As=(s,t)=>({paint:s,finish:"metallic",wheel:t.int(0,2),rim:"#aab0b6",wing:0,kit:0,hood:0,tint:.4,glow:"",stripe:"",plate:Dg(t)}),wo=s=>Object.entries(s).reduce((t,[e,n])=>t+(n?Ko(e).levels.slice(0,n).reduce((i,r)=>Math.max(i,r.price),0):0),0),Lh=s=>s.engine*.38+s.trans*.18+s.susp*.16+s.body*.22+s.tires*.06;function Ms(s){const t=re(s.model),e=Lh(s.cond),n=Math.max(.55,1.18-s.miles/33e4);return Math.round((t.price*n*(.28+.86*e)*(1-Math.min(.3,s.accidents*.08))+wo(s.parts)*.42)/10)*10}const Ig=['One owner said it was "mostly highway miles".',"Traded in by a college student moving to Oregon.","Smells faintly of surf wax.","Comes with a shoebox of receipts.","The radio only gets one station.","Repossessed twice, same address.","Parked behind a taco shop since spring.","Someone loved this once. You can tell.","The previous owner cried a little.","Has a parking permit from three campuses."];function Ug(s,t,e=0){const n=So(s),i=new zi(Oi(`${s}:${t}:${e}`)),r=[],a=Oc.filter(l=>l.cls.some(c=>n.classes.includes(c))&&l.price<=n.max),o={};for(let l=0;r.length<n.size&&l<200;l++){let c=i.pick(a);if(i.next()>c.rare||(o[c.id]??0)>=2)continue;o[c.id]=(o[c.id]??0)+1;const h=i.next(),u=h<.06?"barn":h<.17?"gem":h<.29?"lemon":h<.4?"modded":"normal",d=()=>Math.max(.05,Math.min(1,i.range(...n.cond))),f={engine:d(),trans:d(),susp:d(),body:d(),tires:i.range(.2,.95)};let g=Math.round(i.range(58e3,212e3)),v={},m="",p="What you see is what you get.",_=i.next()<.35?i.int(1,2):0,y=i.range(.9,1.14);if(u==="barn"&&(g=i.int(9e3,48e3),f.engine=i.range(.5,.8),f.body=i.range(.2,.45),_=0,m="Barn find",y=i.range(.62,.85),p="Under the dust, the shell is dead straight."),u==="gem"&&(f.engine=i.range(.86,.98),f.trans=i.range(.8,.97),y=i.range(.68,.84),p="The engine is far healthier than the seller thinks."),u==="lemon"&&(f.engine=i.range(.12,.36),y=i.range(1.05,1.3),p="Coolant in the oil. The head gasket is going."),u==="modded"){for(const C of _s)!["swap","super","turbo"].includes(C.id)&&i.next()<.3&&(v[C.id]=i.int(1,Math.min(2,C.levels.length)));i.next()<.25&&(v.turbo=1,v.fuel=1),m="Modified trade-in",p="Real parts, fitted by somebody who read the instructions."}n.id==="salvage"&&(_=i.int(1,3),m="Salvage title");const x=i.pick(Bc)[1],w={uid:`${s}-${t}-${e}-${l}`,model:c.id,year:i.int(...c.years),miles:g,color:x,look:As(x,i),cond:f,parts:v,setup:{...Ls},accidents:_,owners:i.int(1,6),story:i.pick(Ig),wins:0,paid:0},S=Ms(w);let A=u==="lemon"?Ms({...w,cond:{...f,engine:.75}}):u==="gem"?Ms({...w,cond:{...f,engine:.6,trans:.6}}):S;const P=Math.max(450,Math.round(A*y*n.markup*1.08/50)*50);if(P>n.max)continue;const T=C=>Math.min(1,Math.max(.1,Math.round((C+i.range(-.08,.16))*10)/10)),M={engine:u==="lemon"?.8:u==="gem"?.6:T(f.engine),trans:T(f.trans),susp:T(f.susp),body:Math.round(f.body*10)/10,tires:Math.round(f.tires*10)/10};!m&&P>S*1.35&&(m=""),r.push({car:w,price:P,floor:Math.round(P*i.range(.76,.93)/10)*10,claim:M,tag:m,patience:3,hidden:p})}if(s==="budget"&&(r.sort((l,c)=>l.price-c.price),r[0].price>2600&&(r[0].floor=Math.round(r[0].floor*2400/r[0].price),r[0].price=2400),r.filter(l=>l.price<=7500).length<5))for(const l of r)l.price>7500&&(l.floor=Math.round(l.floor*7200/l.price),l.price=7200);return r.sort((l,c)=>l.price-c.price)}function kg(s,t){if(s.patience<=0)return{ok:!1,price:s.price,line:"The price is the price now.",over:!0};if(t>=s.price)return{ok:!0,price:s.price,line:"Pleasure doing business."};if(t>=s.floor)return s.price=t,s.patience=0,{ok:!0,price:t,line:"You are killing me. Fine, that works."};if(t<s.floor*.72)return s.patience=0,{ok:!1,price:s.price,line:"Now you are wasting my time. Full price or walk.",over:!0};s.patience--;const e=Math.max(s.floor,Math.round((s.price*.55+Math.max(t,s.floor)*.45)/10)*10);return s.price=Math.min(s.price,e),{ok:!1,price:s.price,line:s.patience?`Cannot do that. I could do $${s.price.toLocaleString()}.`:`Last number: $${s.price.toLocaleString()}.`,over:!s.patience}}const bs=s=>s.loaner?0:Math.max(150,Math.round(Ms(s)*.74/10)*10),Bi=[[0,"Nobody"],[40,"Weekend Wrench"],[120,"Local Runner"],[260,"Freeway Rookie"],[500,"Street Contender"],[900,"Crew Hunter"],[1500,"Orange County Legend"],[2400,"Los Angeles Legend"],[3600,"Midnight Royalty"],[5e3,"Freeway King"]],Ki=s=>{if(s.crowned)return 9;let t=0;return Bi.forEach((e,n)=>{s.rep>=e[0]&&n<9&&(t=n)}),t},ys=[{slots:2,price:0,name:"Single-car garage"},{slots:4,price:6500,name:"Two-bay shop"},{slots:8,price:28e3,name:"Warehouse workshop"},{slots:16,price:9e4,name:"Private collection"}],To=()=>({v:1,cash:7500,rep:0,cars:[],active:null,garage:0,minute:19*60+5,day:1,weather:"clear",ngp:0,beaten:{},met:[],rumors:["kelp","latefee"],bosses:[],region:{},stats:{wins:0,losses:0,streak:0,best:0,pinksWon:0,pinksLost:0,topMph:0,miles:0,earned:0,spent:0},found:["home","budget"],market:{},pos:null,tow:0,intro:0,fuel:{}}),qe=s=>s.cars.find(t=>t.uid===s.active)??null,Ss=s=>ys[s.garage].slots,Li=s=>({model:s.model,parts:s.parts,setup:s.setup,cond:s.cond}),we=s=>({ok:!1,msg:s}),ns=s=>({ok:!0,msg:s}),Hr=(s,t)=>{s.cash-=t,s.stats.spent+=t},Dh=s=>Math.floor((s.day-1)/2);function Ng(s,t,e){if(s.cash<t.price)return we(`You are $${(t.price-s.cash).toLocaleString()} short.`);if(s.cars.length>=Ss(s))return we("Your garage is full. Sell a car or upgrade the garage.");Hr(s,t.price);const n=structuredClone(t.car);return n.paid=t.price,s.cars=s.cars.filter(r=>!r.loaner),s.cars.push(n),s.active=n.uid,(s.market[e]??={period:Dh(s),sold:[],inspected:[]}).sold.push(t.car.uid),ns(`The ${re(n.model).name} is yours.`)}function Fg(s,t){const e=s.cars.find(i=>i.uid===t);if(!e)return we("That car is gone.");if(e.loaner)return we("That one is a loaner. It goes back when you buy a car.");if(s.cars.length===1&&s.cash+bs(e)<1500)return we("You need wheels. Keep at least one car.");const n=bs(e);return s.cars=s.cars.filter(i=>i!==e),s.cash+=n,s.active===t&&(s.active=s.cars[0]?.uid??null),ns(`Sold for $${n.toLocaleString()}.`)}function zg(s,t,e,n){const i=s.cars.find(c=>c.uid===t),r=Ko(e);if(!i||!r?.levels[n-1])return we("Not available.");if(i.loaner)return we("You cannot modify the loaner.");const a=i.parts[e]??0;if(a>=n&&e!=="turbo"||a===n)return we("Already fitted.");if(e==="super"&&i.parts.turbo)return we("Remove the turbo first.");if(e==="turbo"&&i.parts.super)return we("Remove the supercharger first.");const o=r.levels[n-1].price;if(s.cash<o)return we(`You are $${(o-s.cash).toLocaleString()} short.`);const l=a?Math.round(r.levels[a-1].price*.35):0;return Hr(s,o),s.cash+=l,i.parts[e]=n,e==="tires"&&(i.cond.tires=1),ns(l?`Fitted. $${l} back for the old part.`:"Fitted.")}function Og(s,t,e){const n=s.cars.find(a=>a.uid===t),i=n?.parts[e];if(!n||!i)return we("Nothing to remove.");const r=Math.round(Ko(e).levels[i-1].price*.35);return delete n.parts[e],s.cash+=r,ns(`Sold for $${r}.`)}const Ih=(s,t)=>Math.round((1-s.cond[t])*(t==="tires"?340+(s.parts.tires??0)*260:Math.max(500,re(s.model).price*{engine:.3,trans:.18,susp:.12,body:.17,tires:0}[t]))/5)*5;function Bg(s,t,e){const n=s.cars.find(r=>r.uid===t);if(!n)return we("That car is gone.");const i=Ih(n,e);return i<=0?we("Nothing to fix."):s.cash<i?we(`You are $${(i-s.cash).toLocaleString()} short.`):(Hr(s,i),n.cond[e]=1,ns("Good as new."))}function Hg(s){const t=ys[s.garage+1];return t?s.cash<t.price?we(`You are $${(t.price-s.cash).toLocaleString()} short.`):(Hr(s,t.price),s.garage++,ns(`${t.name}: room for ${t.slots} cars.`)):we("This is as big as it gets.")}const Sr=(s,t)=>An.filter(e=>e.crew===t&&!e.boss&&(s.beaten[e.id]?.w??0)>0).length,Zo=(s,t)=>s.bosses.length>=(Rs.find(e=>e.id===t)?.after??0),Gg=s=>(re(s.model).rare??1)<1,Uh=s=>Object.values(s.parts).filter(Boolean).length,Vg=(s,[t,e])=>t<=e?s>=t&&s<e:s>=t||s<e;function kh(s,t,e,n=!1){const i=s.minute/60,r=qe(s);if(!Vg(i,t.hours)||t.rain&&s.weather!=="rain"||t.need==="rare"&&!(r&&Gg(r))||t.need==="built"&&!(r&&Uh(r)>=10)||t.ghost&&Ki(s)<2)return!1;if(t.crew){const a=Rs.find(o=>o.id===t.crew);if(!Zo(s,t.crew)||t.boss&&Sr(s,t.crew)<a.need||t.boss&&s.bosses.includes(t.id)||!n&&a.regions.length&&!a.regions.includes(e))return!1}return n||!t.regions||t.regions.includes(e)}function Jo(s,t=0){const e={...Ao[Math.min(7,s.stage+t)],...s.extra};return re(s.model).boost&&e.turbo&&e.turbo<2&&delete e.turbo,{model:s.model,parts:e,setup:{...Ls,camber:2,boost:1},cond:{engine:.97,trans:.97,susp:.97,body:.95,tires:.95}}}const gs=(s,t)=>{const e=s.beaten[t.id]?.w??0;return Math.max(60,Math.round(t.cash*(e===0?1:e===1?.6:.35)/10)*10)};function Lc(s,t,e,n,i=Math.random()){if(!n)return{kind:"decline",line:"In what car?"};if(e.type==="cash"&&s.cash<e.amount)return{kind:"decline",line:"Show me the money first."};if(e.type==="pink"){if(n.loaner)return{kind:"decline",line:"That is a loaner. You cannot bet what you do not own."};if(s.cars.length>=Ss(s))return{kind:"decline",line:"You have nowhere to park mine. Clear a spot first."};if(t.pink==="no"||s.beaten[t.id]?.pinked)return{kind:"counter",line:"I am not betting my car. Cash.",stake:{...e,type:"cash",amount:gs(s,t)}};const a=re(t.model).price+wo(Ao[t.stage])*.4;return re(n.model).price*(.3+.7*Lh(n.cond))+wo(n.parts)*.4<a*.42&&t.pink!=="always"?{kind:"counter",line:`For that? No. Put up $${(gs(s,t)*2).toLocaleString()} instead.`,stake:{...e,type:"cash",amount:gs(s,t)*2}}:{kind:"accept",line:"Pinks it is. Sign the back.",stake:e}}const r=gs(s,t);return t.pink==="always"&&e.type==="cash"?{kind:"accept",line:"Money, then. This time.",stake:e}:e.amount>r*2.01?{kind:"counter",line:`Too rich. $${(r*2).toLocaleString()} tops.`,stake:{...e,amount:r*2}}:e.amount<r*.5&&i<.5?{kind:"counter",line:`Not worth the gas. $${r.toLocaleString()}.`,stake:{...e,amount:r}}:i>.9&&e.mode==="sprint"?{kind:"counter",line:"No finish line. We go until somebody breaks.",stake:{...e,mode:"spirit"}}:{kind:"accept",line:t.hello,stake:e}}const Wg=()=>{const s=new zi(77);return{uid:`loaner-${Date.now()}`,model:"camellia",year:1993,miles:214e3,color:"#b7a98c",look:As("#b7a98c",s),cond:{engine:.7,trans:.7,susp:.6,body:.5,tires:.7},parts:{},setup:{...Ls},accidents:2,owners:7,story:"Crown Valley Cash Cars keeps this one for people having a bad week.",wins:0,paid:0,loaner:!0}};function $g(s,t,e,n,i){const r=Ki(s),a=s.beaten[t.id]??={w:0,l:0},o=a.w===0,l={won:n,cash:0,rep:0,line:n?t.lose:t.win,unlocked:[]},c=s.stats,h=qe(s);if(s.met.includes(t.id)||s.met.push(t.id),n){if(a.w++,c.wins++,c.streak++,c.best=Math.max(c.best,c.streak),h&&h.wins++,l.rep=Math.round((t.boss?140:t.ghost?110:18)*(.6+t.skill)*(o?1:.3)*(1+Math.min(.5,c.streak*.05))),s.region[i]=(s.region[i]??0)+l.rep,e.type==="cash")l.cash=e.amount;else{const f=Jo(t,s.ngp),g=new zi(Oi(t.id)),v=As(t.color,g);v.wing=t.wing??0,v.plate=t.name.replace(/[^A-Za-z0-9]/g,"").toUpperCase().slice(0,7),l.gained={uid:`pink-${t.id}-${c.wins}`,model:t.model,year:re(t.model).years[1],miles:g.int(4e4,12e4),color:t.color,look:v,cond:{...f.cond},parts:{...f.parts},setup:{...f.setup},accidents:0,owners:2,story:`Won from ${t.name}.`,wins:0,paid:0,from:t.id},s.cars.push(l.gained),a.pinked=!0,c.pinksWon++}if(t.boss&&!s.bosses.includes(t.id)){s.bosses.push(t.id),l.boss=!0,e.type==="pink"&&(l.cash+=Math.round(t.cash*.4)),t.id==="crown"&&(s.crowned=!0,l.crowned=!0);for(const f of Rs)f.after===s.bosses.length&&l.unlocked.push(f.name)}s.cash+=l.cash,c.earned+=l.cash;const d=An.filter(f=>!s.rumors.includes(f.id)&&(f.crew===t.crew||f.ghost||!f.crew));d.length&&s.rumors.push(d[Math.floor(Oi(t.id+c.wins)%d.length)].id)}else if(a.l++,c.losses++,c.streak=0,l.rep=-Math.min(s.rep,Math.round(4+t.skill*4)),e.type==="cash"){const d=Math.min(s.cash,e.amount);l.cash=-d,s.cash-=d}else h&&(l.lost=h,s.cars=s.cars.filter(d=>d!==h),c.pinksLost++,s.active=s.cars[0]?.uid??null,s.cars.length||(l.loaner=Wg(),s.cars.push(l.loaner),s.active=l.loaner.uid));s.rep=Math.max(0,s.rep+l.rep);const u=Ki(s);return u>r&&(l.title=Bi[u][1]),l}function Xg(s,t){const e=To();return e.ngp=s.ngp+1,e.garage=Math.max(1,s.garage),e.cars=s.cars.filter(n=>t.includes(n.uid)).slice(0,3),e.active=e.cars[0]?.uid??null,e.stats={...e.stats,topMph:s.stats.topMph,miles:s.stats.miles},e}const qg=(s,t)=>s.met.includes(t)||s.rumors.includes(t),Gr="freeway-kings",Eo="saves",Qo="career",Yg=()=>new Promise((s,t)=>{const e=indexedDB.open(Gr,1);e.onupgradeneeded=()=>e.result.createObjectStore(Eo),e.onsuccess=()=>s(e.result),e.onerror=()=>t(e.error)});async function tl(s,t){const e=await Yg();return new Promise((n,i)=>{const r=e.transaction(Eo,s),a=t(r.objectStore(Eo));r.oncomplete=()=>{e.close(),n(a.result)},r.onerror=()=>i(r.error)})}const jg=s=>JSON.stringify(s);function Dc(s){try{const t=JSON.parse(s??"");return t&&t.v===1&&Array.isArray(t.cars)&&typeof t.cash=="number"?t:null}catch{return null}}async function Kg(s){const t=jg(s);try{return await tl("readwrite",e=>e.put(t,Qo)),!0}catch{try{return localStorage.setItem(Gr,t),!0}catch{return!1}}}async function Ic(){let s=null;try{s=Dc(await tl("readonly",t=>t.get(Qo)))}catch{}if(s)return s;try{return Dc(localStorage.getItem(Gr))}catch{return null}}async function Zg(){try{await tl("readwrite",s=>s.delete(Qo))}catch{}try{localStorage.removeItem(Gr)}catch{}}const Uc={KeyF:"flash",KeyC:"camera",KeyM:"map",Escape:"pause",KeyP:"pause",KeyE:"use",Enter:"use",ShiftLeft:"up",KeyX:"up",ControlLeft:"down",KeyZ:"down",KeyR:"radio",KeyH:"hud"},kc={3:"flash",8:"map",9:"pause",0:"use",5:"up",4:"down",12:"camera",15:"radio",13:"hud"};class Jg{constructor(t){this.el=t,addEventListener("keydown",e=>{e.target.tagName!=="INPUT"&&(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)&&document.body.dataset.mode==="drive"&&e.preventDefault(),this.device="keys",!e.repeat&&Uc[e.code]&&this.q.push(Uc[e.code]),this.keys.add(e.code))}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>{this.keys.clear(),this.touch={steer:0,gas:0,brake:0,hand:!1}}),addEventListener("gamepadconnected",e=>{this.padName=e.gamepad.id,this.device="pad"}),this.el}keys=new Set;q=[];steer=0;padPrev=[];device=matchMedia("(pointer:coarse)").matches?"touch":"keys";touch={steer:0,gas:0,brake:0,hand:!1};autoGas=!1;back=!1;padName="";push(t){this.q.push(t)}drain(){return this.q.splice(0)}bindTouch(t){const e=v=>t.querySelector(v),n=t.querySelector(".touch"),i=e(".t-knob"),r=[["steer",e(".t-steer")],["gas",e(".t-gas")],["brake",e(".t-brake")],["hand",e(".t-hand")],...[...n.querySelectorAll("[data-act]")].map(v=>["act",v])],a=new Map,o=()=>t.classList.contains("show-touch"),l=(v,m,p,_)=>{const y=v.getBoundingClientRect();return m>y.left-_&&m<y.right+_&&p>y.top-_&&p<y.bottom+_},c=(v,m)=>r.find(p=>l(p[1],v,m,0))??r.find(p=>l(p[1],v,m,12)),h=(v,m,p)=>{const _=o()?c(m,p):void 0;if(!_)return!1;this.device="touch",_[0]==="act"&&this.q.push(_[1].dataset.act);let y=m;if(_[0]==="steer"){const x=_[1].getBoundingClientRect(),w=x.left+x.width/2;Math.abs(m-w)>x.width*.24&&(y=w)}return a.set(v,{role:_[0],x0:y}),!0},u=v=>{for(const x of[...a.keys()])v.some(w=>w.id===x)||a.delete(x);if(o())for(const x of v)!a.has(x.id)&&c(x.x,x.y)?.[0]!=="act"&&h(x.id,x.x,x.y);let m=0,p=0,_=0,y=!1;for(const x of v){const w=a.get(x.id);if(w){if(w.role==="steer"){const S=Math.max(-1,Math.min(1,(x.x-w.x0)/Math.min(74,innerWidth*.15)));m=Math.sign(S)*Math.abs(S)**1.35}(w.role==="gas"||w.role==="brake")&&(l(r[1][1],x.x,x.y,0)?w.role="gas":l(r[2][1],x.x,x.y,0)&&(w.role="brake"),w.role==="gas"?p=1:_=1),w.role==="hand"&&(y=!0)}}this.touch={steer:m,gas:p,brake:_,hand:y},i.style.transform=`translateX(${Math.sign(m)*Math.abs(m)**(1/1.35)*52}px)`,r[1][1].classList.toggle("on",!!p),r[2][1].classList.toggle("on",!!_),r[3][1].classList.toggle("on",y)},d=v=>[...v.touches].map(m=>({id:m.identifier,x:m.clientX,y:m.clientY})),f={passive:!1,capture:!0};addEventListener("touchstart",v=>{let m=!1;for(const p of[...v.changedTouches])h(p.identifier,p.clientX,p.clientY)&&(m=!0);u(d(v)),m&&v.cancelable&&v.preventDefault()},f),addEventListener("touchmove",v=>{u(d(v)),(a.size||o())&&v.cancelable&&v.preventDefault()},f);for(const v of["touchend","touchcancel"])addEventListener(v,m=>u(d(m)),f);addEventListener("gesturestart",v=>v.preventDefault(),{passive:!1});const g=-99;addEventListener("pointerdown",v=>{v.pointerType==="mouse"&&h(g,v.clientX,v.clientY)&&u([{id:g,x:v.clientX,y:v.clientY}])}),addEventListener("pointermove",v=>{v.pointerType==="mouse"&&a.has(g)&&u([{id:g,x:v.clientX,y:v.clientY}])}),addEventListener("pointerup",v=>{v.pointerType==="mouse"&&a.has(g)&&u([])})}pads(){try{return[...navigator.getGamepads?.()??[]].filter(Boolean)}catch{return[]}}read(t,e){const n=(...l)=>l.some(c=>this.keys.has(c)),i={throttle:0,brake:0,steer:0,handbrake:!1};let r=(n("ArrowRight","KeyD")?1:0)-(n("ArrowLeft","KeyA")?1:0);i.throttle=n("ArrowUp","KeyW")?1:0,i.brake=n("ArrowDown","KeyS")?1:0,i.handbrake=n("Space"),this.back=n("KeyB");const a=r===0?5.5:2.1+2.4/(1+e/18);this.steer+=Math.max(-a*t,Math.min(a*t,r-this.steer)),i.steer=this.steer;const o=this.pads()[0];if(o){const l=o.axes[0]??0,c=Math.abs(l)<.09?0:(Math.abs(l)-.09)/.91*Math.sign(l),h=o.buttons[7]?.value??0,u=o.buttons[6]?.value??0;(Math.abs(c)>.02||h>.05||u>.05)&&(this.device="pad"),this.device==="pad"&&(i.steer=Math.sign(c)*Math.abs(c)**1.6,i.throttle=Math.max(i.throttle,h),i.brake=Math.max(i.brake,u),i.handbrake||=!!o.buttons[1]?.pressed,this.back||=!!o.buttons[11]?.pressed),o.buttons.forEach((d,f)=>{d.pressed&&!this.padPrev[f]&&kc[f]&&(this.device="pad",this.q.push(kc[f])),this.padPrev[f]=d.pressed})}return this.device==="touch"&&(i.steer=this.touch.steer,i.brake=this.touch.brake,i.throttle=this.touch.brake?0:this.autoGas?1:this.touch.gas,i.handbrake=this.touch.hand),i}rumble(t,e=120){const n=this.pads()[0];try{n?.vibrationActuator?.playEffect?.("dual-rumble",{duration:e,strongMagnitude:Math.min(1,t),weakMagnitude:Math.min(1,t*.6)}),this.device==="touch"&&t>.5&&navigator.vibrate?.(Math.min(60,e))}catch{}}}const Qg={i4:[[0,.1,.35,.08,1,.08,.4,.06,.7,.05,.22,0,.4,0,.12,0,.22],.5],i4hi:[[0,.05,.2,.05,1,.05,.25,.04,.9,.04,.2,0,.65,0,.15,0,.45,0,0,0,.25],.35],i6:[[0,.04,.06,.35,.06,.05,1,.04,.05,.3,.04,.03,.65,0,0,.15,0,0,.4,0,0,0,0,0,.2],.25],v6:[[0,.08,.18,.5,.12,.1,1,.08,.1,.35,.06,0,.55,0,0,.15,0,0,.3],.35],v8:[[0,.22,.3,.42,.7,.34,.3,.2,1,.16,.2,.14,.4,0,0,0,.5],.6],v8old:[[0,.34,.42,.55,.9,.45,.4,.25,1,.2,.22,.18,.4,0,0,0,.35],.85],rotary:[[0,.05,.1,.9,.1,.08,1,.1,.1,.85,.1,.1,.7,0,0,.5,0,0,.4,0,0,.3],.7],flat4:[[0,.5,.7,.45,1,.4,.35,.2,.55,.15,.2,0,.3],.65],flat6:[[0,.12,.15,.75,.12,.1,1,.1,.1,.5,0,0,.55,0,0,.25,0,0,.3],.45],v12:[[0,0,.03,.1,.04,.04,.4,.03,.05,.12,.04,.03,1,0,0,0,0,0,.35,0,0,0,0,0,.6],.15]};class Nc{constructor(t,e,n,i){this.c=t;const[r,a]=Qg[e],o=new Float32Array(r.length),l=new Float32Array(r.length);r.forEach((g,v)=>{o[v]=g*Math.sin(v*1.7),l[v]=g*Math.cos(v*1.7)});const c=t.createPeriodicWave(l,o);this.g=t.createGain(),this.g.gain.value=0,this.f=t.createBiquadFilter(),this.f.type="lowpass",this.f.Q.value=.8,this.pan=t.createStereoPanner(),this.sh=t.createWaveShaper();const h=new Float32Array(257);for(let g=0;g<257;g++){const v=g/128-1;h[g]=Math.tanh(v*(1.6+a*3))}this.sh.curve=h;const u=t.createGain();u.gain.value=.5;for(const g of[0,7]){const v=t.createOscillator();v.setPeriodicWave(c),v.detune.value=g,v.connect(u),v.start(),this.o.push(v)}const d=t.createBufferSource();d.buffer=i,d.loop=!0,this.n=t.createGain(),this.n.gain.value=a*.1;const f=t.createBiquadFilter();f.type="bandpass",f.frequency.value=420,f.Q.value=.6,d.connect(f).connect(this.n).connect(u),d.start(),this.o.push(d),u.connect(this.sh).connect(this.f).connect(this.g).connect(this.pan).connect(n)}o=[];g;f;n;pan;sh;set(t,e,n,i=0){const r=this.c.currentTime,a=Math.max(5,t/120);this.o[0].frequency.setTargetAtTime(a,r,.02),this.o[1].frequency.setTargetAtTime(a,r,.025),this.f.frequency.setTargetAtTime(260+t*(.16+e*.5),r,.05),this.g.gain.setTargetAtTime(n*(.34+e*.66)*(.6+t/14e3),r,.04),this.pan.pan.setTargetAtTime(i,r,.05)}stop(){this.g.gain.setTargetAtTime(0,this.c.currentTime,.08),setTimeout(()=>{this.o.forEach(t=>{try{t.stop()}catch{}}),this.pan.disconnect()},400)}}const wr=[{name:"Radio off",genre:""},{name:"92.9 The Undertow",genre:"Night-drive synth"},{name:"105.5 KBMP",genre:"Freeway breaks"},{name:"98.7 Golden Hour",genre:"Slow sunset chords"}];class tv{ctx=null;master;fx;music;noise;me=null;rival=null;vol=.8;mvol=.5;station=0;loops={};spool;blower;verb;step=0;nextT=0;timer=0;init(){if(this.ctx){this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.vol;const n=e.createDynamicsCompressor();this.master.connect(n).connect(e.destination),this.fx=e.createGain(),this.fx.connect(this.master),this.music=e.createGain(),this.music.gain.value=this.mvol,this.music.connect(this.master);const i=this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate),r=i.getChannelData(0);for(let h=0;h<r.length;h++)r[h]=Math.random()*2-1;const a=e.createDelay(.3),o=e.createGain();a.delayTime.value=.075,o.gain.value=.55,this.verb=e.createGain(),this.verb.gain.value=0,this.fx.connect(this.verb).connect(a).connect(o).connect(a),a.connect(this.master);const l=(h,u,d,f)=>{const g=e.createBufferSource();g.buffer=i,g.loop=!0;const v=e.createBiquadFilter();v.type=u,v.frequency.value=d,v.Q.value=f;const m=e.createGain();m.gain.value=0,g.connect(v).connect(m).connect(this.fx),g.start(),this.loops[h]={g:m,f:v}};l("wind","bandpass",500,.4),l("road","lowpass",180,.5),l("skid","bandpass",1050,5),l("rain","highpass",3200,.3),l("traffic","bandpass",240,.7);const c=h=>{const u=e.createOscillator(),d=e.createGain();return u.type=h,d.gain.value=0,u.connect(d).connect(this.fx),u.start(),{o:u,g:d}};this.spool=c("sine"),this.blower=c("sawtooth"),this.timer=window.setInterval(()=>this.seq(),60)}setEngine(t){this.me?.stop(),this.me=null,this.ctx&&t&&(this.me=new Nc(this.ctx,t,this.fx,this.noise))}setRival(t){this.rival?.stop(),this.rival=null,this.ctx&&t&&(this.rival=new Nc(this.ctx,t,this.fx,this.noise))}to(t,e,n){const i=this.loops[t],r=this.ctx.currentTime;i.g.gain.setTargetAtTime(e,r,.08),n&&i.f.frequency.setTargetAtTime(n,r,.1)}drive(t){if(!this.ctx)return;const e=this.ctx.currentTime;this.me?.set(t.rpm,t.load,.5),this.to("wind",Math.min(.26,(t.v/90)**2*.3),350+t.v*13),this.to("road",Math.min(.32,t.v/160),130+t.v*2.5),this.to("skid",Math.min(.3,t.skid),900+t.v*6),this.to("rain",t.wet*.07),this.to("traffic",t.near*.16),this.spool.g.gain.setTargetAtTime(t.turbo?t.boost*t.load*.028:0,e,.06),this.spool.o.frequency.setTargetAtTime(2200+t.boost*5200+t.rpm*.15,e,.08),this.blower.g.gain.setTargetAtTime(t.blower?t.load*.022:0,e,.05),this.blower.o.frequency.setTargetAtTime(t.rpm*.16,e,.04),this.verb.gain.setTargetAtTime(t.under?.5:0,e,.05)}quiet(){if(!this.ctx)return;for(const e in this.loops)this.to(e,0);const t=this.ctx.currentTime;this.spool.g.gain.setTargetAtTime(0,t,.05),this.blower.g.gain.setTargetAtTime(0,t,.05),this.me?.set(700,0,0),this.rival?.set(700,0,0)}burst(t,e,n,i,r="bandpass",a=t){if(!this.ctx)return;const o=this.ctx,l=o.createBufferSource();l.buffer=this.noise;const c=o.createBiquadFilter();c.type=r,c.frequency.setValueAtTime(t,o.currentTime),c.frequency.exponentialRampToValueAtTime(a,o.currentTime+i),c.Q.value=e;const h=o.createGain();h.gain.setValueAtTime(n,o.currentTime),h.gain.exponentialRampToValueAtTime(.001,o.currentTime+i),l.connect(c).connect(h).connect(this.fx),l.start(o.currentTime,Math.random()),l.stop(o.currentTime+i)}tone(t,e,n,i="square",r=t,a=0,o=this.fx){if(!this.ctx)return;const l=this.ctx,c=a||l.currentTime,h=l.createOscillator(),u=l.createGain();h.type=i,h.frequency.setValueAtTime(t,c),h.frequency.exponentialRampToValueAtTime(Math.max(20,r),c+n),u.gain.setValueAtTime(e,c),u.gain.exponentialRampToValueAtTime(8e-4,c+n),h.connect(u).connect(o),h.start(c),h.stop(c+n)}bov(t){this.burst(3600,1.2,.16*t,.32,"bandpass",1100)}shift(){this.burst(300,1,.12,.07)}pop(){for(let t=0;t<3;t++)setTimeout(()=>this.burst(160+Math.random()*120,1.4,.35,.09,"lowpass"),t*55+Math.random()*40)}crash(t){this.burst(260,.6,Math.min(.8,t*.06),.35,"lowpass"),this.burst(2400,.8,Math.min(.25,t*.02),.2)}flash(){this.tone(1400,.04,.04),this.tone(1400,.04,.04,"square",1400,(this.ctx?.currentTime??0)+.12)}ui(t=!0){this.tone(t?660:200,.05,.07,"triangle",t?880:150)}cash(){[880,1174,1568].forEach((t,e)=>this.ctx&&this.tone(t,.06,.16,"triangle",t,this.ctx.currentTime+e*.07))}beep(t=!1){this.tone(t?1200:600,.09,t?.35:.14,"square")}seq(){const t=this.ctx;if(!t||!this.station||this.mvol<=0){this.nextT=0;return}const e=this.station,n=[0,104,138,78][e],i=60/n/4;for((!this.nextT||this.nextT<t.currentTime-.5)&&(this.nextT=t.currentTime+.05);this.nextT<t.currentTime+.2;){const r=this.step++,a=r%16,o=Math.floor(r/16),l=this.nextT,c=p=>440*2**((p-69)/12),h=[[45,41,48,43],[40,40,43,38],[48,45,41,43]][e-1],u=h[Math.floor(o/(e===2?1:2))%4],d=e===3?[0,4,7,11]:[0,3,7,10],f=this.music,g=e===2?[0,6,10].includes(a):e===1?a%4===0:a===0||a===10,v=a===4||a===12||e===2&&a===15&&o%4===3;g&&this.tone(130,.5,.2,"sine",38,l,f),v&&this.hit(l,1900,.16,.14),(e===2?a%2===0:a%4===2)&&this.hit(l,8e3,.05,.05),(e!==3?a%2===0:a%8===0)&&this.tone(c(u-12+(e===1&&a%4===2?12:0)),.15,i*(e===3?7:1.8),e===3?"triangle":"sawtooth",c(u-12),l,f),a===0&&e!==2&&d.forEach(p=>this.tone(c(u+12+p),.026,i*30,"sawtooth",c(u+12+p),l,f));const m=(r*5+o*3)%8;(e===1?a%2===0&&o%8>1:e===2?[3,6,11,14].includes(a):a%4===3)&&this.tone(c(u+24+d[m%4]+(m>5?12:0)),.045,i*2.4,e===3?"sine":"square",c(u+24+d[m%4]),l,f),this.nextT+=i}}hit(t,e,n,i){const r=this.ctx,a=r.createBufferSource(),o=r.createBiquadFilter(),l=r.createGain();a.buffer=this.noise,o.type="highpass",o.frequency.value=e,l.gain.setValueAtTime(n,t),l.gain.exponentialRampToValueAtTime(.001,t+i),a.connect(o).connect(l).connect(this.music),a.start(t,Math.random()),a.stop(t+i)}volumes(t,e){this.vol=t,this.mvol=e,this.ctx&&(this.master.gain.value=t,this.music.gain.value=e)}dispose(){clearInterval(this.timer)}}const Ue='"Overpass", sans-serif',Jn='"Saira Condensed", sans-serif';class ev{constructor(t,e,n){this.c=t,this.net=e,this.segs=n,this.x=t.getContext("2d")}x;w=0;h=0;off=!1;mapT=0;mini=document.createElement("canvas");size(t,e){const n=Math.min(2,devicePixelRatio||1);this.w=t,this.h=e,this.c.width=t*n,this.c.height=e*n,this.x.setTransform(n,0,0,n,0,0)}clear(){this.x.clearRect(0,0,this.w,this.h)}draw(t){const e=this.x,n=this.w,i=this.h,r=i>n;let a=Math.max(.72,Math.min(1.15,Math.min(n,i*1.35)/900+(r?.3:0))),o={l:14+this.inset("l"),r:14+this.inset("r"),t:12+this.inset("t"),b:14+this.inset("b")};if(e.clearRect(0,0,n,i),this.off&&!t.race&&!t.prompt)return;e.textBaseline="alphabetic",e.lineJoin="round";{const N=e.createLinearGradient(0,0,0,120);N.addColorStop(0,"rgba(15,9,26,.5)"),N.addColorStop(1,"rgba(15,9,26,0)"),e.fillStyle=N,e.fillRect(0,0,n,120)}const l=(N,F,Y,V,rt="#f3f6f1",B="left",O=Ue,K=700,ut=!0,D)=>{e.font=`${K} ${V}px ${O}`,e.textAlign=B,ut&&(e.shadowColor="rgba(8,4,16,.85)",e.shadowBlur=5),e.fillStyle=rt,e.fillText(N,F,Y,D),e.shadowBlur=0},c=a;a*=t.touch?.74:1;const h=t.touch&&r&&i<660,u=74*a,d=h?o.l+u+14:t.touch?n/2:n-o.r-u-8,f=h?o.t+(t.race?118:62)+u:t.touch?r?i-o.b-196:i-o.b-u*.84:i-o.b-u*.86,g=Math.PI*.8,v=Math.PI*2.2,m=Math.min(1,t.rpm/t.redline),p=Math.ceil(t.redline/1e3);e.beginPath(),e.arc(d,f,u+12*a,0,7);const _=e.createRadialGradient(d,f,u*.2,d,f,u+12*a);_.addColorStop(0,"rgba(15,9,26,.78)"),_.addColorStop(.8,"rgba(15,9,26,.6)"),_.addColorStop(1,"rgba(15,9,26,0)"),e.fillStyle=_,e.fill(),e.lineCap="butt",e.lineWidth=9*a,e.strokeStyle="rgba(243,246,241,.16)",e.beginPath(),e.arc(d,f,u,g,v),e.stroke(),e.strokeStyle="rgba(255,63,60,.75)",e.beginPath(),e.arc(d,f,u,g+(v-g)*.92,v),e.stroke();const y=m>.92;e.strokeStyle=y?"#ff3f3c":"#ffa04a",e.beginPath(),e.arc(d,f,u,g,g+(v-g)*m),e.stroke();for(let N=0;N<=p;N++){const F=g+(v-g)*Math.min(1,N*1e3/t.redline);e.strokeStyle="#f3f6f1",e.lineWidth=1.6*a,e.beginPath(),e.moveTo(d+Math.cos(F)*(u-10*a),f+Math.sin(F)*(u-10*a)),e.lineTo(d+Math.cos(F)*(u-5*a),f+Math.sin(F)*(u-5*a)),e.stroke()}l(String(Math.round(t.kmh?t.mph*1.609:t.mph)),d,f+15*a,58*a,"#fff","center",Jn,700),l(t.kmh?"km/h":"mph",d,f+31*a,12.5*a,"#c9c3d6","center"),l(t.gear<0?"R":String(t.gear),d,f-34*a,25*a,y?"#ff5a55":"#ffb56b","center",Jn,700);const x=(N,F,Y,V,rt,B)=>{e.fillStyle="rgba(243,246,241,.18)",e.fillRect(N,F,Y,4*a),e.fillStyle=rt,e.fillRect(N,F,Y*Math.max(0,Math.min(1,V)),4*a),l(B,N,F-3.5*a,11*a,"#c9c3d6")},w=40*a;let S=d-(t.hasBoost?w*1.5+8*a:w+4*a);const A=f+64*a;t.hasBoost&&(x(S,A,w,t.boost,"#8fc7ff","Boost"),S+=w+8*a),x(S,A,w,(t.temp-60)/70,t.temp>115?"#ff3f3c":"#7bd389",t.temp>115?"Hot!":"Temp"),x(S+w+8*a,A,w,t.fuel,t.fuel<.15?"#ff3f3c":"#f3f6f1","Fuel"),a=c;const P=62*a,T=n-o.r-P,M=o.t+P+(t.race&&r?112:0);++this.mapT%3===1&&this.drawMini(t,P);const C=this.mini.width/(P*2);e.drawImage(this.mini,T-P,M-P,this.mini.width/C,this.mini.height/C),l("N",T+Math.sin(-t.h)*(P-9),M-Math.cos(-t.h)*(P-9)+4,11*a,"#fff","center");const I=M+P+17*a;t.shieldRef?(jo(e,t.shieldRef.kind,t.shieldRef.ref,T-P+13*a,I+2,12*a),l(t.dir??"",T-P+30*a,I+4,13*a)):l(t.road,T,I+4,13*a,"#f3f6f1","center",Ue,700,!0,P*2),l(t.region,T+P,I+21*a,12*a,"#c9c3d6","right",Ue,600);const U=o.l+52;l("$"+Math.round(t.cash).toLocaleString(),U,o.t+19,21,"#fff","left",Jn,700),l(`${t.title}`,U,o.t+36,12.5,"#ffb56b","left",Ue,600),t.race&&!r&&n<760||l(t.clock,U+Math.max(96,t.title.length*7.2+8),o.t+19,14,"#c9c3d6","left",Jn,600);let L=o.t+2;if(t.race&&(L+=74),t.nav&&!t.race){const N=Math.min(r?n-190:300,300),F=r?o.l:n/2-N/2,Y=r?o.t+50:L;this.sign(F,Y,N,46);const V=t.nav.dist/1609;l(t.nav.text,F+44,Y+21,15,"#fff","left",Ue,700,!1,N-54),l(V<.15?`${Math.round(t.nav.dist*3.28/50)*50} ft`:`${V.toFixed(1)} mi`,F+44,Y+38,13,"#cfe3d6","left",Ue,600,!1),e.save(),e.translate(F+23,Y+23),(t.nav.kind==="ramp"||t.nav.kind==="conn")&&e.rotate(.7),e.fillStyle="#fff",e.beginPath(),e.moveTo(0,-12),e.lineTo(9,0),e.lineTo(3,0),e.lineTo(3,11),e.lineTo(-3,11),e.lineTo(-3,0),e.lineTo(-9,0),e.fill(),e.restore(),L=Y+54}if(t.race)this.race(t,n,o.t,r,l);else if(t.rival){const N=t.rival,F=250,Y=n/2-F/2,V=r?o.t+106:L+6;e.fillStyle="rgba(15,9,26,.72)",e.beginPath(),e.roundRect(Y,V,F,40,8),e.fill(),e.fillStyle=N.color,e.fillRect(Y,V+6,5,28),l(N.name+(N.boss?" ♛":""),Y+15,V+19,15,"#fff","left",Ue,700,!1,F-90),l(N.crew,Y+15,V+33,11.5,"#c9c3d6","left",Ue,600,!1,F-90),l(`${Math.round(N.dist*3.28/10)*10} ft`,Y+F-12,V+26,16,N.inRange?"#ffb56b":"#c9c3d6","right",Jn,700,!1)}if(t.wrong&&l("Wrong way",n/2,i*.34,30,"#ff5a55","center"),t.test!==void 0&&l(`Test drive  ${Math.ceil(t.test)}s`,n/2,r?o.t+80:o.t+24,18,"#ffb56b","center"),t.prompt){const N=t.touch?r?i*.56:i*.5:i-o.b-76;e.font=`700 17px ${Ue}`;const F=e.measureText(t.prompt.text).width+(t.touch?44:82);this.sign(n/2-F/2,N,F,44),t.touch?l(t.prompt.text,n/2,N+28,17,"#fff","center",Ue,700,!1):(e.fillStyle="#fff",e.beginPath(),e.roundRect(n/2-F/2+10,N+10,34,24,5),e.fill(),l(t.prompt.key,n/2-F/2+27,N+28,15,"#0a5a3c","center",Ue,700,!1),l(t.prompt.text,n/2-F/2+56,N+28,17,"#fff","left",Ue,700,!1)),this.hit={x:n/2-F/2,y:N,w:F,h:44}}else this.hit=null;if(t.toast){e.font=`600 15px ${Ue}`;const N=Math.min(n-30,e.measureText(t.toast).width+32),F=this.mirrors(t.touch)[0],Y=r||i<430?F.y+F.h+8:i*.26;e.fillStyle="rgba(15,9,26,.8)",e.beginPath(),e.roundRect(n/2-N/2,Y,N,34,8),e.fill(),l(t.toast,n/2,Y+22,15,"#fff","center",Ue,600,!1,N-20)}}mirrors(t){const e=this.w,n=this.h,i=n>e,r=Math.max(.72,Math.min(1.15,Math.min(e,n*1.35)/900+(i?.3:0))),a=62*r,o=14+this.inset("l"),l=14+this.inset("r"),c=12+this.inset("t"),h=i?Math.min(150,e*.27):Math.max(100,Math.min(200,e*.175)),u=h*.56,d=!i&&n<(t?430:300),f=d?c+50:c+(i?112:0)+a*2+46*r;return[{x:o,y:f,w:h,h:u},{x:d?e-l-a*2-12-h:e-l-h,y:f,w:h,h:u}]}hit=null;ins={};inset(t){if(this.ins[t]===void 0){const e={l:"left",r:"right",t:"top",b:"bottom"}[t];this.ins[t]=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sa"+e))||0}return this.ins[t]}resetInsets(){this.ins={}}sign(t,e,n,i){const r=this.x;r.fillStyle="#0a5a3c",r.beginPath(),r.roundRect(t,e,n,i,8),r.fill(),r.strokeStyle="rgba(243,246,241,.92)",r.lineWidth=1.8,r.beginPath(),r.roundRect(t+3,e+3,n-6,i-6,6),r.stroke()}race(t,e,n,i,r){const a=this.x,o=t.race,l=i?(e-40)/2-8:Math.min(300,e*.25),c=n+(i?50:4),h=e/2,u=(f,g,v,m)=>{const p=f<0?h-8-l:h+8;a.save(),a.transform(1,0,-.35,1,c*.35,0),a.fillStyle="rgba(15,9,26,.78)",a.fillRect(p,c,l,15);const _=a.createLinearGradient(p,0,p+l,0);_.addColorStop(f<0?1:0,v),_.addColorStop(f<0?0:1,g<25?"#ff3f3c":"#fff"),a.fillStyle=_;const y=l*g/100;a.fillRect(f<0?p+l-y:p,c+2,y,11),a.restore(),r(m,f<0?h-12:h+6,c+32,14,"#fff",f<0?"right":"left",Ue,700,!0,l)};o.mode==="spirit"?(u(-1,o.me,"#ffa04a","You"),u(1,o.them,o.color,o.name)):(a.fillStyle="rgba(15,9,26,.78)",a.fillRect(h-l,c,l*2,9),a.fillStyle="#ffa04a",a.fillRect(h-l,c,l*2*o.prog,9),r(`vs ${o.name}`,h,c+28,14,"#fff","center"));const d=o.gap>0;r(`${d?"+":"-"}${Math.round(Math.abs(o.gap)*3.28)} ft`,h,c+54,22,d?"#7bd389":"#ff7a70","center",Jn,700),o.count>0&&r(String(Math.ceil(o.count)),h,this.h*.42,90,"#fff","center",Jn,700)}drawMini(t,e){const n=Math.min(2,devicePixelRatio||1),i=this.mini,r=e*2*n;i.width!==Math.round(r)&&(i.width=i.height=Math.round(r));const a=i.getContext("2d");a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,r,r),a.save(),a.beginPath(),a.arc(r/2,r/2,r/2-1,0,7),a.fillStyle="rgba(15,9,26,.78)",a.fill(),a.clip();const o=620,l=r/2/o;a.translate(r/2,r*.62),a.rotate(-t.h),a.scale(l,l),a.translate(-t.x,-t.z);const c=this.net,h=320,u=Math.floor(t.x/h),d=Math.floor(t.z/h),f={street:new Path2D,ramp:new Path2D,main:new Path2D};for(let g=-3;g<=3;g++)for(let v=-3;v<=3;v++)for(const m of this.segs.get(`${u+g},${d+v}`)??[]){const p=c.strips[Math.floor(m/65536)],_=m%65536,y=f[p.kind==="main"?"main":p.kind==="street"||p.kind==="lot"?"street":"ramp"];y.moveTo(p.x[_],p.z[_]),y.lineTo(p.x[_+1],p.z[_+1])}a.lineCap="round";for(const[g,v,m]of[["street",13,"#5b5470"],["ramp",11,"#8d86a3"],["main",24,"#cfc9dd"]])a.lineWidth=v,a.strokeStyle=m,a.stroke(f[g]);t.path&&(a.strokeStyle="#ff3f8e",a.lineWidth=17,a.lineJoin="round",a.beginPath(),t.path.forEach(([g,v],m)=>m?a.lineTo(g,v):a.moveTo(g,v)),a.stroke()),a.fillStyle="rgba(255,255,255,.6)";for(const g of t.npc)a.fillRect(g.x-7,g.z-7,14,14);for(const g of t.pois)a.fillStyle={gas:"#7bd389",garage:"#ffa04a",dealer:"#ffd23f",meet:"#ff3f8e"}[g.type],a.beginPath(),a.arc(g.x,g.z,24,0,7),a.fill();t.rival&&(a.fillStyle=t.rival.color,a.strokeStyle="#fff",a.lineWidth=7,a.beginPath(),a.arc(t.rival.x,t.rival.z,24,0,7),a.fill(),a.stroke()),a.restore(),a.save(),a.translate(r/2,r*.62),a.fillStyle="#ffa04a",a.strokeStyle="#140d22",a.lineWidth=2*n,a.beginPath(),a.moveTo(0,-9*n),a.lineTo(6.5*n,7*n),a.lineTo(0,3.5*n),a.lineTo(-6.5*n,7*n),a.closePath(),a.stroke(),a.fill(),a.restore(),a.strokeStyle="rgba(243,246,241,.75)",a.lineWidth=1.6*n,a.beginPath(),a.arc(r/2,r/2,r/2-1.5*n,0,7),a.stroke()}}const ie=s=>"$"+Math.round(s).toLocaleString(),nv=s=>s.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Di=s=>Math.round(s*100),iv=s=>s>.75?"#8ce09a":s>.45?"#ffc04a":"#ff6b5e",Nh=[["engine","Engine"],["trans","Transmission"],["susp","Suspension"],["body","Body"],["tires","Tires"]],Fc=(s,t=!1)=>`<div class="cond">${Nh.map(([e,n])=>`<span>${n}</span><i><b style="width:${Di(s[e])}%;background:${iv(s[e])}"></b></i><span class="num">${t?"~":""}${Di(s[e])}%</span>`).join("")}</div>`;class sv{constructor(t){this.g=t,this.root=document.getElementById("ui"),this.root.innerHTML='<button class="pausebtn" data-a="pause" aria-label="Pause"></button><div class="touch"><div class="t-steer" aria-label="Steer"><div class="t-knob"></div></div><button class="pedal t-gas">Gas</button><button class="pedal t-brake">Brake</button><button class="pedal t-hand">Drift</button><button class="pedal t-flash" data-act="flash">Flash</button><button class="pedal t-cam" data-act="camera">View</button><button class="pedal t-map" data-act="map">Map</button></div><div class="live"></div><div class="over"></div>',this.live=this.root.querySelector(".live"),this.over=this.root.querySelector(".over");for(const n of[this.live,this.over])n.style.cssText="position:absolute;inset:0;pointer-events:none";const e=document.createElement("style");e.textContent=".live>*,.over>*{pointer-events:auto}",document.head.append(e),this.root.addEventListener("click",n=>{const i=n.target.closest("[data-a]");if(!i||i.disabled)return;const[r,...a]=i.dataset.a.split("|");t.snd.init(),t.snd.ui(),this.act(r,a)}),this.root.addEventListener("input",n=>{const i=n.target;i.dataset.i&&this.input(i.dataset.i,i.value,i)})}root;live;over;tab="cars";cat="engine";sel=0;listing=[];line="";screen="";toastT=0;paintTab="paint";set(t,e=!0){const n=e?this.live.querySelector(".body")?.scrollTop??0:0;this.live.innerHTML=t;const i=this.live.querySelector(".body");i&&e&&(i.scrollTop=n)}pop(t){this.over.innerHTML=t,this.over.querySelector(".sign,.btn")?.focus({preventScroll:!0})}closeOver(){this.over.innerHTML=""}get overOpen(){return!!this.over.innerHTML}clear(){this.live.innerHTML="",this.over.innerHTML="",this.screen=""}toast(t){this.root.querySelector(".toast")?.remove();const e=document.createElement("div");e.className="toast",e.setAttribute("role","status"),e.textContent=t,this.root.append(e),clearTimeout(this.toastT),this.toastT=window.setTimeout(()=>e.remove(),2600)}res(t){return this.toast(t.msg),t.ok?this.g.snd.cash():this.g.snd.ui(!1),this.g.save(),t.ok}rect(){const t=this.live.querySelector(".panel")?.getBoundingClientRect(),e=innerWidth,n=innerHeight;return t?t.left>5?{x:0,y:0,w:t.left,h:n}:{x:0,y:n-t.top,w:e,h:t.top}:{x:0,y:0,w:e,h:n}}title(t){this.screen="title",this.set(`<div class="title"><img src="../logo.webp" alt="Freeway Kings"><div><nav>${t?'<button class="sign" data-a="continue">Continue career</button>':""}<button class="${t?"btn":"sign"}" data-a="new|${t?1:0}">New career</button><button class="btn" data-a="free">Free drive and custom race</button><button class="btn" data-a="settings">Settings</button></nav></div></div>`,!1)}confirm(t,e,n,i="Go back"){this.pop(`<div class="scrim"></div><div class="sheet" role="dialog"><p class="say">${t}</p><div class="choices"><button class="btn red" data-a="${n}">${e}</button><button class="btn" data-a="close">${i}</button></div></div>`)}garage(){const t=this.g,e=t.c,n=qe(e);this.screen="garage";const i=[["cars","Cars"],["parts","Parts"],["setup","Setup"],["paint","Paint"],["repair","Repair"],["dyno","Dyno"],["rest","Rest"],["shop","Garage"]];n&&t.room.show(n.model,n.look,n.uid),t.room.mood(""),t.room.spinWheels(this.tab==="dyno");const r=n&&re(n.model);let a="";if(!n||!r)a=`<p>Your garage is empty. Head to Crown Valley Cash Cars, right across the freeway, and pick something out with your ${ie(e.cash)}.</p>`;else if(this.tab==="cars")a=e.cars.map(o=>{const l=re(o.model),c=Rn(Li(o));return`<div class="lot ${o.uid===e.active?"on":""}"><div class="r"><h3>${o.year} ${l.maker} ${l.name}</h3><span class="num">${c.peakHp.toFixed(0)} hp</span></div><p class="meta">${o.miles.toLocaleString()} mi, ${o.wins} wins${o.from?`, won from ${Gn(o.from).name}`:""}${o.loaner?", loaner":""}</p>${o.uid===e.active?`<div class="spec"><div><b>${c.peakTq.toFixed(0)}</b>lb-ft</div><div><b>${((c.kg-75)*2.205).toFixed(0)}</b>lb</div><div><b>${c.drive}</b>drive</div><div><b>${c.reliability}%</b>reliability</div><div><b>${Uh(o)}</b>parts</div></div><p class="dim">${o.story}</p>`:""}<div class="lv">${o.uid!==e.active?`<button data-a="pick|${o.uid}">Drive this one</button>`:""}${o.loaner?"":`<button data-a="asksell|${o.uid}">Sell for ${ie(bs(o))}</button>`}</div></div>`}).join("")+`<p class="dim" style="margin-top:12px">${e.cars.length} of ${Ss(e)} spaces used.</p>`;else if(this.tab==="parts")a=`<div class="seg">${["engine","boost","drivetrain","chassis"].map(o=>`<button class="btn ${this.cat===o?"on":""}" data-a="cat|${o}">${{engine:"Engine",boost:"Boost",drivetrain:"Drivetrain",chassis:"Chassis"}[o]}</button>`).join("")}</div>`+this.build(n)+_s.filter(o=>o.cat===this.cat).map(o=>{const l=n.parts[o.id]??0;return`<div class="part"><div class="r row" style="border:0;padding:0"><h3>${o.name}</h3>${l?`<button class="btn" style="min-height:36px;padding:5px 10px" data-a="unfit|${o.id}">Remove</button>`:""}</div><div class="lv">${o.levels.map((c,h)=>`<button class="${l===h+1?"have":""}" ${l===h+1||l>h+1&&o.id!=="turbo"||e.cash<c.price?"disabled":""} data-a="fit|${o.id}|${h+1}">${c.name}<br><span class="num">${l===h+1?"Fitted":ie(c.price)}</span><small>${c.note}</small></button>`).join("")}</div></div>`}).join("");else if(this.tab==="setup"){const o=Pa.filter(c=>(n.parts[c.need[0]]??0)>=c.need[1]),l=[...new Set(Pa.filter(c=>!o.includes(c)).map(c=>_s.find(h=>h.id===c.need[0]).levels[c.need[1]-1].name))];a=this.build(n)+o.map(c=>`<div class="sl"><label>${c.name}<span class="num" id="v-${c.k}">${c.fmt(n.setup[c.k])}</span></label><input type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${n.setup[c.k]}" data-i="setup|${c.k}" aria-label="${c.name}"><p>${c.hint}</p></div>`).join("")+(l.length?`<p class="dim" style="margin-top:12px">Fit these to unlock more adjustments: ${l.join(", ")}.</p>`:"")+(o.length?'<div class="foot" style="border:0;padding:12px 0"><button class="btn" data-a="stocksetup">Reset setup</button></div>':"")}else if(this.tab==="paint")a=this.look(n);else if(this.tab==="repair")a=Fc(n.cond)+Nh.map(([o,l])=>{const c=Ih(n,o);return`<div class="row"><span>${l}</span>${c>0?`<button class="btn" ${e.cash<c?"disabled":""} data-a="fix|${o}">${o==="tires"?"Replace":"Rebuild"} for ${ie(c)}</button>`:'<span class="ok">Good</span>'}</div>`}).join("")+`<div class="row"><span>Fuel, ${Math.round((e.fuel[n.uid]??45)/45*100)}%</span><button class="btn" data-a="fuel">Fill up for ${ie(t.fuelCost())}</button></div>`;else if(this.tab==="dyno")a=this.dyno(n);else if(this.tab==="rest")a=`<p style="margin-bottom:12px">It is ${t.clock()} on day ${e.day}. Different people drive at different hours, and the lots restock every two days.</p><div class="choices">${[[6.5,"Morning rush"],[12,"Midday"],[17.7,"Sunset"],[21,"Tonight"],[1,"After midnight"],[4,"Before sunrise"]].map(([o,l])=>`<button class="btn" data-a="rest|${o}">${l}<small>${this.hr(+o)}</small></button>`).join("")}</div>`;else{const o=ys[e.garage+1];a=`<h3>${ys[e.garage].name}</h3><p class="dim">Room for ${Ss(e)} cars.</p>${o?`<div class="row"><span>${o.name}, ${o.slots} cars</span><button class="btn" ${e.cash<o.price?"disabled":""} data-a="bigger">Upgrade for ${ie(o.price)}</button></div>`:""}<h3 style="margin-top:20px">Trophy wall</h3>${e.bosses.length?`<div class="sw" style="margin-top:10px">${e.bosses.map(l=>{const c=Gn(l),h=dr(c.crew);return`<div style="text-align:center;font-size:13px;width:84px">${Us(h,60)}<br>${c.name}</div>`}).join("")}</div>`:'<p class="dim">Beat a crew boss and their crest goes up here.</p>'}`}this.set(`<section class="panel" aria-label="Garage"><header><div><h2>${r?`${r.name}`:ys[e.garage].name}</h2><p class="dim">${t.place}, ${t.clock()}</p></div><span class="cash num">${ie(e.cash)}</span></header><div class="tabs" role="tablist">${i.map(([o,l])=>`<button role="tab" aria-selected="${this.tab===o}" class="${this.tab===o?"on":""}" data-a="tab|${o}">${l}</button>`).join("")}</div><div class="body">${a}</div><div class="foot"><button class="btn" data-a="map">Map</button><button class="sign" data-a="drive" ${n?"":"hidden"}>Hit the road</button>${n?"":'<button class="sign" data-a="poi|budget">Go to the lot</button>'}</div></section>`)}hr(t){const e=Math.floor(t),n=Math.round((t-e)*60);return`${e%12||12}:${String(n).padStart(2,"0")} ${e<12?"am":"pm"}`}build(t){const e=Rn(Li(t));return`<div class="spec"><div><b>${e.peakHp.toFixed(0)}</b>hp</div><div><b>${e.peakTq.toFixed(0)}</b>lb-ft</div><div><b>${((e.kg-75)*2.205).toFixed(0)}</b>lb</div><div><b>${(Math.min(e.muF,e.muR)*.9).toFixed(2)} g</b>grip</div><div><b>${e.reliability}%</b>reliability</div></div>${e.stress>0?`<p class="bad">This engine makes ${Di(e.stress)}% more power than its internals can hold. Forged pistons and rods will save it.</p>`:""}`}dyno(t){const e=Rn(Li(t)),n=Rg(e),i=460,r=230,a=Math.ceil(Math.max(...n.map(h=>Math.max(h.hp,h.tq)))/50)*50,o=h=>38+(h-1500)/(e.redline-1500)*(i-48),l=h=>r-24-h/a*(r-40),c=h=>n.map((u,d)=>`${d?"L":"M"}${o(u.rpm).toFixed(1)} ${l(u[h]).toFixed(1)}`).join("");return`<svg viewBox="0 0 ${i} ${r}" width="100%" role="img" aria-label="Dyno chart">${[0,.25,.5,.75,1].map(h=>`<path d="M38 ${l(a*h)}H${i-10}" stroke="#3a2f52"/><text x="32" y="${l(a*h)+4}" text-anchor="end" font-size="12" fill="#c4bdd3">${Math.round(a*h)}</text>`).join("")}${[2e3,4e3,6e3,8e3].filter(h=>h<e.redline).map(h=>`<text x="${o(h)}" y="${r-6}" text-anchor="middle" font-size="12" fill="#c4bdd3">${h}</text>`).join("")}<path d="${c("tq")}" fill="none" stroke="#8fc7ff" stroke-width="3"/><path d="${c("hp")}" fill="none" stroke="#ffa04a" stroke-width="3"/></svg><div class="spec"><div><b style="color:#ffa04a">${e.peakHp.toFixed(0)} hp</b>at ${Math.round(e.peakHpRpm/50)*50} rpm</div><div><b style="color:#8fc7ff">${e.peakTq.toFixed(0)} lb-ft</b>at ${Math.round(e.peakTqRpm/50)*50} rpm</div><div><b>${e.boostMax.toFixed(2)} bar</b>peak boost</div><div><b>${e.redline.toLocaleString()}</b>redline</div></div>`}look(t){const e=t.look,n=(a,o,l)=>`<div class="seg">${o.map(([c,h])=>`<button class="btn ${l===c?"on":""}" data-a="look|${a}|${c}">${h}</button>`).join("")}</div>`,i=[["paint","Paint"],["body","Body"],["wheels","Wheels"],["extra","Extras"]],r=t.loaner?"You cannot modify the loaner.":this.paintTab==="paint"?`<h3>Color, $250</h3><div class="sw">${Bc.map(([a,o])=>`<button style="background:${o}" class="${e.paint===o?"on":""}" aria-label="${a}" data-a="look|paint|${o}"></button>`).join("")}</div><h3>Finish, $120</h3>${n("finish",[["gloss","Gloss"],["metallic","Metallic"],["matte","Matte"]],e.finish)}<h3>Stripes, $150</h3>${n("stripe",[["","None"],["#f2f2ee","White"],["#101114","Black"],["#ff3f8e","Pink"],["#e8a90c","Gold"]],e.stripe)}`:this.paintTab==="body"?`<h3>Body kit, $900</h3>${n("kit",[[0,"Stock"],[1,"Street kit"],[2,"Widebody"]],e.kit)}<h3>Wing, $350</h3>${n("wing",[[0,"None"],[1,"Lip spoiler"],[2,"GT wing"]],e.wing)}<h3>Hood, $300</h3>${n("hood",[[0,"Stock"],[1,"Scoop"],[2,"Carbon scoop"]],e.hood)}`:this.paintTab==="wheels"?`<h3>Style, $450</h3>${n("wheel",[[0,"Five spoke"],[1,"Six spoke"],[2,"Mesh"],[3,"Eight spoke"]],e.wheel)}<h3>Finish, $90</h3>${n("rim",[["#aab0b6","Silver"],["#1a1b1e","Black"],["#b88a3e","Bronze"],["#f0f0ec","White"],["#ff3f8e","Pink"]],e.rim)}`:`<h3>Window tint, $80</h3>${n("tint",[[.4,"Light"],[.8,"Limo"]],e.tint)}<h3>Underglow, $220</h3>${n("glow",[["","Off"],["#ff2f86","Pink"],["#2a7bff","Blue"],["#9a4bff","Purple"],["#ff8a2a","Orange"],["#38e07a","Green"]],e.glow)}<h3>License plate, $40</h3><div class="seg"><input type="text" id="plate" maxlength="7" value="${nv(e.plate)}" aria-label="Plate text" style="width:150px;text-transform:uppercase"><button class="btn" data-a="plate">Set plate</button></div>`;return`<div class="seg">${i.map(([a,o])=>`<button class="btn ${this.paintTab===a?"on":""}" data-a="ptab|${a}">${o}</button>`).join("")}</div>${r}`}dealer(t){const e=this.g,n=e.c,i=So(t);this.screen="dealer|"+t,this.listing=e.stock(t),this.sel=Math.min(this.sel,Math.max(0,this.listing.length-1));const r=this.listing[this.sel];e.room.mood(t),e.room.spinWheels(!1),r&&e.room.show(r.car.model,r.car.look,r.car.uid);const a=Ki(n)<i.rep;let o=a?`<p>Come back when people know your name. Sunset Exotics sells to drivers ranked ${Bi[i.rep][1]} or higher.</p>`:r?"":"<p>Sold out. New cars arrive every two days.</p>";if(r&&!a){const l=re(r.car.model),c=Rn({...Li(r.car),cond:r.inspected?r.car.cond:r.claim}),h=r.inspected?r.car.cond:r.claim;o=`<div class="r row" style="border:0;padding:0 0 4px"><h2>${r.car.year} ${l.maker} ${l.name}</h2><span class="paint" style="font-size:31px">${ie(r.price)}</span></div>${r.tag?`<span class="tag">${r.tag}</span>`:""}<p class="dim" style="margin-top:6px">${l.blurb} ${r.car.story}</p><div class="spec"><div><b>${c.peakHp.toFixed(0)}</b>hp</div><div><b>${c.peakTq.toFixed(0)}</b>lb-ft</div><div><b>${(l.kg*2.205).toFixed(0)}</b>lb</div><div><b>${l.drive}</b>drive</div><div><b>${(r.car.miles/1e3).toFixed(0)}k</b>miles</div><div><b>${r.car.accidents}</b>accident${r.car.accidents===1?"":"s"}</div><div><b>${r.car.owners}</b>owner${r.car.owners===1?"":"s"}</div><div><b>${c.reliability}%</b>reliability</div></div><h3>${r.inspected?"Inspection report":"What the seller says"}</h3>${Fc(h,!r.inspected)}${r.inspected?`<p class="${/head gasket/.test(r.hidden)?"bad":"ok"}">${r.hidden} Fair value is about ${ie(Ms(r.car))}.</p>`:""}${Object.keys(r.car.parts).length?`<p>Fitted: ${Object.entries(r.car.parts).map(([u,d])=>_s.find(f=>f.id===u).levels[d-1].name).join(", ")}.</p>`:""}${this.line?`<p class="say">“${this.line}”</p>`:""}<div class="lv">${r.inspected?"":`<button data-a="inspect" ${n.cash<60?"disabled":""}>Inspect it, $60<small>Shows the true condition</small></button>`}<button data-a="test">Test drive<small>90 seconds on the street</small></button>${r.patience>0?`<button data-a="offer|.9">Offer ${ie(r.price*.9)}<small>Friendly haggle</small></button><button data-a="offer|.78">Offer ${ie(r.price*.78)}<small>Push your luck</small></button>`:""}</div><h3 style="margin-top:18px">On the lot</h3>`+this.listing.map((u,d)=>`<button class="lot ${d===this.sel?"on":""}" data-a="see|${d}"><span class="r"><b>${u.car.year} ${re(u.car.model).name}</b><span class="paint">${ie(u.price)}</span></span><span class="meta">${u.car.miles.toLocaleString()} mi${u.tag?", "+u.tag.toLowerCase():""}</span></button>`).join("")+(n.cars.some(u=>!u.loaner)?`<h3 style="margin-top:18px">Trade in</h3>${n.cars.filter(u=>!u.loaner).map(u=>`<div class="row"><span>${u.year} ${re(u.model).name}</span><button class="btn" data-a="asksell|${u.uid}">Sell for ${ie(bs(u))}</button></div>`).join("")}`:"")}this.set(`<section class="panel" aria-label="${i.name}"><header><div><h2>${i.name}</h2><p class="dim">${i.pitch}</p></div><span class="cash num">${ie(n.cash)}</span></header><div class="body">${o}</div><div class="foot"><button class="btn" data-a="leave">Leave</button>${r&&!a?`<button class="sign" data-a="askbuy" ${n.cash<r.price||n.cars.filter(l=>!l.loaner).length>=Ss(n)?"disabled":""}>Buy for ${ie(r.price)}</button>`:""}</div></section>`)}gas(){const t=this.g,e=t.c;this.pop(`<div class="scrim"></div><div class="sheet" role="dialog"><h2>${t.place}</h2><p class="dim" style="margin:6px 0 14px">Tank is ${Math.round(t.me.fuel/45*100)}% full. You have ${ie(e.cash)}.</p><div class="choices"><button class="sign" data-a="fuel" ${e.cash<1?"disabled":""}>Fill up for ${ie(t.fuelCost())}</button><button class="btn" data-a="close">Leave</button></div></div>`)}meet(){const t=this.g,e=t.c,n=e.rumors.map(Gn).filter(i=>!e.beaten[i.id]?.w).slice(-5).reverse();this.pop(`<div class="scrim"></div><div class="sheet" role="dialog"><h2>${t.place}</h2><p class="dim" style="margin:6px 0 10px">Hoods up, radios on. People are talking.</p>${n.map(i=>`<p style="padding:8px 0;border-top:1.5px solid var(--night2)">${i.rumor}</p>`).join("")||"<p>Nobody here you have not already beaten.</p>"}<div class="choices" style="margin-top:14px"><button class="btn" data-a="ask">Ask around<small>Hear a new rumor, passes an hour</small></button><button class="btn" data-a="close">Leave</button></div></div>`)}challenge(t,e="",n){const i=this.g.c,r=t.crew?dr(t.crew):null,a=gs(i,t),o=i.beaten[t.id],l=this.g.free,c=Rn(Jo(t,i.ngp)),h=re(t.model);this.pop(`<div class="sheet" role="dialog" aria-label="Challenge"><div class="who">${r?Us(r,54):`<span class="bar" style="background:${t.color}"></span>`}<div><h2>${t.name}</h2><p class="dim">${t.boss?`${r.name} boss`:t.ghost?"Independent legend":r?r.name:"Independent"}, ${h.maker} ${h.name}, about ${Math.round(c.peakHp/20)*20} hp${o?`. You are ${o.w} and ${o.l}`:""}</p></div></div><p class="say">“${e||t.hello}”</p>${n?`<div class="choices"><button class="sign" data-a="race|${n.type}|${n.amount}|${n.mode}">Take it: ${n.type==="pink"?"pink slips":ie(n.amount)}</button><button class="btn" data-a="nochal">Walk away</button></div>`:l?'<div class="choices"><button class="sign" data-a="race|cash|0|spirit">Spirit battle</button><button class="btn" data-a="race|cash|0|sprint">Three-mile sprint</button><button class="btn" data-a="nochal">Not now</button></div>':`<div class="choices"><button class="btn hot" data-a="propose|cash|${a}|spirit">Spirit battle, ${ie(a)}<small>First to break loses</small></button><button class="btn hot" data-a="propose|cash|${a}|sprint">3-mile sprint, ${ie(a)}<small>First to the line</small></button><button class="btn" data-a="propose|cash|${a*2}|spirit">Double it, ${ie(a*2)}<small>Spirit battle</small></button><button class="btn red" data-a="pinks">Race for pinks<small>Winner keeps both cars</small></button><button class="btn" data-a="nochal">Not now</button></div>`}</div>`)}pinks(t){const e=qe(this.g.c),n=re(e.model);this.pop(`<div class="sheet" role="dialog"><h2>Pink slips</h2><p class="say">If you lose, your ${e.year} ${n.name} belongs to ${t.name} for good. Parts, wins and all.</p><p class="dim" style="margin-bottom:14px">If you win, their ${re(t.model).name} is yours exactly as it sits.</p><div class="choices"><button class="btn red" data-a="propose|pink|0|spirit">Put up my car</button><button class="btn" data-a="rechal">Keep my car</button></div></div>`)}result(t,e,n){const i=this.g.c,r=t.crew?dr(t.crew):null;this.pop(`<div class="sheet result" role="dialog">${e.boss&&r?Us(r,74):""}<p class="big" style="color:${e.won?"#ffa04a":"#ff8a80"}">${e.crowned?"Freeway King":e.boss?`${r.name} fall`:e.won?"You win":"You lose"}</p><p class="dim">${n}</p><p class="say">“${e.line}”</p><div class="res">${e.cash?`<div><b class="${e.cash>0?"ok":"bad"}">${e.cash>0?"+":"-"}${ie(Math.abs(e.cash))}</b>cash</div>`:""}${e.rep?`<div><b>${e.rep>0?"+":""}${e.rep}</b>reputation</div>`:""}${e.won&&i.stats.streak>1?`<div><b>${i.stats.streak}</b>win streak</div>`:""}</div>${e.gained?`<p class="ok">Their ${re(e.gained.model).name} is waiting in your garage.</p>`:""}${e.lost?`<p class="bad">Your ${re(e.lost.model).name} is gone.${e.loaner?" Crown Valley Cash Cars is lending you a Camellia until you can buy your next car.":""}</p>`:""}${e.title?`<p>New title: <b style="color:#ffb56b">${e.title}</b></p>`:""}${e.unlocked.length?`<p>${e.unlocked.join(" and ")} heard about this. They are out looking for you.</p>`:""}<button class="sign" style="margin-top:16px;width:100%" data-a="aftrace">${e.lost?"Go to the garage":"Keep driving"}</button></div>`)}pause(){const t=this.g;this.pop(`<div class="scrim"></div><div class="sheet" role="dialog" aria-label="Paused"><h2 style="margin-bottom:12px">${t.free?"Free drive":"Paused"}</h2><div class="choices"><button class="sign" data-a="close">Keep driving</button><button class="btn" data-a="map">Map</button>${t.free?'<button class="btn" data-a="free">Change car or conditions</button>':`<button class="btn" data-a="career">Crews and stats</button><button class="btn" data-a="towhome">Tow home<small>${ie(t.towCost("home"))}</small></button>`}<button class="btn" data-a="settings">Settings</button><button class="btn" data-a="photo">Hide everything<small>Tap or press H to bring it back</small></button><button class="btn" data-a="quit">${t.free?"Quit to title":"Save and quit"}</button></div></div>`)}settings(){const t=this.g.set,e=(i,r,a)=>`<div class="seg">${r.map(([o,l])=>`<button class="btn ${a===o?"on":""}" data-a="opt|${i}|${o}">${l}</button>`).join("")}</div>`,n=(i,r,a,o)=>`<div class="row"><span>${r}<br><span class="dim" style="font-size:13px">${o}</span></span><button class="btn ${a?"hot":""}" aria-pressed="${a}" data-a="opt|${i}|${!a}">${a?"On":"Off"}</button></div>`;this.pop(`<div class="full" role="dialog" aria-label="Settings"><header><h2>Settings</h2><button class="sign" data-a="setdone">Done</button></header><div class="body" style="max-width:640px;width:100%;margin:0 auto"><h3>Graphics</h3>${e("quality",[["auto","Auto"],["low","Low"],["medium","Medium"],["high","High"]],t.quality)}<h3>Speed</h3>${e("kmh",[[!1,"mph"],[!0,"km/h"]],t.kmh)}<h3>Shifting</h3>${e("auto",[[!0,"Automatic"],[!1,"Manual"]],t.auto)}${n("mirrors","Side mirrors",t.mirrors,"Live view of what is behind you")}${n("tcs","Traction control",t.tcs,"Limits wheelspin")}${n("stability","Stability help",t.stability,"Catches slides for you")}${n("lane","Lane help",t.lane,"Nudges the wheel along the curve when you let go")}${n("autogas","Automatic gas",t.autogas,"Touch only. Just steer and brake")}<div class="sl"><label>Sound<span class="num">${Di(t.vol)}%</span></label><input type="range" min="0" max="1" step=".05" value="${t.vol}" data-i="vol" aria-label="Sound volume"></div><div class="sl"><label>Radio<span class="num">${Di(t.music)}%</span></label><input type="range" min="0" max="1" step=".05" value="${t.music}" data-i="music" aria-label="Radio volume"></div>${e("station",wr.map((i,r)=>[r,i.name]),t.station)}<h3 style="margin-top:16px">Controls</h3><p class="dim">Keyboard: arrows or WASD to drive, Space for the e-brake, F to flash your headlights, E to enter places, C camera, M map, R radio, Shift and Ctrl to shift, B to look back, H to hide the display.<br>Controller: triggers and left stick, Y or triangle to flash, A or cross to enter, d-pad up for camera, bumpers to shift, B or circle for the e-brake.</p><h3 style="margin-top:16px">Credits</h3><p class="dim">Road geometry from OpenStreetMap contributors (ODbL) via the Travel Mapping project. All cars, makers, crews and people are fictional. A Tiny Mana Studios game.</p></div></div>`)}career(){const t=this.g.c,e=t.stats,n=Ki(t),i=Bi[n+1],r=An.filter(l=>t.beaten[l.id]?.w).length,a=l=>qg(t,l.id)||l.boss&&Sr(t,l.crew)>0?l.name:"Unknown",o=l=>{const c=t.beaten[l.id];return`<div class="riv"><span>${l.boss?"♛ ":""}${a(l)}</span><span class="${c?.w?"ok":"dim"}">${c?.w?"Beaten":c?.l?"Beat you":l.boss&&!kh(t,l,"",!0)&&Sr(t,l.crew)<3?`${Sr(t,l.crew)} of 3 crew wins`:re(l.model).name}</span></div>`};this.pop(`<div class="full" role="dialog" aria-label="Career"><header><div><h2>${Bi[n][1]}</h2><p class="dim">${t.rep.toLocaleString()} reputation${i&&n<8?`, ${(i[0]-t.rep).toLocaleString()} to ${i[1]}`:n===8?". Beat the Crown to become Freeway King":""}</p></div><button class="sign" data-a="closefull">Done</button></header><div class="body"><div class="statgrid" style="margin-bottom:26px">${[[`${e.wins}-${e.losses}`,"wins and losses"],[e.best,"best streak"],[`${e.pinksWon}-${e.pinksLost}`,"pinks won and lost"],[`${t.bosses.length}/11`,"bosses beaten"],[`${Math.round(r/An.length*100)}%`,"rivals beaten"],[Math.round(e.topMph)+" mph","top speed"],[Math.round(e.miles).toLocaleString(),"miles driven"],[ie(e.earned),"won racing"]].map(([l,c])=>`<div><b>${l}</b>${c}</div>`).join("")}</div>${t.crowned?'<div class="choices" style="margin-bottom:24px"><button class="sign" data-a="ngp">Start New Game Plus</button></div>':""}<div class="crewgrid">${Rs.map(l=>{const c=Zo(t,l.id);return`<section><div class="hd">${Us(l)}<div><h3>${l.name}</h3><p class="dim" style="font-size:13.5px">${l.territory}${c?"":`. Opens after ${l.after} boss${l.after>1?"es":""}`}</p></div></div><p class="dim" style="font-size:14px;margin-bottom:6px">${l.creed}</p>${An.filter(h=>h.crew===l.id).map(o).join("")}</section>`}).join("")}<section><div class="hd"><div><h3>Independents</h3><p class="dim" style="font-size:13.5px">Some only come out under the right conditions</p></div></div>${An.filter(l=>!l.crew).map(o).join("")}</section></div><h3 style="margin:26px 0 8px">Rumors</h3>${t.rumors.filter(l=>!t.beaten[l]?.w).map(l=>`<p style="padding:7px 0;border-top:1.5px solid var(--night2)">${Gn(l).rumor}</p>`).join("")}</div></div>`)}freeMenu(){const t=this.g.fd,e=(i,r,a)=>`<select data-i="fd|${i}" aria-label="${i}" style="width:100%">${r.map(([o,l])=>`<option value="${o}" ${String(a)===String(o)?"selected":""}>${l}</option>`).join("")}</select>`,n=(i,r)=>`<div style="margin-bottom:14px"><h3 style="margin-bottom:6px">${i}</h3>${r}</div>`;this.pop(`<div class="full" role="dialog" aria-label="Free drive"><header><h2>Free drive and custom race</h2><button class="btn" data-a="freeback">Back</button></header><div class="body" style="max-width:640px;width:100%;margin:0 auto">${n("Car",e("car",Oc.map(i=>[i.id,`${i.maker} ${i.name}, ${i.hp} hp`]),t.car))}${n("Build",e("stage",[[0,"Stock"],[2,"Street"],[4,"Sport"],[6,"Race"]],t.stage))}${n("Start at",e("at",this.g.net.pois.filter(i=>i.type!=="gas").map(i=>[i.id,`${i.name}, ${i.region}`]),t.at))}${n("Opponent",e("foe",[["","Nobody, just drive"],...An.map(i=>[i.id,`${i.name}, ${re(i.model).name}`])],t.foe))}${n("Time",e("hour",[[7,"Morning rush"],[12,"Noon"],[18,"Sunset"],[19.4,"Dusk"],[22,"Night"],[5.6,"First light"]],t.hour))}${n("Weather",e("wx",[["clear","Clear"],["rain","Rain"],["fog","Marine layer"]],t.wx))}${n("Traffic",e("traffic",[[0,"None"],[.4,"Light"],[1,"Normal"],[1.8,"Heavy"]],t.traffic))}${n("Damage",e("damage",[[1,"On"],[0,"Off"]],t.damage))}<button class="sign" style="width:100%" data-a="freego">Start driving</button></div></div>`)}mapSel="";mv={x:0,z:0,k:.02};map(){const t=this.g;this.pop('<div class="full" role="dialog" aria-label="Map"><header><h2>Map</h2><button class="sign" data-a="closefull">Done</button></header><canvas id="map"></canvas><div class="mapinfo"></div></div>');const e=this.over.querySelector("#map"),n=t.mapPos();this.mapSel||(this.mv={x:n.x,z:n.z,k:.022});const i=new Map;let r=0,a=0;const o=()=>this.drawMap(e);e.addEventListener("pointerdown",c=>{e.setPointerCapture(c.pointerId),i.set(c.pointerId,[c.clientX,c.clientY]),r=0,a=0}),e.addEventListener("pointermove",c=>{const h=i.get(c.pointerId);if(h){if(i.size===1&&(this.mv.x-=(c.clientX-h[0])/this.mv.k,this.mv.z-=(c.clientY-h[1])/this.mv.k,r+=Math.abs(c.clientX-h[0])+Math.abs(c.clientY-h[1])),i.set(c.pointerId,[c.clientX,c.clientY]),i.size===2){const[u,d]=[...i.values()],f=Math.hypot(u[0]-d[0],u[1]-d[1]);a&&(this.mv.k=Math.max(.004,Math.min(.35,this.mv.k*f/a))),a=f,r=99}o()}});const l=c=>{if(i.delete(c.pointerId),r<8&&c.type==="pointerup"){const h=e.getBoundingClientRect(),u=this.mv.x+(c.clientX-h.left-h.width/2)/this.mv.k,d=this.mv.z+(c.clientY-h.top-h.height/2)/this.mv.k;let f=30/this.mv.k,g="";for(const v of t.net.pois){const m=Math.hypot(v.x-u,v.z-d);m<f&&(f=m,g=v.id)}this.mapSel=g,this.mapInfo(),o()}};e.addEventListener("pointerup",l),e.addEventListener("pointercancel",l),e.addEventListener("wheel",c=>{c.preventDefault(),this.mv.k=Math.max(.004,Math.min(.35,this.mv.k*Math.exp(-c.deltaY*.0014))),o()},{passive:!1}),this.mapInfo(),requestAnimationFrame(o)}mapInfo(){const t=this.g,e=this.over.querySelector(".mapinfo");if(!e)return;const n=t.net.pois.find(r=>r.id===this.mapSel),i={garage:"Garage",dealer:n&&n.type==="dealer"?So(n.id).kind:"",gas:"Gas station",meet:"Car meet"};e.innerHTML=n?`<div><h3>${n.name}</h3><p class="dim">${i[n.type]}, ${n.region}, ${(t.distTo(n)/1609).toFixed(1)} miles</p></div><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="sign" data-a="route|${n.id}">Set route</button>${t.free?"":t.c.found.includes(n.id)?`<button class="btn" data-a="tow|${n.id}" ${t.c.cash<t.towCost(n.id)?"disabled":""}>Tow there, ${ie(t.towCost(n.id))}</button>`:'<span class="dim" style="align-self:center">Drive there once to unlock towing</span>'}</div>`:`<p class="dim">Tap a place to set a route.</p>${t.goal?'<button class="btn" data-a="route|">Clear route</button>':""}`}drawMap(t){const e=Math.min(2,devicePixelRatio||1),n=t.clientWidth,i=t.clientHeight;t.width!==n*e&&(t.width=n*e,t.height=i*e);const r=t.getContext("2d"),a=this.mv,o=this.g,l=f=>(f-a.x)*a.k+n/2,c=f=>(f-a.z)*a.k+i/2;if(r.setTransform(e,0,0,e,0,0),r.fillStyle="#1a1229",r.fillRect(0,0,n,i),r.fillStyle="#12263a",r.beginPath(),Gh.forEach(([f,g],v)=>v?r.lineTo(l(f),c(g)):r.moveTo(l(f),c(g))),r.lineTo(l(-16e4),c(-3e4)),r.lineTo(l(-16e4),c(12e4)),r.lineTo(l(6e4),c(12e4)),r.closePath(),r.fill(),a.k>.045){r.strokeStyle="#5b5077",r.lineWidth=Math.max(1,14*a.k),r.beginPath();for(const f of o.net.strips){if(f.kind==="main")continue;const g=l(f.x[0]),v=c(f.z[0]);if(!(g<-200||g>n+200||v<-200||v>i+200))for(let m=0;m<f.n;m+=2)m?r.lineTo(l(f.x[m]),c(f.z[m])):r.moveTo(l(f.x[m]),c(f.z[m]))}r.stroke()}r.lineJoin="round";for(const[f,g]of[[5.5,"#0d0818"],[3.4,"#e6dff2"]]){r.lineWidth=f*Math.max(1,Math.min(3,a.k*30)),r.strokeStyle=g;for(const v of o.net.roads){r.beginPath();for(let m=0;m<v.n;m+=a.k>.06?2:8)m?r.lineTo(l(v.cx[m]),c(v.cz[m])):r.moveTo(l(v.cx[m]),c(v.cz[m]));r.lineTo(l(v.cx[v.n-1]),c(v.cz[v.n-1])),r.stroke()}}o.path&&(r.strokeStyle="#ff3f8e",r.lineWidth=4.5,r.beginPath(),o.path.forEach(([f,g],v)=>v?r.lineTo(l(f),c(g)):r.moveTo(l(f),c(g))),r.stroke()),r.textAlign="center",r.textBaseline="middle";const h=[],u=(f,g,v,m)=>h.some(p=>Math.abs(p[0]-f)<(p[2]+v)/2&&Math.abs(p[1]-g)<(p[3]+m)/2)?!1:(h.push([f,g,v,m]),!0);for(const f of o.net.pois){if(f.type==="gas"&&a.k<.03&&f.id!==this.mapSel)continue;const g=l(f.x),v=c(f.z),m=o.free||o.c.found.includes(f.id),p=f.id===this.mapSel?13:9;r.fillStyle={gas:"#7bd389",garage:"#ffa04a",dealer:"#ffd23f",meet:"#ff3f8e"}[f.type],r.globalAlpha=m?1:.6,r.beginPath(),r.arc(g,v,p,0,7),r.fill(),r.globalAlpha=1,r.strokeStyle=f.id===this.mapSel?"#fff":"#150e22",r.lineWidth=2.5,r.stroke(),r.fillStyle="#1b1230",r.font="800 11px Overpass",r.fillText({gas:"G",garage:"H",dealer:"$",meet:"M"}[f.type],g,v+1),h.push([g,v,20,20])}for(const f of o.net.roads)for(const g of a.k>.03?[.15,.4,.65,.9]:[.5]){const v=Math.floor(f.n*g),m=l(f.cx[v]),p=c(f.cz[v]);m>-20&&m<n+20&&p>-20&&p<i+20&&u(m,p,28,28)&&jo(r,f.def.kind,f.def.ref,m,p,13)}r.font="600 13px Overpass";for(const f of Vh){const g=l(f.x),v=c(f.z)+14,m=r.measureText(f.name).width+10;g<0||g>n||v<0||v>i||!u(g,v,m,20)||(r.lineWidth=4,r.strokeStyle="#1a1229",r.strokeText(f.name,g,v),r.fillStyle="#c4bdd3",r.fillText(f.name,g,v))}const d=o.mapPos();r.save(),r.translate(l(d.x),c(d.z)),r.rotate(d.h),r.fillStyle="#ffa04a",r.strokeStyle="#fff",r.lineWidth=2.5,r.beginPath(),r.moveTo(0,-14),r.lineTo(10,11),r.lineTo(0,5),r.lineTo(-10,11),r.closePath(),r.fill(),r.stroke(),r.restore()}input(t,e,n){const i=this.g,[r,a]=t.split("|");if(r==="setup"){const o=qe(i.c);o.setup[a]=+e,this.live.querySelector(`#v-${a}`).textContent=Pa.find(c=>c.k===a).fmt(+e);const l=this.live.querySelector(".spec");if(l){const c=document.createElement("div");c.innerHTML=this.build(o),l.innerHTML=c.querySelector(".spec").innerHTML}i.save()}else r==="vol"||r==="music"?(i.set[r]=+e,n.previousElementSibling.querySelector(".num").textContent=Di(+e)+"%",i.applySet()):r==="fd"&&(i.fd[a]=isNaN(+e)||e===""?e:+e)}refresh(){this.screen==="garage"?this.garage():this.screen.startsWith("dealer")&&this.dealer(this.screen.split("|")[1])}act(t,e){const n=this.g,i=n.c,r=i?.active??"";switch(t){case"pause":n.pause();break;case"close":this.closeOver(),n.resume();break;case"closefull":this.closeOver(),n.mode==="drive"&&n.resume();break;case"setdone":this.closeOver(),n.mode==="drive"&&this.pause();break;case"continue":n.continueCareer();break;case"new":e[0]==="1"?this.confirm("Start over? Your current career will be erased.","Start over","newyes"):n.newCareer();break;case"newyes":this.closeOver(),n.newCareer();break;case"free":this.freeMenu();break;case"freeback":this.closeOver(),n.mode==="drive"&&n.pause();break;case"freego":this.closeOver(),n.startFree();break;case"settings":this.settings();break;case"quit":n.quit();break;case"photo":this.closeOver(),n.resume(),n.hud.off=!0,document.body.dataset.photo="1",this.root.style.visibility="hidden";break;case"opt":{let a=e[1];a=a==="true"?!0:a==="false"?!1:isNaN(+a)?a:+a,n.set[e[0]]=a,n.applySet();const o=this.over.querySelector(".body")?.scrollTop??0;this.settings(),this.over.querySelector(".body").scrollTop=o;break}case"tab":this.tab=e[0],this.garage(),this.live.querySelector(".body").scrollTop=0,this.live.querySelector(".tabs .on")?.scrollIntoView({inline:"center",block:"nearest"});break;case"cat":this.cat=e[0],this.garage();break;case"ptab":this.paintTab=e[0],this.garage();break;case"pick":i.active=e[0],this.garage(),n.save();break;case"fit":this.res(zg(i,r,e[0],+e[1])),this.garage();break;case"unfit":this.res(Og(i,r,e[0])),this.garage();break;case"fix":this.res(Bg(i,r,e[0])),this.garage();break;case"stocksetup":Object.assign(qe(i).setup,{final:1,spread:1,ride:0,springF:1,springR:1,arbF:1,arbR:1,camber:.5,toe:0,bias:.62,boost:1}),this.garage();break;case"bigger":this.res(Hg(i)),this.garage();break;case"rest":n.rest(+e[0]),this.garage();break;case"asksell":{const a=i.cars.find(o=>o.uid===e[0]);this.confirm(`Sell the ${a.year} ${re(a.model).name} for ${ie(bs(a))}?`,"Sell it","sell|"+e[0],"Keep it");break}case"sell":this.closeOver(),this.res(Fg(i,e[0])),this.refresh();break;case"look":{const a={paint:250,finish:120,stripe:150,kit:900,wing:350,hood:300,wheel:450,rim:90,tint:80,glow:220},o=qe(i),l=e[1]===""?"":isNaN(+e[1])?e[1]:+e[1];if(o.look[e[0]]===l)break;const c=l===""||l===0&&e[0]!=="wheel"?0:a[e[0]];if(i.cash<c){this.toast(`You are ${ie(c-i.cash)} short.`);break}i.cash-=c,i.stats.spent+=c,o.look[e[0]]=l,e[0]==="paint"&&(o.color=l),n.save(),this.garage();break}case"plate":{const a=this.live.querySelector("#plate").value.toUpperCase().replace(/[^A-Z0-9 ]/g,"").slice(0,7),o=qe(i);if(!a||a===o.look.plate)break;if(i.cash<40){this.toast("Plates cost $40.");break}i.cash-=40,o.look.plate=a,n.save(),this.garage();break}case"see":this.sel=+e[0],this.line="",this.dealer(this.screen.split("|")[1]),this.live.querySelector(".body").scrollTop=0;break;case"inspect":{const a=this.listing[this.sel];if(i.cash<60)break;i.cash-=60,a.inspected=!0,i.market[this.screen.split("|")[1]].inspected.push(a.car.uid),n.save(),this.refresh();break}case"offer":{const a=this.listing[this.sel],o=kg(a,Math.round(a.price*+e[0]/10)*10);this.line=o.line,n.snd.ui(o.ok),this.refresh();break}case"askbuy":{const a=this.listing[this.sel];this.confirm(`Buy the ${a.car.year} ${re(a.car.model).name} for ${ie(a.price)}? That leaves you ${ie(i.cash-a.price)}.`,"Buy it","buy","Keep looking"),this.over.querySelector(".btn.red").className="sign";break}case"buy":{this.closeOver();const a=this.screen.split("|")[1];this.res(Ng(i,this.listing[this.sel],a))&&(this.sel=0,this.line="",n.bought());break}case"test":n.testDrive(this.listing[this.sel],this.screen.split("|")[1]);break;case"leave":n.leave();break;case"drive":n.leave();break;case"poi":n.enterPoi(e[0]);break;case"fuel":n.refuel(),this.closeOver(),this.screen==="garage"?this.garage():n.resume();break;case"ask":n.askAround(),this.meet();break;case"propose":{const a={type:e[0],amount:+e[1],mode:e[2]},o=n.rival.r,l=Lc(i,o,a,qe(i));l.kind==="accept"?n.startRace(l.stake):l.kind==="counter"?this.challenge(o,l.line,l.stake):this.challenge(o,l.line);break}case"pinks":{const a=n.rival.r,o=Lc(i,a,{type:"pink",amount:0,mode:"spirit"},qe(i));o.kind==="accept"?this.pinks(a):this.challenge(a,o.line,o.stake);break}case"rechal":this.challenge(n.rival.r);break;case"race":n.startRace({type:e[0],amount:+e[1],mode:e[2]});break;case"nochal":this.closeOver(),n.decline();break;case"aftrace":this.closeOver(),n.afterRace();break;case"career":this.career();break;case"map":this.map();break;case"route":n.setGoal(e[0]),this.closeOver(),n.mode==="drive"?n.resume():this.toast(e[0]?"Route set.":"Route cleared.");break;case"tow":this.closeOver(),n.tow(e[0]);break;case"towhome":this.closeOver(),n.tow("home");break;case"ngp":this.closeOver(),n.ngPlus();break}}}const Da={low:{radius:3,far:9e3,density:.55,bloom:!1,dpr:1,traffic:18},medium:{radius:5,far:15e3,density:.85,bloom:!1,dpr:1.5,traffic:28},high:{radius:7,far:18e3,density:1,bloom:!0,dpr:2,traffic:40}},zc=["Chase","Far chase","Hood","Bumper","Cockpit","Cinematic"];class rv{c=null;net;world;sky;fleet;room;traffic;gps;hud;ui;ctl;snd=new tv;r;scene=new Es;cam=new De(60,1,.35,18e3);mode="load";paused=!1;free=!1;me;mesh=null;rival=null;race=null;stake=null;goal=null;legs=null;path=null;test=null;place="";set={quality:"auto",kmh:!1,auto:!0,tcs:!0,stability:!0,lane:!0,autogas:!1,vol:.8,music:.4,station:1,cam:0,mirrors:!0};fd={car:"suprema",stage:2,at:"meet-irv",foe:"",hour:19.4,wx:"clear",traffic:1,damage:1};comp=null;q=Da.medium;last=0;inp={throttle:0,brake:0,steer:0,handbrake:!1};spot=new wh("#fff2da",0,90,.5,.75,1.1);flashT=0;director=5;toastS="";toastE=0;navT=0;saveT=0;camP=new H;camH=0;shake=0;near=null;under=0;slow=0;frames=0;built;meCar;titleT=0;tstrip=0;wrongT=0;cock;cw;region="";stuck=0;fps=60;rgn;async boot(){try{Object.assign(this.set,JSON.parse(localStorage.getItem("fk-settings")??"{}"))}catch{}this.ui=new sv(this),this.ui.root.insertAdjacentHTML("beforeend",'<div class="load"><div><img src="../logo.webp" alt="Freeway Kings"><i><b></b></i><p class="dim">Paving 421 miles of freeway</p></div></div>');const t=this.ui.root.querySelector(".load b"),e=l=>(t.style.width=l+"%",new Promise(c=>setTimeout(c,30)));await e(10);try{await Promise.all([document.fonts.load("700 20px Overpass"),document.fonts.load('700 20px "Saira Condensed"'),document.fonts.load('20px "Permanent Marker"')])}catch{}const n=document.getElementById("gl");try{this.r=new z0({canvas:n,antialias:!0,powerPreference:"high-performance"})}catch{this.ui.root.querySelector(".load p").textContent="This browser could not start 3D graphics. Turn on hardware acceleration or try another browser.";return}this.r.toneMapping=Co,this.r.info.autoReset=!0,n.addEventListener("webglcontextlost",l=>{l.preventDefault(),this.ui.toast("Graphics were interrupted. Reload to continue. Your career is saved.")}),await e(25),this.net=new rg,await e(60),this.gps=new Pg(this.net),this.traffic=new Mg(this.net),this.pickQuality(),this.sky=new xg(this.scene,this.r),this.world=new mg(this.net,this.q),this.scene.add(this.world.root),this.fleet=new yg,this.scene.add(this.fleet.group,this.spot,this.spot.target,this.glowL),this.room=new wg(this.r),await e(80),this.hud=new ev(document.getElementById("hud"),this.net,this.world.segs),this.ctl=new Jg(n),this.ctl.bindTouch(this.ui.root),this.cockpit(),this.world.onRebase=(l,c)=>{this.camP.x-=l,this.camP.z-=c},this.applySet(),this.me=new Ca(Rn(Cg("s240"))),addEventListener("resize",()=>this.size()),addEventListener("orientationchange",()=>setTimeout(()=>this.size(),250)),document.addEventListener("visibilitychange",()=>{document.hidden?(this.mode==="drive"&&!this.paused&&this.pause(),this.save(!0),this.snd.ctx?.suspend()):this.snd.ctx?.resume()});const i=()=>{document.body.dataset.photo&&(delete document.body.dataset.photo,this.hud.off=!1,this.ui.root.style.visibility="")};addEventListener("pointerdown",()=>{i(),this.snd.init()}),addEventListener("keydown",()=>this.snd.init());let r=0,a=0,o=!1;n.addEventListener("pointerdown",l=>{if(o=!0,r=l.clientX,a=l.clientY,this.mode==="drive"&&this.hud.hit){const c=this.hud.hit;l.clientX>c.x-12&&l.clientX<c.x+c.w+12&&l.clientY>c.y-12&&l.clientY<c.y+c.h+12&&this.ctl.push(this.near?"use":"flash")}}),addEventListener("pointermove",l=>{o&&this.mode==="menu"&&(this.room.drag(l.clientX-r,l.clientY-a),r=l.clientX,a=l.clientY)}),addEventListener("pointerup",()=>o=!1),this.size(),await this.toTitle(),await e(100),this.ui.root.querySelector(".load").remove(),this.last=performance.now(),requestAnimationFrame(this.loop)}pickQuality(){const t=new URLSearchParams(location.search).get("q"),e=matchMedia("(pointer:coarse)").matches;let n=t&&Da[t]?t:this.set.quality!=="auto"?this.set.quality:e?"medium":"high";this.q={...Da[n]},e&&(this.q.dpr=Math.min(this.q.dpr,1.6),n==="medium"&&(this.q.radius=4,this.q.traffic=24))}applySet(){try{localStorage.setItem("fk-settings",JSON.stringify(this.set))}catch{}const t=this.q;this.pickQuality(),this.world&&(JSON.stringify(t)!==JSON.stringify(this.q)&&(this.world.q=this.q,this.world.clear(),this.size()),this.traffic.max=this.q.traffic),this.snd.volumes(this.set.vol,this.set.music),this.snd.station=this.set.station,this.ctl&&(this.ctl.autoGas=this.set.autogas),this.me&&this.assist()}assist(){Object.assign(this.me.assists,Ch,{auto:this.set.auto,tcs:this.set.tcs,stability:this.set.stability?1:.15,lane:this.set.lane?1:0})}size(){const t=innerWidth,e=innerHeight;if(this.r.setPixelRatio(Math.min(this.q.dpr,devicePixelRatio||1)),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.far=this.q.far,this.cam.updateProjectionMatrix(),this.hud.resetInsets(),this.hud.size(t,e),this.comp?.dispose(),this.comp=null,this.q.bloom){const n=new je(t,e,{type:cn,samples:4});this.comp=new Q0(this.r,n),this.comp.setPixelRatio(this.r.getPixelRatio()),this.comp.setSize(t,e),this.comp.addPass(new tg(this.scene,this.cam)),this.comp.addPass(new Eh({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D tDiffuse;varying vec2 u;void main(){vec3 c=texture2D(tDiffuse,u).rgb;gl_FragColor=vec4(c.r+c.g+c.b>=0.?min(c,vec3(24.)):vec3(0.),1.);}"})),this.comp.addPass(new Yi(new Nt(t/2,e/2),.42,.55,.82)),this.comp.addPass(new ig)}}setMode(t){this.mode=t,document.body.dataset.mode=t,t!=="drive"&&(this.hud.clear(),this.snd.quiet()),this.touchUi()}touchUi(){this.ui.root.classList.toggle("show-touch",this.mode==="drive"&&!this.paused&&this.ctl.device==="touch")}async toTitle(){this.save(!0),this.free=!1,this.setMode("title"),this.paused=!1,this.endRival(),this.dropMesh(),this.c=null;const t=await Ic();this.ui.clear(),this.ui.title(!!t&&(t.cars.length>0||t.stats.wins>0));const e=this.net.carriage(0,1);this.tstrip=e.id,this.titleT=47e3,this.traffic.clear()}async quit(){this.ui.closeOver(),await this.toTitle()}newCareer(){Zg(),this.c=To(),this.free=!1,this.save(!0),this.ui.clear(),this.enterPoi("budget"),this.ui.toast("You have $7,500. Pick your first car.")}async continueCareer(){const t=await Ic();if(!t)return this.newCareer();this.c=t,this.free=!1,this.ui.clear(),qe(t)?this.enterPoi("home"):this.enterPoi("budget")}ngPlus(){const t=this.c;this.c=Xg(t,t.cars.slice(0,3).map(e=>e.uid)),this.save(!0),this.enterPoi("home")}save(t=!1){!this.c||this.free||(t||performance.now()-this.saveT>1500?(this.saveT=performance.now(),Kg(this.c)):(clearTimeout(this.pend),this.pend=window.setTimeout(()=>this.save(!0),1600)))}pend=0;clock(){const t=this.c?.minute??0,e=Math.floor(t/60)%24,n=Math.floor(t%60);return`${e%12||12}:${String(n).padStart(2,"0")} ${e<12?"am":"pm"}`}poi(t){return this.net.pois.find(e=>e.id===t)}enterPoi(t){const e=this.poi(t),n=this.c;if(this.syncCar(),n.found.includes(t)||n.found.push(t),n.pos=null,this.near=null,this.place=e.name,this.here=t,e.type==="gas"){this.paused=!0,this.ui.gas();return}if(e.type==="meet"){this.paused=!0,this.askAround(!1),this.ui.meet();return}this.endRival(),this.setMode("menu"),this.paused=!1,this.goal=this.goal?.id===t?null:this.goal,this.ui.clear(),e.type==="garage"?(this.ui.tab="cars",this.ui.garage()):(this.ui.sel=0,this.ui.line="",this.ui.dealer(t)),this.save(!0)}here="home";stock(t){const e=this.c,n=Dh(e);let i=e.market[t];(!i||i.period!==n)&&(i=e.market[t]={period:n,sold:[],inspected:[]});const r=`${t}:${n}`;return this.stockKey!==r&&(this.stockKey=r,this.stockL=Ug(t,n)),this.stockL.filter(a=>(a.inspected=i.inspected.includes(a.car.uid),!i.sold.includes(a.car.uid)))}stockKey="";stockL=[];bought(){const t=this.c;t.intro===0?(t.intro=1,this.ui.clear(),this.leave(),this.say("Get on the 5 and look for Late Fee. Flash your lights to race.",7)):this.ui.dealer(this.here)}leave(){const t=this.c,e=qe(t);if(!e){this.ui.toast("You need a car first.");return}this.ui.clear();const n=this.poi(this.here);this.startAt(n,e)}startAt(t,e){this.useCar(e);const n=this.net.strips[t.strip],i=this.net.at(n,n.len/2);this.me.place(this.net,n,n.len/2,0,0),this.me.x=i.x,this.me.z=i.z,this.me.h=t.heading+Math.PI,this.me.y=t.y,this.me.locate(this.net),this.beginDrive()}useCar(t){this.meCar=t;const e=Rn(Li(t));this.me=new Ca(e),this.assist(),this.me.fuel=this.c.fuel[t.uid]??45,this.me.limp=t.cond.engine<.07,this.dropMesh(),this.mesh=new bo(re(t.model),t.look),this.scene.add(this.mesh.group),this.snd.setEngine(re(t.model).eng),this.built={cond:""}}dropMesh(){this.mesh&&(this.scene.remove(this.mesh.group),this.mesh.dispose(),this.mesh=null),this.cock.visible=!1}beginDrive(){this.setMode("drive"),this.frames=0,this.rgn=vs(this.me.x,this.me.z),this.paused=!1,this.traffic.clear(),this.world.update(this.me.x,this.me.z,0,0,0,40),this.camH=this.me.h,this.camP.set(this.me.x-this.world.ox-Math.sin(this.me.h)*9,this.me.y+3,this.me.z-this.world.oz+Math.cos(this.me.h)*9),this.sky.update(this.c.minute,this.c.weather,1,this.coast(),this.r,!0),this.director=4,this.touchUi(),this.goal&&this.plan(),this.ctl.drain()}startFree(){this.syncCar();const t=this.fd;this.endRival(),this.free=!0;const e=this.c=To();e.cash=0,e.minute=t.hour*60,e.weather=t.wx,e.found=this.net.pois.map(a=>a.id);const n=re(t.car),i=new zi(Oi(t.car)),r={uid:"free",model:t.car,year:n.years[1],miles:1e3,color:"#1746b4",look:{...As("#1746b4",i),plate:"SOCALR",wing:+t.stage>3?1:0,kit:+t.stage>3?1:0},cond:{engine:1,trans:1,susp:1,body:1,tires:1},parts:{...Ao[+t.stage]},setup:{...Ls,camber:+t.stage?2:.5},accidents:0,owners:1,story:"",wins:0,paid:0};e.cars=[r],e.active="free",this.ui.clear(),this.here=t.at,this.goal=null,this.path=this.legs=null,this.startAt(this.poi(t.at),r),t.foe&&this.say(`${Gn(t.foe).name} is waiting on the freeway. Get on and flash your lights.`,6)}testDrive(t,e){this.ui.clear(),this.test={t:90,id:e},this.here=e,this.startAt(this.poi(e),structuredClone(t.car))}pause(){this.mode!=="drive"||this.ui.overOpen||(this.paused=!0,this.snd.quiet(),this.touchUi(),this.ui.pause(),this.save(!0))}resume(){this.mode==="drive"?(this.paused=!1,this.last=performance.now(),this.touchUi(),this.ctl.drain()):this.ui.refresh()}say(t,e=3){this.toastS=t,this.toastE=performance.now()+e*1e3}mapPos(){if(this.mode==="drive")return{x:this.me.x,z:this.me.z,h:this.me.h};const t=this.poi(this.here);return{x:t.x,z:t.z,h:t.heading+Math.PI}}distTo(t){const e=this.mapPos();return Math.hypot(t.x-e.x,t.z-e.z)*1.15}towCost(t){return this.c.cash<40?0:Math.round((25+this.distTo(this.poi(t))/1609*3)/5)*5}tow(t){const e=this.c,n=Math.min(e.cash,this.towCost(t));if(this.race){this.ui.toast("Finish the race first."),this.resume();return}if(e.cash-=n,this.pass(20),this.test=null,["gas","meet"].includes(this.poi(t).type)){this.here=t;const i=qe(e);if(!i)return this.enterPoi("budget");this.syncCar(),this.ui.clear(),this.startAt(this.poi(t),i),e.found.includes(t)||e.found.push(t)}else this.enterPoi(t)}setGoal(t){this.goal=t?this.poi(t):null,this.plan()}plan(){const t=this.goal;if(!t){this.legs=this.path=null;return}if(this.mode!=="drive"||!this.me.hit){const e=this.poi(this.here),n=this.gps.route(e.strip,35,t.strip);this.setLegs(n);return}this.setLegs(this.gps.route(this.me.hit.strip.id,this.me.hit.s,t.strip))}setLegs(t){if(this.legs=t,!t){this.path=null;return}const e=[];for(const n of t){const i=this.net.strips[n.strip],r=Math.max(1,Math.ceil(Math.abs(n.b-n.a)/60));for(let a=0;a<=r;a++){const o=this.net.at(i,n.a+(n.b-n.a)*a/r);e.push([o.x,o.z])}}this.path=e}pass(t){const e=this.c,n=Math.floor(e.minute/360);for(e.minute+=t;e.minute>=1440;)e.minute-=1440,e.day++;Math.floor(e.minute/360)!==n&&!this.free&&this.rollWeather()}rollWeather(){const t=this.c,e=new zi(Oi(`w${t.day}:${Math.floor(t.minute/360)}`)).next();t.weather=e<.16?"rain":e<.16+(t.minute<720?.2:.05)?"fog":"clear"}rest(t){const e=this.c;let n=t*60-e.minute;n<=0&&(n+=1440),this.pass(n),this.rollWeather(),this.save(),this.ui.toast(`${this.clock()}, day ${e.day}. ${{clear:"Clear skies.",rain:"It is raining.",fog:"The marine layer is in."}[e.weather]}`)}fuelCost(){const t=this.c,e=t.active??"",n=this.mode==="drive"?this.me.fuel:t.fuel[e]??45;return Math.min(t.cash,Math.ceil((45-n)*.9))}refuel(){const t=this.c,e=this.fuelCost(),n=this.mode==="drive"?this.me.fuel:t.fuel[t.active]??45,i=Math.min(45,n+Math.max(4,e/.9));t.cash-=e,t.fuel[t.active]=i,this.mode==="drive"&&(this.me.fuel=i),this.snd.cash(),this.save()}askAround(t=!0){const e=this.c;t&&this.pass(60);const n=An.filter(i=>!e.rumors.includes(i.id)&&!e.beaten[i.id]?.w&&(!i.crew||Zo(e,i.crew)));n.length&&e.rumors.push(n[Math.floor(Math.random()*n.length)].id),this.save()}syncCar(){if(this.mode!=="drive"||!this.meCar||!this.c)return;const t=this.meCar,e=this.me,n=this.free?+this.fd.damage:1;this.test||(this.c.fuel[t.uid]=e.fuel,t.miles+=Math.round(e.odo/1609),this.c.stats.miles+=e.odo/1609),n&&(t.cond.engine=Math.max(.04,t.cond.engine-e.engDamage),t.cond.body=Math.max(.05,t.cond.body-e.bodyDamage),t.cond.susp=Math.max(.1,t.cond.susp-e.bodyDamage*.4),t.cond.tires=Math.max(.02,t.cond.tires-e.tireWear)),e.odo=e.engDamage=e.bodyDamage=e.tireWear=0;const i=Rn(Li(t));e.spec=i,e.limp=t.cond.engine<.07}coast(){return Math.max(0,1-ur(this.me?.x??0,this.me?.z??0)/14e3)}direct(t){const e=this.c,n=this.me,i=n.hit;if(this.rival){const c=this.rival,h=Math.hypot(c.drv.car.x-n.x,c.drv.car.z-n.z);c.cd-=t,c.age+=t,!this.race&&(h>1500||c.age>240&&h>500)&&this.endRival();return}if(this.test||!i||i.strip.kind!=="main"||(this.director-=t*(n.vx>15?1:.2),this.director>0))return;this.director=6;const r=vs(n.x,n.z).name;let a=null;if(this.free){if(!this.fd.foe)return;a=Gn(this.fd.foe)}else{const c=An.filter(f=>kh(e,f,r)),h=c.map(f=>(f.boss?7:f.ghost?.5:f.crew?1.5:1.6)*(e.beaten[f.id]?.w?.22:1.4)),u=h.reduce((f,g)=>f+g,0);if(!c.length)return;let d=Math.random()*u;a=c.find((f,g)=>(d-=h[g])<=0)??c[0],e.stats.wins===0&&!e.beaten.latefee&&c.some(f=>f.id==="latefee")&&(a=Gn("latefee"))}const o=i.strip,l=i.s+330+Math.random()*140;l>o.len-500||this.spawnRival(a,o.id,l)}spawnRival(t,e,n){this.endRival();const i=this.c,r=new Ca(Rn(Jo(t,i.ngp))),a=new Pc(r,this.net,t.skill,t.aggro),o=this.net.strips[e];a.cruise=27.5,a.start(o,n,Math.min(o.lanes-1,1+Math.floor(Math.random()*2)),27),this.traffic.cars=this.traffic.cars.filter(h=>h.st!==o||Math.abs(h.s-n)>25);const l={...As(t.color,new zi(Oi(t.id))),wing:t.wing??0,kit:t.stage>3?1:0,tint:.8,plate:t.name.replace(/[^A-Za-z0-9]/g,"").toUpperCase().slice(0,7),glow:t.boss?dr(t.crew)?.color??"":""},c=new bo(re(t.model),l);this.scene.add(c.group),this.rival={r:t,drv:a,mesh:c,run:{x:r.x,z:r.z,strip:o,s:n,trail:[o.id],progress:0,sp:100},seen:!1,cd:0,age:0},this.snd.setRival(re(t.model).eng)}endRival(){this.rival&&(this.scene.remove(this.rival.mesh.group),this.rival.mesh.dispose(),this.snd.setRival(null),this.rival=null),this.race=null,this.stake=null}rivalDist(){const t=this.rival.drv.car;return Math.hypot(t.x-this.me.x,t.z-this.me.z)}canRace(){const t=this.me.hit?.strip.kind;return!!this.rival&&!this.race&&this.rival.cd<=0&&this.rivalDist()<95&&(t==="main"||t==="conn")&&this.me.vx>9}flash(){if(this.flashT=.45,this.snd.flash(),this.canRace()){this.paused=!0,this.snd.quiet(),this.touchUi();const t=this.rival.r;this.c.met.includes(t.id)||this.c.met.push(t.id),setTimeout(()=>{this.rival?.r===t&&this.paused&&this.ui.challenge(t)},260)}}decline(){this.rival&&(this.rival.cd=12),this.resume()}holdV=0;startRace(t){const e=this.rival;this.holdV=this.me.vx,this.ui.closeOver(),this.stake=t;const n=this.me.hit,i={x:this.me.x,z:this.me.z,strip:n.strip,s:n.s,trail:[n.strip.id],progress:0,sp:100};this.race=new Ur(t.mode,i,e.run,this.net),e.drv.cruise=Math.max(24,Math.min(34,this.me.vx)),this.resume(),this.snd.beep(),this.say(t.mode==="spirit"?"Get ahead and stay ahead":"First to three miles wins",3)}finish(){const t=this.race,e=this.rival,n=t.done==="me";this.paused=!0,this.snd.quiet(),this.touchUi(),e.drv.racing=!1,e.drv.cruise=27,e.cd=25,e.age=100;let i;this.syncCar(),this.free?i={won:n,cash:0,rep:0,line:n?e.r.lose:e.r.win,unlocked:[]}:(i=$g(this.c,e.r,this.stake,n,this.rgn.name),this.save(!0)),this.race=null,this.stake=null,this.lostCar=!!i.lost,n&&this.snd.cash(),i.gained&&this.endRival(),this.ui.result(e.r,i,t.why),this.director=14}lostCar=!1;afterRace(){this.lostCar?(this.lostCar=!1,this.meCar=null,this.enterPoi("home")):this.resume()}loop=t=>{requestAnimationFrame(this.loop);const e=Math.min(.1,(t-this.last)/1e3);this.last=t;const n=Math.min(.05,e);if(!(n<=0)){this.fps+=(1/Math.max(.001,e)-this.fps)*.05;for(const i of this.ctl.drain())this.action(i);if(this.mode==="menu"){this.ctl.read(n,0);const i=this.ui.rect();this.r.setClearColor("#150e22"),this.room.render(this.r,n,i);return}if(this.mode==="title")return this.titleFrame(n);if(this.mode==="drive"){if(this.paused){this.ctl.read(n,0),this.frames++,this.frames%4===0&&this.view(0,n);return}this.step(n),this.view(n,n),this.tune(e)}}};tune(t){if(!(this.set.quality!=="auto"||new URLSearchParams(location.search).has("q"))&&(this.slow=t>.026?this.slow+t:Math.max(0,this.slow-t*.7),this.slow>3.5)){this.slow=-4;const e=this.q;if(e.bloom)e.bloom=!1;else if(e.dpr>1)e.dpr=Math.max(1,e.dpr-.3);else if(e.radius>3)e.radius--,e.density*=.85;else if(e.dpr>.7)e.dpr-=.15;else return;this.world.q=e,this.size()}}action(t){if(this.mode!=="menu"&&this.mode==="drive"){if(t==="pause"){if(this.ui.overOpen){if(!this.race||this.race.count<=0){if(this.ui.root.querySelector(".result"))return;this.ui.closeOver(),this.rival&&this.rivalDist()<200&&(this.rival.cd=Math.max(this.rival.cd,4)),this.resume()}}else this.pause();return}this.paused||(t==="flash"?this.flash():t==="camera"?(this.set.cam=(this.set.cam+1)%zc.length,this.say(zc[this.set.cam]+" view",1.4),this.applySet()):t==="map"?(this.paused=!0,this.snd.quiet(),this.touchUi(),this.ui.map()):t==="use"&&this.near?this.test?this.endTest():this.enterPoi(this.near.id):t==="up"?this.inp.up=!0:t==="down"?this.inp.down=!0:t==="radio"?(this.set.station=(this.set.station+1)%wr.length,this.applySet(),this.say(this.set.station?`${wr[this.set.station].name}, ${wr[this.set.station].genre.toLowerCase()}`:"Radio off",2)):t==="hud"&&(this.hud.off=!this.hud.off))}}endTest(){const t=this.test.id;this.test=null,this.meCar=null,this.enterPoi(t)}other(t){return{x:t.x,z:t.z,y:t.y,h:t.h,speed:t.speed,L:t.spec.L,W:t.spec.W,strip:t.hit?.strip??t.strip,s:t.hit?.s??0,d:t.hit?.d??0}}step(t){const e=this.c,n=this.me,i=this.inp.up,r=this.inp.down,a=this.inp={...this.ctl.read(t,n.vx),up:i,down:r};if(this.race&&this.race.count>0&&!a.throttle&&!a.brake&&n.vx>5&&(a.throttle=n.vx<this.holdV?.7:.12),this.demo)Object.assign(a,this.demo.update(t,this.traffic,this.rival?[this.other(this.rival.drv.car)]:[],this.rival?.run.trail??[]));else if(n.assists.lane&&n.hit&&n.hit.strip.oneway&&n.vx>12){const w=n.hit,S=this.net.at(w.strip,Math.min(w.strip.len,w.s+n.vx*.55));let A=Math.atan2(S.tx,-S.tz)-n.h;if(A=Math.atan2(Math.sin(A),Math.cos(A)),Math.abs(A)<.6){const P=1-Math.min(1,Math.abs(a.steer)*1.6);a.steer=Math.max(-1,Math.min(1,a.steer+(A*5.2-n.r*.5)*P*.75))}}const o=1-this.sky.wet*.22,l={me:0,them:0},c=this.other(n),h=[c];if(this.rival&&h.push(this.other(this.rival.drv.car)),this.rgn=vs(n.x,n.z),!this.free&&!this.test)this.pass(t*.5);else if(this.test&&(this.test.t-=t,this.test.t<=0))return this.endTest();this.traffic.max=this.q.traffic,this.traffic.update(t,c,h,Math.min(1.8,_g(e.minute/60,this.rgn.zone,this.sky.wet)*(this.free?+this.fd.traffic:1)));const u=Math.max(1,Math.ceil(t*120)),d=t/u,f=n.odo,g=this.rival,v=g?.drv.car.odo??0,m=g?g.drv.update(t,this.traffic,[c],this.race?.me.trail??[],o):null;if(g&&this.race&&this.race.count>0){g.drv.racing=!1;const w=this.race.lead();g.drv.cruise=Math.max(20,Math.min(38,n.vx+Math.max(-4,Math.min(5,w*.16))))}else g&&this.race&&(g.drv.racing=!0);let p=0;for(let w=0;w<u;w++)n.step(d,{...a,up:a.up&&!w,down:a.down&&!w},this.net,o),n.wallHit>p&&(p=n.wallHit),n.blowoff>.4&&this.snd.bov(n.blowoff),n.shifted&&(this.snd.shift(),n.shifted>0&&n.spec.peakHp>220&&n.rpm>n.spec.redline*.7&&(this.pop=.16,this.snd.pop())),g&&(g.drv.car.step(d,m,this.net,o),g.drv.car.wallHit>1.5&&(l.them+=g.drv.car.wallHit*.6));this.inp.up=this.inp.down=!1,p>1&&(this.snd.crash(p),this.shake=Math.min(1,p*.09),l.me+=Math.min(16,p*1.1),this.ctl.rumble(p/10,160));for(const w of this.traffic.cars)for(const[S,A]of g?[[n,"me"],[g.drv.car,"them"]]:[[n,"me"]]){const P=Rc(S.x,S.z,S.h,S.spec.L,S.spec.W,w.x,w.z,w.h,w.L,w.W);if(!P||Math.abs(S.y-w.y)>2.5)continue;S.x+=P.nx*P.pen,S.z+=P.nz*P.pen;const T=S.velX-w.vx,M=S.velZ-w.vz,C=T*P.nx+M*P.nz;if(C<0){const I=w.type===5?.94:.55;S.setVel(S.velX-P.nx*C*I*1.15,S.velZ-P.nz*C*I*1.15),w.hit=w.type===5?.3:1.1,w.v=Math.max(0,w.v-C*.3*(Math.sin(w.h)*-P.nx+-Math.cos(w.h)*-P.nz>0?1:-.6)),l[A]+=Math.min(24,-C*1.5),S.bodyDamage+=Math.min(.1,Math.max(0,-C-2)*.006),A==="me"&&(this.snd.crash(-C),this.shake=Math.min(1,-C*.08),this.ctl.rumble(-C/9,180))}}if(g){const w=g.drv.car,S=Rc(n.x,n.z,n.h,n.spec.L,n.spec.W,w.x,w.z,w.h,w.spec.L,w.spec.W);if(S&&Math.abs(w.y-n.y)<2.5){const T=S.pen/2;n.x+=S.nx*T,n.z+=S.nz*T,w.x-=S.nx*T,w.z-=S.nz*T;const M=(n.velX-w.velX)*S.nx+(n.velZ-w.velZ)*S.nz;if(M<0){const C=M*.56;n.setVel(n.velX-S.nx*C,n.velZ-S.nz*C),w.setVel(w.velX+S.nx*C,w.velZ+S.nz*C),M<-1&&(this.snd.crash(-M),l.me+=-M*.7,l.them+=-M*.7)}}const A=w.hit;Object.assign(g.run,{x:w.x,z:w.z,strip:A?.strip??g.run.strip,s:A?.s??g.run.s});const P=this.rivalDist();!g.seen&&P<420&&(g.seen=!0,this.say(`${g.r.name} is ${Math.round(P*3.28/50)*50} ft away`,3.5)),w.vx<1&&!this.race&&g.age>20&&(g.age=300)}if(this.race){const w=this.race,S=n.hit;Object.assign(w.me,{x:n.x,z:n.z,strip:S?.strip??w.me.strip,s:S?.s??w.me.s});const A=Math.ceil(w.count);w.update(t,n.odo-f,g.drv.car.odo-v,l);const P=Math.ceil(w.count);if(A!==P&&this.snd.beep(P<=0),w.done)return this.finish();w.off>1.5&&this.say("Get back on the freeway",.5)}this.direct(t);const _=n.mph;if(!this.free&&!this.test&&_>e.stats.topMph&&(e.stats.topMph=_),this.near=null,n.vx<11&&!this.race)for(const w of this.net.pois)Math.abs(w.x-n.x)<40&&Math.hypot(w.x-n.x,w.z-n.z)<27&&(this.near=w);this.test&&this.near&&this.near.id!==this.test.id&&(this.near=null);const y=n.hit?n.hit.tx*Math.sin(n.h)-n.hit.tz*Math.cos(n.h):1;if(this.wrongT=n.hit?.strip.oneway&&y<-.4&&n.vx>4?this.wrongT+t:0,this.goal&&(this.navT-=t)<=0&&(this.navT=1,this.plan(),Math.hypot(this.goal.x-n.x,this.goal.z-n.z)<40&&(this.say(`You are at ${this.goal.name}`,3),this.goal=null,this.legs=this.path=null)),this.stuck=a.throttle>.5&&Math.abs(n.vx)<.6?this.stuck+t:0,this.stuck>4&&n.fuel>0){this.stuck=0;const w=n.strip;if(w){const S=n.hit?.s??w.len/2;n.place(this.net,w,Math.max(8,Math.min(w.len-8,S)),0,0)}}n.fuel<=0&&n.vx<3&&!this.race&&this.say("Out of gas. Pause and tow home.",1),this.region!==this.rgn.name&&(this.region&&this.save(),this.region=this.rgn.name),this.frames++,this.frames%1800===0&&(this.syncCar(),this.save()),this.frames%12===0&&(this.under=this.net.query(n.x,n.z).some(w=>w.y>n.y+4.5)?1:0);const x=Math.max(a.throttle,0);if(this.snd.drive({rpm:n.rpm,load:x,v:n.vx,boost:n.boost,turbo:n.spec.boostMax>0&&!this.meCar.parts.super,blower:!!this.meCar.parts.super,skid:Math.max(0,(n.slipR+n.slipF)*.9-.13)*(n.vx>5?1:0)+n.spin*.22+(a.brake>.9&&n.vx>12?.03:0),wet:this.sky.wet,under:!!this.under,near:Math.min(1,this.traffic.cars.filter(w=>Math.hypot(w.x-n.x,w.z-n.z)<30).length/3)}),g&&this.snd.rival){const w=g.drv.car,S=this.rivalDist(),A=Math.max(-1,Math.min(1,((w.x-n.x)*Math.cos(n.h)+(w.z-n.z)*Math.sin(n.h))/14));this.snd.rival.set(w.rpm,w.throttle,.5*Math.max(0,1-S/90)**1.6,A)}}pop=0;demo=null;rivalClass=Pc;rivalData=Gn;view(t,e){const n=this.c,i=this.me,r=this.world,a=this.rival;this.sky.update(n.minute,n.weather,t,this.coast(),this.r);const o=Math.max(this.sky.night,this.sky.wet*.55);r.update(i.x,i.z,o,this.sky.wet,t,2),this.flashT=Math.max(0,this.flashT-e),this.pop=Math.max(0,this.pop-e);const l=this.flashT>0&&Math.floor(this.flashT*9)%2===0,c=(M,C,I)=>{M.group.position.set(C.x-r.ox,C.y,C.z-r.oz),M.group.rotation.set(0,-C.h,0),M.group.rotateX(Math.atan(C.grade)),M.update(C.steer,C.vx*t,C.pitch,C.roll,C.braking>.05,o,I)};c(this.mesh,i,l),a&&c(a.mesh,a.drv.car,!1);const h=this.set.cam,u=this.ctl.back,d=Math.min(1,i.vx/85);let g=(i.vx>6?i.h+Math.atan2(i.vy,i.vx)*.55:i.h)+(u?Math.PI:0)-this.camH;g=Math.atan2(Math.sin(g),Math.cos(g)),this.camH+=u?g:g*Math.min(1,e*6.5);const v=this.mesh.group.position,m=h===4&&!u;this.mesh.body.visible=!m,this.cock.visible=m,this.shake*=Math.exp(-e*6);const p=(this.shake*.35+d*d*.012)*(matchMedia("(prefers-reduced-motion:reduce)").matches?0:1),_=(Math.random()-.5)*p,y=(Math.random()-.5)*p;let x=54+d*18;const w=new H(Math.sin(i.h),0,-Math.cos(i.h)),S=Math.atan(i.grade),A=new H;if(this.cam.aspect<1&&(x+=10),h<=1||u){const M=(h===1?8.4:5.9)+d*.9-Math.max(-.5,Math.min(.7,i.ax*.05)),C=h===1?2.7:1.75,I=-Math.sin(this.camH)*M,U=Math.cos(this.camH)*M;this.cam.position.set(v.x+I+_,v.y+C-Math.sin(S)*M*(u?-1:1)+y,v.z+U),A.set(v.x+Math.sin(this.camH)*6,v.y+(this.ctl.device==="touch"?.35:.95)+Math.sin(S)*5*(u?-1:1),v.z-Math.cos(this.camH)*6)}else if(h===5){const M=performance.now()/1e3,C=i.h+Math.PI*(.72+.5*Math.sin(M*.13)),I=6.4+Math.sin(M*.21)*1.8;this.cam.position.set(v.x+Math.sin(C)*I,v.y+.75+.8*(1+Math.sin(M*.17)),v.z-Math.cos(C)*I),A.set(v.x,v.y+.7,v.z),x=46}else{const M=h===4?-.36:0,C=h===2?i.spec.h*.3+.98:h===3?.55:1.07,I=h===2?-.35:h===3?-i.spec.L/2-.05:.28,U=Math.cos(i.h),L=Math.sin(i.h);this.cam.position.set(v.x+U*M-w.x*I+_*.4,v.y+C-Math.sin(S)*I+y*.4,v.z+L*M-w.z*I),A.copy(this.cam.position).addScaledVector(w,10),A.y+=Math.sin(S)*10-(h===4?.45:.25)+i.pitch*8,x=66+d*12,this.cw.rotation.z=-i.steer*3.2,h===4&&(this.cock.position.copy(v),this.cock.rotation.copy(this.mesh.group.rotation))}this.cam.up.set(0,1,0),(h===0||h===1)&&this.cam.up.set(Math.cos(i.h)*i.roll*-.25,1,Math.sin(i.h)*i.roll*-.25),this.cam.lookAt(A),Math.abs(this.cam.fov-x)>.05&&(this.cam.fov+=(x-this.cam.fov)*Math.min(1,e*5+(t?0:1)),this.cam.updateProjectionMatrix()),this.spot.position.set(v.x+w.x*1.9,v.y+.75,v.z+w.z*1.9),this.spot.target.position.set(v.x+w.x*32,v.y-1+Math.sin(S)*30,v.z+w.z*32),this.spot.intensity=o*120*(l?2.4:1);const P=this.rgn&&this.rgn.zone!=="hills"?.55+.45*Math.cos((i.hit?.s??0)/55*Math.PI*2):.3;this.glowL.position.set(v.x-w.x*3.2-w.z*-2.4,v.y+5,v.z-w.z*3.2+w.x*-2.4),this.glowL.intensity=o*85*P;const T=[{x:i.x,y:i.y,z:i.z,h:i.h,L:i.spec.L,W:i.spec.W,brake:i.braking>.05,blink:0,hi:l?1.5:0}];if((m||h===2||h===3)&&T.pop(),a){const M=a.drv.car;T.push({x:M.x,y:M.y,z:M.z,h:M.h,L:M.spec.L,W:M.spec.W,brake:M.braking>.05,blink:0,hi:this.race&&this.race.count>0&&Math.floor(this.race.count*5)%2?1:0})}this.paint(T,o),!this.hud.off||this.race?this.drawHud():this.hud.clear()}paint(t,e){if(this.fleet.update(this.traffic.cars,t,this.world.ox,this.world.oz,this.cam.position,e,this.sky.wet,innerHeight,this.r.getPixelRatio(),this.lampsNear()),this.sky.follow(this.cam.position),this.rain(),this.r.toneMappingExposure=1.02+this.sky.night*.28,this.r.setViewport(0,0,innerWidth,innerHeight),this.comp?this.comp.render():this.r.render(this.scene,this.cam),this.mode==="drive"&&this.set.mirrors&&!this.hud.off&&this.set.cam!==5&&!this.ctl.back){this.mir??=new Sg,this.mir.every=this.q.radius>5?1:this.q.radius>3?2:3,this.fleet.glowHeight(162*1.9);const n=this.cock.visible,i=this.rainM?.visible;this.cock.visible=!1,this.rainM&&(this.rainM.visible=!1),this.mir.render(this.r,this.scene,this.mesh.group.position,this.me.h,Math.atan(this.me.grade),this.me.spec.L,this.hud.mirrors(this.ctl.device==="touch"),innerWidth,innerHeight),this.cock.visible=n,this.rainM&&(this.rainM.visible=!!i)}}mir=null;lampsNear(){if(this.sky.wet<.05||this.mode!=="drive"||!this.me.hit)return[];const t=this.me.hit.strip,e=[];if(t.kind!=="main"||this.rgn.zone==="hills")return e;const n=this.net.roads[t.road],i=t.cs[Math.min(t.n-1,this.me.hit.seg)];for(let r=0;r<7;r++){const a=(Math.floor(i/55)+(t.dir>0?r+1:-r))*55;if(a<0||a>n.len)break;const o=Math.min(n.n-2,Math.floor(a/n.len*(n.n-1))),l=n.cx[o+1]-n.cx[o],c=n.cz[o+1]-n.cz[o],h=Math.hypot(l,c),u=a/n.len*(n.n-1)-o;for(const d of[-1,1])e.push([n.cx[o]+l*u-c/h*3.7*d-this.world.ox,n.cy[o]+12,n.cz[o]+c*u+l/h*3.7*d-this.world.oz])}return e}glowL=new qo("#ff9a48",0,26,1.4);rainM=null;rain(){const t=this.sky.wet;if(t<.05){this.rainM&&(this.rainM.visible=!1);return}if(!this.rainM){const l=new Float32Array(4200);for(let h=0;h<700;h++){const u=(Math.random()-.5)*26,d=Math.random()*13-3,f=(Math.random()-.5)*26;l.set([u,d,f,u,d+.55,f],h*6)}const c=new oe;c.setAttribute("position",new xe(l,3)),this.rainM=new G0(c,new yh({color:"#b9c6da",transparent:!0,opacity:.2,depthWrite:!1})),this.rainM.frustumCulled=!1,this.scene.add(this.rainM)}const e=this.me,n=this.rainM;n.visible=!0,n.material.opacity=.22*t,n.position.copy(this.cam.position);const i=n.geometry.attributes.position,r=this.mode==="drive"?e.velX*.012:.1,a=this.mode==="drive"?e.velZ*.012:0;for(let o=0;o<i.count;o+=2){let l=i.getY(o)-.32;l<-4&&(l+=13),i.setY(o,l),i.setXYZ(o+1,i.getX(o)+r,l+.5,i.getZ(o)+a)}i.needsUpdate=!0}cockpit(){const t=this.cock=new me,e=(o,l=.8)=>new Te({color:o,roughness:l}),n=e("#2c2d33"),i=(o,l,c,h,u,d,f=n,g=0,v=0)=>{const m=new It(new ae(o,l,c),f);return m.position.set(h,u,d),m.rotation.set(g,0,v),t.add(m),m};i(1.6,.75,.5,0,.5,-.66,n,-.06),i(1.7,.1,2,0,.2,.2),i(.42,.13,.22,-.36,.9,-.52),i(1.5,.05,.6,0,1.44,.12);for(const o of[-1,1])i(.05,.74,.05,o*.72,1.12,-.36,n,.78,o*-.14),i(.06,.62,1.9,o*.79,.56,.1);i(.21,.06,.03,.02,1.34,-.24,e("#0a0a0c",.2));const r=this.cw=new me;r.add(new It(new qi(.175,.017,10,36),e("#1b1c20",.6)));for(const o of[0,2.09,4.19]){const l=new It(new ae(.022,.165,.012).translate(0,.085,0),e("#9ba0a6",.35));l.rotation.z=o+Math.PI,r.add(l)}const a=new me;a.position.set(-.36,.88,-.2),a.rotation.x=-.38,a.add(r),t.add(a);for(const[o,l]of[[-.43,"#ffa04a"],[-.29,"#ffa04a"]]){const c=new It(new $o(.038,.045,24),new Qe({color:l}));c.position.set(o,.925,-.405),t.add(c)}t.visible=!1,this.scene.add(t)}drawHud(){const t=this.me,e=this.c,n=t.hit,i=n?.strip,r=i&&i.road>=0?this.net.roads[i.road]:null,a=this.rival,o=performance.now(),l=a?this.rivalDist():0,c=this.ctl.device==="touch";this.touchUi();const h=a?.r.crew?Rs.find(f=>f.id===a.r.crew):null,u=a?this.canRace():!1;let d;this.near?d={key:this.ctl.device==="pad"?"A":"E",text:this.test?"Bring it back":{garage:"Enter ",dealer:"Look around ",gas:"Fill up at ",meet:"Join "}[this.near.type]+this.near.name}:u&&(d={key:this.ctl.device==="pad"?"Y":"F",text:`Flash ${a.r.name}`}),this.hud.draw({mph:t.mph,kmh:this.set.kmh,rpm:t.rpm,redline:t.spec.redline,gear:t.gear,boost:t.boost,hasBoost:t.spec.boostMax>0,temp:t.temp,fuel:t.fuel/45,cash:e.cash,title:this.free?"Free drive":Bi[Ki(e)][1],clock:this.clock(),region:this.rgn?.name??"",road:i?.name??"",shieldRef:r&&i.kind==="main"?{kind:r.def.kind,ref:r.def.ref}:void 0,dir:r&&i.kind==="main"?r.def.dirs[i.dir>0?0:1]:void 0,x:t.x,z:t.z,h:t.h,rival:a&&(l<700||this.race)?{name:a.r.name,color:h?.color??a.r.color,x:a.drv.car.x,z:a.drv.car.z,dist:l,crew:h?.name??"Independent",boss:!!a.r.boss,inRange:u}:void 0,race:this.race?{me:this.race.me.sp,them:this.race.them.sp,gap:this.race.gap,count:this.race.count,mode:this.race.mode,prog:Math.max(this.race.me.progress,this.race.them.progress)/Ph,name:a.r.name,color:h?.color??a.r.color}:void 0,nav:this.legs&&this.goal?this.gps.next(this.legs):void 0,path:this.path??void 0,prompt:d,toast:o<this.toastE?this.toastS:void 0,test:this.test?.t,touch:c,npc:this.traffic.cars,pois:this.net.pois.filter(f=>Math.abs(f.x-t.x)<900&&Math.abs(f.z-t.z)<900),wrong:this.wrongT>1})}titleFrame(t){const e=this.net.strips[this.tstrip];this.titleT+=t*26,this.titleT>e.len-4e3&&(this.titleT=5e3);const n=this.net.at(e,this.titleT,e.hw[0]-7),i=this.net.at(e,this.titleT+60,0);this.me.x=n.x,this.me.z=n.z,this.sky.update(1118+this.titleT/1200%60,"clear",t,.2,this.r);const r=this.sky.night;this.world.update(n.x,n.z,r,0,t,3),this.traffic.max=this.q.traffic,this.traffic.update(t,{x:n.x,z:n.z,y:n.y,h:Math.atan2(n.tx,-n.tz),speed:26,L:4,W:2,strip:e,s:this.titleT,d:e.hw[0]+20},[],.85),this.cam.position.set(n.x-this.world.ox,n.y+3.1,n.z-this.world.oz),this.cam.lookAt(i.x-this.world.ox,i.y+3.4,i.z-this.world.oz),this.cam.fov!==58&&(this.cam.fov=58,this.cam.updateProjectionMatrix()),this.spot.intensity=0,this.paint([],r)}}const Fh=new rv;window.__fk=Fh;Fh.boot();
