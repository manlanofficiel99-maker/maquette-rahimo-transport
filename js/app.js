(()=>{var Tu=0,Ac=1,Au=2;var Vi=1,wu=2,Us=3,yi=0,zt=1,qt=2,Gi=0,Fs=1,Hi=2,wc=3,Rc=4,Ru=5;var Wi=100,Cu=101,Iu=102,Pu=103,Lu=104,Nu=200,Du=201,Uu=202,Fu=203,Cc=204,Ic=205,Ou=206,Bu=207,zu=208,ku=209,Vu=210,Gu=211,Hu=212,Wu=213,Xu=214,Ka=0,$a=1,ja=2,ms=3,Qa=4,eo=5,to=6,no=7,Io=0,Yu=1,qu=2,Xn=0,Pc=1,Lc=2,Nc=3,Dc=4,Uc=5,Fc=6,Xr=7;var Oc=300,ri=301,Mi=302,Yr=303,qr=304,ni=1e3,zn=1001,io=1002,Tt=1003,Po=1004;var Bc=1005;var jt=1006,Zu=1007;var Xi=1008;var on=1009,zc=1010,kc=1011,Os=1012,Lo=1013,Nn=1014,en=1015,Dn=1016,No=1017,Do=1018,Yi=1020,Vc=35902,Gc=35899,Hc=1021,Wc=1022,Un=1023,kn=1026,Yn=1027,Uo=1028,Fo=1029,Si=1030,Oo=1031;var Bo=1033,Zr=33776,Jr=33777,Kr=33778,$r=33779,zo=35840,ko=35841,Vo=35842,Go=35843,Ho=36196,Wo=37492,Xo=37496,Yo=37488,qo=37489,jr=37490,Zo=37491,Jo=37808,Ko=37809,$o=37810,jo=37811,Qo=37812,el=37813,tl=37814,nl=37815,il=37816,sl=37817,rl=37818,al=37819,ol=37820,ll=37821,cl=36492,hl=36494,ul=36495,dl=36283,fl=36284,Qr=36285,pl=36286;var cr=2300,so=2301,Za=2302,pc=2303,mc=2400,gc=2401,_c=2402;var Ju=3200;var ea=0,Ku=1,ai="",Pt="srgb",hr="srgb-linear",ur="linear",ut="srgb";var Ja=7680;var $u=519,ju=512,Qu=513,ed=514,Xc=515,td=516,nd=517,Yc=518,qc=519,Zc=35044;var Jc="300 es",xn=2e3,gs=2001;function wf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Rf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rf.Float16Array=Float16Array);function Cf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function id(){let i=dr("canvas");return i.style.display="block",i}var zh={},_s=null;function fr(...i){let e="THREE."+i.shift();_s?_s("log",e,...i):console.log(e,...i)}function sd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=sd(i);let e="THREE."+i.shift();if(_s)_s("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ge(...i){i=sd(i);let e="THREE."+i.shift();if(_s)_s("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function vn(...i){let e=i.join(" ");e in zh||(zh[e]=!0,We(...i))}function rd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ad={[Ka]:Ka,[ja]:to,[Qa]:Qa,[ms]:eo,[$a]:$a,[to]:ja,[no]:no,[eo]:ms},Vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kh=1234567,rr=Math.PI/180,Fi=180/Math.PI;function oi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Kc(i,e){return(i%e+e)%e}function If(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Pf(i,e,t){return i!==e?(t-i)/(e-i):0}function ar(i,e,t){return(1-t)*i+t*e}function Lf(i,e,t,n){return ar(i,e,1-Math.exp(-t*n))}function Nf(i,e=1){return e-Math.abs(Kc(i,e*2)-e)}function Df(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Uf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ff(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Of(i,e){return i+Math.random()*(e-i)}function Bf(i){return i*(.5-Math.random())}function zf(i){i!==void 0&&(kh=i);let e=kh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kf(i){return i*rr}function Vf(i){return i*Fi}function Gf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Hf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ta(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wf(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ml(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $c(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ml(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function jc(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ml(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var bi={DEG2RAD:rr,RAD2DEG:Fi,generateUUID:oi,clamp:je,euclideanModulo:Kc,mapLinear:If,inverseLerp:Pf,lerp:ar,damp:Lf,pingpong:Nf,smoothstep:Df,smootherstep:Uf,randInt:Ff,randFloat:Of,randFloatSpread:Bf,seededRandom:zf,degToRad:kf,radToDeg:Vf,isPowerOfTwo:Gf,ceilPowerOfTwo:Hf,floorPowerOfTwo:ta,setQuaternionFromProperEuler:Wf,normalize:jc,denormalize:$c},le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),T=Math.sin(v);m=Math.sin(m*v)/T,o=Math.sin(o*v)/T,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gl.copy(this).projectOnVector(e),this.sub(Gl)}reflect(e){return this.sub(Gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gl=new L,Vh=new sn,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],v=s[1],T=s[4],y=s[7],A=s[2],S=s[5],_=s[8];return r[0]=a*x+o*v+l*A,r[3]=a*g+o*T+l*S,r[6]=a*m+o*y+l*_,r[1]=c*x+h*v+u*A,r[4]=c*g+h*T+u*S,r[7]=c*m+h*y+u*_,r[2]=d*x+f*v+p*A,r[5]=d*g+f*T+p*S,r[8]=d*m+f*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hl.makeScale(e,t)),this}rotate(e){return vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hl.makeRotation(-e)),this}translate(e,t){return vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hl=new Ke,Gh=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xf(){let i={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hr]:{primaries:e,whitePoint:n,transfer:ur,toXYZ:Gh,fromXYZ:Hh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:Gh,fromXYZ:Hh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}var st=Xf();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ki,ro=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ki===void 0&&(Ki=dr("canvas")),Ki.width=e.width,Ki.height=e.height;let s=Ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ti(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ti(t[n]/255)*255):t[n]=ti(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yf=0,xs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wl(s[a].image)):r.push(Wl(s[a]))}else r=Wl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var qf=0,Xl=new L,Qt=class i extends Vn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zn,s=zn,r=jt,a=Xi,o=Un,l=on,c=i.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=oi(),this.name="",this.source=new xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ni:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ni:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Oc;Qt.DEFAULT_ANISOTROPY=1;var _t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=je(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,y=(f+1)/2,A=(m+1)/2,S=(h+d)/4,_=(u+x)/4,b=(p+g)/4;return T>y&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=S/n,r=_/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ao=class extends Vn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends ao{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pr=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,g)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/$i.setFromMatrixColumn(e,0).length(),r=1/$i.setFromMatrixColumn(e,1).length(),a=1/$i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zf,e,Jf)}lookAt(e,t,n){let s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ui.crossVectors(n,ln),ui.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ui.crossVectors(n,ln)),ui.normalize(),ma.crossVectors(ln,ui),s[0]=ui.x,s[4]=ma.x,s[8]=ln.x,s[1]=ui.y,s[5]=ma.y,s[9]=ln.y,s[2]=ui.z,s[6]=ma.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],T=n[7],y=n[11],A=n[15],S=s[0],_=s[4],b=s[8],I=s[12],w=s[1],D=s[5],z=s[9],P=s[13],k=s[2],C=s[6],B=s[10],O=s[14],W=s[3],V=s[7],J=s[11],$=s[15];return r[0]=a*S+o*w+l*k+c*W,r[4]=a*_+o*D+l*C+c*V,r[8]=a*b+o*z+l*B+c*J,r[12]=a*I+o*P+l*O+c*$,r[1]=h*S+u*w+d*k+f*W,r[5]=h*_+u*D+d*C+f*V,r[9]=h*b+u*z+d*B+f*J,r[13]=h*I+u*P+d*O+f*$,r[2]=p*S+x*w+g*k+m*W,r[6]=p*_+x*D+g*C+m*V,r[10]=p*b+x*z+g*B+m*J,r[14]=p*I+x*P+g*O+m*$,r[3]=v*S+T*w+y*k+A*W,r[7]=v*_+T*D+y*C+A*V,r[11]=v*b+T*z+y*B+A*J,r[15]=v*I+T*P+y*O+A*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],v=l*f-c*d,T=o*f-c*u,y=o*d-l*u,A=a*f-c*h,S=a*d-l*h,_=a*u-o*h;return t*(x*v-g*T+m*y)-n*(p*v-g*A+m*S)+s*(p*T-x*A+m*_)-r*(p*y-x*S+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],v=t*o-n*a,T=t*l-s*a,y=t*c-r*a,A=n*l-s*o,S=n*c-r*o,_=s*c-r*l,b=h*x-u*p,I=h*g-d*p,w=h*m-f*p,D=u*g-d*x,z=u*m-f*x,P=d*m-f*g,k=v*P-T*z+y*D+A*w-S*I+_*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/k;return e[0]=(o*P-l*z+c*D)*C,e[1]=(s*z-n*P-r*D)*C,e[2]=(x*_-g*S+m*A)*C,e[3]=(d*S-u*_-f*A)*C,e[4]=(l*w-a*P-c*I)*C,e[5]=(t*P-s*w+r*I)*C,e[6]=(g*y-p*_-m*T)*C,e[7]=(h*_-d*y+f*T)*C,e[8]=(a*z-o*w+c*b)*C,e[9]=(n*w-t*z-r*b)*C,e[10]=(p*S-x*y+m*v)*C,e[11]=(u*y-h*S-f*v)*C,e[12]=(o*I-a*D-l*b)*C,e[13]=(t*D-n*I+s*b)*C,e[14]=(x*T-p*A-g*v)*C,e[15]=(h*A-u*T+d*v)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,g=a*u,m=o*u,v=l*c,T=l*h,y=l*u,A=n.x,S=n.y,_=n.z;return s[0]=(1-(x+m))*A,s[1]=(f+y)*A,s[2]=(p-T)*A,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(d+m))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(p+T)*_,s[9]=(g-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=$i.set(s[0],s[1],s[2]).length(),o=$i.set(s[4],s[5],s[6]).length(),l=$i.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wn.copy(this);let c=1/a,h=1/o,u=1/l;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,t.setFromRotationMatrix(wn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=xn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===xn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===gs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=xn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===xn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===gs)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$i=new L,wn=new ot,Zf=new L(0,0,0),Jf=new L(1,1,1),ui=new L,ma=new L,ln=new L,Wh=new ot,Xh=new sn,rn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kf=0,Yh=new L,ji=new sn,Kn=new ot,ga=new L,Js=new L,$f=new L,jf=new sn,qh=new L(1,0,0),Zh=new L(0,1,0),Jh=new L(0,0,1),Kh={type:"added"},Qf={type:"removed"},Qi={type:"childadded",child:null},Yl={type:"childremoved",child:null},ql=!0,Zl=!0,At=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new rn,n=new sn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new Ke}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=ql,this.matrixWorldAutoUpdate=Zl,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis(qh,e)}rotateY(e){return this.rotateOnAxis(Zh,e)}rotateZ(e){return this.rotateOnAxis(Jh,e)}translateOnAxis(e,t){return Yh.copy(e).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qh,e)}translateY(e){return this.translateOnAxis(Zh,e)}translateZ(e){return this.translateOnAxis(Jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ga.copy(e):ga.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Js,ga,this.up):Kn.lookAt(ga,Js,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(Kn),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kh),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qf),Yl.child=e,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kh),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,$f),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,jf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zl=e}};At.DEFAULT_UP=new L(0,1,0);var Nt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},ep={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ep)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Ii={h:0,s:0,l:0};function Jl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=Kc(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Jl(a,r,e+1/3),this.g=Jl(a,r,e),this.b=Jl(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=od[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return st.workingToColorSpace(Ht.copy(this),e),Math.round(je(Ht.r*255,0,255))*65536+Math.round(je(Ht.g*255,0,255))*256+Math.round(je(Ht.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Ht.copy(this),t);let n=Ht.r,s=Ht.g,r=Ht.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Pt){st.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,s=Ht.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Rn),this.setHSL(Rn.h+e,Rn.s+t,Rn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rn),e.getHSL(Ii),Rn.s===0&&(Rn.h=Ii.h),Ii.s===0&&(Ii.h=Rn.h);let n=ar(Rn.h,Ii.h,t),s=ar(Rn.s,Ii.s,t),r=ar(Rn.l,Ii.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new ke;ke.NAMES=od;var gr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ys=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cn=new L,$n=new L,Kl=new L,jn=new L,es=new L,ts=new L,$h=new L,$l=new L,jl=new L,Ql=new L,ec=new _t,tc=new _t,nc=new _t,Ms=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Cn.subVectors(e,t),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Cn.subVectors(s,t),$n.subVectors(n,t),Kl.subVectors(e,t);let a=Cn.dot(Cn),o=Cn.dot($n),l=Cn.dot(Kl),c=$n.dot($n),h=$n.dot(Kl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ec.setScalar(0),tc.setScalar(0),nc.setScalar(0),ec.fromBufferAttribute(e,t),tc.fromBufferAttribute(e,n),nc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ec,r.x),a.addScaledVector(tc,r.y),a.addScaledVector(nc,r.z),a}static isFrontFacing(e,t,n,s){return Cn.subVectors(n,t),$n.subVectors(e,t),Cn.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Cn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;es.subVectors(s,n),ts.subVectors(r,n),$l.subVectors(e,n);let l=es.dot($l),c=ts.dot($l);if(l<=0&&c<=0)return t.copy(n);jl.subVectors(e,s);let h=es.dot(jl),u=ts.dot(jl);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(es,a);Ql.subVectors(e,r);let f=es.dot(Ql),p=ts.dot(Ql);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ts,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return $h.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector($h,o);let m=1/(g+x+d);return a=x*m,o=d*m,t.copy(n).addScaledVector(es,a).addScaledVector(ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ks),xa.subVectors(this.max,Ks),ns.subVectors(e.a,Ks),is.subVectors(e.b,Ks),ss.subVectors(e.c,Ks),!ic(tp,ns,is,ss,xa)))return!1;di.subVectors(is,ns),fi.subVectors(ss,is),Pi.subVectors(ns,ss);let t=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Pi.z,Pi.y,di.z,0,-di.x,fi.z,0,-fi.x,Pi.z,0,-Pi.x,-di.y,di.x,0,-fi.y,fi.x,0,-Pi.y,Pi.x,0];return ic(t,ns,is,ss,xa)?(va.crossVectors(di,fi),t=[va.x,va.y,va.z],ic(t,ns,is,ss,xa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qn=[new L,new L,new L,new L,new L,new L,new L,new L],In=new L,_a=new Gn,ns=new L,is=new L,ss=new L,di=new L,fi=new L,Pi=new L,Ks=new L,xa=new L,va=new L,Li=new L,tp=[1,0,0,0,1,0,0,0,1];function ic(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Li.fromArray(i,r);let o=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),l=e.dot(Li),c=t.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var It=new L,ya=new le,np=0,St=class extends Vn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:np++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zc,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=e!==void 0?ml(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$c(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jc(e,this.array)}};var Ss=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var bs=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},ip=new Gn,$s=new L,sc=new L,ii=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ip.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);let t=$s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(sc)),this.expandByPoint($s.copy(e.center).sub(sc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sp=0,_n=new ot,rc=new At,rs=new L,cn=new Gn,js=new Gn,On=new L,Ma=new L,Sa=new L,bt=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wf(e)?bs:Ss)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return rc.lookAt(e),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ma.addVectors(this.boundingBox.min,cn.min),Sa.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ma),this.boundingBox.expandByPoint(Sa)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];js.setFromBufferAttribute(o),this.morphTargetsRelative?(Ma.addVectors(cn.min,js.min),Sa.addVectors(cn.max,js.max),cn.expandByPoint(Ma),cn.expandByPoint(Sa)):(cn.expandByPoint(js.min),cn.expandByPoint(js.max))}cn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)On.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(On));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)On.fromBufferAttribute(o,c),l&&(rs.fromBufferAttribute(e,c),On.add(rs)),s=Math.max(s,n.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new St(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new L,l[I]=new L;let h=new L,u=new L,d=new L,f=new le,p=new le,x=new le,g=new L,m=new L;function v(I,w,D){c[I]=c[w]=c[D]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,w),x.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let z=1/(p.x*x.y-x.x*p.y);isFinite(z)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(z),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(z),o[I].add(g),o[w].add(g),o[D].add(g),l[I].add(m),l[w].add(m),l[D].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,w=T.length;I<w;++I){let D=T[I],z=D.start,P=D.count;for(let k=z,C=Math.min(e.count,z+P);k<C;k+=3)v(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let y=new L,A=new L,S=new L,_=new L;function b(I){S.fromBufferAttribute(s,I),_.copy(S);let w=o[I];y.copy(w),y.sub(S.multiplyScalar(S.dot(w))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),A.crossVectors(_,w);let z=A.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,z)}for(let I=0,w=n.count;I<w;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)On.fromBufferAttribute(e,t),On.normalize(),e.setXYZ(t,On.x,On.y,On.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new St(d,h,u)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zc,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function jh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=oi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var $t=new L,Es=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ml(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){fr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){fr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$c(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jc(e,this.data.array)}},ac=new L,rp=new L,ap=new Ke,Pn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ac.subVectors(n,t).cross(rp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ap.getNormalMatrix(e),s=this.coplanarPoint(ac).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},op=0,Ln=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Fs,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Ic,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ja,this.stencilZFail=Ja,this.stencilZPass=Ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Oi=class extends Ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},as,Qs=new L,os=new L,ls=new L,cs=new le,er=new le,ld=new ot,ba=new L,tr=new L,Ea=new L,Qh=new le,oc=new le,eu=new le,Ts=class extends At{constructor(e=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",as===void 0){as=new bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _r(t,5);as.setIndex([0,1,2,0,2,3]),as.setAttribute("position",new Es(n,3,0,!1)),as.setAttribute("uv",new Es(n,2,3,!1))}this.geometry=as,this.material=e,this.center=new le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),os.setFromMatrixScale(this.matrixWorld),ld.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-ls.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ta(ba.set(-.5,-.5,0),ls,a,os,s,r),Ta(tr.set(.5,-.5,0),ls,a,os,s,r),Ta(Ea.set(.5,.5,0),ls,a,os,s,r),Qh.set(0,0),oc.set(1,0),eu.set(1,1);let o=e.ray.intersectTriangle(ba,tr,Ea,!1,Qs);if(o===null&&(Ta(tr.set(-.5,.5,0),ls,a,os,s,r),oc.set(0,1),o=e.ray.intersectTriangle(ba,Ea,tr,!1,Qs),o===null))return;let l=e.ray.origin.distanceTo(Qs);l<e.near||l>e.far||t.push({distance:l,point:Qs.clone(),uv:Ms.getInterpolation(Qs,ba,tr,Ea,Qh,oc,eu,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ta(i,e,t,n,s,r){cs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(er.x=r*cs.x-s*cs.y,er.y=s*cs.x+r*cs.y):er.copy(cs),i.copy(e),i.x+=er.x,i.y+=er.y,i.applyMatrix4(ld)}var ei=new L,lc=new L,Aa=new L,wa=new L,xr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lc.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),wa.copy(this.origin).sub(lc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Aa),o=wa.dot(this.direction),l=-wa.dot(Aa),c=wa.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lc).addScaledVector(Aa,d),f}intersectSphere(e,t){if(e.radius<0)return null;ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=n.x-a.x,v=n.y-a.y,T=n.z-a.z,y=Math.abs(l),A=Math.abs(c),S=Math.abs(h),_,b,I,w,D,z,P,k,C,B,O,W;if(y>=A&&y>=S?(I=l,z=u,C=p,W=m,l>=0?(_=c,b=h,w=d,D=f,P=x,k=g,B=v,O=T):(_=h,b=c,w=f,D=d,P=g,k=x,B=T,O=v)):A>=S?(I=c,z=d,C=x,W=v,c>=0?(_=h,b=l,w=f,D=u,P=g,k=p,B=T,O=m):(_=l,b=h,w=u,D=f,P=p,k=g,B=m,O=T)):(I=h,z=f,C=g,W=T,h>=0?(_=l,b=c,w=u,D=d,P=p,k=x,B=m,O=v):(_=c,b=l,w=d,D=u,P=x,k=p,B=v,O=m)),I===0)return null;let V=_/I,J=b/I,$=1/I,se=w-V*z,Ce=D-J*z,q=P-V*C,ue=k-J*C,Me=B-V*W,Be=O-J*W,fe=Me*ue-Be*q,Ie=se*Be-Ce*Me,dt=q*Ce-ue*se;if(s){if(fe<0||Ie<0||dt<0)return null}else if((fe<0||Ie<0||dt<0)&&(fe>0||Ie>0||dt>0))return null;let he=fe+Ie+dt;if(he===0)return null;let Re=$*(fe*z+Ie*C+dt*W);return(he>0?Re<0:Re>0)?null:this.at(Re/he,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tu=new ot,Ni=new xr,Ra=new ii,nu=new L,Ca=new L,Ia=new L,Pa=new L,iu=new L,su=new L,ru=new L,La=new le,Na=new le,Da=new le,cc=new _t,Ua=new _t,au=new L,Fa=new L,at=class extends At{constructor(e=new bt,t=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ua.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(cc.fromBufferAttribute(a[c],t),o?Ua.addScaledVector(cc,u):Ua.addScaledVector(cc.sub(n),u))}n.add(Ua)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(Ra.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Ra,nu)===null||Ni.origin.distanceToSquared(nu)>(e.far-e.near)**2))&&(tu.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(tu),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,A=T;y<A;y+=3){let S=o.getX(y),_=o.getX(y+1),b=o.getX(y+2);s=Oa(this,m,e,n,c,h,u,S,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=o.getX(g),T=o.getX(g+1),y=o.getX(g+2);s=Oa(this,a,e,n,c,h,u,v,T,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,A=T;y<A;y+=3){let S=y,_=y+1,b=y+2;s=Oa(this,m,e,n,c,h,u,S,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=g,T=g+1,y=g+2;s=Oa(this,a,e,n,c,h,u,v,T,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function lp(i,e,t,n,s,r,a,o){let l;if(e.side===zt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===yi,o),l===null)return null;Fa.copy(o),Fa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Fa);return c<t.near||c>t.far?null:{distance:c,point:Fa.clone(),object:i}}function Oa(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ca),i.getVertexAttribute("position",l,Ia),i.getVertexAttribute("position",c,Pa);let h=lp(i,e,t,n,Ca,Ia,Pa,au);if(h){let u=new L;Ms.getBarycoord(au,Ca,Ia,Pa,u),s&&(i.getVertexAttribute("uv",o,La),i.getVertexAttribute("uv",l,Na),i.getVertexAttribute("uv",c,Da),h.uv=new le().addScaledVector(La,u.x).addScaledVector(Na,u.y).addScaledVector(Da,u.z)),r&&(i.getVertexAttribute("uv1",o,La),i.getVertexAttribute("uv1",l,Na),i.getVertexAttribute("uv1",c,Da),h.uv1=new le().addScaledVector(La,u.x).addScaledVector(Na,u.y).addScaledVector(Da,u.z)),a&&(i.getVertexAttribute("normal",o,iu),i.getVertexAttribute("normal",l,su),i.getVertexAttribute("normal",c,ru),h.normal=new L().addScaledVector(iu,u.x).addScaledVector(su,u.y).addScaledVector(ru,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Ms.getNormal(Ca,Ia,Pa,d.normal),h.face=d,h.barycoord=u}return h}var vr=class extends Qt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Tt,h=Tt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var As=class extends St{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hs=new ot,ou=new ot,Ba=[],lu=new Gn,cp=new ot,nr=new at,ir=new ii,Hn=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new As(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),lu.copy(e.boundingBox).applyMatrix4(hs),this.boundingBox.union(lu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),ir.copy(e.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),e.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hs),ou.multiplyMatrices(n,hs),nr.matrixWorld=ou,nr.raycast(e,Ba);for(let a=0,o=Ba.length;a<o;a++){let l=Ba[a];l.instanceId=r,l.object=this,t.push(l)}Ba.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new As(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vr(new Float32Array(s*this.count),s,this.count,Uo,en));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Di=new ii,hp=new le(.5,.5),za=new L,mi=class{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,a=new Pn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],T=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,m-p,A-v).normalize(),s[1].setComponents(c+a,f+h,m+p,A+v).normalize(),s[2].setComponents(c+o,f+u,m+x,A+T).normalize(),s[3].setComponents(c-o,f-u,m-x,A-T).normalize(),n)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,m-g,A-y).normalize();else if(s[4].setComponents(c-l,f-d,m-g,A-y).normalize(),t===xn)s[5].setComponents(c+l,f+d,m+g,A+y).normalize();else if(t===gs)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){Di.center.set(0,0,0);let t=hp.distanceTo(e.center);return Di.radius=.7071067811865476+t,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(za.x=s.normal.x>0?e.max.x:e.min.x,za.y=s.normal.y>0?e.max.y:e.min.y,za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cu=new ot,lo=class i{constructor(){this.coordinateSystem=xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new mi),n[s].setFromProjectionMatrix(cu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new mi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ws=class extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hu=new ot,xc=new xr,ka=new ii,Va=new L,yr=class extends At{constructor(e=new bt,t=new ws){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,e.ray.intersectsSphere(ka)===!1)return;hu.copy(s).invert(),xc.copy(e.ray).applyMatrix4(hu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);Va.fromBufferAttribute(u,g),uu(Va,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Va.fromBufferAttribute(u,p),uu(Va,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function uu(i,e,t,n,s,r,a){let o=xc.distanceSqToPoint(i);if(o<t){let l=new L;xc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Mr=class extends Qt{constructor(e=[],t=ri,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yn=class extends Qt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var si=class extends Qt{constructor(e,t,n=Nn,s,r,a,o=Tt,l=Tt,c,h=kn,u=1){if(h!==kn&&h!==Yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sr=class extends si{constructor(e,t=Nn,n=ri,s,r,a=Tt,o=Tt,l,c=kn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},br=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Dt=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function p(x,g,m,v,T,y,A,S,_,b,I){let w=y/_,D=A/b,z=y/2,P=A/2,k=S/2,C=_+1,B=b+1,O=0,W=0,V=new L;for(let J=0;J<B;J++){let $=J*D-P;for(let se=0;se<C;se++){let Ce=se*w-z;V[x]=Ce*v,V[g]=$*T,V[m]=k,c.push(V.x,V.y,V.z),V[x]=0,V[g]=0,V[m]=S>0?1:-1,h.push(V.x,V.y,V.z),u.push(se/_),u.push(1-J/b),O+=1}}for(let J=0;J<b;J++)for(let $=0;$<_;$++){let se=d+$+C*J,Ce=d+$+C*(J+1),q=d+($+1)+C*(J+1),ue=d+($+1)+C*J;l.push(se,Ce,ue),l.push(Ce,q,ue),W+=6}o.addGroup(f,W,I),f+=W,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Rs=class i extends bt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,x=s+1,g=new L,m=new L;for(let v=0;v<=p;v++){let T=0,y=0,A=0,S=0;if(v<=n){let I=v/n,w=I*Math.PI/2;y=-h-e*Math.cos(w),A=e*Math.sin(w),S=-e*Math.cos(w),T=I*u}else if(v<=n+r){let I=(v-n)/r;y=-h+I*t,A=e,S=0,T=u+I*d}else{let I=(v-n-r)/n,w=I*Math.PI/2;y=h+e*Math.sin(w),A=e*Math.cos(w),S=e*Math.sin(w),T=u+d+I*u}let _=Math.max(0,Math.min(1,T/f)),b=0;v===0?b=-.5/s:v===p&&(b=.5/s);for(let I=0;I<=s;I++){let w=I/s,D=w*Math.PI*2,z=Math.sin(D),P=Math.cos(D);m.x=-A*P,m.y=y,m.z=A*z,o.push(m.x,m.y,m.z),g.set(-A*P,S,A*z),g.normalize(),l.push(g.x,g.y,g.z),c.push(w+b,_)}if(v>0){let I=(v-1)*x;for(let w=0;w<s;w++){let D=I+w,z=I+w+1,P=v*x+w,k=v*x+w+1;a.push(D,z,P),a.push(z,k,P)}}}this.setIndex(a),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var un=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],g=n/2,m=0;v(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function v(){let y=new L,A=new L,S=0,_=(t-e)/n;for(let b=0;b<=r;b++){let I=[],w=b/r,D=w*(t-e)+e;for(let z=0;z<=s;z++){let P=z/s,k=P*l+o,C=Math.sin(k),B=Math.cos(k);A.x=D*C,A.y=-w*n+g,A.z=D*B,u.push(A.x,A.y,A.z),y.set(C,_,B).normalize(),d.push(y.x,y.y,y.z),f.push(P,1-w),I.push(p++)}x.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let w=x[I][b],D=x[I+1][b],z=x[I+1][b+1],P=x[I][b+1];(e>0||I!==0)&&(h.push(w,D,P),S+=3),(t>0||I!==r-1)&&(h.push(D,z,P),S+=3)}c.addGroup(m,S,0),m+=S}function T(y){let A=p,S=new le,_=new L,b=0,I=y===!0?e:t,w=y===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),p++;let D=p;for(let z=0;z<=s;z++){let k=z/s*l+o,C=Math.cos(k),B=Math.sin(k);_.x=I*B,_.y=g*w,_.z=I*C,u.push(_.x,_.y,_.z),d.push(0,w,0),S.x=C*.5+.5,S.y=B*.5*w+.5,f.push(S.x,S.y),p++}for(let z=0;z<s;z++){let P=A+z,k=D+z;y===!0?h.push(k,k+1,P):h.push(k+1,k,P),b+=3}c.addGroup(m,b,y===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wn=class i extends un{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},co=class i extends bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let T=new L,y=new L,A=new L;for(let S=0;S<t.length;S+=3)f(t[S+0],T),f(t[S+1],y),f(t[S+2],A),l(T,y,A,v)}function l(v,T,y,A){let S=A+1,_=[];for(let b=0;b<=S;b++){_[b]=[];let I=v.clone().lerp(y,b/S),w=T.clone().lerp(y,b/S),D=S-b;for(let z=0;z<=D;z++)z===0&&b===S?_[b][z]=I:_[b][z]=I.clone().lerp(w,z/D)}for(let b=0;b<S;b++)for(let I=0;I<2*(S-b)-1;I++){let w=Math.floor(I/2);I%2===0?(d(_[b][w+1]),d(_[b+1][w]),d(_[b][w])):(d(_[b][w+1]),d(_[b+1][w+1]),d(_[b+1][w]))}}function c(v){let T=new L;for(let y=0;y<r.length;y+=3)T.x=r[y+0],T.y=r[y+1],T.z=r[y+2],T.normalize().multiplyScalar(v),r[y+0]=T.x,r[y+1]=T.y,r[y+2]=T.z}function h(){let v=new L;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let y=g(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;a.push(y,1-A)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let T=a[v+0],y=a[v+2],A=a[v+4],S=Math.max(T,y,A),_=Math.min(T,y,A);S>.9&&_<.1&&(T<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,T){let y=v*3;T.x=e[y+0],T.y=e[y+1],T.z=e[y+2]}function p(){let v=new L,T=new L,y=new L,A=new L,S=new le,_=new le,b=new le;for(let I=0,w=0;I<r.length;I+=9,w+=6){v.set(r[I+0],r[I+1],r[I+2]),T.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),S.set(a[w+0],a[w+1]),_.set(a[w+2],a[w+3]),b.set(a[w+4],a[w+5]),A.copy(v).add(T).add(y).divideScalar(3);let D=g(A);x(S,w+0,v,D),x(_,w+2,T,D),x(b,w+4,y,D)}}function x(v,T,y,A){A<0&&v.x===1&&(a[T]=v.x-1),y.x===0&&y.z===0&&(a[T]=A/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new le:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new ot;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(je(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(je(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cs=class extends dn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ho=class extends Cs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var du=new L,fu=new L,hc=new Qc,uc=new Qc,dc=new Qc,Is=class extends dn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(fu.subVectors(s[0],s[1]).add(s[0]),c=fu);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(du.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=du),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),hc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,g),uc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,g),dc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(hc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),uc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),dc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(hc.calc(l),uc.calc(l),dc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function up(i,e){let t=1-i;return t*t*e}function dp(i,e){return 2*(1-i)*i*e}function fp(i,e){return i*i*e}function or(i,e,t,n){return up(i,e)+dp(i,t)+fp(i,n)}function pp(i,e){let t=1-i;return t*t*t*e}function mp(i,e){let t=1-i;return 3*t*t*i*e}function gp(i,e){return 3*(1-i)*i*i*e}function _p(i,e){return i*i*i*e}function lr(i,e,t,n,s){return pp(i,e)+mp(i,t)+gp(i,n)+_p(i,s)}var Er=class extends dn{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(lr(e,s.x,r.x,a.x,o.x),lr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uo=class extends dn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(lr(e,s.x,r.x,a.x,o.x),lr(e,s.y,r.y,a.y,o.y),lr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tr=class extends dn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends dn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ar=class extends dn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(or(e,s.x,r.x,a.x),or(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wr=class extends dn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(or(e,s.x,r.x,a.x),or(e,s.y,r.y,a.y),or(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rr=class extends dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(pu(o,l.x,c.x,h.x,u.x),pu(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},po=Object.freeze({__proto__:null,ArcCurve:ho,CatmullRomCurve3:Is,CubicBezierCurve:Er,CubicBezierCurve3:uo,EllipseCurve:Cs,LineCurve:Tr,LineCurve3:fo,QuadraticBezierCurve:Ar,QuadraticBezierCurve3:wr,SplineCurve:Rr}),mo=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new po[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new po[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Cr=class extends mo{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Tr(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ar(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Er(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Rr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Cs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gi=class extends Cr{constructor(e){super(e),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Cr().fromJSON(s))}return this}};function xp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=cd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=bp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ir(r,a,t,o,l,c,0),a}function cd(i,e,t,n,s){let r;if(s===Dp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=mu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=mu(a/n|0,i[a],i[a+1],r);return r&&Ps(r,r.next)&&(Lr(r),r=r.next),r}function Bi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ps(t,t.next)||Et(t.prev,t,t.next)===0)){if(Lr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ir(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Rp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?yp(i,n,s,r):vp(i)){e.push(l.i,i.i,c.i),Lr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Mp(Bi(i),e),Ir(i,e,t,n,s,r,2)):a===2&&Sp(i,e,t,n,s,r):Ir(Bi(i),e,t,n,s,r,1);break}}}function vp(i){let e=i.prev,t=i,n=i.next;if(Et(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&sr(s,o,r,l,a,c,p.x,p.y)&&Et(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function yp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Et(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),g=Math.max(h,u,d),m=vc(f,p,e,t,n),v=vc(x,g,e,t,n),T=i.prevZ,y=i.nextZ;for(;T&&T.z>=m&&y&&y.z<=v;){if(T.x>=f&&T.x<=x&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&sr(o,h,l,u,c,d,T.x,T.y)&&Et(T.prev,T,T.next)>=0||(T=T.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&sr(o,h,l,u,c,d,y.x,y.y)&&Et(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;T&&T.z>=m;){if(T.x>=f&&T.x<=x&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&sr(o,h,l,u,c,d,T.x,T.y)&&Et(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&sr(o,h,l,u,c,d,y.x,y.y)&&Et(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Mp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ps(n,s)&&ud(n,t,t.next,s)&&Pr(n,s)&&Pr(s,n)&&(e.push(n.i,t.i,s.i),Lr(t),Lr(t.next),t=i=s),t=t.next}while(t!==i);return Bi(t)}function Sp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Pp(a,o)){let l=dd(a,o);a=Bi(a,a.next),l=Bi(l,l.next),Ir(a,e,t,n,s,r,0),Ir(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function bp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=cd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ip(c))}s.sort(Ep);for(let r=0;r<s.length;r++)t=Tp(s[r],t);return t}function Ep(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Tp(i,e){let t=Ap(i,e);if(!t)return e;let n=dd(t,i);return Bi(n,n.next),Bi(t,t.next)}function Ap(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ps(i,t))return t;do{if(Ps(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&hd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Pr(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&wp(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function wp(i,e){return Et(i.prev,i,e.prev)<0&&Et(e.next,i,i.next)<0}function Rp(i,e,t,n){let s=i;do s.z===0&&(s.z=vc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cp(s)}function Cp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function vc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ip(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function hd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function sr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&hd(i,e,t,n,s,r,a,o)}function Pp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Lp(i,e)&&(Pr(i,e)&&Pr(e,i)&&Np(i,e)&&(Et(i.prev,i,e.prev)||Et(i,e.prev,e))||Ps(i,e)&&Et(i.prev,i,i.next)>0&&Et(e.prev,e,e.next)>0)}function Et(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ps(i,e){return i.x===e.x&&i.y===e.y}function ud(i,e,t,n){let s=Ha(Et(i,e,t)),r=Ha(Et(i,e,n)),a=Ha(Et(t,n,i)),o=Ha(Et(t,n,e));return!!(s!==r&&a!==o||s===0&&Ga(i,t,e)||r===0&&Ga(i,n,e)||a===0&&Ga(t,i,n)||o===0&&Ga(t,e,n))}function Ga(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ha(i){return i>0?1:i<0?-1:0}function Lp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ud(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Pr(i,e){return Et(i.prev,i,i.next)<0?Et(i,e,i.next)>=0&&Et(i,i.prev,e)>=0:Et(i,e,i.prev)<0||Et(i,i.next,e)<0}function Np(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function dd(i,e){let t=yc(i.i,i.x,i.y),n=yc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function mu(i,e,t,n){let s=yc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Lr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Mc=class{static triangulate(e,t,n=2){return xp(e,t,n)}},Ui=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];gu(e),_u(n,e);let a=e.length;t.forEach(gu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,_u(n,t[l]);let o=Mc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function gu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function _u(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var zi=class i extends bt{constructor(e=new gi([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Up,T,y=!1,A,S,_,b;if(m){T=m.getSpacedPoints(h),y=!0,d=!1;let K=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,K),S=new L,_=new L,b=new L}d||(g=0,f=0,p=0,x=0);let I=o.extractPoints(c),w=I.shape,D=I.holes;!Ui.isClockWise(w)&&(w=w.reverse());for(let K=0,ce=D.length;K<ce;K++){let X=D[K];Ui.isClockWise(X)&&(D[K]=X.reverse())}function P(K){let X=10000000000000001e-36,ie=K[0];for(let ne=1;ne<=K.length;ne++){let pe=ne%K.length,Ae=K[pe],De=Ae.x-ie.x,He=Ae.y-ie.y,tt=De*De+He*He,U=Math.max(Math.abs(Ae.x),Math.abs(Ae.y),Math.abs(ie.x),Math.abs(ie.y)),pt=X*U*U;if(tt<=pt){K.splice(pe,1),ne--;continue}ie=Ae}}P(w),D.forEach(P);let k=D.length,C=w;for(let K=0;K<k;K++){let ce=D[K];w=w.concat(ce)}function B(K,ce,X){return ce||Ge("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ce,X)}let O=w.length;function W(K,ce,X){let ie,ne,pe,Ae=K.x-ce.x,De=K.y-ce.y,He=X.x-K.x,tt=X.y-K.y,U=Ae*Ae+De*De,pt=Ae*tt-De*He;if(Math.abs(pt)>Number.EPSILON){let Je=Math.sqrt(U),mt=Math.sqrt(He*He+tt*tt),me=ce.x-De/Je,wt=ce.y+Ae/Je,Ve=X.x-tt/mt,Ze=X.y+He/mt,R=((Ve-me)*tt-(Ze-wt)*He)/(Ae*tt-De*He);ie=me+Ae*R-K.x,ne=wt+De*R-K.y;let M=ie*ie+ne*ne;if(M<=2)return new le(ie,ne);pe=Math.sqrt(M/2)}else{let Je=!1;Ae>Number.EPSILON?He>Number.EPSILON&&(Je=!0):Ae<-Number.EPSILON?He<-Number.EPSILON&&(Je=!0):Math.sign(De)===Math.sign(tt)&&(Je=!0),Je?(ie=-De,ne=Ae,pe=Math.sqrt(U)):(ie=Ae,ne=De,pe=Math.sqrt(U/2))}return new le(ie/pe,ne/pe)}let V=[];for(let K=0,ce=C.length,X=ce-1,ie=K+1;K<ce;K++,X++,ie++)X===ce&&(X=0),ie===ce&&(ie=0),V[K]=W(C[K],C[X],C[ie]);let J=[],$,se=V.concat();for(let K=0,ce=k;K<ce;K++){let X=D[K];$=[];for(let ie=0,ne=X.length,pe=ne-1,Ae=ie+1;ie<ne;ie++,pe++,Ae++)pe===ne&&(pe=0),Ae===ne&&(Ae=0),$[ie]=W(X[ie],X[pe],X[Ae]);J.push($),se=se.concat($)}let Ce;if(g===0)Ce=Ui.triangulateShape(C,D);else{let K=[],ce=[];for(let X=0;X<g;X++){let ie=X/g,ne=f*Math.cos(ie*Math.PI/2),pe=p*Math.sin(ie*Math.PI/2)+x;for(let Ae=0,De=C.length;Ae<De;Ae++){let He=B(C[Ae],V[Ae],pe);Ie(He.x,He.y,-ne),ie===0&&K.push(He)}for(let Ae=0,De=k;Ae<De;Ae++){let He=D[Ae];$=J[Ae];let tt=[];for(let U=0,pt=He.length;U<pt;U++){let Je=B(He[U],$[U],pe);Ie(Je.x,Je.y,-ne),ie===0&&tt.push(Je)}ie===0&&ce.push(tt)}}Ce=Ui.triangulateShape(K,ce)}let q=Ce.length,ue=p+x;for(let K=0;K<O;K++){let ce=d?B(w[K],se[K],ue):w[K];y?(_.copy(A.normals[0]).multiplyScalar(ce.x),S.copy(A.binormals[0]).multiplyScalar(ce.y),b.copy(T[0]).add(_).add(S),Ie(b.x,b.y,b.z)):Ie(ce.x,ce.y,0)}for(let K=1;K<=h;K++)for(let ce=0;ce<O;ce++){let X=d?B(w[ce],se[ce],ue):w[ce];y?(_.copy(A.normals[K]).multiplyScalar(X.x),S.copy(A.binormals[K]).multiplyScalar(X.y),b.copy(T[K]).add(_).add(S),Ie(b.x,b.y,b.z)):Ie(X.x,X.y,u/h*K)}for(let K=g-1;K>=0;K--){let ce=K/g,X=f*Math.cos(ce*Math.PI/2),ie=p*Math.sin(ce*Math.PI/2)+x;for(let ne=0,pe=C.length;ne<pe;ne++){let Ae=B(C[ne],V[ne],ie);Ie(Ae.x,Ae.y,u+X)}for(let ne=0,pe=D.length;ne<pe;ne++){let Ae=D[ne];$=J[ne];for(let De=0,He=Ae.length;De<He;De++){let tt=B(Ae[De],$[De],ie);y?Ie(tt.x,tt.y+T[h-1].y,T[h-1].x+X):Ie(tt.x,tt.y,u+X)}}}Me(),Be();function Me(){let K=s.length/3;if(d){let ce=0,X=O*ce;for(let ie=0;ie<q;ie++){let ne=Ce[ie];dt(ne[2]+X,ne[1]+X,ne[0]+X)}ce=h+g*2,X=O*ce;for(let ie=0;ie<q;ie++){let ne=Ce[ie];dt(ne[0]+X,ne[1]+X,ne[2]+X)}}else{for(let ce=0;ce<q;ce++){let X=Ce[ce];dt(X[2],X[1],X[0])}for(let ce=0;ce<q;ce++){let X=Ce[ce];dt(X[0]+O*h,X[1]+O*h,X[2]+O*h)}}n.addGroup(K,s.length/3-K,0)}function Be(){let K=s.length/3,ce=0;fe(C,ce),ce+=C.length;for(let X=0,ie=D.length;X<ie;X++){let ne=D[X];fe(ne,ce),ce+=ne.length}n.addGroup(K,s.length/3-K,1)}function fe(K,ce){let X=K.length;for(;--X>=0;){let ie=X,ne=X-1;ne<0&&(ne=K.length-1);for(let pe=0,Ae=h+g*2;pe<Ae;pe++){let De=O*pe,He=O*(pe+1),tt=ce+ie+De,U=ce+ne+De,pt=ce+ne+He,Je=ce+ie+He;he(tt,U,pt,Je)}}}function Ie(K,ce,X){l.push(K),l.push(ce),l.push(X)}function dt(K,ce,X){Re(K),Re(ce),Re(X);let ie=s.length/3,ne=v.generateTopUV(n,s,ie-3,ie-2,ie-1);Fe(ne[0]),Fe(ne[1]),Fe(ne[2])}function he(K,ce,X,ie){Re(K),Re(ce),Re(ie),Re(ce),Re(X),Re(ie);let ne=s.length/3,pe=v.generateSideWallUV(n,s,ne-6,ne-3,ne-2,ne-1);Fe(pe[0]),Fe(pe[1]),Fe(pe[3]),Fe(pe[1]),Fe(pe[2]),Fe(pe[3])}function Re(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Fe(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Fp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new po[s.type]().fromJSON(s)),new i(n,e.options)}},Up={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new le(r,a),new le(o,l),new le(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-u),new le(d,1-p),new le(x,1-m)]:[new le(o,1-l),new le(h,1-u),new le(f,1-p),new le(g,1-m)]}};function Fp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Nr=class i extends co{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ls=class i extends bt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=je(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new L,d=new le,f=new L,p=new L,x=new L,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=t;v++){let T=n+v*h*s,y=Math.sin(T),A=Math.cos(T);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*y,u.y=e[S].y,u.z=e[S].x*A,a.push(u.x,u.y,u.z),d.x=v/t,d.y=S/(e.length-1),o.push(d.x,d.y);let _=l[3*S+0]*y,b=l[3*S+1],I=l[3*S+0]*A;c.push(_,b,I)}}for(let v=0;v<t;v++)for(let T=0;T<e.length-1;T++){let y=T+v*e.length,A=y,S=y+e.length,_=y+e.length+1,b=y+1;r.push(A,S,b),r.push(_,b,S)}this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("uv",new rt(o,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Xt=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*d-a;for(let T=0;T<c;T++){let y=T*u-r;p.push(y,-v,0),x.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let T=v+c*m,y=v+c*(m+1),A=v+1+c*(m+1),S=v+1+c*m;f.push(T,y,S),f.push(y,A,S)}this.setIndex(f),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Dr=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],T=m/n,y=a+T*o,A=e*Math.cos(y),S=Math.sqrt(e*e-A*A),_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let I=b/t,w=s+I*r;u.x=-S*Math.cos(w),u.y=A,u.z=S*Math.sin(w),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(I+_,1-T),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let T=h[m][v+1],y=h[m][v],A=h[m+1][v],S=h[m+1][v+1];(m!==0||a>0)&&f.push(T,y,S),(m!==n-1||l<Math.PI)&&f.push(y,A,S)}this.setIndex(f),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ur=class i extends bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new L,f=new L,p=new L;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,T=(s+1)*(x-1)+g,y=(s+1)*x+g;l.push(m,v,y),l.push(v,T,y)}this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Fr=class i extends bt{constructor(e=new wr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new le,h=new L,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function x(){for(let T=0;T<t;T++)g(T);g(r===!1?t:0),v(),m()}function g(T){h=e.getPointAt(T/t,h);let y=a.normals[T],A=a.binormals[T];for(let S=0;S<=s;S++){let _=S/s*Math.PI*2,b=Math.sin(_),I=-Math.cos(_);l.x=I*y.x+b*A.x,l.y=I*y.y+b*A.y,l.z=I*y.z+b*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let T=1;T<=t;T++)for(let y=1;y<=s;y++){let A=(s+1)*(T-1)+(y-1),S=(s+1)*T+(y-1),_=(s+1)*T+y,b=(s+1)*(T-1)+y;p.push(A,S,b),p.push(S,_,b)}}function v(){for(let T=0;T<=t;T++)for(let y=0;y<=s;y++)c.x=T/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new po[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function qi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(xu(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(xu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=qi(i[t]);for(let s in n)e[s]=n[s]}return e}function xu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Op(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function eh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var fd={clone:qi,merge:Zt},Bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bp,this.fragmentShader=zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=Op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},go=class extends Mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yt=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Or=class extends Yt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ki=class extends Ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Io,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_o=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xo=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function us(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var _i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vo=class extends _i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mc,endingEnd:mc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gc:r=e,o=2*t-n;break;case _c:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gc:a=e,l=2*n-t;break;case _c:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,T=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+v*a[c+A]+T*a[l+A]+y*a[u+A];return r}},yo=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Mo=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},So=class extends _i{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*d+p*2,v=u[m],T=u[m+1],y=e*d+p*2,A=h[y],S=h[y+1],_=Vp(n,t,v,A,s);r[p]=pd(_,x,T,S,g)}return r}};function pd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function kp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Vp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=pd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=kp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=us(t,this.TimeBufferType),this.values=us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:us(e.times,Array),values:us(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Wa(e.settings)&&(n.settings={inTangents:us(e.settings.inTangents,Array),outTangents:us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new So(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case cr:t=this.InterpolantFactoryMethodDiscrete;break;case so:t=this.InterpolantFactoryMethodLinear;break;case Za:t=this.InterpolantFactoryMethodSmooth;break;case pc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return Za;case this.InterpolantFactoryMethodBezier:return pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Wa(this.settings)&&(vu(this.settings.inTangents,e),vu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Wa(this.settings)&&(yu(this.settings.inTangents,e),yu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ge("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Cf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Za,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Wa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function yu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=so;var xi=class extends fn{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="bool";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=cr;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};bo.prototype.ValueTypeName="color";var Eo=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};Eo.prototype.ValueTypeName="number";var To=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Br=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends fn{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=cr;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};Ao.prototype.ValueTypeName="vector";var wo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},md=new wo,Ro=class{constructor(e){this.manager=e!==void 0?e:md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ns=class extends At{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},zr=class extends Ns{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fc=new ot,Mu=new L,Su=new L,kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mi,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Mu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mu),Su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Su),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===gs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xa=new L,Ya=new sn,Bn=new L,Vr=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xa,Ya,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,Ya,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Xa,Ya,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,Ya,Bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},pi=new L,bu=new le,Eu=new le,Wt=class extends Vr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fi*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,bu,Eu),t.subVectors(Eu,bu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sc=class extends kr{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Fi*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Gr=class extends Ns{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Sc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}};var Hr=class extends Vr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bc=class extends kr{constructor(){super(new Hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends Ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new bc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ds=-90,fs=1,Ds=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(ds,fs,e,t);s.layers=this.layers,this.add(s);let r=new Wt(ds,fs,e,t);r.layers=this.layers,this.add(r);let a=new Wt(ds,fs,e,t);a.layers=this.layers,this.add(a);let o=new Wt(ds,fs,e,t);o.layers=this.layers,this.add(o);let l=new Wt(ds,fs,e,t);l.layers=this.layers,this.add(l);let c=new Wt(ds,fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Co=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var th="\\[\\]\\.:\\/",Gp=new RegExp("["+th+"]","g"),nh="[^"+th+"]",Hp="[^"+th.replace("\\.","")+"]",Wp=/((?:WC+[\/:])*)/.source.replace("WC",nh),Xp=/(WCOD+)?/.source.replace("WCOD",Hp),Yp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),qp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),Zp=new RegExp("^"+Wp+Xp+Yp+qp+"$"),Jp=["material","materials","bones","map"],qa=["__proto__","constructor","prototype"],Ec=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gp,"")}static parseTrackName(e){let t=Zp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(qa.includes(n)||qa.includes(t.objectIndex)||qa.includes(s)||qa.includes(r)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Ec;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pv=new Float32Array(1);var Tc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ih(i,e,t,n){let s=Kp(n);switch(t){case Hc:return i*e;case Uo:return i*e/s.components*s.byteLength;case Fo:return i*e/s.components*s.byteLength;case Si:return i*e*2/s.components*s.byteLength;case Oo:return i*e*2/s.components*s.byteLength;case Wc:return i*e*3/s.components*s.byteLength;case Un:return i*e*4/s.components*s.byteLength;case Bo:return i*e*4/s.components*s.byteLength;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ko:case Go:return Math.max(i,16)*Math.max(e,8)/4;case zo:case Vo:return Math.max(i,8)*Math.max(e,8)/2;case Ho:case Wo:case Yo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xo:case jr:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case cl:case hl:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*16;case dl:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qr:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kp(i){switch(i){case on:case zc:return{byteLength:1,components:1};case Os:case kc:case Dn:return{byteLength:2,components:1};case No:case Do:return{byteLength:2,components:4};case Nn:case Lo:case en:return{byteLength:4,components:1};case Vc:case Gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Od(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function tm(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let x=d[f],g=d[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let g=d[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,im=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`#ifdef USE_BATCHING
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
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mm=`#ifdef USE_IRIDESCENCE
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
#endif`,gm=`#ifdef USE_BUMPMAP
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tm=`#define PI 3.141592653589793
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
} // validated`,Am=`vec3 transformedNormal = objectNormal;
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
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gm=`#ifdef USE_GRADIENTMAP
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
}`,Hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ym=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qm=`#ifdef USE_ANISOTROPY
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
#endif`,Zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jm=`PhysicalMaterial material;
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
#endif`,Qm=`uniform sampler2D dfgLUT;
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
}`,eg=`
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ig=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ug=`#if defined( USE_POINTS_UV )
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
#endif`,dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mg=`#if defined( USE_MORPHCOLORS )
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
#endif`,gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`#ifdef USE_MORPHTARGETS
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
#endif`,xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Eg=`#ifdef USE_NORMALMAP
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
#endif`,Tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kg=`float getShadowMask() {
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
}`,Vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n0=`uniform sampler2D t2D;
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s0=`uniform float backgroundBlurriness;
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`#include <common>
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
}`,l0=`#if DEPTH_PACKING == 3200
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
}`,c0=`#define DISTANCE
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
}`,h0=`#define DISTANCE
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`uniform float scale;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 diffuse;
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
}`,_0=`#define LAMBERT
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
}`,x0=`#define LAMBERT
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
}`,v0=`#define MATCAP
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
}`,y0=`#define MATCAP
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
}`,M0=`#define NORMAL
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
}`,S0=`#define NORMAL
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
}`,b0=`#define PHONG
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
}`,E0=`#define PHONG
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
}`,T0=`#define STANDARD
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
}`,A0=`#define STANDARD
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
}`,w0=`#define TOON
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
}`,R0=`#define TOON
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
}`,C0=`uniform float size;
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
}`,I0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,L0=`uniform vec3 color;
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
}`,N0=`uniform float rotation;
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
}`,D0=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:nm,alphahash_pars_fragment:im,alphamap_fragment:sm,alphamap_pars_fragment:rm,alphatest_fragment:am,alphatest_pars_fragment:om,aomap_fragment:lm,aomap_pars_fragment:cm,batching_pars_vertex:hm,batching_vertex:um,begin_vertex:dm,beginnormal_vertex:fm,bsdfs:pm,iridescence_fragment:mm,bumpmap_pars_fragment:gm,clipping_planes_fragment:_m,clipping_planes_pars_fragment:xm,clipping_planes_pars_vertex:vm,clipping_planes_vertex:ym,color_fragment:Mm,color_pars_fragment:Sm,color_pars_vertex:bm,color_vertex:Em,common:Tm,defaultnormal_vertex:Am,displacementmap_pars_vertex:wm,displacementmap_vertex:Rm,emissivemap_fragment:Cm,emissivemap_pars_fragment:Im,colorspace_fragment:Pm,colorspace_pars_fragment:Lm,envmap_fragment:Nm,envmap_common_pars_fragment:Dm,envmap_pars_fragment:Um,envmap_pars_vertex:Fm,envmap_physical_pars_fragment:qm,envmap_vertex:Om,fog_vertex:Bm,fog_pars_vertex:zm,fog_fragment:km,fog_pars_fragment:Vm,gradientmap_pars_fragment:Gm,lightmap_pars_fragment:Hm,lights_lambert_fragment:Wm,lights_lambert_pars_fragment:Xm,lights_pars_begin:Ym,lights_toon_fragment:Zm,lights_toon_pars_fragment:Jm,lights_phong_fragment:Km,lights_phong_pars_fragment:$m,lights_physical_fragment:jm,lights_physical_pars_fragment:Qm,lights_fragment_begin:eg,lights_fragment_maps:tg,lights_fragment_end:ng,lightprobes_pars_fragment:ig,logdepthbuf_fragment:sg,logdepthbuf_pars_fragment:rg,logdepthbuf_pars_vertex:ag,logdepthbuf_vertex:og,map_fragment:lg,map_pars_fragment:cg,map_particle_fragment:hg,map_particle_pars_fragment:ug,metalnessmap_fragment:dg,metalnessmap_pars_fragment:fg,morphinstance_vertex:pg,morphcolor_vertex:mg,morphnormal_vertex:gg,morphtarget_pars_vertex:_g,morphtarget_vertex:xg,normal_fragment_begin:vg,normal_fragment_maps:yg,normal_pars_fragment:Mg,normal_pars_vertex:Sg,normal_vertex:bg,normalmap_pars_fragment:Eg,clearcoat_normal_fragment_begin:Tg,clearcoat_normal_fragment_maps:Ag,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Rg,opaque_fragment:Cg,packing:Ig,premultiplied_alpha_fragment:Pg,project_vertex:Lg,dithering_fragment:Ng,dithering_pars_fragment:Dg,roughnessmap_fragment:Ug,roughnessmap_pars_fragment:Fg,shadowmap_pars_fragment:Og,shadowmap_pars_vertex:Bg,shadowmap_vertex:zg,shadowmask_pars_fragment:kg,skinbase_vertex:Vg,skinning_pars_vertex:Gg,skinning_vertex:Hg,skinnormal_vertex:Wg,specularmap_fragment:Xg,specularmap_pars_fragment:Yg,tonemapping_fragment:qg,tonemapping_pars_fragment:Zg,transmission_fragment:Jg,transmission_pars_fragment:Kg,uv_pars_fragment:$g,uv_pars_vertex:jg,uv_vertex:Qg,worldpos_vertex:e0,background_vert:t0,background_frag:n0,backgroundCube_vert:i0,backgroundCube_frag:s0,cube_vert:r0,cube_frag:a0,depth_vert:o0,depth_frag:l0,distance_vert:c0,distance_frag:h0,equirect_vert:u0,equirect_frag:d0,linedashed_vert:f0,linedashed_frag:p0,meshbasic_vert:m0,meshbasic_frag:g0,meshlambert_vert:_0,meshlambert_frag:x0,meshmatcap_vert:v0,meshmatcap_frag:y0,meshnormal_vert:M0,meshnormal_frag:S0,meshphong_vert:b0,meshphong_frag:E0,meshphysical_vert:T0,meshphysical_frag:A0,meshtoon_vert:w0,meshtoon_frag:R0,points_vert:C0,points_frag:I0,shadow_vert:P0,shadow_frag:L0,sprite_vert:N0,sprite_frag:D0},sa=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Mr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dt(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:Gi});r.uniforms.tEquirect.value=t;let a=new at(s,r),o=t.minFilter;return t.minFilter===Xi&&(t.minFilter=jt),new Ds(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},xl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ds(1,10,null),this._boxMesh=new at(new Dt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ri||e.mapping===Mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vl(i,e,t){return new sa(i,{minFilter:Xi,generateMipmaps:e,type:Dn,colorSpace:hr,depthBuffer:t})}function ks(i,e,t){return new Mn({name:i,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:zt,blending:Gi,depthTest:!1,depthWrite:!1})}function gd(i){return ks(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _d(i){return ks(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var U0=256,xd=256,F0=512,ah=class{constructor(e){this._cubeMapGenerator=new xl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ta(6/r),16),U0),o=Math.min(2*a,xd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=vl(a,!1,!1),n.texture.minFilter=jt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=O0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ri||e.mapping===Mi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ta(s),xd),F0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function O0(){return ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Zn={basic:{uniforms:Zt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Zt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Zt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Zt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Zt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new ke(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Zt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Zt([Te.points,Te.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Zt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Zt([Te.common,Te.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Zt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Zt([Te.sprite,Te.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:Zt([Te.common,Te.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:Zt([Te.lights,Te.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Zn.physical={uniforms:Zt([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var gl={r:0,b:0,g:0},B0=new ot,Bd=new Ke;Bd.set(-1,0,0,0,1,0,0,0,1);function z0(i,e,t,n,s,r){let a=new ke(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let _=S.mapping;(_===ri||_===Mi||_===Yr||_===qr)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(A):S=e.get(S)}return S}function g(A){let S=A.background,_=f.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(A,_));let b=A.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==b){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new ah(i)),_.renderTarget=p.fromTexture(S,b,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function m(A){let S=!1,_=x(A);_===null?T(a,o):_&&_.isColor&&(T(_,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,S){let _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new at(new Dt(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:qi(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B0.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bd),c.material.toneMapped=st.getTransfer(_.colorSpace)!==ut,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new at(new Xt(2,2),new Mn({name:"BackgroundMaterial",uniforms:qi(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=st.getTransfer(_.colorSpace)!==ut,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,S){A.getRGB(gl,eh(i)),t.buffers.color.setClear(gl.r,gl.g,gl.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:m,addToRenderList:v,dispose:y}}function k0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,z,P,k,C){let B=!1,O=u(D,k,P,z);r!==O&&(r=O,c(r.object)),B=f(D,k,P,C),B&&p(D,k,P,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,y(D,z,P,k),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,z,P,k){let C=k.wireframe===!0,B=n[z.id];B===void 0&&(B={},n[z.id]=B);let O=D.isInstancedMesh===!0?D.id:0,W=B[O];W===void 0&&(W={},B[O]=W);let V=W[P.id];V===void 0&&(V={},W[P.id]=V);let J=V[C];return J===void 0&&(J=d(l()),V[C]=J),J}function d(D){let z=[],P=[],k=[];for(let C=0;C<t;C++)z[C]=0,P[C]=0,k[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:P,attributeDivisors:k,object:D,attributes:{},index:null}}function f(D,z,P,k){let C=r.attributes,B=z.attributes,O=0,W=P.getAttributes();for(let V in W)if(W[V].location>=0){let $=C[V],se=B[V];if(se===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(se=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(se=D.instanceColor)),$===void 0||$.attribute!==se||se&&$.data!==se.data)return!0;O++}return r.attributesNum!==O||r.index!==k}function p(D,z,P,k){let C={},B=z.attributes,O=0,W=P.getAttributes();for(let V in W)if(W[V].location>=0){let $=B[V];$===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&($=D.instanceColor));let se={};se.attribute=$,$&&$.data&&(se.data=$.data),C[V]=se,O++}r.attributes=C,r.attributesNum=O,r.index=k}function x(){let D=r.newAttributes;for(let z=0,P=D.length;z<P;z++)D[z]=0}function g(D){m(D,0)}function m(D,z){let P=r.newAttributes,k=r.enabledAttributes,C=r.attributeDivisors;P[D]=1,k[D]===0&&(i.enableVertexAttribArray(D),k[D]=1),C[D]!==z&&(i.vertexAttribDivisor(D,z),C[D]=z)}function v(){let D=r.newAttributes,z=r.enabledAttributes;for(let P=0,k=z.length;P<k;P++)z[P]!==D[P]&&(i.disableVertexAttribArray(P),z[P]=0)}function T(D,z,P,k,C,B,O){O===!0?i.vertexAttribIPointer(D,z,P,C,B):i.vertexAttribPointer(D,z,P,k,C,B)}function y(D,z,P,k){x();let C=k.attributes,B=P.getAttributes(),O=z.defaultAttributeValues;for(let W in B){let V=B[W];if(V.location>=0){let J=C[W];if(J===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),J!==void 0){let $=J.normalized,se=J.itemSize,Ce=e.get(J);if(Ce===void 0)continue;let q=Ce.buffer,ue=Ce.type,Me=Ce.bytesPerElement,Be=ue===i.INT||ue===i.UNSIGNED_INT||J.gpuType===Lo;if(J.isInterleavedBufferAttribute){let fe=J.data,Ie=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,dt=J.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let he=0;he<V.locationSize;he++)m(V.location+he,fe.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let he=0;he<V.locationSize;he++)g(V.location+he);i.bindBuffer(i.ARRAY_BUFFER,q);for(let he=0;he<V.locationSize;he++)T(V.location+he,se/V.locationSize,ue,$,Ie*Me,(dt+se/V.locationSize*he)*Me,Be)}else{if(J.isInstancedBufferAttribute){for(let fe=0;fe<V.locationSize;fe++)m(V.location+fe,J.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let fe=0;fe<V.locationSize;fe++)g(V.location+fe);i.bindBuffer(i.ARRAY_BUFFER,q);for(let fe=0;fe<V.locationSize;fe++)T(V.location+fe,se/V.locationSize,ue,$,se*Me,se/V.locationSize*fe*Me,Be)}}else if(O!==void 0){let $=O[W];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(V.location,$);break;case 3:i.vertexAttrib3fv(V.location,$);break;case 4:i.vertexAttrib4fv(V.location,$);break;default:i.vertexAttrib1fv(V.location,$)}}}}v()}function A(){I();for(let D in n){let z=n[D];for(let P in z){let k=z[P];for(let C in k){let B=k[C];for(let O in B)h(B[O].object),delete B[O];delete k[C]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let z=n[D.id];for(let P in z){let k=z[P];for(let C in k){let B=k[C];for(let O in B)h(B[O].object),delete B[O];delete k[C]}}delete n[D.id]}function _(D){for(let z in n){let P=n[z];for(let k in P){let C=P[k];if(C[D.id]===void 0)continue;let B=C[D.id];for(let O in B)h(B[O].object),delete B[O];delete C[D.id]}}}function b(D){for(let z in n){let P=n[z],k=D.isInstancedMesh===!0?D.id:0,C=P[k];if(C!==void 0){for(let B in C){let O=C[B];for(let W in O)h(O[W].object),delete O[W];delete C[B]}delete P[k],Object.keys(P).length===0&&delete n[z]}}}function I(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function V0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function G0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Un&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==on&&_!==en&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:y,maxSamples:A,samples:S}}function H0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Pn,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,T=v*4,y=m.clippingState||null;l.value=y,y=h(p,d,T,f);for(let A=0;A!==T;++A)y[A]=t[A];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,y=f;T!==x;++T,y+=4)a.copy(u[T]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var vd=256,W0=3,X0=20,zd=256,kd=16,Y0=3,q0=new L,Z0=new ke,zs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=q0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Z0));let g=new Ds(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vd,ta(e))}_fromTexture(e,t){e.mapping===ri||e.mapping===Mi?this._setSize(e.image.length===0?vd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vl(e,!1,!1),n=Math.log2(e)-W0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=J0(),this._integrationMaterial=K0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/kd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Y0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(zd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function J0(){return ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zd}u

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
	`)}function K0(){return ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kd}},`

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
	`)}function $0(){return ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${X0}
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
	`)}function j0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Yr||f===qr)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new sa(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Yr||f===qr,x=f===ri||f===Mi;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new zs(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new zs(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Yr?d.mapping=ri:f===qr&&(d.mapping=Mi),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Q0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&vn("WebGLRenderer: "+n+" extension not supported."),s}}}function e_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.count:g.count-1,T=g.count>=65535?bs:Ss,y=new T(Math.ceil(v/3)*6,1),A=y.array;if(x!==null){let _=x.array;m=x.version;for(let b=0,I=0;b<v;b+=3){let w=_[b+0],D=_[b+1],z=_[b+2];A[I++]=w,A[I++]=D,A[I++]=D,A[I++]=z,A[I++]=z,A[I++]=w}}else{m=g.version;for(let _=0,b=0;_<v;_+=3){let I=_+0,w=_+1,D=_+2;A[b++]=I,A[b++]=w,A[b++]=w,A[b++]=D,A[b++]=D,A[b++]=I}}y.version=m;let S=r.get(p);S&&e.remove(S),r.set(p,y)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function t_(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function n_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function i_(i,e,t){let n=new WeakMap,s=new _t;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let I=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let y=o.attributes.position.count*T,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*A*4*u),_=new pr(S,y,A,u);_.type=en,_.needsUpdate=!0;let b=T*4;for(let w=0;w<u;w++){let D=g[w],z=m[w],P=v[w],k=y*A*4*w;for(let C=0;C<D.count;C++){let B=C*b;f===!0&&(s.fromBufferAttribute(D,C),S[k+B+0]=s.x,S[k+B+1]=s.y,S[k+B+2]=s.z,S[k+B+3]=0),p===!0&&(s.fromBufferAttribute(z,C),S[k+B+4]=s.x,S[k+B+5]=s.y,S[k+B+6]=s.z,S[k+B+7]=0),x===!0&&(s.fromBufferAttribute(P,C),S[k+B+8]=s.x,S[k+B+9]=s.y,S[k+B+10]=s.z,S[k+B+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new le(y,A)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function s_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var r_={[Pc]:"LINEAR_TONE_MAPPING",[Lc]:"REINHARD_TONE_MAPPING",[Nc]:"CINEON_TONE_MAPPING",[Dc]:"ACES_FILMIC_TONE_MAPPING",[Fc]:"AGX_TONE_MAPPING",[Xr]:"NEUTRAL_TONE_MAPPING",[Uc]:"CUSTOM_TONE_MAPPING"};function a_(i,e,t,n,s,r){let a=new hn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new bt;h.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rt([0,2,0,0,2,0],2));let u=new go({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new at(h,u),f=new Hr(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,T=[],y=!1,A=performance.now();this.setSize=function(S,_){a.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let b=0;b<T.length;b++){let I=T[b];I.setSize&&I.setSize(S,_)}},this.setEffects=function(S){T=S,y=T.length>0&&T[0].isRenderPass===!0;let _=a.width,b=a.height;T.length>0&&o===null&&(o=new hn(_,b,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(_,b,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&T.some(w=>w.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new si(_,b),r===!0&&(c.format=Yn,c.type=Yi)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let w=0;w<T.length;w++){let D=T[w];D.setSize&&D.setSize(_,b),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,_){if(g||S.toneMapping===Xn&&T.length===0)return!1;if(v=_,_!==null){let b=_.width,I=_.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return y===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Xn,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=m,g=!0;let _=performance.now(),b=(_-A)/1e3;A=_;let I=a,w=o;for(let D=0;D<T.length;D++){let z=T[D];z.enabled!==!1&&(z.render(S,w,I,b),z.needsSwap!==!1&&(I=w,w=w===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},st.getTransfer(p)===ut&&(u.defines.SRGB_TRANSFER="");let D=r_[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(v),S.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Vd=new Qt,Gd=new si(1,1),Hd=new Sr(1),Wd=new pr,Xd=new oo,Yd=new Mr,yd=[],Md=[],Sd=new Float32Array(16),bd=new Float32Array(9),Ed=new Float32Array(4);function Vs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=yd[s];if(r===void 0&&(r=new Float32Array(s),yd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ml(i,e){let t=Md[e];t===void 0&&(t=new Int32Array(e),Md[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function o_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function l_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function h_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function u_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Ed.set(n),i.uniformMatrix2fv(this.addr,!1,Ed),Ft(t,n)}}function d_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;bd.set(n),i.uniformMatrix3fv(this.addr,!1,bd),Ft(t,n)}}function f_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Sd.set(n),i.uniformMatrix4fv(this.addr,!1,Sd),Ft(t,n)}}function p_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function g_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function __(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function x_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function v_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function M_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function Sl(i){return i.version===0&&(i.compareFunction=qc,i.needsUpdate=!0),i}function S_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Sl(Gd):r=Vd,t.setTexture2D(e||r,s)}function b_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xd,s)}function E_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Sl(Hd):r=Yd,t.setTextureCube(e||r,s)}function T_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wd,s)}function A_(i){switch(i){case 5126:return o_;case 35664:return l_;case 35665:return c_;case 35666:return h_;case 35674:return u_;case 35675:return d_;case 35676:return f_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return __;case 5125:return x_;case 36294:return v_;case 36295:return y_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return T_}}function w_(i,e){i.uniform1fv(this.addr,e)}function R_(i,e){let t=Vs(e,this.size,2);i.uniform2fv(this.addr,t)}function C_(i,e){let t=Vs(e,this.size,3);i.uniform3fv(this.addr,t)}function I_(i,e){let t=Vs(e,this.size,4);i.uniform4fv(this.addr,t)}function P_(i,e){let t=Vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function L_(i,e){let t=Vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function N_(i,e){let t=Vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function D_(i,e){i.uniform1iv(this.addr,e)}function U_(i,e){i.uniform2iv(this.addr,e)}function F_(i,e){i.uniform3iv(this.addr,e)}function O_(i,e){i.uniform4iv(this.addr,e)}function B_(i,e){i.uniform1uiv(this.addr,e)}function z_(i,e){i.uniform2uiv(this.addr,e)}function k_(i,e){i.uniform3uiv(this.addr,e)}function V_(i,e){i.uniform4uiv(this.addr,e)}function G_(i,e,t){let n=this.cache,s=e.length,r=Ml(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Sl(Gd):a=Vd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function H_(i,e,t){let n=this.cache,s=e.length,r=Ml(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Xd,r[a])}function W_(i,e,t){let n=this.cache,s=e.length,r=Ml(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Sl(Hd):a=Yd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function X_(i,e,t){let n=this.cache,s=e.length,r=Ml(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Wd,r[a])}function Y_(i){switch(i){case 5126:return w_;case 35664:return R_;case 35665:return C_;case 35666:return I_;case 35674:return P_;case 35675:return L_;case 35676:return N_;case 5124:case 35670:return D_;case 35667:case 35671:return U_;case 35668:case 35672:return F_;case 35669:case 35673:return O_;case 5125:return B_;case 36294:return z_;case 36295:return k_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return X_}}var oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=A_(t.type)}},lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Y_(t.type)}},ch=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},sh=/(\w+)(\])?(\[|\.)?/g;function Td(i,e){i.seq.push(e),i.map[e.id]=e}function q_(i,e,t){let n=i.name,s=n.length;for(sh.lastIndex=0;;){let r=sh.exec(n),a=sh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Td(t,c===void 0?new oh(o,i,e):new lh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new ch(o),Td(t,u)),t=u}}}var Bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);q_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ad(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Z_=37297,J_=0;function K_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var wd=new Ke;function $_(i){st._getMatrix(wd,st.workingColorSpace,i);let e=`mat3( ${wd.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case ur:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+K_(i.getShaderSource(e),o)}else return r}function j_(i,e){let t=$_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Q_={[Pc]:"Linear",[Lc]:"Reinhard",[Nc]:"Cineon",[Dc]:"ACESFilmic",[Fc]:"AgX",[Xr]:"Neutral",[Uc]:"Custom"};function ex(i,e){let t=Q_[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _l=new L;function tx(){st.getLuminanceCoefficients(_l);let i=_l.x.toFixed(4),e=_l.y.toFixed(4),t=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function ix(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function sx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ia(i){return i!==""}function Cd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Id(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(i){return i.replace(rx,ax)}function ax(i,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hh(t)}var ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pd(i){return i.replace(ox,lx)}function lx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ld(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var cx={[Vi]:"SHADOWMAP_TYPE_PCF",[Us]:"SHADOWMAP_TYPE_VSM"};function hx(i){return cx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ux={[Mi]:"ENVMAP_MODE_REFRACTION"};function dx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ux[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fx={[Io]:"ENVMAP_BLENDING_MULTIPLY",[Yu]:"ENVMAP_BLENDING_MIX",[qu]:"ENVMAP_BLENDING_ADD"};function px(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":fx[i.combine]||"ENVMAP_BLENDING_NONE"}function mx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=hx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dx(t),u=px(t),d=nx(t),f=ix(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ia).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ia).join(`
`),g.length>0&&(g+=`
`)):(x=[Ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),g=[Ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?et.tonemapping_pars_fragment:"",t.toneMapping!==Xn?ex("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,j_("linearToOutputTexel",t.outputColorSpace),tx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ia).join(`
`)),a=hh(a),a=Cd(a,t),a=Id(a,t),o=hh(o),o=Cd(o,t),o=Id(o,t),a=Pd(a),o=Pd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,T=m+g+o,y=Ad(s,s.VERTEX_SHADER,v),A=Ad(s,s.FRAGMENT_SHADER,T);s.attachShader(p,y),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(w){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(A)||"",k=D.trim(),C=z.trim(),B=P.trim(),O=!0,W=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,A);else{let V=Rd(s,y,"vertex"),J=Rd(s,A,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+k+`
`+V+`
`+J)}else k!==""?We("WebGLProgram: Program Info Log:",k):(C===""||B==="")&&(W=!1);W&&(w.diagnostics={runnable:O,programLog:k,vertexShader:{log:C,prefix:x},fragmentShader:{log:B,prefix:g}})}s.deleteShader(y),s.deleteShader(A),_=new Bs(s,p),b=sx(s,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,Z_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}var gx=0,uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dh(e),t.set(e,n)),n}},dh=class{constructor(e){this.id=gx++,this.code=e,this.usedTimes=0}};function _x(i){return i===Si||i===jr||i===Qr}function xx(i,e,t,n,s,r){let a=new mr,o=new uh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,I,w,D,z){let P=w.fog,k=D.geometry,C=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=e.get(_.envMap||C,B),W=d[_.type],V=n.precision;_.precision!==null&&(V=n.getMaxPrecision(_.precision),V!==_.precision&&We("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let J=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,$=J!==void 0?J.length:0,se=0;k.morphAttributes.position!==void 0&&(se=1),k.morphAttributes.normal!==void 0&&(se=2),k.morphAttributes.color!==void 0&&(se=3);let Ce,q,ue,Me;if(W){let Ee=Zn[W];Ce=Ee.vertexShader,q=Ee.fragmentShader}else{Ce=_.vertexShader,q=_.fragmentShader;let Ee=o.getVertexShaderStage(_),Qe=o.getFragmentShaderStage(_);o.update(_,Ee,Qe),ue=Ee.id,Me=Qe.id}let Be=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Ie=D.isInstancedMesh===!0,dt=D.isBatchedMesh===!0,he=!!_.map,Re=!!_.matcap,Fe=!!O,K=Fe&&O.isPMREMTexture===!0,ce=!!_.aoMap,X=!!_.lightMap,ie=!!_.bumpMap&&_.wireframe===!1,ne=!!_.normalMap,pe=!!_.displacementMap,Ae=!!_.emissiveMap,De=!!_.metalnessMap,He=!!_.roughnessMap,tt=_.anisotropy>0,U=_.clearcoat>0,pt=_.diffuseRoughness>0,Je=_.dispersion>0,mt=_.retroreflectivity>0,me=_.iridescence>0,wt=_.sheen>0,Ve=_.transmission>0,Ze=tt&&!!_.anisotropyMap,R=U&&!!_.clearcoatMap,M=U&&!!_.clearcoatNormalMap,G=U&&!!_.clearcoatRoughnessMap,re=pt&&!!_.diffuseRoughnessMap,te=me&&!!_.iridescenceMap,ge=me&&!!_.iridescenceThicknessMap,xe=wt&&!!_.sheenColorMap,Q=wt&&!!_.sheenRoughnessMap,ee=!!_.specularMap,_e=!!_.specularColorMap,Pe=!!_.specularIntensityMap,N=Ve&&!!_.transmissionMap,j=Ve&&!!_.thicknessMap,ae=!!_.gradientMap,de=!!_.alphaMap,Se=_.alphaTest>0,be=!!_.alphaHash,Xe=!!_.extensions,oe=Xn;_.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(oe=i.toneMapping);let $e=K?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Oe={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:Ce,fragmentShader:q,defines:_.defines,customVertexShaderID:ue,customFragmentShaderID:Me,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:dt,batchingColor:dt&&D._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&D.instanceColor!==null,instancingMorph:Ie&&D.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:he,matcap:Re,envMap:Fe,envMapMode:Fe&&O.mapping,envMapPMREM:K,envMapMaxLod:K?$e.length-1:null,envMapSize:K?$e[0].width:null,aoMap:ce,lightMap:X,bumpMap:ie,normalMap:ne,displacementMap:pe,emissiveMap:Ae,normalMapObjectSpace:ne&&_.normalMapType===Ku,normalMapTangentSpace:ne&&_.normalMapType===ea,packedNormalMap:ne&&_.normalMapType===ea&&_x(_.normalMap.format),metalnessMap:De,roughnessMap:He,anisotropy:tt,anisotropyMap:Ze,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:G,diffuseRoughness:pt,diffuseRoughnessMap:re,dispersion:Je,retroreflection:mt,iridescence:me,iridescenceMap:te,iridescenceThicknessMap:ge,sheen:wt,sheenColorMap:xe,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:_e,specularIntensityMap:Pe,transmission:Ve,transmissionMap:N,thicknessMap:j,gradientMap:ae,opaque:_.transparent===!1&&_.blending===Fs&&_.alphaToCoverage===!1,alphaMap:de,alphaTest:Se,alphaHash:be,combine:_.combine,mapUv:he&&f(_.map.channel),aoMapUv:ce&&f(_.aoMap.channel),lightMapUv:X&&f(_.lightMap.channel),bumpMapUv:ie&&f(_.bumpMap.channel),normalMapUv:ne&&f(_.normalMap.channel),displacementMapUv:pe&&f(_.displacementMap.channel),emissiveMapUv:Ae&&f(_.emissiveMap.channel),metalnessMapUv:De&&f(_.metalnessMap.channel),roughnessMapUv:He&&f(_.roughnessMap.channel),anisotropyMapUv:Ze&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(_.sheenRoughnessMap.channel),specularMapUv:ee&&f(_.specularMap.channel),specularColorMapUv:_e&&f(_.specularColorMap.channel),specularIntensityMapUv:Pe&&f(_.specularIntensityMap.channel),transmissionMapUv:N&&f(_.transmissionMap.channel),thicknessMapUv:j&&f(_.thicknessMap.channel),alphaMapUv:de&&f(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ne||tt),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(he||de),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&ne===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:se,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:he&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===ut,decodeVideoTextureEmissive:Ae&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===ut,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===qt,flipSided:_.side===zt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Xe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&_.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)b.push(I),b.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let b=d[_.type],I;if(b){let w=Zn[b];I=fd.clone(w.uniforms)}else I=_.uniforms;return I}function T(_,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new mx(i,b,_,s),c.push(I),h.set(b,I)),I}function y(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:T,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:S}}function vx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function yx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Nd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=g,v.group=m),e++,v}function l(d,f,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let T=o(d,f,p,x,g,m);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(d,f,p,x,g,m){let v=o(d,f,p,x,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||yx),n.length>1&&n.sort(f||Nd),s.length>1&&s.sort(f||Nd)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Mx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Dd,i.set(n,[a])):s>=r.length?(a=new Dd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Sx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new ke};break;case"SpotLight":t={position:new L,direction:new L,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function bx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ex=0;function Tx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ax(i){let e=new Sx,t=bx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new ot,a=new ot;function o(c){let h=0,u=0,d=0,f=0,p=0,x=0,g=0,m=0,v=0,T=0,y=0,A=0,S=0,_=0,b=0,I=0;c.sort(Tx);for(let D=0,z=c.length;D<z;D++){let P=c[D],k=P.color,C=P.intensity,B=P.distance,O=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Si?O=P.shadow.map.texture:O=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=k.r*C,u+=k.g*C,d+=k.b*C;else if(P.isSunLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,J=t.get(P);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=J,n.sunShadowMap[p]=O;let $=V.getViewportCount();for(let se=0;se<$;se++)n.sunShadowMatrix[x+se]=V.getMatrix(se),n.sunShadowCascade[x+se]=V._cascadeData[se];x+=$,p++}n.sun[f]=W,f++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,J=t.get(P);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=P.shadow.matrix,A++}n.directional[g]=W,g++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(k).multiplyScalar(C),W.distance=B,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[v]=W;let V=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,V.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[v]=V.matrix,P.castShadow){let J=t.get(P);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=O,_++}v++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(k).multiplyScalar(C),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=W,T++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let V=P.shadow,J=t.get(P);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=P.shadow.matrix,S++}n.point[m]=W,m++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(C),W.groundColor.copy(P.groundColor).multiplyScalar(C),n.hemi[y]=W,y++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let w=n.hash;(w.sunLength!==f||w.directionalLength!==g||w.pointLength!==m||w.spotLength!==v||w.rectAreaLength!==T||w.hemiLength!==y||w.numSunShadows!==p||w.numDirectionalShadows!==A||w.numPointShadows!==S||w.numSpotShadows!==_||w.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=T,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,w.sunLength=f,w.directionalLength=g,w.pointLength=m,w.spotLength=v,w.rectAreaLength=T,w.hemiLength=y,w.numSunShadows=p,w.numDirectionalShadows=A,w.numPointShadows=S,w.numSpotShadows=_,w.numSpotMaps=b,n.version=Ex++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let y=c[v];if(y.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(y.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Ud(i){let e=new Ax(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function wx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ud(i),e.set(s,[o])):r>=a.length?(o=new Ud(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cx=`uniform sampler2D shadow_pass;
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
}`,Ix=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Px=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Fd=new ot,na=new L,rh=new L;function Lx(i,e,t){let n=new mi,s=new le,r=new le,a=new _t,o=new _o,l=new xo,c={},h=t.maxTextureSize,u={[yi]:zt,[zt]:yi,[qt]:qt},d=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Rx,fragmentShader:Cx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new bt;p.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new at(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vi;let m=this.type;this.render=function(S,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===wu&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vi);let I=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Gi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let P=m!==this.type;P&&_.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(C=>C.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,C=S.length;k<C;k++){let B=S[k],O=B.shadow;if(O===void 0){We("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let W=O.getFrameExtents();s.multiply(W),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,O.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=V,O.map===null||P===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Us){if(B.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new hn(s.x,s.y,{format:Si,type:Dn,minFilter:jt,magFilter:jt,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new si(s.x,s.y,en),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=kn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Tt,O.map.depthTexture.magFilter=Tt}else B.isPointLight?(O.map=new sa(s.x),O.map.depthTexture=new Sr(s.x,Nn)):(O.map=new hn(s.x,s.y),O.map.depthTexture=new si(s.x,s.y,Nn)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=kn,this.type===Vi?(O.map.depthTexture.compareFunction=V?Yc:Xc,O.map.depthTexture.minFilter=jt,O.map.depthTexture.magFilter=jt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Tt,O.map.depthTexture.magFilter=Tt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();B.isPointLight!==!0&&O.updateMatrices(B,b);let $=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let se=0;se<J;se++){let Ce=O.getCamera(se);if(B.isPointLight){let q=O.camera,ue=O.matrix,Me=B.distance||q.far;Me!==q.far&&(q.far=Me,q.updateProjectionMatrix()),na.setFromMatrixPosition(B.matrixWorld),q.position.copy(na),rh.copy(q.position),rh.add(Ix[se]),q.up.copy(Px[se]),q.lookAt(rh),q.updateMatrixWorld(),ue.makeTranslation(-na.x,-na.y,-na.z),Fd.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Fd,q.coordinateSystem,q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,se),i.clear();else{se===0&&(i.setRenderTarget(O.map),i.clear());let q=O.getViewport(se);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),z.viewport(a)}n=O.getFrustum(se),y(_,b,Ce,B,$,this.type)}O.isPointLightShadow!==!0&&this.type===Us&&v(O,b),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,w,D)};function v(S,_){let b=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new hn(s.x,s.y,{format:Si,type:Dn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,b,f,x,null)}function T(S,_,b,I){let w=null,D=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)w=D;else if(w=b.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=w.uuid,P=_.uuid,k=c[z];k===void 0&&(k={},c[z]=k);let C=k[P];C===void 0&&(C=w.clone(),k[P]=C,_.addEventListener("dispose",A)),w=C}if(w.visible=_.visible,w.wireframe=_.wireframe,I===Us?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:u[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let z=i.properties.get(w);z.light=b}return w}function y(S,_,b,I,w,D){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Us)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let k=e.update(S),C=S.material;if(Array.isArray(C)){let B=k.groups;for(let O=0,W=B.length;O<W;O++){let V=B[O],J=C[V.materialIndex];if(J&&J.visible){let $=T(S,J,I,D);S.onBeforeShadow(i,S,_,b,k,$,V),i.renderBufferDirect(b,null,k,$,S,V),S.onAfterShadow(i,S,_,b,k,$,V)}}}else if(C.visible){let B=T(S,C,I,D);S.onBeforeShadow(i,S,_,b,k,B,null),i.renderBufferDirect(b,null,k,B,S,null),S.onAfterShadow(i,S,_,b,k,B,null)}}let P=S.children;for(let k=0,C=P.length;k<C;k++)y(P[k],_,b,I,w,D)}function A(S){S.target.removeEventListener("dispose",A);for(let b in c){let I=c[b],w=S.target.uuid;w in I&&(I[w].dispose(),delete I[w])}}}function Nx(i,e){function t(){let N=!1,j=new _t,ae=null,de=new _t(0,0,0,0);return{setMask:function(Se){ae!==Se&&!N&&(i.colorMask(Se,Se,Se,Se),ae=Se)},setLocked:function(Se){N=Se},setClear:function(Se,be,Xe,oe,$e){$e===!0&&(Se*=oe,be*=oe,Xe*=oe),j.set(Se,be,Xe,oe),de.equals(j)===!1&&(i.clearColor(Se,be,Xe,oe),de.copy(j))},reset:function(){N=!1,ae=null,de.set(-1,0,0,0)}}}function n(){let N=!1,j=!1,ae=null,de=null,Se=null;return{setReversed:function(be){if(j!==be){let Xe=e.get("EXT_clip_control");be?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),j=be;let oe=Se;Se=null,this.setClear(oe)}},getReversed:function(){return j},setTest:function(be){be?fe(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(be){ae!==be&&!N&&(i.depthMask(be),ae=be)},setFunc:function(be){if(j&&(be=ad[be]),de!==be){switch(be){case Ka:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case ja:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case eo:i.depthFunc(i.GEQUAL);break;case to:i.depthFunc(i.GREATER);break;case no:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=be}},setLocked:function(be){N=be},setClear:function(be){Se!==be&&(Se=be,j&&(be=1-be),i.clearDepth(be))},reset:function(){N=!1,ae=null,de=null,Se=null,j=!1}}}function s(){let N=!1,j=null,ae=null,de=null,Se=null,be=null,Xe=null,oe=null,$e=null;return{setTest:function(Oe){N||(Oe?fe(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(Oe){j!==Oe&&!N&&(i.stencilMask(Oe),j=Oe)},setFunc:function(Oe,Ee,Qe){(ae!==Oe||de!==Ee||Se!==Qe)&&(i.stencilFunc(Oe,Ee,Qe),ae=Oe,de=Ee,Se=Qe)},setOp:function(Oe,Ee,Qe){(be!==Oe||Xe!==Ee||oe!==Qe)&&(i.stencilOp(Oe,Ee,Qe),be=Oe,Xe=Ee,oe=Qe)},setLocked:function(Oe){N=Oe},setClear:function(Oe){$e!==Oe&&(i.clearStencil(Oe),$e=Oe)},reset:function(){N=!1,j=null,ae=null,de=null,Se=null,be=null,Xe=null,oe=null,$e=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,v=null,T=null,y=null,A=null,S=null,_=null,b=new ke(0,0,0),I=0,w=!1,D=null,z=null,P=null,k=null,C=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,W=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=W>=2);let J=null,$={},se=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),q=new _t().fromArray(se),ue=new _t().fromArray(Ce);function Me(N,j,ae,de){let Se=new Uint8Array(4),be=i.createTexture();i.bindTexture(N,be),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<ae;Xe++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(j+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return be}let Be={};Be[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),a.setFunc(ms),ne(!1),pe(Ac),fe(i.CULL_FACE),X(Gi);function fe(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ie(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function dt(N,j){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===j&&d[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),d[i.DRAW_FRAMEBUFFER]=j,d[i.READ_FRAMEBUFFER]=j,!0):d[N]===j?!1:(i.bindFramebuffer(N,j),d[N]=j,!0)}function he(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function Re(N,j){let ae=p,de=!1;if(N){ae=f.get(j),ae===void 0&&(ae=[],f.set(j,ae));let Se=N.textures;if(ae.length!==Se.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Xe=Se.length;be<Xe;be++)ae[be]=i.COLOR_ATTACHMENT0+be;ae.length=Se.length,de=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,de=!0);de&&i.drawBuffers(ae)}function Fe(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let K={[Wi]:i.FUNC_ADD,[Cu]:i.FUNC_SUBTRACT,[Iu]:i.FUNC_REVERSE_SUBTRACT};K[Pu]=i.MIN,K[Lu]=i.MAX;let ce={[Nu]:i.ZERO,[Du]:i.ONE,[Uu]:i.SRC_COLOR,[Cc]:i.SRC_ALPHA,[Vu]:i.SRC_ALPHA_SATURATE,[zu]:i.DST_COLOR,[Ou]:i.DST_ALPHA,[Fu]:i.ONE_MINUS_SRC_COLOR,[Ic]:i.ONE_MINUS_SRC_ALPHA,[ku]:i.ONE_MINUS_DST_COLOR,[Bu]:i.ONE_MINUS_DST_ALPHA,[Gu]:i.CONSTANT_COLOR,[Hu]:i.ONE_MINUS_CONSTANT_COLOR,[Wu]:i.CONSTANT_ALPHA,[Xu]:i.ONE_MINUS_CONSTANT_ALPHA};function X(N,j,ae,de,Se,be,Xe,oe,$e,Oe){if(N===Gi){g===!0&&(Ie(i.BLEND),g=!1);return}if(g===!1&&(fe(i.BLEND),g=!0),N!==Ru){if(N!==m||Oe!==w){if((v!==Wi||A!==Wi)&&(i.blendEquation(i.FUNC_ADD),v=Wi,A=Wi),Oe)switch(N){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hi:i.blendFunc(i.ONE,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",N);break}else switch(N){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wc:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rc:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",N);break}T=null,y=null,S=null,_=null,b.set(0,0,0),I=0,m=N,w=Oe}return}Se=Se||j,be=be||ae,Xe=Xe||de,(j!==v||Se!==A)&&(i.blendEquationSeparate(K[j],K[Se]),v=j,A=Se),(ae!==T||de!==y||be!==S||Xe!==_)&&(i.blendFuncSeparate(ce[ae],ce[de],ce[be],ce[Xe]),T=ae,y=de,S=be,_=Xe),(oe.equals(b)===!1||$e!==I)&&(i.blendColor(oe.r,oe.g,oe.b,$e),b.copy(oe),I=$e),m=N,w=!1}function ie(N,j){N.side===qt?Ie(i.CULL_FACE):fe(i.CULL_FACE);let ae=N.side===zt;j&&(ae=!ae),ne(ae),N.blending===Fs&&N.transparent===!1?X(Gi):X(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let de=N.stencilWrite;o.setTest(de),de&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),De(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(N){D!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),D=N)}function pe(N){N!==Tu?(fe(i.CULL_FACE),N!==z&&(N===Ac?i.cullFace(i.BACK):N===Au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),z=N}function Ae(N){N!==P&&(O&&i.lineWidth(N),P=N)}function De(N,j,ae){N?(fe(i.POLYGON_OFFSET_FILL),(k!==j||C!==ae)&&(k=j,C=ae,a.getReversed()&&(j=-j,ae=-ae),i.polygonOffset(j,ae))):Ie(i.POLYGON_OFFSET_FILL)}function He(N){N?fe(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function tt(N){N===void 0&&(N=i.TEXTURE0+B-1),J!==N&&(i.activeTexture(N),J=N)}function U(N,j,ae){ae===void 0&&(J===null?ae=i.TEXTURE0+B-1:ae=J);let de=$[ae];de===void 0&&(de={type:void 0,texture:void 0},$[ae]=de),(de.type!==N||de.texture!==j)&&(J!==ae&&(i.activeTexture(ae),J=ae),i.bindTexture(N,j||Be[N]),de.type=N,de.texture=j)}function pt(){let N=$[J];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Je(){try{i.compressedTexImage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function me(){try{i.texSubImage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function wt(){try{i.texSubImage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function Ve(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function Ze(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function R(){try{i.texStorage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function M(){try{i.texStorage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function G(){try{i.texImage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function re(){try{i.texImage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function te(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function ge(N,j){u[N]!==j&&(i.pixelStorei(N,j),u[N]=j)}function xe(N){q.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),q.copy(N))}function Q(N){ue.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ue.copy(N))}function ee(N,j){let ae=c.get(j);ae===void 0&&(ae=new WeakMap,c.set(j,ae));let de=ae.get(N);de===void 0&&(de=i.getUniformBlockIndex(j,N.name),i.uniformBlockBinding(j,de,de),ae.set(N,de))}function _e(N,j,ae){let Se=c.get(j).get(N);l[Se]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,ae),l[Se]=ae)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,$={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,v=null,T=null,y=null,A=null,S=null,_=null,b=new ke(0,0,0),I=0,w=!1,D=null,z=null,P=null,k=null,C=null,q.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Ie,bindFramebuffer:dt,getBoundFramebuffer:he,drawBuffers:Re,useProgram:Fe,setBlending:X,setMaterial:ie,setFlipSided:ne,setCullFace:pe,setLineWidth:Ae,setPolygonOffset:De,setScissorTest:He,activeTexture:tt,bindTexture:U,unbindTexture:pt,compressedTexImage2D:Je,compressedTexImage3D:mt,texImage2D:G,texImage3D:re,pixelStorei:ge,getParameter:te,updateUBOMapping:ee,uniformBlockBinding:_e,texStorage2D:R,texStorage3D:M,texSubImage2D:me,texSubImage3D:wt,compressedTexSubImage2D:Ve,compressedTexSubImage3D:Ze,scissor:xe,viewport:Q,reset:Pe}}function Dx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,M){return g?new OffscreenCanvas(R,M):dr("canvas")}function v(R,M,G){let re=1,te=Ze(R);if((te.width>G||te.height>G)&&(re=G/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ge=Math.floor(re*te.width),xe=Math.floor(re*te.height);d===void 0&&(d=m(ge,xe));let Q=M?m(ge,xe):d;return Q.width=ge,Q.height=xe,Q.getContext("2d").drawImage(R,0,0,ge,xe),We("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ge+"x"+xe+")."),Q}else return"data"in R&&We("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function T(R){return R.type===en&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,M,G,re,te,ge=!1){if(R!==null){if(i[R]!==void 0)return i[R];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xe;re&&(xe=e.get("EXT_texture_norm16"),xe||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=M;if(M===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8),G===i.UNSIGNED_SHORT&&xe&&(Q=xe.R16_EXT),G===i.SHORT&&xe&&(Q=xe.R16_SNORM_EXT)),M===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),M===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8),G===i.UNSIGNED_SHORT&&xe&&(Q=xe.RG16_EXT),G===i.SHORT&&xe&&(Q=xe.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),M===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),M===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),M===i.RGB&&(G===i.UNSIGNED_SHORT&&xe&&(Q=xe.RGB16_EXT),G===i.SHORT&&xe&&(Q=xe.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),M===i.RGBA){let ee=ge?ur:st.getTransfer(te);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=ee===ut?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&xe&&(Q=xe.RGBA16_EXT),G===i.SHORT&&xe&&(Q=xe.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(R,M){let G;return R?M===null||M===Nn||M===Yi?G=i.DEPTH24_STENCIL8:M===en?G=i.DEPTH32F_STENCIL8:M===Os&&(G=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Nn||M===Yi?G=i.DEPTH_COMPONENT24:M===en?G=i.DEPTH_COMPONENT32F:M===Os&&(G=i.DEPTH_COMPONENT16),G}function b(R,M){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Tt&&R.minFilter!==jt?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function I(R){let M=new WeakRef(R);n.get(R).__ref=M,p.add(M),x.register(R,M,M)}function w(R){let M=n.get(R).__ref;M!==void 0&&(p.delete(M),x.unregister(M))}function D(R){P(R.target)}function z(R){k(R.target)}function P(R){R.removeEventListener("dispose",D),w(R),B(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function k(R){R.removeEventListener("dispose",z),w(R),W(R)}function C(){for(let R of p){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?k(M):P(M))}p.clear(),u.clear()}function B(R){let M=n.get(R);if(M.__webglInit===void 0)return;let G=R.source,re=f.get(G);if(re){let te=re[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&O(R),Object.keys(re).length===0&&f.delete(G)}n.remove(R)}function O(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let G=R.source,re=f.get(G);delete re[M.__cacheKey],a.memory.textures--}function W(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&P(G),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(M.__webglFramebuffer[te]))for(let ge=0;ge<M.__webglFramebuffer[te].length;ge++)i.deleteFramebuffer(M.__webglFramebuffer[te][ge]);else i.deleteFramebuffer(M.__webglFramebuffer[te]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[te])}else{if(Array.isArray(M.__webglFramebuffer))for(let te=0;te<M.__webglFramebuffer.length;te++)i.deleteFramebuffer(M.__webglFramebuffer[te]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let te=0;te<M.__webglColorRenderbuffer.length;te++)M.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[te]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let re=R.textures;for(let te=0,ge=re.length;te<ge;te++){let xe=n.get(re[te]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(re[te])}n.remove(R)}let V=0;function J(){V=0}function $(){return V}function se(R){V=R}function Ce(){let R=V;return R>=s.maxTextures&&We("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,R}function q(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function ue(R,M){let G=n.get(R);if(R.isVideoTexture&&wt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let re=R.image;if(re===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,R,M);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+M)}function Me(R,M){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){X(G,R,M);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+M)}function Be(R,M){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){X(G,R,M);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+M)}function fe(R,M){let G=n.get(R);if(R.version>0&&G.__version!==R.version){ie(G,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+M)}let Ie={[ni]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[io]:i.MIRRORED_REPEAT},dt={[Tt]:i.NEAREST,[Po]:i.NEAREST_MIPMAP_NEAREST,[Bc]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[Zu]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},he={[ju]:i.NEVER,[qc]:i.ALWAYS,[Qu]:i.LESS,[Xc]:i.LEQUAL,[ed]:i.EQUAL,[Yc]:i.GEQUAL,[td]:i.GREATER,[nd]:i.NOTEQUAL};function Re(R,M){let G=M.magFilter,re=M.minFilter;if(M.type===en&&M.format!==kn&&M.format!==Yn&&e.has("OES_texture_float_linear")===!1&&((G!==Tt||re!==Tt&&re!==Po)&&vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Tt,re=re!==Tt&&re!==jt&&M.mipmaps.length>0?Po:Tt),i.texParameteri(R,i.TEXTURE_WRAP_S,Ie[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ie[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ie[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,dt[G]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,dt[re]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,he[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Tt||M.minFilter!==Bc&&M.minFilter!==Xi||M.type===en&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Fe(R,M){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",D),I(M));let re=M.source,te=f.get(re);te===void 0&&(te={},f.set(re,te));let ge=q(M);if(ge!==R.__cacheKey){te[ge]===void 0&&(te[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),te[ge].usedTimes++;let xe=te[R.__cacheKey];xe!==void 0&&(te[R.__cacheKey].usedTimes--,xe.usedTimes===0&&O(M)),R.__cacheKey=ge,R.__webglTexture=te[ge].texture}return G}function K(R,M,G){return Math.floor(Math.floor(R/G)/M)}function ce(R,M,G,re){let ge=R.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,G,re,M.data);else{ge.sort((Pe,N)=>Pe.start-N.start);let xe=0;for(let Pe=1;Pe<ge.length;Pe++){let N=ge[xe],j=ge[Pe],ae=N.start+N.count,de=K(j.start,M.width,4),Se=K(N.start,M.width,4);j.start<=ae+1&&de===Se&&K(j.start+j.count-1,M.width,4)===de?N.count=Math.max(N.count,j.start+j.count-N.start):(++xe,ge[xe]=j)}ge.length=xe+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),_e=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Pe=0,N=ge.length;Pe<N;Pe++){let j=ge[Pe],ae=Math.floor(j.start/4),de=Math.ceil(j.count/4),Se=ae%M.width,be=Math.floor(ae/M.width),Xe=de,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,be),t.texSubImage2D(i.TEXTURE_2D,0,Se,be,Xe,oe,G,re,M.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function X(R,M,G){let re=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=i.TEXTURE_3D);let te=Fe(R,M),ge=M.source;t.bindTexture(re,R.__webglTexture,i.TEXTURE0+G);let xe=n.get(ge);if(ge.version!==xe.__version||te===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let oe=st.getPrimaries(st.workingColorSpace),$e=M.colorSpace===ai?null:st.getPrimaries(M.colorSpace),Oe=M.colorSpace===ai||oe===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ee=v(M.image,!1,s.maxTextureSize);ee=Ve(M,ee);let _e=r.convert(M.format,M.colorSpace),Pe=r.convert(M.type),N=S(M.internalFormat,_e,Pe,M.normalized,M.colorSpace,M.isVideoTexture);Re(re,M);let j,ae=M.mipmaps,de=M.isVideoTexture!==!0,Se=xe.__version===void 0||te===!0,be=ge.dataReady,Xe=b(M,ee);if(M.isDepthTexture)N=_(M.format===Yn,M.type),Se&&(de?t.texStorage2D(i.TEXTURE_2D,1,N,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,N,ee.width,ee.height,0,_e,Pe,null));else if(M.isDataTexture)if(ae.length>0){de&&Se&&t.texStorage2D(i.TEXTURE_2D,Xe,N,ae[0].width,ae[0].height);for(let oe=0,$e=ae.length;oe<$e;oe++)j=ae[oe],de?be&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,j.width,j.height,_e,Pe,j.data):t.texImage2D(i.TEXTURE_2D,oe,N,j.width,j.height,0,_e,Pe,j.data);M.generateMipmaps=!1}else de?(Se&&t.texStorage2D(i.TEXTURE_2D,Xe,N,ee.width,ee.height),be&&ce(M,ee,_e,Pe)):t.texImage2D(i.TEXTURE_2D,0,N,ee.width,ee.height,0,_e,Pe,ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){de&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,N,ae[0].width,ae[0].height,ee.depth);for(let oe=0,$e=ae.length;oe<$e;oe++)if(j=ae[oe],M.format!==Un)if(_e!==null)if(de){if(be)if(M.layerUpdates.size>0){let Oe=ih(j.width,j.height,M.format,M.type);for(let Ee of M.layerUpdates){let Qe=j.data.subarray(Ee*Oe/j.data.BYTES_PER_ELEMENT,(Ee+1)*Oe/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Ee,j.width,j.height,1,_e,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,ee.depth,_e,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,N,j.width,j.height,ee.depth,0,j.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,ee.depth,_e,Pe,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,N,j.width,j.height,ee.depth,0,_e,Pe,j.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{de&&Se&&t.texStorage2D(i.TEXTURE_2D,Xe,N,ae[0].width,ae[0].height);for(let oe=0,$e=ae.length;oe<$e;oe++)j=ae[oe],M.format!==Un?_e!==null?de?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,j.width,j.height,_e,j.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,N,j.width,j.height,0,j.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?be&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,j.width,j.height,_e,Pe,j.data):t.texImage2D(i.TEXTURE_2D,oe,N,j.width,j.height,0,_e,Pe,j.data)}else if(M.isDataArrayTexture)if(de){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,N,ee.width,ee.height,ee.depth),be)if(M.layerUpdates.size>0){let oe=ih(ee.width,ee.height,M.format,M.type);for(let $e of M.layerUpdates){let Oe=ee.data.subarray($e*oe/ee.data.BYTES_PER_ELEMENT,($e+1)*oe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,ee.width,ee.height,1,_e,Pe,Oe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,_e,Pe,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,ee.width,ee.height,ee.depth,0,_e,Pe,ee.data);else if(M.isData3DTexture)de?(Se&&t.texStorage3D(i.TEXTURE_3D,Xe,N,ee.width,ee.height,ee.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,_e,Pe,ee.data)):t.texImage3D(i.TEXTURE_3D,0,N,ee.width,ee.height,ee.depth,0,_e,Pe,ee.data);else if(M.isFramebufferTexture){if(Se)if(de)t.texStorage2D(i.TEXTURE_2D,Xe,N,ee.width,ee.height);else{let oe=ee.width,$e=ee.height;for(let Oe=0;Oe<Xe;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,N,oe,$e,0,_e,Pe,null),oe>>=1,$e>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let oe=i.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==oe){oe.appendChild(ee),u.add(M),oe.onpaint=Qe=>{let Ct=Qe.changedElements;for(let Tn of u)Ct.includes(Tn.image)&&(Tn.needsUpdate=!0)},oe.requestPaint();return}let $e;try{$e=oe.getElementImageDefaultSize(ee)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;oe.requestPaint();return}let Oe=Math.ceil($e.width),Ee=Math.ceil($e.height);if(Oe===0||Ee===0)return;(Se||R.__width!==Oe||R.__height!==Ee)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Oe,Ee,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Oe,R.__height=Ee),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:Oe,height:Ee}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(de&&Se){let oe=Ze(ae[0]);t.texStorage2D(i.TEXTURE_2D,Xe,N,oe.width,oe.height)}for(let oe=0,$e=ae.length;oe<$e;oe++)j=ae[oe],de?be&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,_e,Pe,j):t.texImage2D(i.TEXTURE_2D,oe,N,_e,Pe,j);M.generateMipmaps=!1}else if(de){if(Se){let oe=Ze(ee);t.texStorage2D(i.TEXTURE_2D,Xe,N,oe.width,oe.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Pe,ee)}else t.texImage2D(i.TEXTURE_2D,0,N,_e,Pe,ee);T(M)&&M.mipmapsAutoUpdate===!0&&y(re),xe.__version=ge.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ie(R,M,G){if(M.image.length!==6)return;let re=Fe(R,M),te=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let ge=n.get(te);if(te.version!==ge.__version||re===!0){t.activeTexture(i.TEXTURE0+G);let xe=st.getPrimaries(st.workingColorSpace),Q=M.colorSpace===ai?null:st.getPrimaries(M.colorSpace),ee=M.colorSpace===ai||xe===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let _e=M.isCompressedTexture||M.image[0].isCompressedTexture,Pe=M.image[0]&&M.image[0].isDataTexture,N=[];for(let Ee=0;Ee<6;Ee++)!_e&&!Pe?N[Ee]=v(M.image[Ee],!0,s.maxCubemapSize):N[Ee]=Pe?M.image[Ee].image:M.image[Ee],N[Ee]=Ve(M,N[Ee]);let j=N[0],ae=r.convert(M.format,M.colorSpace),de=r.convert(M.type),Se=S(M.internalFormat,ae,de,M.normalized,M.colorSpace),be=M.isVideoTexture!==!0,Xe=ge.__version===void 0||re===!0,oe=te.dataReady,$e=b(M,j);Re(i.TEXTURE_CUBE_MAP,M);let Oe;if(M.isDepthTexture){if(Se=_(M.format===Yn,M.type),Xe)if(be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,j.width,j.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,j.width,j.height,0,ae,de,null)}else if(_e){be&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Se,j.width,j.height);for(let Ee=0;Ee<6;Ee++){Oe=N[Ee].mipmaps;for(let Qe=0;Qe<Oe.length;Qe++){let Ct=Oe[Qe];M.format!==Un?ae!==null?be?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,0,0,Ct.width,Ct.height,ae,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,Se,Ct.width,Ct.height,0,Ct.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,0,0,Ct.width,Ct.height,ae,de,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,Se,Ct.width,Ct.height,0,ae,de,Ct.data)}}}else{if(Oe=M.mipmaps,be&&Xe){Oe.length>0&&$e++;let Ee=Ze(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Se,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Pe){be?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,N[Ee].width,N[Ee].height,ae,de,N[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,N[Ee].width,N[Ee].height,0,ae,de,N[Ee].data);for(let Qe=0;Qe<Oe.length;Qe++){let Tn=Oe[Qe].image[Ee].image;be?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,0,0,Tn.width,Tn.height,ae,de,Tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,Se,Tn.width,Tn.height,0,ae,de,Tn.data)}}else{be?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ae,de,N[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,ae,de,N[Ee]);for(let Qe=0;Qe<Oe.length;Qe++){let Ct=Oe[Qe];be?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,0,0,ae,de,Ct.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,Se,ae,de,Ct.image[Ee])}}}T(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ge.__version=te.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ne(R,M,G,re,te,ge){let xe=r.convert(G.format,G.colorSpace),Q=r.convert(G.type),ee=S(G.internalFormat,xe,Q,G.normalized,G.colorSpace),_e=n.get(M),Pe=n.get(G);if(Pe.__renderTarget=M,!_e.__hasExternalTextures){let N=Math.max(1,M.width>>ge),j=Math.max(1,M.height>>ge);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,ge,ee,N,j,M.depth,0,xe,Q,null):t.texImage2D(te,ge,ee,N,j,0,xe,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),me(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,te,Pe.__webglTexture,0,mt(M)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,te,Pe.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(R,M,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let re=M.depthTexture,te=re&&re.isDepthTexture?re.type:null,ge=_(M.stencilBuffer,te),xe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(M),ge,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(M),ge,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ge,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,R)}else{let re=M.textures;for(let te=0;te<re.length;te++){let ge=re[te],xe=r.convert(ge.format,ge.colorSpace),Q=r.convert(ge.type),ee=S(ge.internalFormat,xe,Q,ge.normalized,ge.colorSpace);me(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(M),ee,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(M),ee,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ee,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(R,M,G){let re=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(M.depthTexture);te.__renderTarget=M;let ge=re?M.depthTexture.image[0]:M.depthTexture.image;(!te.__webglTexture||ge.width!==M.width||ge.height!==M.height)&&(ge.width=M.width,ge.height=M.height,M.depthTexture.needsUpdate=!0),re?fe(M.depthTexture,0):ue(M.depthTexture,0);let xe=te.__webglTexture,Q=mt(M),ee=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,_e=M.depthTexture.format===Yn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===kn)me(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ee,xe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,_e,ee,xe,0);else if(M.depthTexture.format===Yn)me(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ee,xe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,_e,ee,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(R){let M=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let re=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),re){let te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=re}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let re=0;re<6;re++)Ae(M.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?Ae(M.__webglFramebuffer[0],R,0):Ae(M.__webglFramebuffer,R,0);else if(G){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]===void 0)M.__webglDepthbuffer[re]=i.createRenderbuffer(),pe(M.__webglDepthbuffer[re],R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ge)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),pe(M.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(R,M,G){let re=n.get(R);M!==void 0&&ne(re.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&De(R)}function tt(R){let M=R.texture,G=n.get(R),re=n.get(M);R.addEventListener("dispose",z),I(R);let te=R.textures,ge=R.isWebGLCubeRenderTarget===!0,xe=te.length>1;if(xe||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=M.version,a.memory.textures++),ge){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let ee=0;ee<M.mipmaps.length;ee++)G.__webglFramebuffer[Q][ee]=i.createFramebuffer()}else G.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(M.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<M.mipmaps.length;Q++)G.__webglFramebuffer[Q]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(xe)for(let Q=0,ee=te.length;Q<ee;Q++){let _e=n.get(te[Q]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&me(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<te.length;Q++){let ee=te[Q];G.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let _e=r.convert(ee.format,ee.colorSpace),Pe=r.convert(ee.type),N=S(ee.internalFormat,_e,Pe,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),j=mt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,N,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Re(i.TEXTURE_CUBE_MAP,M);for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)ne(G.__webglFramebuffer[Q][ee],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else ne(G.__webglFramebuffer[Q],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);T(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let Q=0,ee=te.length;Q<ee;Q++){let _e=te[Q],Pe=n.get(_e),N=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Pe.__webglTexture),Re(N,_e),ne(G.__webglFramebuffer,R,_e,i.COLOR_ATTACHMENT0+Q,N,0),T(_e)&&y(N)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,re.__webglTexture),Re(Q,M),M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)ne(G.__webglFramebuffer[ee],R,M,i.COLOR_ATTACHMENT0,Q,ee);else ne(G.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,Q,0);T(M)?y(Q):M.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&De(R)}function U(R){let M=R.textures;for(let G=0,re=M.length;G<re;G++){let te=M[G];if(T(te)&&te.mipmapsAutoUpdate===!0){let ge=A(R),xe=n.get(te).__webglTexture;t.bindTexture(ge,xe),y(ge),t.unbindTexture()}}}let pt=[];function Je(R){if(R.samples>0){if(me(R)===!1){let M=R.textures,G=R.width,re=R.height,te=i.COLOR_BUFFER_BIT,ge=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(R),Q=M.length>1;if(Q)for(let _e=0;_e<M.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let _e=0;_e<M.length;_e++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[_e]);let Pe=n.get(M[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,G,re,0,0,G,re,te,i.NEAREST),l===!0&&(pt.length=0,pt.push(i.COLOR_ATTACHMENT0+_e),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&pt.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let _e=0;_e<M.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,xe.__webglColorRenderbuffer[_e]);let Pe=n.get(M[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function mt(R){return Math.min(s.maxSamples,R.samples)}function me(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function wt(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Ve(R,M){let G=R.colorSpace,re=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==hr&&G!==ai&&(st.getTransfer(G)===ut?(re!==Un||te!==on)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",G)),M}function Ze(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ce,this.resetTextureUnits=J,this.getTextureUnits=$,this.setTextureUnits=se,this.setTexture2D=ue,this.setTexture2DArray=Me,this.setTexture3D=Be,this.setTextureCube=fe,this.rebindTextures=He,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=me,this.dispose=C}function Ux(i,e){function t(n,s=ai){let r,a=st.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===No)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Do)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zc)return i.BYTE;if(n===kc)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===Lo)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===Hc)return i.ALPHA;if(n===Wc)return i.RGB;if(n===Un)return i.RGBA;if(n===kn)return i.DEPTH_COMPONENT;if(n===Yn)return i.DEPTH_STENCIL;if(n===Uo)return i.RED;if(n===Fo)return i.RED_INTEGER;if(n===Si)return i.RG;if(n===Oo)return i.RG_INTEGER;if(n===Bo)return i.RGBA_INTEGER;if(n===Zr||n===Jr||n===Kr||n===$r)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zo||n===ko||n===Vo||n===Go)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ho||n===Wo||n===Xo||n===Yo||n===qo||n===jr||n===Zo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ho||n===Wo)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yo)return r.COMPRESSED_R11_EAC;if(n===qo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jr)return r.COMPRESSED_RG11_EAC;if(n===Zo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jo||n===Ko||n===$o||n===jo||n===Qo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cl||n===hl||n===ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===cl)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dl||n===fl||n===Qr||n===pl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ox=`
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

}`,fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new br(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:Fx,fragmentShader:Ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ph=class extends Vn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new fh,m={},v=t.getContextAttributes(),T=null,y=null,A=[],S=[],_=new le,b=null,I=null,w=new Wt;w.viewport=new _t;let D=new Wt;D.viewport=new _t;let z=[w,D],P=new Co,k=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ue=A[q];return ue===void 0&&(ue=new vs,A[q]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(q){let ue=A[q];return ue===void 0&&(ue=new vs,A[q]=ue),ue.getGripSpace()},this.getHand=function(q){let ue=A[q];return ue===void 0&&(ue=new vs,A[q]=ue),ue.getHandSpace()};function B(q){let ue=S.indexOf(q.inputSource);if(ue===-1)return;let Me=A[ue];Me!==void 0&&(Me.update(q.inputSource,q.frame,c||a),Me.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",W);for(let q=0;q<A.length;q++){let ue=S[q];ue!==null&&(S[q]=null,A[q].disconnect(ue))}k=null,C=null,g.reset();for(let q in m)delete m[q];if(e.setRenderTarget(T),f=null,d=null,u=null,s=null,y=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),I!==null){let q=I.camera;q.fov=I.fov,q.zoom=I.zoom,q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Be=null,fe=null;v.depth&&(fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=v.stencil?Yn:kn,Be=v.stencil?Yi:Nn);let Ie={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new hn(d.textureWidth,d.textureHeight,{format:Un,type:on,depthTexture:new si(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new hn(f.framebufferWidth,f.framebufferHeight,{format:Un,type:on,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ce.setContext(s),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(q){for(let ue=0;ue<q.removed.length;ue++){let Me=q.removed[ue],Be=S.indexOf(Me);Be>=0&&(S[Be]=null,A[Be].disconnect(Me))}for(let ue=0;ue<q.added.length;ue++){let Me=q.added[ue],Be=S.indexOf(Me);if(Be===-1){for(let Ie=0;Ie<A.length;Ie++)if(Ie>=S.length){S.push(Me),Be=Ie;break}else if(S[Ie]===null){S[Ie]=Me,Be=Ie;break}if(Be===-1)break}let fe=A[Be];fe&&fe.connect(Me)}}function V(q,ue){ue===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ue.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ue=q.near,Me=q.far;g.texture!==null&&(g.depthNear>0&&(ue=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),P.near=D.near=w.near=ue,P.far=D.far=w.far=Me,(k!==P.near||C!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),k=P.near,C=P.far),P.layers.mask=q.layers.mask|6,w.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let Be=q.parent,fe=P.cameras;V(P,Be);for(let Ie=0;Ie<fe.length;Ie++)V(fe[Ie],Be);P.projectionMatrix.copy(w.projectionMatrix),P.projectionMatrixInverse.copy(w.projectionMatrixInverse),I===null&&q.isPerspectiveCamera&&(I={camera:q,fov:q.fov,zoom:q.zoom}),J(q,P,Be)};function J(q,ue,Me){Me===null?q.matrix.copy(ue.matrixWorld):(q.matrix.copy(Me.matrixWorld),q.matrix.invert(),q.matrix.multiply(ue.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ue.projectionMatrix),q.projectionMatrixInverse.copy(ue.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Fi*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(q){return m[q]};let $=null;function se(q,ue){if(h=ue.getViewerPose(c||a),p=ue,h!==null){let Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Be=!1;Me.length!==P.cameras.length&&(P.cameras.length=0,Be=!0);for(let he=0;he<Me.length;he++){let Re=Me[he],Fe=null;if(f!==null)Fe=f.getViewport(Re);else{let ce=u.getViewSubImage(d,Re);Fe=ce.viewport,he===0&&(e.setRenderTargetTextures(y,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(y))}let K=z[he];K===void 0&&(K=new Wt,K.layers.enable(he),K.viewport=new _t,z[he]=K),K.matrix.fromArray(Re.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Re.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),he===0&&(P.matrix.copy(K.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Be===!0&&P.cameras.push(K)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let he=u.getDepthInformation(Me[0]);he&&he.isValid&&he.texture&&g.init(he,s.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let he=0;he<Me.length;he++){let Re=Me[he].camera;if(Re){let Fe=m[Re];Fe||(Fe=new br,m[Re]=Fe);let K=u.getCameraImage(Re);Fe.sourceTexture=K}}}}for(let Me=0;Me<A.length;Me++){let Be=S[Me],fe=A[Me];Be!==null&&fe!==void 0&&fe.update(Be,ue,c||a)}$&&$(q,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),p=null}let Ce=new Od;Ce.setAnimationLoop(se),this.setAnimationLoop=function(q){$=q},this.dispose=function(){}}},Bx=new ot,qd=new Ke;qd.set(-1,0,0,0,1,0,0,0,1);function zx(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,eh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,T,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===zt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===zt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),T=v.envMap,y=v.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=T*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===zt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kx(i,e,t,n){let s={},r={};function a(v,T){let y=T.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,T){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",g));let A=T.program;n.updateUBOMapping(v,A);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let T=i.createBuffer(),y=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],y=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,_=y.length;S<_;S++){let b=y[S];if(Array.isArray(b))for(let I=0,w=b.length;I<w;I++)h(b[I],S,I,A);else h(b,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,T,y,A){if(d(v,T,y,A)===!0){let S=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let I=0;I<_.length;I++){let w=_[I],D=x(w,!0);u(w,v.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,T,y){typeof v=="number"||typeof v=="boolean"?T[y]=v:v.isMatrix3?(T[y]=v.elements[0],T[y+1]=v.elements[1],T[y+2]=v.elements[2],T[y+3]=0,T[y+4]=v.elements[3],T[y+5]=v.elements[4],T[y+6]=v.elements[5],T[y+7]=0,T[y+8]=v.elements[6],T[y+9]=v.elements[7],T[y+10]=v.elements[8],T[y+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-y),y):v.toArray(T,y)}function d(v,T,y,A){let S=v.value,_=T+"_"+y;if(Array.isArray(S)){A[_]===void 0&&(A[_]=[]);let b=A[_],I=!1;for(let w=0;w<S.length;w++)f(S[w],b,w)===!0&&(I=!0);return I}return f(S,A,_)}function f(v,T,y){if(T[y]===void 0)return typeof v=="number"||typeof v=="boolean"?T[y]=v:ArrayBuffer.isView(v)?T[y]=v.slice():T[y]=v.clone(),!0;{let A=T[y];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return T[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function p(v){let T=v.uniforms,y=0,A=16;for(let _=0,b=T.length;_<b;_++){let I=Array.isArray(T[_])?T[_]:[T[_]];for(let w=0,D=I.length;w<D;w++){let z=I[w],P=Array.isArray(z.value)?z.value:[z.value],k=Array.isArray(T[_])||Array.isArray(z.value),C=y;for(let O=0,W=P.length;O<W;O++){let V=P[O],J=x(V,k),$=y%A,se=$%J.boundary,Ce=$+se;y+=se,Ce!==0&&A-Ce<J.storage&&(y+=A-Ce),O===0&&(C=y),y+=J.storage}let B=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new B((y-C)/Float32Array.BYTES_PER_ELEMENT),z.__offset=C}}let S=y%A;return S>0&&(y+=A-S),v.__size=y,v.__cache={},this}function x(v,T){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):We("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let T=v.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var Vx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qn=null;function Gx(){return qn===null&&(qn=new vr(Vx,16,16,Si,Dn),qn.name="DFG_LUT",qn.minFilter=jt,qn.magFilter=jt,qn.wrapS=zn,qn.wrapT=zn,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}var yl=class{constructor(e={}){let{canvas:t=id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=on}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,g=new Set([Bo,Oo,Fo]),m=new Set([on,Nn,Os,Yi,No,Do]),v=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,_=[],b=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,D=!1,z=null,P=null,k=null,C=null;this._outputColorSpace=Pt;let B=0,O=0,W=null,V=-1,J=null,$=new _t,se=new _t,Ce=null,q=new ke(0),ue=0,Me=t.width,Be=t.height,fe=1,Ie=null,dt=null,he=new _t(0,0,Me,Be),Re=new _t(0,0,Me,Be),Fe=!1,K=new mi,ce=new lo,X=!1,ie=!1,ne=new ot,pe=new L,Ae=new _t,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function tt(){return W===null?fe:1}let U=n;function pt(E,F){return t.getContext(E,F)}let Je,mt,me,wt,Ve,Ze,R,M,G,re,te,ge,xe,Q,ee,_e,Pe,N,j,ae,de,Se,be;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),U===null){let F="webgl2";if(U=pt(F,E),U===null)throw pt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(E){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Ge("WebGLRenderer: "+E.message),E}function Xe(){Je=new Q0(U),Je.init(),de=new Ux(U,Je),mt=new G0(U,Je,e,de),me=new Nx(U,Je),mt.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),P=U.createFramebuffer(),k=U.createFramebuffer(),C=U.createFramebuffer(),wt=new n_(U),Ve=new vx,Ze=new Dx(U,Je,me,Ve,mt,de,wt),R=new j0(w),M=new tm(U),Se=new k0(U,M),G=new e_(U,M,wt,Se),re=new s_(U,G,M,Se,wt),N=new i_(U,mt,Ze),ee=new H0(Ve),te=new xx(w,R,Je,mt,Se,ee),ge=new zx(w,Ve),xe=new Mx,Q=new wx(Je),Pe=new z0(w,R,me,re,p,l),_e=new Lx(w,re,mt),be=new kx(U,wt,mt,me),j=new V0(U,Je,wt),ae=new t_(U,Je,wt),wt.programs=te.programs,w.capabilities=mt,w.extensions=Je,w.properties=Ve,w.renderLists=xe,w.shadowMap=_e,w.state=me,w.info=wt}x!==on&&(I=new a_(x,t.width,t.height,o,s,r));let oe=new ph(w,U);this.xr=oe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=Je.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Je.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(E){E===void 0||E===fe||(fe=E,this.setSize(Me,Be,!1))},this.getSize=function(E){return E.set(Me,Be)},this.setSize=function(E,F,Z=!0){if(oe.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=E,Be=F,t.width=Math.floor(E*fe),t.height=Math.floor(F*fe),Z===!0&&(t.style.width=E+"px",t.style.height=F+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(Me*fe,Be*fe).floor()},this.setDrawingBufferSize=function(E,F,Z){Me=E,Be=F,fe=Z,t.width=Math.floor(E*Z),t.height=Math.floor(F*Z),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(x===on){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy($)},this.getViewport=function(E){return E.copy(he)},this.setViewport=function(E,F,Z,H){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,F,Z,H),me.viewport($.copy(he).multiplyScalar(tt()).round())},this.getScissor=function(E){return E.copy(Re)},this.setScissor=function(E,F,Z,H){E.isVector4?Re.set(E.x,E.y,E.z,E.w):Re.set(E,F,Z,H),me.scissor(se.copy(Re).multiplyScalar(tt()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(E){me.setScissorTest(Fe=E)},this.setOpaqueSort=function(E){Ie=E},this.setTransparentSort=function(E){dt=E},this.getClearColor=function(E){return E.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,Z=!0){let H=0;if(E){let Y=!1;if(W!==null){let ve=W.texture.format;Y=g.has(ve)}if(Y){let ve=W.texture.type,Le=m.has(ve),ye=Pe.getClearColor(),we=Pe.getClearAlpha(),ze=ye.r,Ye=ye.g,it=ye.b;Le?(v[0]=ze,v[1]=Ye,v[2]=it,v[3]=we,U.clearBufferuiv(U.COLOR,0,v)):(T[0]=ze,T[1]=Ye,T[2]=it,T[3]=we,U.clearBufferiv(U.COLOR,0,T))}else H|=U.COLOR_BUFFER_BIT}F&&(H|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),z=E},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),I!==null&&I.dispose(),Pe.dispose(),xe.dispose(),Q.dispose(),Ze.dispose(),Ve.dispose(),R.dispose(),re.dispose(),G.dispose(),Se.dispose(),be.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Ch),oe.removeEventListener("sessionend",Ih),wi.stop()};function $e(E){E.preventDefault(),fr("WebGLRenderer: Context Lost."),D=!0}function Oe(){fr("WebGLRenderer: Context Restored."),D=!1;let E=wt.autoReset,F=_e.enabled,Z=_e.autoUpdate,H=_e.needsUpdate,Y=_e.type;Xe(),wt.autoReset=E,_e.enabled=F,_e.autoUpdate=Z,_e.needsUpdate=H,_e.type=Y}function Ee(E){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Qe(E){let F=E.target;F.removeEventListener("dispose",Qe),Ct(F)}function Ct(E){Tn(E),Ve.remove(E)}function Tn(E){let F=Ve.get(E).programs;F!==void 0&&(F.forEach(function(Z){te.releaseProgram(Z)}),(E.isShaderMaterial||E.isNodeMaterial)&&te.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,Z,H,Y,ve){F===null&&(F=De);let Le=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ye=Ef(E,F,Z,H,Y);me.setMaterial(H,Le);let we=Z.index,ze=1;if(H.wireframe===!0){if(we=G.getWireframeAttribute(Z),we===void 0)return;ze=2}let Ye=Z.drawRange,it=Z.attributes.position,Ue=Ye.start*ze,nt=(Ye.start+Ye.count)*ze;ve!==null&&(Ue=Math.max(Ue,ve.start*ze),nt=Math.min(nt,(ve.start+ve.count)*ze)),we!==null?(Ue=Math.max(Ue,0),nt=Math.min(nt,we.count)):it!=null&&(Ue=Math.max(Ue,0),nt=Math.min(nt,it.count));let Rt=nt-Ue;if(Rt<0||Rt===1/0)return;Se.setup(Y,H,ye,Z,we);let xt,gt=j;if(we!==null&&(xt=M.get(we),gt=ae,gt.setIndex(xt)),Y.isMesh)H.wireframe===!0?(me.setLineWidth(H.wireframeLinewidth*tt()),gt.setMode(U.LINES)):gt.setMode(U.TRIANGLES);else if(Y.isLine){let kt=H.linewidth;kt===void 0&&(kt=1),me.setLineWidth(kt*tt()),Y.isLineSegments?gt.setMode(U.LINES):Y.isLineLoop?gt.setMode(U.LINE_LOOP):gt.setMode(U.LINE_STRIP)}else Y.isPoints?gt.setMode(U.POINTS):Y.isSprite&&gt.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))gt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let kt=Y._multiDrawStarts,Ne=Y._multiDrawCounts,Kt=Y._multiDrawCount,ht=we?M.get(we).bytesPerElement:1,Ri=Ve.get(H).currentProgram.getUniforms();for(let Vt=0;Vt<Kt;Vt++)Ri.setValue(U,"_gl_DrawID",Vt),gt.render(kt[Vt]/ht,Ne[Vt])}else if(Y.isInstancedMesh)gt.renderInstances(Ue,Rt,Y.count);else if(Z.isInstancedBufferGeometry){let kt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ne=Math.min(Z.instanceCount,kt);gt.renderInstances(Ue,Rt,Ne)}else gt.render(Ue,Rt)};function Rh(E,F,Z,H){z!==null&&E.isNodeMaterial&&z.setObject(H,E),X===!0&&ee.setState(E,Z,!1),E.transparent===!0&&E.side===qt&&E.forceSinglePass===!1?(E.side=zt,E.needsUpdate=!0,Zs(E,F,H),E.side=yi,E.needsUpdate=!0,Zs(E,F,H),E.side=qt):Zs(E,F,H)}this.compile=function(E,F,Z=null){Z===null&&(Z=E),z!==null&&z.renderStart(E,F,Z),S=Q.get(Z),S.init(F),b.push(S),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),E!==Z&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),z!==null&&z.updateLights(S.state.lightsArray),ie=this.localClippingEnabled,X=ee.init(this.clippingPlanes,ie),X===!0&&ee.setGlobalState(this.clippingPlanes,F),z!==null&&_e.render(S.state.shadowsArray,Z,F);let H=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ve=Y.material;if(ve)if(Array.isArray(ve))for(let Le=0;Le<ve.length;Le++){let ye=ve[Le];Rh(ye,Z,F,Y),H.add(ye)}else Rh(ve,Z,F,Y),H.add(ve)}),S=b.pop(),z!==null&&z.renderEnd(),H},this.compileAsync=function(E,F,Z=null){let H=this.compile(E,F,Z);return new Promise(Y=>{function ve(){if(H.forEach(function(Le){let we=Ve.get(Le).currentProgram;(we===void 0||we.isReady())&&H.delete(Le)}),H.size===0){Y(E);return}setTimeout(ve,10)}Je.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let kl=null;function Sf(E){kl&&kl(E)}function Ch(){wi.stop()}function Ih(){wi.start()}let wi=new Od;wi.setAnimationLoop(Sf),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(E){kl=E,oe.setAnimationLoop(E),E===null?wi.stop():wi.start()},oe.addEventListener("sessionstart",Ch),oe.addEventListener("sessionend",Ih),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;z!==null&&z.renderStart(E,F);let Z=oe.enabled===!0&&oe.isPresenting===!0,H=I!==null&&(W===null||Z)&&I.begin(w,W);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(F),F=oe.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,F,W),S=Q.get(E,b.length),S.init(F),S.state.textureUnits=Ze.getTextureUnits(),b.push(S),ne.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ce.setFromArrayCamera(F):K.setFromProjectionMatrix(ne,xn,F.reversedDepth),ie=this.localClippingEnabled,X=ee.init(this.clippingPlanes,ie),A=xe.get(E,_.length),A.init(),_.push(A),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Le=w.xr.getDepthSensingMesh();Le!==null&&Vl(Le,F,-1/0,w.sortObjects)}Vl(E,F,0,w.sortObjects),A.finish(),z!==null&&z.updateLights(S.state.lightsArray),w.sortObjects===!0&&A.sort(Ie,dt),He=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,He&&Pe.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),X===!0&&ee.beginShadows();let Y=S.state.shadowsArray;if(_e.render(Y,E,F),X===!0&&ee.endShadows(),(H&&I.hasRenderPass())===!1){let Le=A.opaque,ye=A.transmissive;if(S.setupLights(),F.isArrayCamera){let we=F.cameras;if(ye.length>0)for(let ze=0,Ye=we.length;ze<Ye;ze++){let it=we[ze];Lh(Le,ye,E,it)}He&&Pe.render(E);for(let ze=0,Ye=we.length;ze<Ye;ze++){let it=we[ze];Ph(A,E,it,it.viewport)}}else ye.length>0&&Lh(Le,ye,E,F),He&&Pe.render(E),Ph(A,E,F)}W!==null&&O===0&&(Ze.updateMultisampleRenderTarget(W),Ze.updateRenderTargetMipmap(W)),H&&I.end(w),E.isScene===!0&&E.onAfterRender(w,E,F),Se.resetDefaultState(),V=-1,J=null,b.pop(),b.length>0?(S=b[b.length-1],Ze.setTextureUnits(S.state.textureUnits),X===!0&&ee.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,z!==null&&z.renderEnd()};function Vl(E,F,Z,H){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Le=F.isArrayCamera?ce:K;if(!E.frustumCulled||E.intersectsFrustum(Le)){H&&Ae.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ne);let ye=re.update(E),we=E.material;we.visible&&A.push(E,ye,we,Z,Ae.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let Le=F.isArrayCamera?ce:K;if(!E.frustumCulled||E.intersectsFrustum(Le)){let ye=re.update(E),we=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ae.copy(E.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Ae.copy(ye.boundingSphere.center)),Ae.applyMatrix4(E.matrixWorld).applyMatrix4(ne)),Array.isArray(we)){let ze=ye.groups;for(let Ye=0,it=ze.length;Ye<it;Ye++){let Ue=ze[Ye],nt=we[Ue.materialIndex];nt&&nt.visible&&A.push(E,ye,nt,Z,Ae.z,Ue,F)}}else we.visible&&A.push(E,ye,we,Z,Ae.z,null,F)}}}let ve=E.children;for(let Le=0,ye=ve.length;Le<ye;Le++)Vl(ve[Le],F,Z,H)}function Ph(E,F,Z,H){let{opaque:Y,transmissive:ve,transparent:Le}=E;S.setupLightsView(Z),X===!0&&ee.setGlobalState(w.clippingPlanes,Z),H&&me.viewport($.copy(H)),Y.length>0&&fa(Y,F,Z),ve.length>0&&fa(ve,F,Z),Le.length>0&&fa(Le,F,Z),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Lh(E,F,Z,H){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Ue=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new hn(1,1,{generateMipmaps:!0,type:Ue?Dn:on,minFilter:Xi,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let ve=S.state.transmissionRenderTarget[H.id],Le=H.viewport||$;ve.setSize(Le.z*w.transmissionResolutionScale,Le.w*w.transmissionResolutionScale);let ye=w.getRenderTarget(),we=w.getActiveCubeFace(),ze=w.getActiveMipmapLevel();w.setRenderTarget(ve),w.getClearColor(q),ue=w.getClearAlpha(),ue<1&&w.setClearColor(16777215,.5),w.clear(),He&&Pe.render(Z);let Ye=w.toneMapping;w.toneMapping=Xn;let it=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),X===!0&&ee.setGlobalState(w.clippingPlanes,H),fa(E,Z,H),Ze.updateMultisampleRenderTarget(ve),Ze.updateRenderTargetMipmap(ve),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let nt=0,Rt=F.length;nt<Rt;nt++){let xt=F[nt],{object:gt,geometry:kt,material:Ne,group:Kt}=xt;if(Ne.side===qt&&gt.layers.test(H.layers)){let ht=Ne.side;Ne.side=zt,Ne.needsUpdate=!0,Nh(gt,Z,H,kt,Ne,Kt),Ne.side=ht,Ne.needsUpdate=!0,Ue=!0}}Ue===!0&&(Ze.updateMultisampleRenderTarget(ve),Ze.updateRenderTargetMipmap(ve))}w.setRenderTarget(ye,we,ze),w.setClearColor(q,ue),it!==void 0&&(H.viewport=it),w.toneMapping=Ye}function fa(E,F,Z){let H=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,ve=E.length;Y<ve;Y++){let Le=E[Y],{object:ye,geometry:we,group:ze}=Le,Ye=Le.material;Ye.allowOverride===!0&&H!==null&&(Ye=H),ye.layers.test(Z.layers)&&Nh(ye,F,Z,we,Ye,ze)}}function Nh(E,F,Z,H,Y,ve){z!==null&&Y.isNodeMaterial&&z.setObject(E,Y),E.onBeforeRender(w,F,Z,H,Y,ve),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(w,F,Z,H,E,ve),Y.transparent===!0&&Y.side===qt&&Y.forceSinglePass===!1?(Y.side=zt,Y.needsUpdate=!0,w.renderBufferDirect(Z,F,H,Y,E,ve),Y.side=yi,Y.needsUpdate=!0,w.renderBufferDirect(Z,F,H,Y,E,ve),Y.side=qt):w.renderBufferDirect(Z,F,H,Y,E,ve),E.onAfterRender(w,F,Z,H,Y,ve)}function Dh(E){let F=0;for(let Z of E)Z.texture!==null&&F++;return F}function Zs(E,F,Z){F.isScene!==!0&&(F=De);let H=Ve.get(E),Y=S.state.lights,ve=S.state.shadowsArray,Le=Y.state.version,ye=te.getParameters(E,Y.state,ve,F,Z,S.state.lightProbeGridArray),we=te.getProgramCacheKey(ye),ze=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let Ye=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=R.get(E.envMap||H.environment,Ye),H.envMapRotation=H.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,ze===void 0&&(E.addEventListener("dispose",Qe),ze=new Map,H.programs=ze,H.programVariants=new Map);let it=ze.get(we);if(it!==void 0){if(H.currentProgram===it&&H.lightsStateVersion===Le)return Fh(E,ye),it}else ye.uniforms=te.getUniforms(E),z!==null&&E.isNodeMaterial&&z.build(E,Z,ye),E.onBeforeCompile(ye,w),it=te.acquireProgram(ye,we),ze.set(we,it),H.uniforms=ye.uniforms;let Ue=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ue.clippingPlanes=ee.uniform),Fh(E,ye),H.needsLights=Af(E),H.lightsStateVersion=Le,H.needsLights&&(Ue.ambientLightColor.value=Y.state.ambient,Ue.sunLights.value=Y.state.sun,Ue.sunLightShadows.value=Y.state.sunShadow,Ue.directionalLights.value=Y.state.directional,Ue.directionalLightShadows.value=Y.state.directionalShadow,Ue.spotLights.value=Y.state.spot,Ue.spotLightShadows.value=Y.state.spotShadow,Ue.rectAreaLights.value=Y.state.rectArea,Ue.ltc_1.value=Y.state.rectAreaLTC1,Ue.ltc_2.value=Y.state.rectAreaLTC2,Ue.pointLights.value=Y.state.point,Ue.pointLightShadows.value=Y.state.pointShadow,Ue.hemisphereLights.value=Y.state.hemi,Ue.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ue.sunShadowCascade.value=Y.state.sunShadowCascade,Ue.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ue.spotLightMatrix.value=Y.state.spotLightMatrix,Ue.spotLightMap.value=Y.state.spotLightMap,Ue.pointShadowMatrix.value=Y.state.pointShadowMatrix),H.numLightProbeGrids=Dh(S.state.lightProbeGridArray),H.currentProgram=it,H.uniformsList=null,it}function bf(E,F,Z,H,Y){let ve=Ve.get(E),Le=ve.currentProgram.id+","+H+","+Y,ye=ve.programVariants.get(Le);return ye===void 0?(ye=Zs(E,F,Z),ve.programVariants.set(Le,ye)):(ve.currentProgram=ye,ve.uniformsList=null,ve.outputColorSpace=H,ve.toneMapping=Y),ye}function Uh(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Bs.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Fh(E,F){let Z=Ve.get(E);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function Ef(E,F,Z,H,Y){F.isScene!==!0&&(F=De),Ze.resetTextureUnits();let ve=F.fog,Le=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,ye=W===null?w.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:st.workingColorSpace,we=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,ze=R.get(H.envMap||Le,we),Ye=H.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,it=!!Z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ue=!!Z.morphAttributes.position,nt=!!Z.morphAttributes.normal,Rt=!!Z.morphAttributes.color,xt=Xn;H.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(xt=w.toneMapping);let gt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,kt=gt!==void 0?gt.length:0,Ne=Ve.get(H),Kt=S.state.lights;if(X===!0&&(ie===!0||E!==J)){let yt=E===J&&H.id===V;ee.setState(H,E,yt)}let ht=!1,Ri=!1;H.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Kt.state.version||Y.isBatchedMesh&&Ne.batching===!1||!Y.isBatchedMesh&&Ne.batching===!0||Y.isBatchedMesh&&Ne.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ne.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ne.instancing===!1||!Y.isInstancedMesh&&Ne.instancing===!0||Y.isSkinnedMesh&&Ne.skinning===!1||!Y.isSkinnedMesh&&Ne.skinning===!0||Y.isInstancedMesh&&Ne.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ne.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ne.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ne.instancingMorph===!1&&Y.morphTexture!==null||Ne.envMap!==ze||H.fog===!0&&Ne.fog!==ve||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ee.numPlanes||Ne.numIntersection!==ee.numIntersection)||Ne.vertexAlphas!==Ye||Ne.vertexTangents!==it||Ne.morphTargets!==Ue||Ne.morphNormals!==nt||Ne.morphColors!==Rt||Ne.morphTargetsCount!==kt||Ne.numLightProbeGrids!==Dh(S.state.lightProbeGridArray)?ht=!0:(Ne.outputColorSpace!==ye||Ne.toneMapping!==xt)&&(Ri=!0):(ht=!0,Ne.__version=H.version);let Vt=Ne.currentProgram;(ht===!0||Ri===!0)&&(Vt=Ri===!0?bf(H,F,Y,ye,xt):Zs(H,F,Y),z&&H.isNodeMaterial&&z.onUpdateProgram(H,Vt,Ne));let pa=!1,hi=!1,Ci=!1,ct=Vt.getUniforms(),Bt=Ne.uniforms;if(me.useProgram(Vt.program)&&(pa=!0,hi=!0,Ci=!0),H.id!==V&&(V=H.id,hi=!0),pa||J!==E){me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ct.setValue(U,"projectionMatrix",E.projectionMatrix),ct.setValue(U,"viewMatrix",E.matrixWorldInverse);let Lt=ct.map.cameraPosition;Lt!==void 0&&Lt.setValue(U,pe.setFromMatrixPosition(E.matrixWorld)),mt.logarithmicDepthBuffer&&ct.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ct.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),J!==E&&(J=E,hi=!0,Ci=!0)}if(Ne.needsLights&&(Kt.state.sunShadowMap.length>0&&ct.setValue(U,"sunShadowMap",Kt.state.sunShadowMap,Ze),Kt.state.directionalShadowMap.length>0&&ct.setValue(U,"directionalShadowMap",Kt.state.directionalShadowMap,Ze),Kt.state.spotShadowMap.length>0&&ct.setValue(U,"spotShadowMap",Kt.state.spotShadowMap,Ze),Kt.state.pointShadowMap.length>0&&ct.setValue(U,"pointShadowMap",Kt.state.pointShadowMap,Ze)),Y.isSkinnedMesh){ct.setOptional(U,Y,"bindMatrix"),ct.setOptional(U,Y,"bindMatrixInverse");let yt=Y.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),ct.setValue(U,"boneTexture",yt.boneTexture,Ze))}Y.isBatchedMesh&&(ct.setOptional(U,Y,"batchingTexture"),ct.setValue(U,"batchingTexture",Y._matricesTexture,Ze),ct.setOptional(U,Y,"batchingIdTexture"),ct.setValue(U,"batchingIdTexture",Y._indirectTexture,Ze),ct.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ct.setValue(U,"batchingColorTexture",Y._colorsTexture,Ze));let An=Z.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&N.update(Y,Z,Vt),(hi||Ne.receiveShadow!==Y.receiveShadow)&&(Ne.receiveShadow=Y.receiveShadow,ct.setValue(U,"receiveShadow",Y.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(Bt.envMapIntensity.value=F.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=Gx()),hi){if(ct.setValue(U,"toneMappingExposure",w.toneMappingExposure),Ne.needsLights&&Tf(Bt,Ci),ve&&H.fog===!0&&ge.refreshFogUniforms(Bt,ve),ge.refreshMaterialUniforms(Bt,H,fe,Be,S.state.transmissionRenderTarget[E.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let yt=y,Lt=0;for(let Fn of S.state.lightProbeGridArray)Fn.texture!==null&&(yt.textures[Lt]=Fn.texture,yt.min[Lt]=Fn.boundingBox.min,yt.max[Lt]=Fn.boundingBox.max,yt.resolution[Lt]=Fn.resolution,yt.intensity[Lt]=Fn.intensity,Lt++);for(let Fn in yt)yt[Fn].length=Lt;Bt.probesSH.value=yt.textures,Bt.probesMin.value=yt.min,Bt.probesMax.value=yt.max,Bt.probesResolution.value=yt.resolution,Bt.probesIntensity.value=yt.intensity}Bs.upload(U,Uh(Ne),Bt,Ze)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Bs.upload(U,Uh(Ne),Bt,Ze),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ct.setValue(U,"center",Y.center),ct.setValue(U,"modelViewMatrix",Y.modelViewMatrix),ct.setValue(U,"normalMatrix",Y.normalMatrix),ct.setValue(U,"modelMatrix",Y.matrixWorld),H.uniformsGroups!==void 0){let yt=H.uniformsGroups;for(let Lt=0,Fn=yt.length;Lt<Fn;Lt++){let Bh=yt[Lt];be.update(Bh,Vt),be.bind(Bh,Vt)}}return Vt}function Tf(E,F){E.ambientLightColor.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function Af(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(E,F,Z){let H=Ve.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ve.get(E.texture).__webglTexture=F,Ve.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let Z=Ve.get(E);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,Z=0){W=E,B=F,O=Z;let H=null,Y=!1,ve=!1;if(E){let ye=Ve.get(E);if(ye.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(U.FRAMEBUFFER,ye.__webglFramebuffer),$.copy(E.viewport),se.copy(E.scissor),Ce=E.scissorTest,me.viewport($),me.scissor(se),me.setScissorTest(Ce),V=-1;return}else if(ye.__webglFramebuffer===void 0)Ze.setupRenderTarget(E);else if(ye.__hasExternalTextures)Ze.rebindTextures(E,Ve.get(E.texture).__webglTexture,Ve.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ye=E.depthTexture;if(ye.__boundDepthTexture!==Ye){if(Ye!==null&&Ve.has(Ye)&&(E.width!==Ye.image.width||E.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(E)}}let we=E.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ve=!0);let ze=Ve.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ze[F])?H=ze[F][Z]:H=ze[F],Y=!0):E.samples>0&&Ze.useMultisampledRTT(E)===!1?H=Ve.get(E).__webglMultisampledFramebuffer:Array.isArray(ze)?H=ze[Z]:H=ze,$.copy(E.viewport),se.copy(E.scissor),Ce=E.scissorTest}else $.copy(he).multiplyScalar(fe).round(),se.copy(Re).multiplyScalar(fe).round(),Ce=Fe;if(Z!==0&&(H=P),me.bindFramebuffer(U.FRAMEBUFFER,H)&&me.drawBuffers(E,H),me.viewport($),me.scissor(se),me.setScissorTest(Ce),Y){let ye=Ve.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,ye.__webglTexture,Z)}else if(ve){let ye=F;for(let we=0;we<E.textures.length;we++){let ze=Ve.get(E.textures[we]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+we,ze.__webglTexture,Z,ye)}}else if(E!==null&&Z!==0){let ye=Ve.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ye.__webglTexture,Z)}V=-1};function Oh(E){let F=Ve.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=mt.textureFormatReadable(E.format),F.__typeReadable=mt.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,Z,H,Y,ve,Le,ye=0){if(!(E&&E.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Le!==void 0&&(we=we[Le]),Array.isArray(we)&&(we=we[0]),we){let ze=me.getBoundFramebuffer(U.READ_FRAMEBUFFER);me.bindFramebuffer(U.READ_FRAMEBUFFER,we);try{let Ye=E.textures[ye],it=Ye.format,Ue=Ye.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ye);let nt=Oh(Ye);if(nt.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-H&&Z>=0&&Z<=E.height-Y&&U.readPixels(F,Z,H,Y,de.convert(it),de.convert(Ue),ve)}finally{me.bindFramebuffer(U.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(E,F,Z,H,Y,ve,Le,ye=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Le!==void 0&&(we=we[Le]),Array.isArray(we)&&(we=we[0]),we)if(F>=0&&F<=E.width-H&&Z>=0&&Z<=E.height-Y){let ze=me.getBoundFramebuffer(U.READ_FRAMEBUFFER);me.bindFramebuffer(U.READ_FRAMEBUFFER,we);let Ye=E.textures[ye],it=Ye.format,Ue=Ye.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ye);let nt=Oh(Ye);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Rt),U.bufferData(U.PIXEL_PACK_BUFFER,ve.byteLength,U.STREAM_READ),U.readPixels(F,Z,H,Y,de.convert(it),de.convert(Ue),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(U.READ_FRAMEBUFFER,ze);let xt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await rd(U,xt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Rt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ve),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Rt),U.deleteSync(xt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,Z=0){let H=Math.pow(2,-Z),Y=Math.floor(E.image.width*H),ve=Math.floor(E.image.height*H),Le=F!==null?F.x:0,ye=F!==null?F.y:0;Ze.setTexture2D(E,0),me.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,Le,ye,Y,ve),me.unbindTexture()},this.copyTextureToTexture=function(E,F,Z=null,H=null,Y=0,ve=0){let Le,ye,we,ze,Ye,it,Ue,nt,Rt,xt=E.isCompressedTexture?E.mipmaps[ve]:E.image;if(Z!==null)Le=Z.max.x-Z.min.x,ye=Z.max.y-Z.min.y,we=Z.isBox3?Z.max.z-Z.min.z:1,ze=Z.min.x,Ye=Z.min.y,it=Z.isBox3?Z.min.z:0;else{let ct=Math.pow(2,-Y);Le=Math.floor(E.width*ct),ye=Math.floor(E.height*ct),E.isDataArrayTexture?we=xt.depth:E.isData3DTexture?we=Math.floor(xt.depth*ct):we=1,ze=0,Ye=0,it=0}H!==null?(Ue=H.x,nt=H.y,Rt=H.z):(Ue=0,nt=0,Rt=0);let gt=de.convert(F.format),kt=de.convert(F.type),Ne;F.isData3DTexture?(Ze.setTexture3D(F,0),Ne=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ze.setTexture2DArray(F,0),Ne=U.TEXTURE_2D_ARRAY):(Ze.setTexture2D(F,0),Ne=U.TEXTURE_2D),me.activeTexture(U.TEXTURE0),me.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),me.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),me.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let Kt=me.getParameter(U.UNPACK_ROW_LENGTH),ht=me.getParameter(U.UNPACK_IMAGE_HEIGHT),Ri=me.getParameter(U.UNPACK_SKIP_PIXELS),Vt=me.getParameter(U.UNPACK_SKIP_ROWS),pa=me.getParameter(U.UNPACK_SKIP_IMAGES);me.pixelStorei(U.UNPACK_ROW_LENGTH,xt.width),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xt.height),me.pixelStorei(U.UNPACK_SKIP_PIXELS,ze),me.pixelStorei(U.UNPACK_SKIP_ROWS,Ye),me.pixelStorei(U.UNPACK_SKIP_IMAGES,it);let hi=E.isDataArrayTexture||E.isData3DTexture,Ci=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let ct=Ve.get(E),Bt=Ve.get(F),An=Ve.get(ct.__renderTarget),yt=Ve.get(Bt.__renderTarget);me.bindFramebuffer(U.READ_FRAMEBUFFER,An.__webglFramebuffer),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Lt=0;Lt<we;Lt++)hi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ve.get(E).__webglTexture,Y,it+Lt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ve.get(F).__webglTexture,ve,Rt+Lt)),U.blitFramebuffer(ze,Ye,ze+Le,Ye+ye,Ue,nt,Ue+Le,nt+ye,U.DEPTH_BUFFER_BIT,U.NEAREST);me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Ve.has(E)){let ct=Ve.get(E),Bt=Ve.get(F);me.bindFramebuffer(U.READ_FRAMEBUFFER,k),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,C);for(let An=0;An<we;An++)hi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ct.__webglTexture,Y,it+An):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ct.__webglTexture,Y),Ci?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.__webglTexture,ve,Rt+An):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Bt.__webglTexture,ve),Y!==0?U.blitFramebuffer(ze,Ye,ze+Le,Ye+ye,Ue,nt,Ue+Le,nt+ye,U.COLOR_BUFFER_BIT,U.NEAREST):Ci?U.copyTexSubImage3D(Ne,ve,Ue,nt,Rt+An,ze,Ye,Le,ye):U.copyTexSubImage2D(Ne,ve,Ue,nt,ze,Ye,Le,ye);me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ci?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Ne,ve,Ue,nt,Rt,Le,ye,we,gt,kt,xt.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Ne,ve,Ue,nt,Rt,xt.width,xt.height,we,gt,xt.data):U.texSubImage3D(Ne,ve,Ue,nt,Rt,Le,ye,we,gt,kt,xt):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ve,Ue,nt,Le,ye,gt,kt,xt.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ve,Ue,nt,xt.width,xt.height,gt,xt.data):U.texSubImage2D(U.TEXTURE_2D,ve,Ue,nt,Le,ye,gt,kt,xt);me.pixelStorei(U.UNPACK_ROW_LENGTH,Kt),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ht),me.pixelStorei(U.UNPACK_SKIP_PIXELS,Ri),me.pixelStorei(U.UNPACK_SKIP_ROWS,Vt),me.pixelStorei(U.UNPACK_SKIP_IMAGES,pa),ve===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(Ne),me.unbindTexture()},this.initRenderTarget=function(E){Ve.get(E).__webglFramebuffer===void 0&&Ze.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ze.setTextureCube(E,0):E.isData3DTexture?Ze.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ze.setTexture2DArray(E,0):Ze.setTexture2D(E,0),me.unbindTexture()},this.resetState=function(){B=0,O=0,W=null,me.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function li(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new bt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Zd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=Zd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Zd(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?en:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new St(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Hx=new Float64Array(1),dS=new Int32Array(Hx.buffer);function Jd(i,e=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let A=0;A<r;A++)a[3*A+0]=s.getX(A),a[3*A+1]=s.getY(A),a[3*A+2]=s.getZ(A)}let o=Math.cos(e),l=(1+1e-10)/t,c=r/3,h=new Float64Array(c*3);for(let A=0;A<c;A++){let S=9*A,_=a[S+0],b=a[S+1],I=a[S+2],w=a[S+3],D=a[S+4],z=a[S+5],P=a[S+6],k=a[S+7],C=a[S+8],B=P-w,O=k-D,W=C-z,V=_-w,J=b-D,$=I-z,se=O*$-W*J,Ce=W*V-B*$,q=B*J-O*V,ue=1/(Math.sqrt(se*se+Ce*Ce+q*q)||1);h[3*A+0]=se*ue,h[3*A+1]=Ce*ue,h[3*A+2]=q*ue}let u=new Int32Array(r),d=new Float64Array(r*3),f=1;for(;f<r*2;)f<<=1;let p=f-1,x=new Int32Array(f),g=0;for(let A=0;A<r;A++){let S=3*A,_=Math.trunc(a[S+0]*l),b=Math.trunc(a[S+1]*l),I=Math.trunc(a[S+2]*l),w=(Math.imul(_,73856093)^Math.imul(b,19349663)^Math.imul(I,83492791))&p;for(;;){let D=x[w];if(D===0){let P=3*g;d[P+0]=_,d[P+1]=b,d[P+2]=I,x[w]=g+1,u[A]=g++;break}let z=3*(D-1);if(d[z+0]===_&&d[z+1]===b&&d[z+2]===I){u[A]=D-1;break}w=w+1&p}}let m=new Int32Array(g+1);for(let A=0;A<r;A++)m[u[A]+1]++;for(let A=0;A<g;A++)m[A+1]+=m[A];let v=new Int32Array(r),T=m.slice(0,g);for(let A=0;A<c;A++){let S=3*A;v[T[u[S+0]]++]=A,v[T[u[S+1]]++]=A,v[T[u[S+2]]++]=A}let y=new Float32Array(r*3);for(let A=0;A<c;A++){let S=3*A,_=h[S+0],b=h[S+1],I=h[S+2];for(let w=0;w<3;w++){let D=S+w,z=u[D],P=0,k=0,C=0;for(let O=m[z],W=m[z+1];O<W;O++){let V=3*v[O],J=h[V+0],$=h[V+1],se=h[V+2];_*J+b*$+I*se>o&&(P+=J,k+=$,C+=se)}let B=1/(Math.sqrt(P*P+k*k+C*C)||1);y[3*D+0]=P*B,y[3*D+1]=k*B,y[3*D+2]=C*B}}return n.setAttribute("normal",new St(y,3,!1)),n}var Kd="data:image/png;base64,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";var $d="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAGACAYAAACkx7W/AAAACXBIWXMAAAAAAAAAAQCEeRdzAAAQAElEQVR4nOy9d3MbWbbtmaD33ouyVV3V5vbteTMR8/2/wPzx3rzb3eXkSUn03pN4gbrrV7V0KkECYGYiAZwdgSBFSSSYeXKbtddeu/L/LUwn0aIVZJU6f659rOqjfy38d+H/6dNrUK8h+8hrWF8bsFdf8D3v9LpNkuQ6SZJL+3hlf669bux1q/ddeyX2Mbnna7wq9/y7aNEKsdrDEC1aEYZzd8ftr9rX+/XqS/mY9nm/zrAHgIGUYOABgO/hDrhqAeBGTv9aH3mFzp8/39rLA0m9z/3vePHza69o0QqzGABiACgqACTmfHHS7rwHLGMfqvMafODzwSAoDNzj/L0CcAccOvmrlKzfgwIVggcL/7swkIQBxQNLrAZiNVCoxQAQA0BRAQDnRqY/KGfPq+bAR5MkGQs++mvEPvorDAD9gdN35/9QAPCM3rN8/1hz4Bdy/LWP53qd6eOFffS/9xffwzP/CANFGKhQiwEgBoBGA4Bj75UUh8rnaY63P3DSwymOfLiOg+frw8HnVAvD9v0HUuAjf59pzh9zKOY2BbLxz8M+gQcD/5zK4CIlGHiQ8CqCIBO+/H14wAo/jxatYYsBIAaARgNAEuD0OHN/kcWPWybvDt2deJjZ49TDhq2/0jJ7nH6ak/fgVK/BnATQCw41/Nwzda8I6jlsh4wcTvKqgYqBr3sQ4e9O9fKgEv4Mr1SiRWvYYgCIAaDRAIBD9IatQzg48xqtbE4fa6+pJEkmFBTc6Y8FQQK2jjvreq9E/y5pgDmUlu2nfS3MntPYO2l/rt7z4u+9t0DVcCbHfhYEhRO9jpIkOUySZF+v2teO7d9fGXuq9n1jAzk2kJu2GABiAAgDgDdq0xg1QykOnAx/VA5/Rh8n9cL5p0E93gNIc8zdZASCqxQIiK+R8RMEDhQI+NpZnWrhzL5XWiUSA0QMEH+wGABiAAgDgGP0U5bFj+s1YR8nLHsHkx9RYHAcn8ARBhWHcHrBgKNqv3+iz4frwESXQdPYISD/+zNVBkcWNI6tkuDzGABiAPiDxQAQA0AYAPrknGuZ+0KSJGtJkiwrq581aGda/2Ys4N87Cyfk8nuzOA2j73bz5vmAnH/YY0hjI3mvwRvPwEi1KmFXUNF2kiRb+vO2AkotCESL9geLAaB3AkA4hJXWSB2yjL+G4y8pAKwoALjjpyoYDdg+IVvIrRec/EPm16V2vRrpQ4TDatdBBVCDiBYVAGpBez5Jkh19nNXrLKC21htii0yiHrIYAHorAJCljxikA2NnTJDOtGX7c3Ios3UauXDwcfzRwT/+Ht3350RO2iefgdkmdJ8WFLBrUNCeVQZARPQS6DXQO4DWGgNAD1kMAL0TAGDwDMlZ4Nzn5fDn9bUZ+zhhjh+n45z7epO10fIz7yNAx6Vf45XBRdAT2FNVADS0Y8GhZtH596DFANAdAcCpkY4x+xAWjd1xOfcFQTyLljnOy5HMCuaBoeNZfhLQM6MVaw7lVXVvHCJyyil9ggsFgC05/i37fFc9hCP9W2cR+YyDQ0SxSugSiwGg8wOAO2OyQRz9hEE7Eykwz5w5e2f7wO6hPxAdffGOvtF7n6T0FGguw8i6MurunIL+qhw/zh/W0KkNoJ3Y69ya0DEAdInFAND5AQBoB3hnyjL6Rb0WAkjHgwEsHs/24f1Hx19Ox98M4wiGVr8CwpxYXa5fhNM/tqBApfBZkFFV/6YWAKJ1icUA0FkBIE1S2UXVpuTwl9QIXNVrWQ8+Tn/U/h8Zfiil0Cvc/G61ijl+oKIxmxyG/cNMAXTRfcFCX5Ik2VBFyOAecwXndeSsaxargw6yGAA6JwA4hxz2Bw3dkLq5KKe/ZBXAlD3Iwz3Eve9184QBq91/DHG7G1UD0wHll2pyS8FhT5AR1QPaRNemRRSDQIdYDACdFwAGlMnNWsa/oteycb+RY4DmOWKYfrRobjT4R/XRaaWrxiACEtqyrx0oCFQVANAnitYBFp1BOZ1BuPawYiyeYT2YS3L2T5IkeabXcsDZd/y316ZuozVm4TY2pCmmlflfCvrZk/Pf1OuzzYVANz0N9IdqFllDJbYYAMoXAByPR1uHjGxaH6FwLihDW1cgWBCjhwGtaNEaMWcRQRtOdNbuFAScITZtcyNfNIm8J4joNIU1FCeMS2oxAJQvALgS57Tx9GnuwtdHl8c1esZ6TFwtWjHWr0x/TsFhStXmM2MMoUFUe33S185VAdQazNFKaDEAtD8AhMNVSDWMyNk/U3a/rteqHkSXZvC9uj6w1ekWavC7NYIz+79pFZvm/4UrJMP7l/b/Hvq8kxKScWOaLZly6Yn1BmrQ0FtjHtVgISyUpI59ghJYDADtCwC+WtElksdMS7/m+F8mSfJUzn9NLxg9zuboNqOpWE+4LNzcVW9xS/h5tYV7RACot1wmjZ7LK1RHpR/TSeYCgrVz53YVyIZDNhgx1tBhsPsgvI/R2mQxALQnAOAoBlKonFA4F/RxRRkXW7aY0E3LTLvJgA5cuOyyztIT56Qn96x1xNmEnHW/jmkN+KTOTuHQ4RPICebh+ktE9zotANxnsIZmjaI8o6Ql1B3asT7BRUAdjdYGiwGgPQEgsex/RA8MA1svLOtHm2c6mNLtBfVNAsCRiZYdB5o1DDB5lRDu8b2t8/VweMkdfbirIMzmPeN3SW2kOIatYcr9m9H3CDPoTrd+VausA13U+T2S8wca+pAkyWu73l7RRWuTxQBQXADwLJHskMx/VQ6/Bu+8SpLkG2H/OP7av+9EQ5jMy30XLUvL0HHGl2ow0ljctT25x8FmLK8G/PuFWvfh5GralqxwGjotAHgl4Evrh23mYiIYpprT60TBAau3wL5eACrbAB9ZP/BlLdAlCsw7gZw4129M95OpYmChKDZXsMUAUEwAcB7/RKDGOa+Py8HXRjq8oXtn+jInVvKTtfPx2l435qCvBRUcmtN33Rp26zoERKYfBpa7Bpa3Y+FSeuCatI1mSeCY06Af5DfYjwxNl++FXg+vNK1/XsgylF2gj2s6rLN+ZwOMywroX2yg7ED399TE5uIKywIsBoBiAgCCbWNy8rXm7rfK9Nf0NXoAY+ZAOpnS2aeH+Mi44nDEj+2BPw323lIxhPtxCRg4/XCLVdgMvu+j35c0C/sB/nnYDA6DhTd9ceQutuf7kRm88l3L9AkIFsBHM9YvKntSQGU0EWhUPbeq7l2SJG8EDX0wKYrYGC7QYgDILwCEU7yoMD4Vzv/XJEm+VzCYM+y4E8ybqWmYOtBP7UF/LwyYkv/QXr6lKmwMhk6+05gjHhBCCMebxcO2YnPSqoUpk+yeV5IAzMW8h5+ztAZ1O41BRqDOOasKtwNtqn57z8cW6CMklLPFAJB9AOBBHLQHGef/xLB+mrxjHQb1gK1fyWG7drwzdXwJCfj9WfCCGugrCYF0QronVo+PXxZLc8BUJ0BUfM0b1Ne23xfHOHHP/oYxg5hc7wkYqawwET2ABf3ObDNbMulp2EKIzV2U9F53vMUAkH0AuLOsbFpl7ws5/Ffm+GdsuAZmTycYv9u1yQd/0fTntu2f5RX2AIBw7ltOntSRGO4EeIAmdthfCFlGziI6s0ays4rIoH3BD41lqgJ6SEsKDsCGlRKvspzU+5wSAeKZ9QVqsNBPgoh2gqAZLWOLASCbAABOD6bbr4f0iXD+7xUEXulrU8HClbI9rEnAlHHHeyuH5UtDPuiB3VQQoLEHXTNs1oaDW/Ue8E598P19hzTHesNk4d+5nj/BgEYwYoBQh4+tkrqwRT/+fIf7Htph/js5bZTdFdv6/Th7/O7sLeiUJKBjLAaAxwcAuPw8nJTrC8r2X6oKWNWDywauMjp9d143tiHqyCCaK0E9RyYA9lkv5IHJ+qH3IQgWMd30oJb2tYquV1/QGPfK6dKosVs2LDhujKGhlGHDdgsFVgL/4/AYW8fGFBw+qzI4MAIBTKGoNPpIiwHg8QGgqmxmRgf2qUrap5alLerBm1ImV1bnn9h7q8qxvFYj99BwfvbE4uiBe1CBhL0TDmB1akbfDgvprCxuofdyquA7FjSRcf5Iikzr62tKRmp/LpN5M5v+xaSen4+qLDf0+Udji3FGoz3CYgBoLQA4hsuibRq7rwzygb43GYi1lcHS+PCwdxI599oD92OSJD9YYw765pk1b0N6pjv98LrFh7a5h9ahN9hRlwbD+WAhMBENYrZ5zSg4Dxm1tEzQEH0LhBBndLYW9TlkiUQBgB6US03Hc9XihY/WnMHw4SGbU8b/XC8qgJWgFC+L409SePaweciurpTxv5PzfyPnD5ffHX+oxxMfxBYexAcsraFMb6FP94MEw9eFUqlN2ZT0mZwqNFSfORhp49yJU2URk4MsMGQBakhw14GJzIWTxNEatBgAmg8AVR3SGeP117L+P1vWP68sC/y1TM4/MamFk6CZC1cfds+ONXbP7GG7TuHpRyvOwiYztNk+g4gGdM+OTJlzSxXdnM0cLCtxIRiURVpiQBVMxWAsiBXvJTv9Xme0XsUZ7QGLAeDhABAqPw7Iybtuz7ca7HpmWdigZTXtsjSp5Fs58n05/JDFc2DNXaQXLlI0fbz09r5BtGLNrz3w241VBsdKQHYF6bFPmqVCL/TvUZkdDeSv/eXPQ97WZ++JAIDK6KKCGhP2QJNIhMSz2KDFAFA/APiEJSUp5fKSGmrfKAg8U0CYu0c3vmgDzw8lFS5MYXNXDIsNBYFPKqvh8vtgVpjlR2dfvLNPs1D2gjkUjM/PLRgA583o/jKhvC/I0vH4UYOUfJq5CGMeAgiV2YGKbRkb1xne1u8E9Zj+QLR7LAaA+gEgsQdhXBnTmm3moumL458smW5PRQ8BNEGWc6DNvmdBYM+y/nNj88TmWovNtTZbNeVz+jWJNZPJmo9V/bFTGv2eBfWyYLENt8lnsHMgsY8Del/rBgdtGlmB3zXaPRYDQP0AwFDXmJz/M+H8fxFmCte/LJLNYSYIR5x1fRuW6SPORukcauvXAkfNIrTTPmgna/OqgClugv22egOuWrqoM/+tVYEMaflOg0obegN9ei/PFAAWFKBYj4pUSe33i8yzeywGgK8DgKs6juhQzSoLeqGH4XsdvPFA2rddsI/j8Tjva3uwPwn7fW+vL8bfv7Dvk6aoGa07zO8tZ6Sic7BnZ54gsKyzwdm+tiHHCWMRMVRWKYh9l9hgGzM43gC+s0SGITr6VzEYBBYDwB8DAId6Wo7/qeH934iFsGB0uzIYJf2pmrj7wTYmXtty/vvK+IF5ovWW1QvyzHPQ9Gf47FCJBPsqWPIy1ybROTSUEj2na/bsunzGF2O1xc1jKRYDwNcBABbEuA76C0E+3wn24eCj9+MMmKLNszk4/LsG83zU52zUYhcrrJ6YEaVkRD1u7HC4MBz9WInEkhIi+mBPjSDBR5d1Lsr67ZkcsSCA1PbnlE1wMemRxQDwuyJjxQSqZpXpPxfs853+P023LwAAEABJREFUzHanduP9ZGYIsyHJ8Fl0zl80vEVTbE+O34e2ahYfhGhunCuYY+c2J+KT4MgzDwdrTl2KuqjZl0GTwRgKdkkAezEE5zMsNev58x8DwO/KhKNq9rKf97konq+U+TDY1W4hrUTwDYqbMHkOVPKimcISliPL+mvW84c+2r3mYoBpAnQXgRjgipIitK6mBQ3VvlaUwb5jsO3GVlDSt/hkzLfa+6/GaiBKQSRy6hzap9bofalgMKODzURvGTj+p3Lyb/QRJU6kmH2HLmPyZV+kEq1cRvOXAbMzU+vcl0P9WbDoogkfrptCbtHPS7+eVVhCEDhW9Ky8MYbQnQW5nrVerQCctcPiakbia87/P5X5z9qO16I5/uEEL7BNn/G2f9JDuKEgAM7vwmz+PaJFa9T8zAANnemM0SsDMl0XRFo7l4meG/SG+gucJIa8MWlNamRZhvVc7Jmk9F0MAL0ZAKCRjZrjf25MH7T7283yQfXxwlYpXojO+U8Jtb1X5r9rGvxxAvKBCchoTZkHAxcSBFqs2jIa8PYjw+bHbPMdEil59/RqFUBiwccz/zFjyh0Hi496ynqtAqCkxfEvB44fDf/pkkz1novBsyd8/7P+vKms/5Nl/ZfGSqq995j1x6y/2ay/UfOM/spoxVAudzSdu6LqgB4a8EwRz1ZV/o15AUQcJwRbvbZdzDe9mjj1WgAgixlSaQjk82cxfVaVOQD7tNsu9XBtitnzkz5uCednkMuF2SLUE6GeZqCeVgxmDdVALVFJTHX0s3pT31hDFjmHWvJVhFWs6gCuGrdBths9R7UqILHp956yXgoAyDoMa5L3Gzn+b01hcKrNjp/dp2ze2pDDR/4WzZN9K7mjw48OP2+HX8/C/tSJSVIj1safV/X3S3rOxowymmdfgB0CVAJMBx8qgaqIQYeYXNJLswK9FABGdQgX5Pz/qgCwrmqg3Xh/ooO5p+zpkzn+D6bXD5+fw9zTLIZopbBK4FxhCvUbRLQqaAiYdUl9tqJ8UJ+J3C0r8avoz2/tffcUO6iXAsCgHH1tuvdPgnz+ooOIymEZcP8TW8XIPl528tIUJgD0XNMqWinN2UJsi2M6fU/Z9Y6d3VslZEg7F2EwklzRdESvW8Gs9M56xro5AKANMqyP6+L2f68AQOZfYym0G0sF9tkTrfMHBQCUO9nIBR2vpw5pGy10TqHOflZSINUmZJ3LbiQlTOKiMutfP7eJ3SWbrh/MOSCgKIq8e5/e44mqFD4/0EdfgNQp178p6/YAMGaLpb9Vxv9XlaELCg7ttkuTcPgozP9n/ZkVjTxAMeMvPuN3/nq4HSu55/P7vl/oUMLPfdNaJzsfmsRnOst3+vzQ9hWvCx5aFFOoiIqAKWEPSFX5iQ1BQp8CifSutG4OAHdy8AsaUnHYZ9EYAu00+Mk7yvp/EOxDD+DUHqKuzkRKan69odfWc/zNBIJKHT0md/7dAPFRBXCG2USHNhXKo/02vFWEMScwbNIurMocsyqAfkDX2kCXbvCC9vVUDV+0/J+qAVTDHou2u5Q1jSeCeP6VJMm/RfP8aAJuaLZHp9+a0+8LdjyEn/tHXj753Z/yd/5nrwgIDo1MvIaO3h2+v27tdZfyOR9d18b/f7t3O+D8OffnpkTLtXT65aWezUGTXsljbqBi6yb79N6G9bo2rSBE8LwK5/fqCuumAMBNRdZh0Rq+r1Rqsky6XVg/05MItzHQ9Ysy/w2b6I2Kha2ZY/MoVdIAhHbI1wYDJUteVIfg0v7/PECkvR6qBNKcfugocfSuzMnWNpqsvPg7H2jynbhloDS6w8TBbuv60Cw+1PlftZ0DLIUfyhEaGlAPAvo31OpJQUG/mOO/6rYqvJsCADdzWgNeLHH5VgFgzg5Uu6CeSx30TWX9/yWsnyUtLLXuyaGUjMyzXmQBcOq8RoLXmCABhoXG9bXRYCl6mJkSDDwoNLodLi3LR3HTq0SXATlRNnpqGPqpOVH+LQGF6qBMRmN4z54HhseAav9sOzeybLbfRw8dlG+oKiDgL07tvXadeFw3BAAeRFY4rsnh/1lB4KmyfyYQi6R6kn1d6aCzsOWNtHz+t5g+h5bhuY55tMYMJwHNb0QfR+XIx1KcPlOpodMflwPg//FvvBoIYaKBnALApTn1U5NaIBAQDM4sCJymBIWLQNK5nSKByC+QEPG7HdkSGq7npRxx3mSNQX2kCkAn7Mok1YcUCEjQOr0/0xUBANhnXAdlMcj8n+jrY21S86SEP05Z1vKjQT4MoHRVdlGgVexBXhAEuKAyfloPNNl/CPWEFYFn/f5/BlOcfdgbaMU8EPAxrALCQHBuVQF/d2EVA69Dkwdn8vXIEo12NTi9QvEgeGW4/Lme4W9NlbcodtCQAuNTBaVrnaV+Veu8747vz3V6AOB3mLL9vd8oCDwX13e4TRr+lUBCd0NZ/38p6/+sXgDNpY4+SG02l/ZeFtX3m0AOeCjA8P3lfQI+93+LU0prAIe4f7PmjWh6AoNBZXAbBAQPEF41eO/gSjg7Z21DL9+WVQYjUToxp3ql5uuVnH/tXhZl3OtJ+ZQrCwwE1doznZToGvZcAKgEGh/s72WD11PdvLEmSvKs7DaAffaE+b9W1v9vPZAwC1jR2PGHqc1VYJ/Oworovv+hKmBBAcBliOtx+9MYQ0ngnH3FYD2mzUP3ku/r2HbISqLp7P82FP0L/+wTuTfKVuesGmJnLlAGKrLOJCqabuwVEEGNCeJR6XaRzN1ZYM4i+KYZQX9M1417UbWNYjc2KFamYNoTAYAHflAP/KIc/p/0eqkbN94m2Ad2xpEc/aaxCd7qazSV+D/RWrc+g28WrBJ8IecHt/uxjiINkrm0LDyNfplm4XIUX6g+ZDDUSFCZtGJM1tLXgCHH5rg9ndPz4PcBoy/ibPqeAQIBQeCtEqYJU+pFSA4ILy9oaDDwIWcmGDdguwSYavbfpWOsEwOAU7cY8nplg17L+rt2wD5VE8La0gH+Wc6frV21gxSx/taw/vuGembk/JeUFMzp62Rvjz0Pt9aIPTJcHRzet7DVk+YOqwycP30I1hjO6/cZsR5Ds1bV9wUGnVVgZPbkg87kF9svfViCfbnInVzoeflfuubPVQ0g4TJVwPL5Qd0rztY3us8omX4MVq7GAJBjAHCmx6gO9Jotbwf7h9NbVACgdK7o0LIv9b2c/z8VAHjIyBg67rCU1AblDFZ1FtZM/gPcv9Wz4INWR7Z5bVcY9W6QQV/XgYew0PkzmwAFFaXKcwWVCWMkOSTUKPQxrEA4ZcHpTk5/SY6UndIItu3rd2KfdJGzBFw3WDZb+toXfc58DBUKz3m4djIrG7RrvmRV+5DeB9co6dRJ/U4KADw0I8J0oXt+q3J/RYe96Mz/zh7YQ2VWb4X5s4h6Q4cXvLUrKGRtNHeC6D2x3+GZcbgfkx1W5dRPrPynisP5s1+W+49jqucMwgDA5Do01Sn7vujmz+i8Oz11qAGn59OuoY3awpRJBYJdOVmWpPC7AQ0R2PIOBF49Het6MhXfrz/DeEpMWTSP3QIVW2QzY5W7D7BVdB5OOzGx65QAwGEe0sOwLOcP22NdD0aeAyP17FaOf0eZ/2tJOryxjPHcHqBojzd3bpNKBv6WJMl/ZqjwigOCRfNRn3+0NZzsaMbxu5Os5yzDRjNVwKAczSclEDN6zQrqXNI5X7aGbqtN0AF934qCzLp+nx31rD5aZbCr39dhyyKrAaqQPT1bzAwgLQ1TaDrHyr+iYDltjd9LvS+GBDeMHdQx1ikBABnXCT3ga3L8f1EgYKFLkU1fHgKmGt/pgP6iKd93NpSD/knM/B+X+WPeMJ1RH+ivCgBg6o85CzB9jgTlsZvhnf58ZA4/zPgbdY5p7B/eO9vr5vRaEbx1G0gmEzga0R9yG5TTnFBAwantK8g5awi9HqeZFtXDornep+B0KTiIRe6Ou+e9cH7YGvX4TZiIN3pP7OzomH5A2QMAEX1YDzqMn1fG9V81adeijKEVNnixs/cHOYh3Aec6Ov5sHH9ijnJCGdmKzgBDf1kMKDFQtSOH+KM18j8aFpw3xZkqYE9VJIHixBw4a05D2uh9Rh8t3M87Z+yjUC9pJEhomg14jx0YO9Z1x8GP6Pfg58OWYugz62qgzwYIcfAgDuzyOFEQgMlU+iBQ5gBQsQM4ZVk/VM+ngYhTUQbHH9bEJzmHH9X0ZW2jPxwdkxF0gNEHmhN08UoZaxbS3my0OrJ7i2Dfji0/TwoIAFCKa+8l0ddulKWv6MXE86yekfFHOj0ooyv2+Zx+DvDXRiBcV+S59t3DmwFEhB+YNRptXr5hQBXSslWKx7oWDHgedMIz3wkBAJ1uL/PZK4p0bNG4/7VuMLo+Pwr2+cX0TVwvpPQHoYOMinBBicC3ehCHM8KcofHS9P2gim7bsP48jcThxrJt6KdQi1dN8gTxNzZdPcb6VVXBsltWkF3X9R6wKqBoYTSuSUXB+c6SrT69Z2AaoJq8AsCwVQSDdo+ApQgKpa/8yx4ARnQQVw36+ZMylImctMIbfTB3jOr5Vp9/Kqg07kVzzjzZF9PfWcl839r2KjJ/VnIe6D0UEQB4L/ysc2W9MHWAhOhDIIbIEBnN5WYN5zliOkpz1mAF6kCLiPfmkEie14XvD/2ydj0SvT8CF830PGHhPuvV9FmApjl8JP9wo78vbSAocwBAj+OJMp1ngUZ4kRIPjg27g3gj57+tLKBmEe7JDu7ByLbGjPP/xAaDpjNSjGTYa8sC+nGwm6GdgZ0E5EyBadDeG3g4EMhjBRCr5ugmFWSf6XowCfvZno0i4SCXiL7Qe3ltkDHBq4iVr/12Jq9sXmQnYDKVMiEscwC40yFe1yL3l8r8Jy3yFhUAKnYjEXfbFN3z3ybLGyGf7CEfDEEuhyYgA1AZZOFUTuXY3qoCcMG+dkyXYwxIEYQurenI+lPg0L4MMmAa0TRTb4z6iKMl803aAAfBvDpRoObaTIocUhQyMKQqCRjuSLDhhKoj5ENKaWUMAJRM46J3rlvTd8HGsIswojZZ14GiO5xwFrnfGDMiWvYGa2Vemf8LnYs1sWQeY2SSyA8cqgL4YJRDFvS0O/uHgAAMeaL3zBQxbCCydmSNWwlcwEhIXXsmW5HDP9LPB6IqokkeVmLnqsjP5BdWFMCX9cpLNC5to9iAzsya3gPXiEG60lnZAkCfsRnAeJ+o/ATjK4r14/t7wfw/BsJuh8H0Z7RsjQcX5/9SA19/Dpb8ZAHtOcbO8JM7/zKZO2EgkLfB5OqEgoBLJTyWkYdUhTeAJ+X0PgYVSlFwGbDYpRK0WlL2P3VPX8h3MCeUd39qxKbSr+XHPhgxJCmbDljZAkBiuD8MjxeW6Y0VGAA4WOwr3bQtXr/Ywmgy/xgAsg0APjFLmV0T+/t/FQAmM2C9JOZEmeZ2OQQCfNnurWvmAFkBXw3I4S0/UkwujXo7a5vWhm0W40fb6MNmjGYAABAASURBVMU1Leqa3ZkMx7ZIGQxnHoo1+NgqsZFziqbTqs7TuK4Zw2s0y0sl/V6WAAD+injVM+P7r+lAF+n8nRN+aNu8ftRCl7e2oamMGWI3mM+B0IR8rn7Qdxli8rfK/rcV5NH6OdDXy2pUL+fB8NqMnp81Pd+ss8yiAuD7MSw2rmf2XP2SbWPCFJXpIlaX6FmlL3BmSp6QR6o5wkEDNp8ChI3zZ3aCZKI0VUAZAgAZXr+NvUPvWzWuf9EDX4x3b4hh8LMcxIE5/tLcyC40ss4ZnYMVY7gkGTX5wNT3BWG81kdG+su+9o9KgB7UkaqXd8rOL3XdstiN4ay7YT2XCOYxjU3QpHIqumdCNQcT54Om84f0vtBWygsO6rP+S1VB+KX8yLhRQ0vjN8oSABhLXxS2+60yPXTR2/U+j0UH/C9l/wiBXQSZR7TsDSYL8h9PdBaGM/4ZyHm8EaPrre5xGZg/zUCVF/p9PomdBjVzRI4oy2tGVTakn/NZzy0wGoNR7QoA8O+HbL/woSpHlFfzDAAkrVwTZ2UBk5XCBkq00GNOB3VdFcBzw9GKxP1psJ2qGfhOD9Qvupm1TCLCPvnAPm5Dtpf1uYJAVsmAc8hPLGv+RVXeUVlZGw0sUdlVMLuUM1qRA5w0YbXHGsNiw7pObGE70rXdtzWaRUtFIFyH4wUmu7YkczqQacnSWE86oJ/1UteqauoBsKXa3g9oZwBwRUMGKZ6Zrv9EBgs9Wp0EPdONehdsTeIgRbpnPnRP18mHBszAFxXAYEawD8t7fDMWC14u7R6X/V77+4SuvGfVwGe92KebRULlk8ajui9rthzns21iK3o2xumysPfQ7gFKdMXVwRzeQ1+wsnbAGErzem+8bnq9AkCa9rkav09sio9oWpRd25DXL4IE3gtPRAK4NPhdF5rve55U845z8dK47o8xcGswYhb3EOQZ6Cu7479Py+hA53RT53dBZ3s2h37aoALAU5uEfavkrZ1bssj86eOMSz9sTr//vJ21PAzYZ0GB4EABaEnnD+mIti6RaVcAoETqs92+L8SfReeHAZQiDcfws8TdfrTGL1IPEffPF/dHh2ZJycBzowIzbPNYR3kuh/+L7vU7ZYpsbetUOQ8y3xM5li1VNzNGqZ3OSDk1lGxZVTb7yQK1L3pv17VgX+8XBcNJ2yw2mRGVuJ4N6VpMWKN8Xe+rYvTVngoAZHnjipArerif6ON0wctdYFGw2QsdmLdq+rrwVrR8jWxyRSwwVn3OZiju5cyfTVUBW8rImHTtROfP7wYOnpgoGU55LodzTD+AZuuMHOuoZbjtqKi4jyGde8L6Fwu6LkBaWfscGtGJnesXBv2cFLxuszQVALAPF+SFSsgVUzUsEvdnvydc8HcKAIiBxaZv/k3fRA/LkqZ9/yYm2FrGyo7IPuAQNk3rv9Oru3AHBf2Az4I8nubwOyLPzQKbact6WdnY7ufnWs72c9BjWrW+Eqsd87IJJblg/iwcOgkYhdVuDwDQPpcE+XwXZHpZlPnNHo5jZYTov3+U898tG2+3y21U56C29+F/CP6BUpdkqPmDrhNTv4dlVmxswch8kSZmyftZDhWA72ceNyXOGaOnMlPRrsoK8bxd/f59yv7X9V4nbOd4XjaigDOi67Irf4OYHuylQq1IR9sX8GSX9IC/1IXJssx/yJydwAIQlmFvyimw+Dtavubr+6bswXymc4Eg2WPvN1OYB7q3u3KKDPZ1Eu2zkd8XqOtYjs1/T3fElQwZQSMKArPGdjkpwXPEtaAfMaIEb8NWzQJJ52XDNsh4qERnUdeHtZKFN4SLCgC+8Jqm75oy/5em8lmUoWx4qwdjU83AH4X/7+e89zXa78YcCEJarDhkKXkWVrWsH4bXhu7zWRdg/w81hBNLaMCcs1TJrATKmMh1w8c/aHNjPeyNoO31k97zbQb7pBtVtB22gddvbJ2lS0V0ZQCA2ofcAwyPpwXgb/Vwf1g/70X5/MnKsk7HgzvFmAOZV1JAMpAlVfFOjvCjgjxT3UcBU6SbjKqH9Y0HtrfiwnSWWpWLTjPolssWcD7lsKD9sYHAF+pU5X9qFWee1mc/b1pnHfyfhjD3qmsDANk/Wt0rgoKSAjX+ExuYOTQpW9Y67uSElUb72sgIXe/nic7DRMbngQrgi+7zO31+0qXZf6hmCz//WK8zk1bPkvmCdPec7uOWgrkPc7arEvDdHkxMV/Xe0DGi6h/IQX0AFCQxmjMy0XuqSIrWOyssAMDvnrPJTpa6D2echTRil7bY5Sc5hM+WtZRRAribzOdAplUO/1Wsn+cZTfzWawJuKCt1TaduNbJLMkxWmfIs0rzNOtEbk5MbM6HHomd6GqmMqgpYG0oMmAuY0ce8fBKqx3cKyJt6DnbM9xTSNC8yAIwq+3+qh3zepjqLLg/PTd//BwUA+P43Xe4UymBwxwdtCPDv0vlf0cOQ5dmECw7zZ8d2/XZb5p8mGZ3I4W3rrLNSFU58JYfgPmQS0gSAMsBAVCCXOhckBT/ofUI8yHP5FHB4v87kos1PIBFx3U0BgAuK4NtazrKsaRbyo7fUDPzFMsKo75+fvn94HoaDtZ/fSfKh5vyTjJwF4mdO/dzRQ88oftIDAYDp531VutN6Xed0b4dsNoBKDznpakmgsTsFgX49/6+tDzmnF43yrI1m+Zjuybz84YTOKe8x6eQAAObVb1OIS4qwyzmMpD9kOIFrZf+fjPJ5aDKy0fIxHDq4/4IyH2QeEADsy7jxSyPyjT76PgfeT7ea/27AHvs670y3Z/n74zCZ5eEFBdzPQLvtTm/gQtX/e2MqLhgcxPKbrHsl+D7WbD6zmYBtIyd0bACA8z9mK+pW9FqwC1uUwfjZlzPYUDaIgmG3Z4NlMCSCmcL8Rln/svWCsnzA94Tt/qQS/6PJeZfBCbVDK59tWXk5GF8mD/TjEFBZrnvFpCLA4RMjqkwoK/d+QJZsKWxM5/9PloBemjRJRwcAGkLTyvAWVAUs6uIX2fVmTyjTvp8VEOj+dyMTpEzmEACc/1eaA1kWRJglRnynTPeN9ji/0UPOg9VrfR7YL1RFeV0DrwA8CGTpQLNmBR1ZUJwVUWXRepd5zChxLVh6dGmT21Bnk04OAAz4LKvp+1zOn+ZH0QYL5L0ywR17EGL2n3/2D+7P0nKWiHg/qC8jhkeiSm8rCPiHPer8ExuEOst5rwWJlIux+Z/LOjB3qbPJXBBrHScylCNJM9+HQqN+Q8kqYnq5sRLzDgCT1uD7RhVAliv9mrEr2/D1UZk/HPAylabdasyBoMuOPC504McuLk+s2YncM68d6/P0ovMPt4a5AmWe1FN0tNque9+gLMy1/MJ7+alBnc88E0Q0lPqMnLKh90Efi4GxXH54XlbRA79mpX47A8C1NXvY7Us2WMbMpNuMcpqp30ULAFARswgAlNG7cvxb1vtJ08LpFUP+hAl4ssq8qgC47M5pr3YAU2rPpqRnzfnmBV+xrQz11C09F1vWr6qd29x+eJIDB7jfJn6hfeYx4dkIHAC7h7V/vvmp3TK13W7u1Fka8kTJAHz/0YyZPzT03gj6YZtbr6/zxNGRmefh/PkZBBr47LclDgCJvS9Wwu7qXDIzcmDDrDCasjS+H1vw1m1QET2ny04IAESzKeG7KDouGO2zyAXvJ7br9UfD1pAAiNl/ftk/bBAodHNy/H8R44HdD0lOjd9/iQGE1n+eGW+nWJiZ52HXut6nFgTyCjhZW1WO9kQOeFv+47P+bkaBYTCnimBAfvKZAhGLbGrvI+mEAEDjl3V+60b79M07RRj4GQteftbn+1bWlf1Adrr5LAgH++/i/s/ltPjnUDDfj3pw96wK7FX8352/b+jKqwK41DV3qKkTiBZVC1iDOjtAiD7clheKQQBY1zU8VBWbG1SfVwWAHKwP+BS9fAZMb1uZ4AdVAhH6KQ76Gbb1gMCBJAVIQTw2ANB0rOiBZasb1R4Ki73s/MP7kuczdyHIbU8fL9q9+LwJq1qP6FTQzxedp0Elt+M5apf129zUqRLpaX0NKm2miWseFYDrga/kTKF6yJjyA/+nqRItfwMznVcSsG6aJ+MZTlfemsIlE94s9AE7jdXe11O6eWnzkHTt2j3IY+K4qN0BR/IbH5TMzAvNyHt4tqLnhEG0KT0zrNi87QQIyBu/7do9fKUo/kmZIQqA0fI1Ms1Rc/5sfRu3Q55lANgS9MMqTxq/vcr7r3dPaGLmoXFzZ0nXlyAAdIpV9UZRUN2SA54ShJmnXAxL5JkNYL8yshSIVZYqAPiDzPj0oqqAeStfijCwRnS2d+x1YOVotHyMszCog8xU5bemADuacUJwK2cP8+ez6f3EIb/fh/zovw3plVcFcGEN1E6cvagGjKAd+bBZExEc0zlOcmQEOWV6SdcS6npmKMZAhtK+Q1YiLSjzmzTp2byNBhS65wx9kYlELPh3LDgvcz14oMDnknl+rocoawFAKoANBQCgvoj7p98b1hL6kpYsDR2bfX1EZqXT7M4kxBGI+2IN4apl65UcBych1LAzGMG40gQAJtnYcrMo5w9ulZekapqx+u6D4IDXumnAAdHyNVQOJ3QGVkX9ROc/DwFAuP+fbKNb7V5H3P9rozIbsQCQdRVQ0TN4an0ZJCc6LQhUbZNav9FBv+gawmzLq7/ZZzpBT22bWw2SKl0AgPmzpgcd5g+RslJgBXBkm77eBJo/qFFGy95wMJMm8/BCuOlTZf8swM4K6qsa4wR5b4J9vM9f3+cBZf9MneLEsmLO9NvayaMgAHQiA6uq947f2FUAYKPaiK5nHlRmZwQt2jXdNugpE2ntLALAoDrV63rYmfBkyKdIBUC4/18E/2wKOwMz68SDWHarBA5mUbpP3yrzX9N5gH2SlcNB1fKjnD8DfzR+YwD4b0PnCkouy0fGMlrWfiMHdS4YznsweWoOFWG3+iFQW9kfPqozPZPj70YAWDAo6oPB6kkWDeGsAsCsnP8LBQDEjYo0OLLoeXwO4IBo+VglwP5rmf/fkiT5h3D/hRzOAsqunwXzfQjWPHay08n6vuDgh+W0FhUEoOI+1m6sAnstGA6J9U6ifzbS3N5VAHCmYzVnGvWM6ZjN6x5CCX30gF2rB8DLD6h+SD8s6Q0WKflQUdZ3ISeAc6hdtEgDzNfc+U/roahJPfynaar35YDN7tqylw39uVYV1CwG/P++TmhzJcZkWdF9mcyogXljS5b+HSjtdksj/s7mG8bU33xuFNeBHKBuZgL43ktGrpk2ltt1OwIAB6uigzSnHsBShtruzeD+14aRbetGMQjUiQ2oTpN6wLksqwJYlaPJY+UnAWBfzuatSnOy/2i/G7RPpNnndW8WM5zPuRXM+rGLWVhVk2YYNXXZU319MKcFV8Cm43L6CGzCckQvqGUbeCQ+NSznP6s3yNh/XhSzNEPD+7MOIVra6JAUDUX1mg0oI2LBy6ISgLyCLkwTej2oOQNSAAAQAElEQVSbut9xwvvrCW94/7B+ZuRAqADGMgoAd3JE27ZzuVOpnw8lmufWkD3Ux5Ng93ElRzhoVgH8QO+nhnA8ylo9AGR9RKU5HbDJDLXdm+nUH8jxv9XHcAS9mw5jmawvGPh6bj2gvO7/je7tvjF/yMSi/W7O+6dKXzRxRmQhWr1PQB7sX9hSEsa96LZn7sZYZwc6fwf687CphOZh/fr+83rOoIQOtzMATNjg10zG1LJmA8CRDt97faxdnMj8yZ/5A/a/oOz/pTKUrEkAvtvh2PjYbPuqPZyxAvi9AqDvMqzqbEHOn0p9OCPJ5wsFYAakdrv0XlSt4XpuC4e2bLiRLD2vCoAqbtmSn5BpWW1HAJjPcKVfKwYcsBPI/3ZbBlImQ0yMKpCJXw8AWZ4FJryh4f0UsE3y1LfvJKsE8A/B+Yn6c2MZrt38pGr7F712jfnTLewfN5AEKtAdsc9QQRhRpdVXANECgThg+JYpoY8JAJPKKpAsLUryoR4PeUvZCNTPbjuAZdT7gQ/NxO+fBDVkzfxhBL72wP1TbJO31giDAtzrBizDPRpVAGAx02RGFfqFnP//0v3wxTtJl96LqgWAU/mbtybctpBz3wvFhVlLuscVeNjxUFgAGLQAwLIXyqAi7E4/60oO4FAHcNsawDEA5BcAuP8Lcixr+rick/IrVd4nZZs/6/OjLnU2Wcg9MJS3pursMQHA10meqdJ+q61r/1QgPuxyocWqPgMG2lPCOa4KK0+f42y76RTiDYSXpq2Zh5XM4i7AFudt129RjV9wxkPdCJZP0IDqxhK0LBOlQD8rmvb9Vk5mLONrDu7KEI6v6dsxcaxeN4d9BoPnslaRvdJrVX838IgKbNuc/4+C45i/6CUK7q31AqCDonmUZwAYlq8lCCzpWTiU32uaCDHQ4mEbCsTfpkzjvQijDNvXBdi1jnyEf/KBf6r2cURO//skSb5TA3giJ3lhloyf6j7D/LnSq9etGuD+k8pIn+r+cI9mja7YrFWU+QPB/agg8Fr3g0UlvWBVOfsTJZ4zlozkiYAgtcJ+7QX53229p8NWv2mzw1+UImhVz7WpAjhTAGDo68jEp8hWo2VnCOmFuP8rVQNZ7324k1M5V3DfNZhv3/5Nrxt4/5DgCBhZf1J19kzBulmKotOnCb7v1H/5l6ljtuR4umQm4Ehn81BB4ELXGYg6jyqgT76X4dtt+7m5BgCaEEM2jgz1M68FE2nmjRj4uKx6jA4hH2O/74juPaqvUAuz0pVJgx0Q9vtFhx1tpxjkf8eGR5WJzisoI8a3roqglefSB5+2df0RWNwJYJ9euxd3+pQeJFpIH5SVj+S8CAsSzpISscNWp+4HWlhQMBEMfhEUiuT/XxsExPo/6IA1i9l/ttm/i4mtKAA8sSAwlZGypBvS3rWH6gdRP7/ogYsB4L+NngyZ/7qcf02F9S/6GrBBK9+bhu87wT6vBf18CiC4XnveSEIvjYL+0dRBue55mPd6VkylNPcAEHL/vQIoCv4JK4B9Rd9alhJF3/ITfQP2WxK88FxBgCXveex9uDKNmV+ManjRo06nngT3uJ7HdYPkXugejTcJR/g1ZbWjc/0ZtNzr8XtQDQbiqACm5fi57v05Vn0Tev6O9AwOtzIU1kwAGFLUofE7WTD048a+TjQ56MJHy9Y4HziZ52oqfmsDXxzyLM4AXGbgH1g/WwY79Pp9hurp+v4v1eh9lbJ6s6+FNYjIbX9Q4H1jjB92/PYa7PNQMrqns4rcRp7BEY2nSaOCjrcyFNZsBUDzb7kN3P+0JvCBXjiGXs1I8rBKoEa4pMbiP5RhLuco+YC+zJ6c/yfD/3uJbphmZJbsXF4X3PMfgn9YyNQq35/Mf9Pktpm8Zsk7/zba7zMqOwbLXBQYAJgKnlD1AQU+8wCAFsWKnMGUMpF2Tf96F56F7/FQ5iMmhtQzmeYTo31mjftzX7eFbZL9H/Sw5IPv1R6y5xD5je+F+79s4b6EbB/gDGieb9QD+KLg3OsV2H2MxG3j5Ofpi2B9VeSHJ23VJ1vYGqrQHgoAKAYmyvZmbOn7eMHYfzggdKkDe6qI2+uZYdZWsWU/K3r5RqK8Jn5Z8P5OsMOeLb/oNcmHvkDXZ0LBGH0f9i0/09da2cONA0PfZkPQzxvT9z809lVk2n1t+KKTYA9y3gEA3zui53FKz+ax/OGjAwAHb8g03+GectjycAKN8tHDix4rgGwrgEROZ9mavnM5K776dqkflIFuG/On14wHeEDJF2tX1wT9rOn+LOvv4YJXmqy6DuTo3fE75TNW2A/Pq5yZL8p7KAzfjN4Tyfms7UVvyAYa+PsRvRg/XgyWSidtWv14ZhUA8g/RHm9kDlDN1gQtPNEZyDPos3f1nfR+3qkC6EZ9+XpWSdnmNaXrX4N6/qqsf82k2MeapAEC+1RMSv21rvnPCgAsVrrUM+eT4NF+tztjA53KL13qa8M5sOMwhwRdJO5aSVRDP/OhCgD634Q1G2g4DBe895cdo3uGCQP/xOnfbKZ/wf375OznLdtceYSWzH1Gw6pqw30sF9nuEZ2ZSoDtIugGrrugzP97NXqh4E63yMRCyuBcWT7OPxz2ovKKS5UeVghlav3U2InANHlC5YPG0lvSPUOZmXtX1x56mNH8mbPpX9Y+UoIUYQylwEt+a4tfrgoouXrFwBSBfp7I8bw0dknWh/nWMibE/dB3OrT72wsG44phy1Vl+08tEK/aECbrV5u1S/VZ2KnMnMVHBV/6LrGv1pxe1YWc/46ub2L4fF4BAP2nFSVPxzb892Af4KEKAO7/oiIMh44OdFENYPaOflKm8trWz8XNX9lt/mKqdFHO5ple6wb75SH5cGZUOtd2Yq3nXZerq6LxQtN9UcG3lu3/TR/d6VMlNJL0hNBNnxxFDeb533qePujZQtnTp+qjPWx3NhnMZO6GnPOSAnpeCSqU4CXbi+IBIHlMAKC8mNUBHG8j9//CKGpfdIhxENGyMQ4TDmhVB2tWzmcgB0yTQRpon+x0oLfTji1zRUg3szQHqi2DXWum4f+tYJ9XAfOK5Ouha4OG/60SJaqpD0qiflT2/1nO31epRqy/NRjIYcxJJdB5zwRA1WY3C0QNYKCk3ntopgKYyykDbKYHcKwggABcZP5kw/zhoFBOrtqC92kdKHc+WRp9nfdyShsG/XSbIyJ4suN1WI6dBR8E3nXBPgThVge7nOIJT31fcM8/lf1vmpplr0g650VNv7YFVbtyyEXMBLCfZTbozz4IAw00qPs/rwpgpI1YO0NCUD9rFUHM/h+f/fuQEcN+ZKBLtt83LzbDualN/qwAcNxF97ZSZ1n7hPXXwPefBE13MshGzeEeYNM9OaQPxqz6qEr6syALnqUo7/B4GZMLnV/w+LwDgCM1k7YnGFix775nqRkIqOilL26+jPnYtLe7xUm002B7JbZyDsXPhZxkbXlYqjb1+16vLeOdd6JV6kA9yGqw3HtWryX1WV7q45ICwII9xA89c87UAfa5kvP/omz0tbT8fzDHj4N6kC0Sra5VgzPNgCobCvMeCnPm3rgFgCFjTtYN7PUCAAd2SN/QZZ/bVQHUCwDx4LZ2cDGajyNyPks2XIS6YX9OSp8nNnT00Xo7CI51mrnDH9CDOaQHclQvKNWLdq2XTGJlxqrtRgynj4bSiW3HczqtQ2z7+redep3LancGAzEU5jMUeWt2MbM1ptf1Q8JwA3Wyl3793ZBNmjFs0u4KoHbA4/DX44e/uI+DBkWsB43fvIL+hTEl0Jn/bPtVO7G3488NPP4xK82Z1Jw3h//EtON5xui3NAK5hc1HZDQ+6HpCmNg2dhVaNbF6zt64Hxe6H0WJF1Ilcu6gEl/ZIF/SaAVAFkMA4BtyMIusAHgIbutM28VD3NohrqQEABqQK3JKs/q7PIb9LkT5RHAM/jmaM2XFokOH7GwcoLQRa+4yOAm1c1kBFqbPU/1d+L0egn0c7kGGAPXUDZvm3dR1BVa7Dp6bTguyZbdq4KcIAHlXACA2yISTePA+6g6FpVUAQD8jykwoJ1odOnks8+dOmcu+lVUo3sUJxfQJxYeMRuSQMlIWiH+nwa+8nD8BHcmHD3qh9V9W5k/onMn0SZJ4jQs2m9HHKfsa2f+8gsGCnH+zm5zQwTpVwEQRlwG696bfz8T8gT1LEfLJDvK5r1d5YsJwRVcAkAfOHhrcrBcAPIqMBp3lIjd/EcHAMckQ4/7f1vf/+kYhtH5qjv//kaQwzivr+wwzpWK0xE3d24MSywy7TINjrY7pI8m7YBn+ov6OrCxMqMYecR3PdO3Y0OWy2byA0+JQV3NDXVlQQc8LVAYNN8T5opiTh2D7tADg2P9oEACybgY2kukcGIYJZS3vxkq3G4vEYfzUGCh/19RpkpPMh1drNIG/WAAoq+BbtQ45wmmcC7aWkYXsa/o31TrwTqub9Pp0/XZEnX2tQPBJX+MZcZJEFHJLF3LLEwIaLLACCAMAScn+Qz28gToNYO8k05gKd04WBQEdBRlN3PzV+uYvv79zgn5eKGudNznhPOzS5jdg/Oy2kdHlVM3QMRMAaegOBo3aKRNHhM7J0px1qwAeSytk8TqMnWtr9P4oSqc7fxhUNRgiQj35QT33GVUA2kDAQWMKyHkm0YgJIuA52iwExNdo/AIBsfidEr4IowKgueVLKaI1b97fGZezeqWMFc55noby5Bc5rk3dW5qS7bivztEfsOvDlC5O3+V2mdqd1mvCkqQJfW1ITvgx1/RWjmPXXuxH3jL4jGcDHfqky+QzOs2qQYMeaQj0eaBV513dO3GnaQiIw0/zd8QcSNKGCiAUB4vwT/Pwj1d4Y3JkDCAtWIWXl13IcaE8+cXuaTtonw6NOPMNBs+YUTdZwYg0w4L9nbPj+oNg8tjKBP0rhuRea2ZiW18/CXpi4NDx+Wj++cjyTN2lLIphkLbR+Y5WDP+d1rdNZdaFAQBxKh/+KlL3/76O+qkxGaI1Z05RBLdekjNb1deGcrqH/HwE396J+bP3SOgnhHCSAMoJWTuhg/YhLRq03twdDaCeRRvWQhxvskXYjKnRG72ADK5seAfyw0ddL2TQP5pYHpOe0cpjBADmAQ517kko8lqn6vptrA6dfMh/p1UATmeDxdCukpIy6jygfkZrziqBrpNP/C6YvHBepXAih7UrR/ZZD8Zj+zm+M9cdvDv5cBoXuAaWm7N42KnruP9oQK1zvZXKI3WtyA6hceLYT63ydYlsJ0LESri1SrioCuDW2G6fbZC25pjzsorOJdsbUQatSzgYuKeJMNXmAIDzoAFGAIgVQGsVANAPMgS85nWt+3P4mZTCLudNADh5JEOCB4337cMwTr3E2YPPw8+Hr+/8fFZehhPxYUDpfyRTqmJbuXwR+6aCAA6f6V7onDDg6JnEZ6H5ZyFPq6QIwx0K+uS85XnPXMHZKwAPAF9BQWksIATgWDeXBzTQqLnG+stlewAAEABJREFUyXUKrS3a/VYJsoJVa/wiM5wX8wenD86/Idx/J9j05ffSsXjP5H0C3WEdn37k5QFgOAgAOH4mdHko2Xg3qe8Zvqf7PtYzYACgHdflZ7vdrjV0YfN4NeDsHw+mXN9o5TOvfDn/u6q4i9BeAsHx1b0kLbfNQEB8g3bp/3gf4DoIANEeNs9gxwX1vBLf/89qaNa+npfdKXv9YMyfzw8wf/qCganxFB2qMBuHsQY0cx/O71Pt/jNg8mSZ7NwZ7AWJ4cyy+gN9fU8vGrsuJOZiXvHcN3buy2B3KSwgP/d5GQk8LCDgyyE9D39QT0gLADSBGWNvZw8gbJbFB6HxB8Gd5ZgFgH9o8hdHmKedKAD8YAGA5mVaJceMAtIJZOYI0/WlOHWqVTJ4bwB7T4D/S0VBgPBgkvX1P1Pwexdk98iaHOojE+9w+KkYIsxTPpinUdJDNVgQc1KgMqirzxIABi2haKgHQEbVzh6AVwAR/28O/yebnrQBpaeifj6xfbR53bNLOboa9POTGCy7DygkegYD9XLNNpN5AHDRtWlh+BMp3y/8eN8rNH9YSULcMXvDzzX5K3rgP4m6+Vowz56ugTd7oTa7bG9I5YzZf+dk/2myEK4LlPe9JNkJq94RY1H+lnx5APAdpSNtEoC7D0flwYsPQ2MPQ7+c46q4/i8DR5rn7AaHftuojF+U7d40kMEQBGYVrJ4rw/e/90oAfD+PfhVnzjM5mrEEOiR3vUF7qn7HZiDTcGSL1/k+NYvnurFz3QlWtbNzHZBY8r7PPNv0wYBHObdf7QeA8eC7Sn0QrGgBuIcgoBgAmgsAU8r8vxX8M5dz05fhl2OjMDK9ikzBfRioN3hZkr6kymUh+Dc+wTuU06xKJVivuCVnzuQt0A1Lis6sacvfndjfebCoXYe4hvFxaxg7ZR7gqsAepsOfHgBIPGrn8zfzRd/OqKAR164hMCyEgKL+//36/z4UxdrBdTn/ZzkHgMQc5a4tJKG5edQAg8sZFFXbVbAgGMubxuHwVxZVjW/X4sGFgfZFMssMseHUj0yWmcncy+Ch5+XQURRpK06krV12FwSAomi7rugA/flQr1pS8ps55xnoZySle9zuCsAfoFgq1y+VYXEN2r7ZJ8qgmfjNMwCgX/NFmP8HE3y7lJN+KACQPbNOj15Gnu+bn30bLPTmdarsn2XqB1YBkOH7pro4sd7axHq3BoDrAnuYYQWANPSkniPE6H7rAXjJTQBwTnW7dgCHS65jAHg4AMCicekCds7O5giVhNTPTdv0hdY/h/++AHBn3Gmocw/BRlnatX7um2BuwamciBKS1fnavbinovU9Fd0eBG4L8l9puwFmgqGw34zsnn/s1CEPAO2sALwKiBXA/RXAoJy/s34QL6tlAUlOzJ8kGHDasADA0FfSQAZED6EqR0zJCm6JGm0e55Fk41Dv+0fRNzf1OqlD0XQ20FcMi2g9b84SK2qI1RcYAQERAJCF+M2oAMIlMKwLLHoHcL2H0i9gtK8NDLyqe7cgjf/vhP0v24RrXvfnyqSLP8lhsuf3pIkMHgjo1lYe7qqPAMsHYkIeRgVyYBO6rK38qnkWLVqD5zmsAIqyNGFPlsP8lkA5BMTD5WJYAyW5gGH2HwPB74HAm6CTyvj/oolfpJ7zxM+vBY18kfNn8ndPcFAzwy+eSaOjsql+wqCa2PMFnMtQVjmcJ4jn7/fzF+3+M9SuBLaSAu3/YabLISCfriT7D3VR2mEeACIE9EcIiAb+gGCeJ5J6+A8NUcGXz8PI2N1RvxMDiOZvM+YlMutAN+T0Ud+sVQLtUHeMFq0VaxeE7dA+g2BoAv0hAPTVqQAqJVuw0O5gVEZD6mFcjd9VW0uYt7MkABxYAPgo53/6SK165gm+SCiNZlbeO1Z9lD6NBh3P4B/PYLTG/BeEFr6eN7weznQRAPqAZQkAPlAzWALsv95FjA/fHx8+NMaXNTG7VIDGj9uNIKDPgn+2xZJ57L0CBtoXHr9kjdi8DMopktmodQ6oIkndqhQtWoP+C2Xjy0DGPA+DLIFfx7ejjVV7LxXvAQwGAYA32M4qIC37jw/g11j0sALAMzV/V1QNFLXFzSEg4J/TDGCTOwWSPWtuPyQl8RgjEUKHaFnBjA1OriEUz2C0h6xSZ8AQ+Q8QlrxYbUmKXLoHgb4QAgL2+eoftNEc92+EQ95L5qsPgX6e67Us6lfefP+KDULtKVOuwTX79/Dh6x32NHrcnTKlQzllFqTkXQGgQXShYIamusumxHMY7SHzaW9nAyFtD/syT3PxxDC5/5U56BDQYEmGv9jy5KP0URb3a1lcoIohNUhXVAGsKxiM5hgAXPBtT5n/tund15uCdXnmMDvyRn+9rAkt9WrO13VM1zRRAGCP65lhuNGitQphh4hGngiL67u57DnIz10YAIgS7cz+ecjTAkDMvL6e+B0TNXJNnH8E3/Kc+OXeHCrj37TMH7GpNMkHp6v2pWTTd3V0oBILAL4CMmvjOQA+G9PvNauASsnOUFu0aI08K/4KZW34N5Wcnb+jO75h76sKABZQuwMA2WC4DSkU0OplGxQ0QfN3VUFgWYEhTyMAwPxB6hmJBO5hvaAVKswiqXye0uthMvhCGfiJ+gD8XdZT6rDh2DfAnuBJUzP9jUERLVqTfq1oSmjaBj2HgX6tAJwqNFYCCeio/5Ou/+OOblRQzxNBPwu6b0Xdn0sxZD6o8btlzr+eDduGLzRJBkw9dMceDv9ZLFA/0s/7l/6OLWBjOf2OVb2/Cf0c1EybnW2IFs3PVZEzJeH+7IGgB9A3EMhAMDBQFIMkNMfIfA1kHMT5bwM2GVEA+EbTvku6d0VAd33KynfE+/9FE8BnD2Q0Q3KkT+VUyUoObINW7XukOWJmDd4qG78W3MW2ozyVVQkAXgFEi9aMhQhGUUiGB4C0HsCvNFD+IgwA7aR/ppVJvQ790NGvKPuF908F8Aehp4yNbPxc2TDyyAx+AeHUC1rjClQv1Fil8ty2iqIezfPaVEaZCB4R9DWXU0ONADCl64saaAwAMQC0akXD2GEACCuAXwNAfx0ZiHZZxPp/x/rdhkzRb1nMn1U5VYTSKjnek3NlwDty+p9tMUqaZDNDKJyxebGUvtHnnLtxm/gFXqH6q9ZpPE8J/trT9/KF71kaAWBRP2tHXwPu6vWkJFpzz1A7KgCcf3/w+m0OgAoAwaA/KMa10eID9vsDhtQze3KfyKHC+/+D1ncOm762JcuA1DNZ+0WdzMYbv4vK/v+moIWG0aQc+4btDmBRujOEWDKfqFpd189fMqgmqwDAvMKwqpVVBYANI0nEyjRaqz6sSPjHKwB3/r+ecQ8Aw/UEg9psvR4EKimN3xf6uGyLXvKcKKwqALAW8U2wG/cm5Wc7hIJK6TNh9zWnnZjD3jQnyxxBuEQGyek7OfstvRb1Mzi/WZkHgEuTpB7R+4bR0evnM9r9z41/DD8vwsImsM/i/AYBDZRoDiAJRqTLUIm0ywbsfsyrgfptoPOf95Yv1+XZFhNnw3D/2xQ+M6XnhKCqFfUrFvWevXFLk5UAwHati6AfQDP40qaPP+v/3uUgfEcAmNbPZqkOTLm4/Stu/2rFivRnlZT5mz9AQPUCQLsdb1pG2WuGnOuQsuaa8/8fqgAW5YyKqNb6LAt+p9e2nHQ4vesDKNNy/H9KkuR7vecwSx+RE39mS9VZCenfF0LAlSQhdgVDsee4FhCTnCqAUVU/TAWPWECKFq0ZH1ZkUhvCQL/RP70CcDG4MiiBpk2M9qLzZyiJbT6ronz+VUNfNO7zNBw6e3rDxejhVKxLizNI9Vy4/0s5+jBgDcixrsuxH+j7h0ts6DHcmkrohiqIaQWoLA0Ii0U7C4LbpvWzGVKLMFCEgZpBM1zHK2/znxc2gH+rAEKaUDuF4MLxZd5PrwWASiBNjN7PohzRTI4j5CHz50qOfyPY9IXks2Oa7CEdN6fJfuKlOiqlA/q3ywoym4a1wwpyOjCO91jva0rQWB4SDTwwiQUaZgJu7fpEi3afpTn/onxamEh78PmqAnCNiHY6XKoRlhi4FG+vGL8vjV+E3tCl+fXm5Xwx7tTk/awBrB8VBJB8qNf4HdH7JGjxmquzZ4IAMCCHv2RQy7HJgnhDjcngPjnmwwJE2vi9Vm3VZe3nRnnoKA/diLnzdaecp3lPLgw+X0FAIVWoXQ7XFSN9JqHdQanI39+1mSblPF8py50sMBDeCOr4OUmS/9LHTVPFTFKyf6QTlsRSemoOfaLOFiQ0+EdUMSwoWExbpRFOg9/YsnlopCE3v5LT4p11/ewT9UGy2H0QrXvNzyHP9ldZeJtgqIrT8Bxzb7ezpeQOtas9KHUr9Y4DMqwGL2JvzxQIJgto+t7qeoOzfxTv/4Pgn3pDXwRtePMv5CznjaOfBls5zMKcw7yCAMJvDrPQB7hUIDjQ+9zTRyaMh3IMAMcaChuz91i0zku0zrG0Zqz7siIqgVRmpasylo12mVqydLHz53cetv23K3I4L9T4BSrJy4BXbgWx7AoC2lC2i1RDmPk79r8sttLfVLnMmzN+6GxBu1xV9QAVlD0DoVT0rTLxWi/gJ1NIperIkszABPaggs+WgiIicb7rNVo0P+/e2wy5+HnbvT8jXHVXFucflvLtrkqKMLLoMcEgS3L+T/VaCLLlvK75heCUHTn9LQWCw5Ts31k/43K+a6J9/l0Oc7SJc9WvIPfEFszADEoTimNt5GephFbENhpRNZHlmR6xwHIuKiwNYd5H3Fnx+86KXrdKCqzr5JZSMBwHHioR2mj3NTC60dCzmVTjd92kHhYNQ8/z9/dF7NsKArv6M5IPoZMDspqyxu9TVS1TptvfiHkP4cgWwiNzUbGfz3u4FPzzxuCfJwpUWQZL9gRU9PMWFQC2bXlRnAuIcwFpMzHe/A0DQFvNIaAyWjgT8Osas6S7jIMwbJOz32lw6js5Q4anKgUc2iPh/j8J4thRFg7n3a2iA03mD+4/a9O+zcAwMIJWjGXzWfTTcznY8H3c6D1/0jVcsd3BlNtZmF97+jMrtgPZt5ZFi5bUqQDKwrb87YErM2bpQwzdWgHgRMdsIKqGn/9fymSBMoqwW0EatabvP0X/3AsGnvy9MKuwIOf/nd7/eIuOEPmIAXsvGwoCbAQLl8YgVLej98Ly+KuA0ZblNexXr2JNwYfp5drPjRYtSUEvwvmmUhhvpNohAYBssluawd4cArdelWTy35RlZg1l3Ge3VgH8osz7wBayJxYEqgb/zBrssyon3koDlh5ILYAkCj5AYGDtYS+Ar10IomFQ7SLHhtuQNav3rVnebg2taOWz0IeVarDVK4Ay6vCHEFA32oBBCgvBHtqkAOdPM7U/EFrbCRq/Ie7fp/c9HfD+0ShqxeH6/xk1SulTmz8g48ZQDq0aPfO9riWT01k3hId0n5CuRip639hAsSHc2w1hz/5DDZ6kjBUAq+A7S1YAABAASURBVBjLRGULmyilungZGNm/yyZMq0wEw87boDDSAAZqQZgtbGyGg2rQLllQM2caOo+xigLJipg9F4JYtux9OP+enQG1v/9B1+6FBaosryX7DcZ0fZDJ3rGGcOwFxF6AB4BSZf5Y+FCUyfmnVQDdGATCCmDG1h4WZa60eaFMGhpmmjOD+jkWsH9WMmQr0Q9YViBiJaQPeBEEgKegr/5iD91ySvP6scag2aKu2RsFbnYF3HYRTBktW/9VKmOxxV2dPbxl6Z53kzCcMwLg/K9raOpbNRZbxdBbMaZpjwSdfLQF6CxncesTPLOkzPxbQTTIJicZ3SMazLNGTV0KuPdXgQbQja2XZCoZOYqq7bvOojrhd5zQz1nSvbzStQzlK6L1npXBf923irLqm41uUoJAu52td87ZVNbu95SFDdoilCcanPqrPq4qmywqAFwLNvlZ0MnPampe1UkIEGCryTz/p5g/Ly3zz8oqBjNd2R7kFTn5UznaUATuQpg8GfonfbyzIDWY4Tmq2AT0mkFA3qeI1psWSu0XXQU4RJr28avVdmWrANIiaCnLqBZsQI4ILvkL4/3TsCwqANzJYdbUPv+XNTPJrn0iGzG3caOr/llBazLj94y8BHDYgTXJt/S+T1J+lzP1Aqpyykwys/M66x0KQFU0ndEl6lbSQrTWqv12yeynVQDVtADAkA0NwTJYyJ3t5IcKB0r2vyr45E+24nGmoMbvjZzkpTLkd8Kx3xmPPmT+pGX3eZIGHGYhWD61ZSwfdF4vg/dyo7MMI+iD/m+iqmDUJnqzFImDqXQm9tSxsZPK1luLlr85WSKUti/KnCCRmuTTsLqxh+m6RH2Asu0qeIwRvFgzWINN/mEQSlEDX+j9bAsrfyfY572y5VB4LTTYNlAfGdwaNP5+1tav6/PK5CJYGMNwmFcsUEP39fuR9dOwztKGlf0T4M9VcRwEEhFleJ6iFWcVm++ZMCZa0UnsnZ4LIH4+/pqUDATZf5kobGSAOJfSUqma+H18iOiFBNP+nCF1shGr2n7fXyT58FrOfCtlAUu9/7+v4adJ25RVzTkAIDsxqSrlvd6DN4Od0XSoCoDG9TNj6CQZzwTQtznQBPVGoBQarXeM88WgJPsusuw9tVIB4Px/o/x7BXBpzI+saXOd2kTJyghkZP9w/lfEHhktsOmOc9yTc3wtGGjfpmyrDQQAdveOm3JpXgEArSTK6Qs1XFcUtJCpvrL3cGsSEQMKUJ8U+IDhspjMZKFNYiquK0ZfPbAHL1pvmAu/jSp5mcgYemzE0uCfr2CgsALwAFAtkeN0HW0qgzK8v2Yd2LQahYsBI4XftShjpeIXcev3TM640QByoOx7XIwgd75F6CbBoNpTEDgNmsIEKprcX1QxLOlrS6okmpGrfsgI8GsKNKinnuu9dNq5jdb8c54mkz5tAaAoCMh7T3cpr68goLQeQBnMRZTauaw+CwP6gS/uW7KKtIplx9ty4idNLDf3AADuD95d1OEeMN0k1Dg/p7zPa1ML3dGMw7xl/kOmtJqF+fDaU13XY/UEeE/Rutt8+pdhSQ8ARdPY0xrBXzWBcf4XJmlbhnLVoyj7gTttDoCMjy1fK8Khn8oRFTXxyyHA8SNgtmNqn83g1DcGb+wou97Sa87K37x+tyFTToV5s6nficlglzY503vd1P9jviDrvgWyHquqSI7tWlNhxQGx7h4Q8wDAMOKSnvexAoUd72MBfQUBEQDOjUNdFggIvvxYDgM8RcFXDE4tCCr5zmifWcIP9xlwyJEc/kc57X1lqTAFGv1esGzcsf6kgLYuxzqXcwCYs8NMs3fHtPkdkmKJ/JbuxaicdKNVT6MGQ2lZ1xsq6q712BqF2qJ1roFajOu5f2oyKUUHABAe2GhUxb+eQe8BnOtVliawN04JAEViaFnYgGWbSCd8r0CwoN+piN8HHBoY5I0CAGqf/JtGDWzxWo71o/YH4Hy/y2EnbzghPKcMqyLHztTvmSU1YQDc0/+Z1u9+ncOegAklKncKAJ+tR3FkTLto3WkuYTOmc/lcCUeWC4oasZD943TQXyuDEAJCVz1c/N3uxumCsqjRDtlihlb+qJw/MgHPdBjWTDK5UmAA2Lahry82rNTse/DM+sy0d67l/KZV8k7ZtchSeoFMm8UzT1R5AGldp1SyMJcGRCX9ojM1azMYWTCCmDi+U5B5ZpPVfboPtWcsNoS7syHs6gUseVqy3R59ba4ACAJ/YAGVjQaKHPCSLQZHKrmvJH2Keu870fukUfnSsoA5Oa+i6WAMKH0QG2bH9GpaDfYMhdEQvtPvvKR7da0gOJ7x7+v7IaYVYF8pGL3X7wUjiCBwbU55W9fhF32fVaPqVTJ4+BPbbfxSzxQO3zeHgc9G6w5z+ie9SyDspE34fzjnRb/v1+cC2YHbErKAwM7XdGGPDGcuMwxEVk+j8rlgnxdy/jB/iu5lXCkT3dQLCCSLDONc37six8oeY0TceADysH5VGzVJjURnYy9g3rhMBGJxr/W+yMhfZjzJ3K/7/43JAJwKEkLOot1VdrT8sv8h6wG26z67NEr4+i0AVIMA4CqQZagAag/lgEr2WZP0TUpYRnvjF6nn53JOT/X+hwq8+Rw89PR3hJOzYzeLCdVb47vfKpOes0ptRA66P6fANyBHi0zEiaqA2u+ZpCghXij4vbctaMBWswYrPTbJ6Lc5gzFdmw0Fnm2rSMpayUZ7nP4PwoNFZv2hQe7w7J8e1K8T8b4P4Cb4yzIEACqUaTmWcV1UpCGSkj1AZP7syV0QPv1MmfBUgT0M4Bmw/00F0R2bTs0iAJBA0Eym0QyDa04Qy5CpiVZyqBSH9f03jHZH0PFgR99i25w8W82m9LsMWoP5Me9ryOjLezYhvKNARVYWrfONyp+zM16CnmUYAOgBAIv+GgDIjnAI3ilOSrIXgGCEuNKwZZ1lKqVpXM/YxO+inOBUUL3kbezPRfDtJ2XFRyaXnHWQvwvkF1DJPDYGV9azD2CucPDn5GjXdK0hOKTNMezrnnzQfRrSv5/L+H2iAsuO430T3ot7A7pnb4BPqk/qI5P+RZvTtV2U0P1lNQwA3ikuUwDwjAphJSirZTK08hfkgFZti9WUwT9FVABsx/oo508AOMxJloBKgL291/q9t+Twhk0Qqy+HqqtfP3NeVRc4uyuG3gZVwJ3+H5LRvDca+EMZvkegsHXdl1tVBYnhxLEn0Nk9gXoBoF2zS07wuQwooEnYA/B/GAaBMhjZP32BrDDsLKxfF3XYst5v9HFRhyFLyYFG7FaO77PUKd8J9jjL0dmwWP5Q9+aTQTKJHCB7c7MyZ96M6Wc8s4GrY70S0wbyiVw0jaZMvZFl9wSqx9JDUSOlJ8RA2JauFSylMj1v0Vq7z4MpEtDtCAD4dWBg/PpXQ74EAFcDpRHsB7KdjQzvB8Crn9BDXQY+NVN/fXIitcz/L0mS/Icy0ZkcG6CNOGPghh1b9FJE2ekL2isKPAyIZb2VC6uY1DZO+1Q/e0Dw14Xh7jjeAwUqiAezep9VqzqzCAAI0RGct/XxooB7E60YI4kYyyHZacbcr8N0+4PMu28EC/WAqALKQLkkAIzJyU7qoQ1XAraz7EOg7IlWJf7fxi1vRxbgy0k2leW688vLyDpu1X8YtKbzrNg6eT58wG04cFY0csadk4+w3b41ssfVQ1g02ejHVm+wwpAHGFTmv6mfDSwXrbPNl8AQANoFAREAzpVcnKcJfRIA0gThCAKDJekD8DDOKsvbLclUMCPfvhj8uWWhRZqLPu0pA9825k/etEOXn0Wjh32+E7omOxYwsx6Nr5g2/5h+/hf9/D7rczEd6YqhfJxXT2AuqOwe+75YDA4ldF0QIdPJaHHVLPYDOq8fABLA9O+8Pj6WTdaquV7XkZJlINB7IaCwCihLBTBkK/325NhgltwWDAW5hMOw3tOqibwhBVB0ACCb3Rbu/6OxTdoBLzAkdidH/IuCNwveF00SI2ur6gFkQGzCNIEYCPOHwddIvjda6bD1MLKwqi2oeaV7NqQsDRgo9gM6px/A2SXzZx/EK6EBk22Qf0Dy/ULO/8Ag86/8gAcAtIDQA0JRsV00pnoBYFEP6WSbxeEIAsP2MH+vm89EadGV07Wc/w9JkvwrSZJ/C2aAc170Ororo4ZuKCAlcnTf2WxHHtanIMPGsklrih8bg4xmMOUyqzIZEINOmqWN6D3VfiZyLIjG4fxjP6Az+gHh9q95m/5f1b1uRwDgPKMAfKg/pwYASmGXrIVmOVICCCjk1+9beTUQ4LpFvZ/+QPK1dtO/FX6M9k1RUs+8JxqvrxUEmDp9rOZPq+aObEdMpBu9V3Tzx3OixzIgBmx4LhG815Zpe0ZEj+DQJoRndU/39WDfZsAIcjVTIMx9wU57CpbHJZxxiVb/fjr7h61/azozd23aA3xTpwJIhYD4j2E1cGGYalmUQZf0C80azxaWTVGG0idyD0sq99ZMrqKoqH9nAk9AYyxoYdVjGbLJa3OuDEQt6zohmZD1jABW1fdfEyTEA/slgFtIhM70Pjckcz1oS3yWMmAxwRQZVyBYF3OsT+/pQ9CviEGg3EEA/J8+j28wLPreuR+/ssVEp1aR/2YhRQkclABwroez3QeQQRoyphM9jGSPXOiipoIJAEhVr1rjNwvaYDNGJovI2ZZgnw0Fg7Kou16pcX+q67NszhRcPC+4saJKgDWNVI1HeoXBFIjorbGYag767zp3j30vnB8SsNq5SXSef9B7PAiHdh75c6PlY5WUAMCLvyua/u1sPPZQnFoTODUAhBzuE6MOtfvwwaJgpyYddrY7nRWoqUL2OGHOf0WvpTbBLKx5/CIs+bMgF1g47b5/iWUfJ0oqNnT9EMxi7WceYnkVOVe2gN2aMN6+zjlJBAOQlyYot6uvzWnIDFpoqzAfU+04CXptQwrkmwrklRLt54iWfq58cRUyNSiB8m+KNFe+vZRvYBaGs/8VBORGCcxgSpmmbbmQyK2OyglP2nRrnsHKf/6InMETZZULJnncLpnnj8LYQ72fpCTOg8nERGfrizB5SuYxc/6Uz5WcIMQj4/qTbaOZ4hTMC8vEN3WN3+rfjtv2r8ojE5txYyitKFDt6r4emGxFtPKZw3mQGvxMFI3/+4ZHH+z9bQlMIxAQFQCZdRkcSNpQ2LResFzyFtaipKPb/0KSD0tt7JWA/dec6c9yUq71X6Z7xwE8UaAiG0EnZ8pE2PLQC5rWzzu1HsSR6SZdpsBBsCdm5Pxn9O9heAxl4EDGrar4rF5FrUJJDI6NVk5D8nxS5ysMAEUb1etZylDvH5KIEALyJthxSQMAD82oTXwyFVwpAOdjGnlJcMALgzKKMmf+nClbfCcH9bmksgJ+hi6MnYRq6LIyagT1+jKkX4YQ4pJVbzTJcfjQZX2L2Jkgmfc6dzA7mPIeeCQcBAx2p+vwVIEnMWp2WZr50b4+V94PdNEnLuR6AAAQAElEQVTHMkz/nqVoAH31vupBQPBHT0tcARAApgqQXSWDhFLouD9ib0XOS1DmIWa2Y1r/yAqUGTLgkN4qELy3advLnBZoU1EMGQX126BRh5oplbCXzMeqWgYC2t+19aJaZTHxewItPtN16LMS/sh6cmVgdUX73ReNyy8stnn6t3pP4zcVDk4LAFfKpj0AlM1CCIitYXlGXZQ+kXp4qs/RkR8s2IEiIrZlrx3D/8scAGAu3djgFefuSs60dq3zMPYGPJPjZUkPva/EHK0/MKcKAFTFZPzg9gsZnIEBQWE0rYdNzAuqc9wiVp4tYiSGk/IDK6Z4264KANhyz3xB3QVf9XoAp/omrh9RtqhLNu7YcV7cexp1S4b7r+vPtYifFCz7cGMTfgi9kf3TMCwbbOfmbBugjgM5OqQXFgNYLcsHalQP65jO0bVl2ImarzTOsEsFK5rCOHuy8WF7tWp9SmggNyBnzVwCGkapeG60wgyIEPYPkPCqKrgiaeBpFQC+wYe/Uu0+FtCJAgGSEKMlmAhOi7qHCgSjGU8Fg++BSc8p43+h13IboB+MKI/e/nYAESQdEACcacPaxhFd13Vbz8jA3UDGCQTso6oqul05ViZ9aaQlKfo8I7ruwFRDNpMS9gWafW/eBEdfigoAah9Ty3lsdYvW2H3ivoP/z8sfTbe5BxAiOH8Y/mokANAEZoLs3KhqZdAGYpQe6t6GaQPB6X4sTur7PWeVMdYc/581TTpn1M+i7dokH94I/z8xhctOMrLsK/1Ob835nwhqw1lnZThm9KWe6ppOWZPXt4hRUd0G/QAeriELUnfWzG6lKnSRwUVpJvH9ebjpT5RlIVKvSj+M2RrSRVUBs20MAIkhOEcGV9ZFBB4aBCMAnCoA9FtW3O4KgEUr17bQe8SytsfCILAzEKCrsUZeCv55YaySdhhLzd/IYW6Z6mYnGmquJ7aYBQobmj55VKAsfFk2VddEMA8VgS/SqATB6lhfRw7ck6MsmtiTOmuT+l6Hgqdw/LA8OvW+d6oN2NavGYOi53SvkjZCQASAhlicAw/wSKGfsVJsqAQZppfwFV38WdvBeWo6Ko8xBr6gKDrzZ65NE7/cTCSfwf87gfnTCBwEpRWHxvUnqxo0ymSWZ4nkYUSO/YmuK/pFwKBeZlOhoAbL9xgI3mercgDMm9AMRsl0N6AB0xeoWQwE+QcCp35OBf4HMkq7oHKozCA4Dyo5pEFA4Is4fpeGbvdqSIyHaTCYwpsxDqxPwrZiNJqXhRE/a/PE76Uy01OJhW0K+tkPYIFOthujYbJoh2nbS9shMJoTHDSh7/9cD1C/KKrHpmLqo/aJSu1Plv1XbVodyYdWIQEq7TFVuTX4MdE5H9Xgny+47/T73yk2KIfPeZwJ+lRF+waXgKZ/2xCNv14ACKWhfTdAuysANwZyWMQwbxVA7WOz5jeOyVGgn2cGO7XDzuXwvwj731Q2CFOrE/H/+3YI7CnQDZmT+5MetNEcH6IpBQDO1qXBQS43AtEAOAh2DucRRVgWgjwGLqzqff1JH+dsCPAyuG4xCOQbBFyaflmIABVqu4yEyQk8QEBNNYET6wOgie5b5dkNUMZybEYPBllyK41gZ/6M2U1+Ighoqo1N8Eub+H0v3P/QAl43PPg4sOsARyernrB+j9+rrAyHvWIOdsvkH4B+vL90ZWeuakNBMMR478wNtLJPACbapM0t7NnUN3RRTwLK9Jx2I/VzWr5h2STg24X78+yTuJ/anNBNsxWALxS4CpRBx0roaBjsYQkDCxBacQzgrqPG613TR7ZLZclGaUVO+Z0y491AxqDbDFnm/qAhjzw52iuPXdjuBuw0r8+Pld2f6OfsBQGAiplp3T1pMfGcnFjyMPdISivnGRXaV0oAgEA/6mdCBogMoWwZQlx/zuGKScCjBVZpc+LEXncUQM8tADzIAqr3Dc9sJmCqZJkFVM0pReJTYeKfDKppZibAN3yt67VqOF/W8gTN2IWc/ns97ChYlul+5DHUgqQ1tDtmPZ6o7M4qANCs5QEf0Lk/NKbPG3uofCIXuOhMEN2dDeMw4HZlW8Aek0TcydnUIMnEFiMl1qj+g+xvtEdZuAFw1qDhlzb92w52JEnIncH2EHgehIbrHcQ0Sih4UtkOFc3aRb3XzSBTbyYAAP3MGfNnyehdRXf3q/YzT5WNbqj0Pynp/cjKONBXNtw3aguAkE2oVQHJI8TY3MDq0ZqinKb5eyL2FaV1ElRgNGOPbTAP2IDkIaS0tjIsNma7p6esD7Fv8BlBoCz7IDrd+i0JQVb8iV5jbWT+uK8OV/oSAJJWAgCNpSPhoHPKjO9KKsY0r/e7bLQ85AYadZRoDM3pBs/rgfUFIEUZssVHcjy/KLih99MLWV41qASo7LzZearg7JnwY8x7C1MmTId+0bXex6HRbwkC/m9cgZRnieqBVau+A6HZM+8Cdt8o6AxrLgR6MAGoGwgC7bSKLYGalX9AsgO5knbBP1XL+lFFPq/Tr/qDDTTwjYFUWIBSNiVCcNtZvbdlVQPzVsE8BJV4gwcMeNGaO+2wOzmY14J8/su0/llmXqZgnLddKvgxqc4ily/CYb/PeDKbPQX0fhI5UthhH1JYN95DY0VnovfL+kloykvCkYcy0MR6qe+zpnPyP223AVrw0Vo33yexYCoAVIbtpMfT99kzPTD8AzBgywHAK4DVEk6bkq0hB90nxz0n532iC9QoJZRqgtHu+Yx1aBo1nMiRMP/aQ/2TMjsWlPRSac/aSxIShK4OrFEMJp6VAQeSAFAFDBlDbs9YWDgDl4/g+dnVfQOjR0qg1f3CYM1AYbCjnuq97eiswBCK9njzCmCmIAXiZqBSF4Bz2fB7K7+HAsC1nOieHjy4pWidtFMSIm0obCTA5yjPDxvEQ3E0u8osZ0yXpmir6kbu2OAXkAP3p5eMZtetJSV3pqC5aNPbwHaVjBKMRD9jzejFSFWwNB7lRc4KQYABPdaYDgQyFOhrsU+g2fdHf4EE6LkGxq70nrd0llmbGpvDjTeH8RcQTdYEt720gcQyBIAz2wlykLIDoK49lNlSbvfrGx/qoE/YaH5ZpoNhYozb9C6SFtsNqoRe6oEh22MwqPb9irSKXX+oiHuG6faycQ8J1DRWB3WtnggSQlUzK2NzGU77xmjDH+1rnnHT5L0LGEJITQOzzgsOamXGhPNAMKyd1X+oiv23qkfeK32IXj9DjVqfriuDXzXH/x/6uGYwUDuNJUZIw+ybwm7y2ADgo/k0GBgwIPsoi5GtjSs6n+o9f2qgUuFiUdYTQaelxtiOBwb992M5jl1r7PSyUZkiVEgW7tOwizk8mCP6OVA5XX/nUg/eUTAl7OeKZjbvm8YiMEKrcBC/Z3+w52Bdf0a5NC6Wb22xPH5uWhDb90ouJ4063E67rVMB3Iv9NwoBwVig7D6Qg4QSCWWuLOYB4EYP5UdFb8dl6+Git8bU2BL08osezhs5gTzXT8JYgv3zQe/DJ01j9va1Fs+xrlF/oNNSMYGuLATkHPJkLSiYPwM4FXsAgR+TIOu/NoXTIWsYJ3IwnLFmKxjvh0FmOLBp4SlliVu2M7rXiAStSD4My58sWAN4qiTIh6t/7itJPG6GHv5QALi1g3ss57+tB4vmU5HL0O8zojEBoF8X5Z3+7M79vsYYD+uxSqr/37Rpnuk1mOPN3JXjr/H9/6nsrayrOctgqHJ+MdmFqgLoE92vpYwfWCoBvifnadious4QcnbQbQAHsX0PRtOq3nMrVYzLTQzpe/xFz8TPIhLQJEbpNzaJ080XQa2rsiqT47+z5MHP0IMS0G4PZe9OI2IqctcGo8Ax242DYWRAfNwzPj9NsNMGM8sTOV8mPM90vWoHIS+7VdCqUT9/0OuLBQAwyWi/GzAZwy88FPCh2eeQpbE7YFrBwPnW/vP9IeRzhO22LKmismYVJXMorRjMoIoy1n7h1dNWyVOdUHlE+6Mh6jdvagBse2u3kZyzIQ6aMSthG577GGjwByV6mJgJYBk7DIcylEPhkEy/HqQVRXCgH6fjpf2+4drFxFgcLH+AFwwu/BgjwNJwh/XzsyigOAXeR7SvDeyf/ggOmfWOVKtzVrG2IsjmBt7uDp3K0pk23DvfL8y9diYRjK8L07aiuc2qyWaeMYbEoCrOmmgd610/6e8YKiSj7HWIsc+2vKEG/I3guXZv+8Jc9uHIJs9dGbghayaa0ejaMKrlZckCQJLCj15W1x5dI0b5H8LTPUOC7QH99UhZwfojA4CPcZ8p4OwEu34jl/t+LrffR5rDfI1zeax79cKapFkZWWLV+gRISnzSM8PsRigiR7WArtONLRQ5MAhruYVnDChoWGd0SQ1MtK5+0tc/B9LBvWyVQA14Xr7je92H+TbLPoe+6cjO10nQ28k8AFzphzHAQilZ1qwU7ZhFw8m2bJMYVi8IkKnx92SN53pg/q4HqQYxPMY8ADDMsW3bn7ph0UtRBt3Ss+4TXcc/2/YuJnuzMCrDUasuEA7DmQNPOTuIzwlaVADANLUz8DfraT12YGxW+wTWTe2UPR8omvZ69p9YACewvxATcLnNC9/d6GdCzCH7PwuWFmUeAGo/KLFNVNDwgFzaTYmqh+ElulAf9LCi13IfrZLsnPLY98He6cFEBpamWyv4IFTbXWWMX0zYq5WlNr1sDgcROOnfVG1t6LmqORw1Z7eV80u/acyGxKgGXARuWD83zLS90oS9cap/x5AbPPRhmyKGQnpfZeA0xfFgkQ5ZP9nuqCmXAlH1GiRUMeYP2mcsfZkrge6PJ4wnlijiK5qmiDfjsMimYKp46YGzLVMA8J2yg3KqLHAg63oI9wwbd+CDZH2TuuiztqikGSMDPBDk81Yf/UGE1RLtYQu59yfWEBvSA3ylLHhJ923KaJdhddjstDDwCrDosO0t+Ggb3ZgXCLVamBMgeJFUHFrTmaUwM7YPodLgnADvk8z2Tt9rKSX5gE7oz0G3WyXYA841b4WWmzf+z4zTR6EGLTX0mw0AlKn7egOMwJONlEEbA6NRO2UDMix4QU4B1byHjIeVTBJdkD597Vv9uRU4iADw0YTfag4iLvp+/KJvILx9nYcLwYDPBId8ozPh1MnHGI1bekZIVCzZZC7LOuolH+GcyrH2EJCJsqDouS0vatZq/+eJ9cieKPF4p5+V6Bm57sEAMCbHj6owiW0Z2I6gEvRjP9pyqKu8AwANK0TKDqwKYAdqGS4SxqQlWc+CHqCnhn26ct5D5pK/LA6hHBvUQwnc9BAc5vtmKeU+6AH8Yuv9eunhy8OQA2fP9bEell3DvBnOIliwb6D/EXDQsC20J1MfMtGuK9s14NpOzhCC4rerB31JlQvlPow3FsSEMOx92SozAnOmdzWrCoYJ9DtzLCGLqZusYrg5zJ81BdhlC+jtNp/LYvDri+ZOYHflHgAweM5UAhM2HVwm8/J8Ug/RC73/Y2PZ8PDdTghiAwAAEABJREFU9/75e27ArmG988oqKclRkUx7CHE69FTA8T7pxarH2PhtrPGbNHjPwNpZo0m1eqazgNotJX8rOi+cN5aHsD920CDUc319V/feqaP+OUHL5Vd8RzcLQA50/ph6biSAORwEucGnpUlwNm1Ogeq32/oCFUuEWSz10hrmDH+1G/7B+bOgC8bgnkHzTVurQw3AIQjEzXXA0olhVQGMTiP1gPBbMwebxm0iR7+p7J3JwaV79gjgkA4VwTf0/7d0Qx17jZatUbEd6t4zeLdnQodryvweSxWFhjpiO2RhAo2r34PUSr3p9ErwvG3pbJyYzDT01qc6d2Hl2+jEK7MDyKkw6/PGEpZulI6oWK9lRvfpG7HG5m0VbDuNpICqEd4/MwCNohh/sFZ/MZzong7hwgMaO2UwpjcZfnmvA34QUD6rTSxhuNb329CDMqKbNGzSv2H2QABApwXZhy05o5MuzLLKYJxNh344w9Awz/Qg4bhZ3YhzbGaFI5klsAz3c9hwZSAgKmqfT/Gz6PsQcP5MD+8ECp/X9t6pcu57/zj8ERtupNkMrAs7iQoqbA538lntV7BHRZhdv68Cam87KwDOq1M/Dy0AABsWFgBuTJOdUekyzwQkpuk9rKC1rIzpRA8IjrcR50smeW2Z/C86JNf2MEGvQ6sdIwBsKAAwMHTaoGx1tObNnSkNToeEcLIMZF0Z9XKsBaKDO1scaWKT6vQe2CewbQNh3pNIDHpJDAby/a+c21MlYxN6AUWO3vP++1IoqyPBmYVMQcChR0WPhffYSdaXwvp5pUoK2mdZBlzTRN/g/3N+74quAI4tABw8pgwpyKDlDdgNf6oHid2q0O8ecsDe7IYWi946W6P6dIjQTeqz/4vs9KYpfsLj7bQHqVONrOpCTg29K3pbn5TYkCiwZKbVBjGL5mfMYTOoiOosrDIcbPUBQgZSJbz3DwoAbK1CwZLd1sys3BfABo3OWtH/WxNk9Yten2y1pQvedYpxD/sVJJcF+TDxO1Gy38cHBukd0ZehOis8ABzpgMzpgTkPHGi7myahkdnwnldsaQyTuETTRqAg/v7KGjFcEzKoa6sEgAJoRsLueK8bip6Mf+9o+ZgzbqDVkdDs2krFF8KDvUnrmXEzZxyJZmCWMQWWVWXXMMz2reHn0hFurmzLBPlnfR/2WS+oP/BMv+e8wVtDdSAhmr80r6f1PV4JGhmz6+DB5y7oY5T9/ALPDSk5W1UA+JsF+zL5L+8bsuHNA0DL7/UxTWB2odKJPtTXhks4E5DGCFq2h4jG2mUT/QAfEgM+utT3Ruu9agwpmCfod8D+Qe8fim20/C2EVq4NX0W2gWE8Z+NAIuD+NirShqNlipdp0xl9L35Gv84EWfqlUTA9GFBBUMEADYzoedyVw6e3cWq89nnbkQBDCTjEM2MSl0T/ZzgQrNvV2WWBEj0K3luZ+1gkg+MGYT8X9j9ekk1fbuD/+zofTP/WvvaogPuYAICkLA6NQEAJ2e7GSdIAD5pMDqE4OP6MyTcCaVWDG3WorJ6HaVYBYND2Cnw0x0/gKTN81kvmgnJg9TvKgNcFhzBFPNviIBYMIQYKn+rzRZEJUAFl2BKa3314u+PEfdYnYCPYgr7/vH1Ov4BAcN/7HVM1kej/bdv0MMEAPjpVdcvQRI4GS2pSv/9asOgFRlClZDRmNK0+qTr1YdGkHQEAxsKB4VK7xj5At6SMNmIZ0ZDNBQBj0SBs1CmT7VzLwbMhasgaSgN6MKB+IvbGz42N3+wbv80aTBeWzDCkh5Pe04PH2H3NibRiVAJoEY0Y1ILiJNWA61HVy6qBLRkgO9P335WzYLp1Rc7umaAtHx67zxf0yTmyDP2lvi8khnc6v2SqvI+yOX8Mye0lBXauSy2gJyVKXrnnzB7tKHncMMLIoy9EK8ZhS6xp9kWHgxIKLfIyGhAVFxlaFSJxF8YIacQcDjq2/zujh21KD9G5rhONXyCHRumn0fI1GsM4MqCVQWt4enbbb/BIX4qwXKXBgTGqiAWrru+sdzRgu4R9biCkigIlYYfG/plVAJszyDLR90MPydk/vD9+PpDRrJ7zqYAuCp/eFSoR5bspATTEvRjU77qgZ/OlICC0/stiPjB6EiTaOxZkH2VZOGgooZs6EIy/116dYGil/9n42jAx6Ak0g2c6XW9Huuvgu9A/UVONA1/5DHxlaTRnT3TGfQYGiQaXVIB+2coe4js51Gf6v4uqVBkU/KQz5YHgpgGnB/PswNhFV/peSJpDHUU1FG2rSYMw3agqEgWABVUVLCeHLurDSmdtgjtd62lM1/WZnvm/qAJoBcrL05zphYhguPKxWoYAcC1n9sEmYZ+UuPwLbUQ4IHTNK1vIQkBo9GL7GP+pSviKbh6qnsBNOwajRSun0WiFnQOE99Fw4ydiCz0XjBPKKjRjUIdHlZXuKOPbVG9g2CDKRvT7/f3jUOCRfwqURdEDmtd7WNZzMajELnxmEL4jk760Cev3ukZInOC8gEbbSQN3uYd/iPnjDe+yGDD7nq7fZ2MbXmQFGWcVAKChTerQsCyGxRtlaKjUMw44hxz+93ub1GxmyM1L6z1dnx2DBBzTg8MbrZwWQp3If5DlTtgMBzMgtwHP/6FJXLc+y8Rp2C7LyY7aDgv2AaAt5PThap33D2MoscGzAT2jU3rh+BdtdSrZ87TNv/Bi4p1KoGryCdP6CLQ0FixVohIp4vxDb0X6mk1rr/T7ltHYZbEnn+S6/5ldtywCgK+1Q2kRkbgR/YxwErasxkF/qt+jYuymmxaiLnhuYr8/WVnZpTOipRtBnNmRPSULQKFfzInOBlO5PAuNVAfVYHjsqb42rer0o4m1wSQDXmmEfcO/gQHnlNhjBYA9OZ7Xeg/sVKBXwEwDQYRdyazIZKDsqb4PDUwE5oCy8ggCHmx9puGlbfgaSsprzHowk/JJ5ytTtmBWPYBT27K0bfoqqGOWtRkc2qAe2hdGA4XqmjR5UGEFJcGwBg8a3ztWAOWtAO5r9oNn8znigiwdWlOm+UQVpTdVGzUGtqBWLwtn/6jdAv9S8PliGXuj/SofeKTpfaJnd1g/b0bPw5w+ktV7z2DGhqcGDcJiFSuqtx/UD/vRYCICUB4UaK9WBvSenwny+bPuz2hSXqsG54pFUZn2DbNwzL6EeD/oVHNAGh2YabcNWAWA7C6qi7WbkVh53+i1ue/fRuffOc7f75lr4LDTYUcP67Zx46GMws4Bcwca8pWNITyE44ImipzIuZzroE32Mlw2aGJtTDmn9bA8kPHezgOoakjvc1w/e0aZPT0CYNNF0zSCxVQxHax+o0EDfYIY7OUID8PKcs7/U1sENF3iCoCmPZL1myl7QjKxrDNzFzmDz8xhKOvFdgMTXZDDpwxmhV/aTteHLDr5znPyzdzXu0AChUXwQH1nSoycOjlljhWhOSbo3XCOHijAstf0vdlNDVQJpRk68kUdaMinof1zr1T996DxDDV2XAnerE2nwqP3yWIC1XbQL8lLPt7pnhO63iuq6p/oPszYvFKZDNQAYs2ewemwEjMl12R9AXjjb00Rc0IHtBMMZgOTgGxwQqgN5k60aJg7VPBsX5i0EUAo8OiBiJZMmqHRMzopPJsBsj2TZv8kyIBBQxRGGxnMCisF4BmqYdhrzAQ4VMQkLXMDZN8IIwIxIWGQ96AYsA/yzn9SBbBsGv8DSTmZP9CMkfVgGhzouNQB4FAYJRKya/qlyiawlGY0sSjRz/X7uFAbJWyc3G3/5G4ZxeVuA2cHU2bSAsCKOeZbfZ0ZAGfZOIMIg30Dfx8Iimr1vW0Hg4GDyijZZSh4GGbinG2HiPg5DLkxLAaFkvkBd/w0jZkhYP6AbDbrKsAH2CZsU9+3gn2eKFCh9llJymVIku+rWmJHSG5qAQM5UpcmbCCEkpHDUbYLnyYYN6qHdd1wXH4/HgrflRqtdy0Ul0sCx3lhg1DwuFH83FcAYJgMlg2Bw504xrQx0BHOlolcto7N2ywBsBDUUVhDYa+A3yMN6vLnhFe/Za3o6AwGgYAdCH32DHlSlZX1Wd+CHcrP9cL5e/+lbMbA4ZYN/0GpT/KAzLIOAGQ/tzqMX2zVIXjnQ7ojZbEhPZDP7QHj8KIOWXuoYgCIASDNfL+vY+hncpbMzgCdAKPAuqHhulxnvag3a11TCInjJwouYMhMEntStm8B4CFLCwqJJUZX5ujJwnnWvWpIjEKbNRWazH/JMn+y/3VTcS2r3SpIbwhG/ygf09K+33ZVAFfWDN6xBtGEia91QgBgKMf1/Cntr/VAkUVFi1bPCALVFPnmjzpbSIjPijK6ahRSnGhYBVTqzAww2Ai/Hw0hponfG6+835hKPjF8XyWQZv77hRCWZ9t8BMvOCgICGmG71xMNeX0r/P+ZIDMCZVnt0kg077JU/axnWV8MnzxkafwX/SKT1pgpM/8Wo8QeMuf/7P+0d6bNcZzJEW4cJE7iJAGSImkdFq1Yrxz2fvD//wsOr63dFSmeIC4CJDA4BgcxjrHyCaVe9QADYI4+KiM6BuABEpjuynqrsrKyLGvoe7xjCot0IUYgwPPAKyohTgKjicZ/yiY9mTpGMdPQ799NTOf8lYtSUGayU/ZUj5qkFFknDUZ6W0hIO5m45UlK/fu7DnoR/N1ZdUEnJkzenuk0MG/7nYtW+mlZX4ZhWrx/dm3lZ1/QTzbEImJNNxw1zbIogrJkkpABMdbIMYrPUfa68tBA/ZDXKyDzJplAeYb++23issuOX/oDU8m0MY1Ynw84t4btstQw9ARcbYKMNO0VpHMFRZI8+1J3Frs8t/WOy0aIRQv+mUmFDxX013XRAO7rqt1+EsCFbqJ1GyrBOIqsoQz2EGBaiiYcE2ngsZKPpl4g0A28LOITsZQBsA0ni2ezHA6dzBSgLFpMZgymbAVpS58jgaT5e277j7kYYmP+hVWpzStURMOad2Gz2n0F/+9EAN+KOG9qzDcooJz8aBO/ZP8HyaBtqQiAhjCj5Yv6Jvf0Zo3akbboGE10zy1laNt6MDbN6ZDsLspBUQ7yclCKTsGTnhIZOydnCGA+Cf40j5eNBJCBIr9MJ3wZ0By1P0e5c9qa0hAAJHCSnAj4mHr+oAQRNJozM857qrIPA1+UfopY9nFA+B/UE1o3K52+9xf7fQLgOHvHlhmzvBoDqSJ35a8qB53rBvy7NffC6K28Rm/DQqqq4fXchrCQkO6b1JFpXJ8wJvjPJKZtPrzlck0UJrMqobDEqGlBHxmrD4QxeEbfoq/NygT0Mu4q0H8jfx8y//tm71zEsk9mCSJ+Py/MJ2lgu0L6SQCoAi7MT2ddLDcj1uZNLBNQGzzRA4e6YNe2ijG1N8yjcaDcIGN3szZe00lb+gLeH6BH4Jf3ESAF32I2o+SGX+ffJqlBxvpRvYlXep5ZDH/rJeVdAndPluc8l7f/d4orRR86vbCeyp6y/xe63lvppxIEkJnsbXvFRr4AABAASURBVEs1rjlzDmy/WWWCT2Le10OzK+ambppZ7e4qQ7hAIA+uqHP1kPcOuCjh+OrGu3ZC4EJuCllMiBD89wmuvtKVgIWZ26yJPFhr2m95JUNnDLktJWsd/1k9gNmCZ/6Z9XqQy2+JUN+Z3UzpCSDPMnpTAw5TutEe2CKWoixivu7EMMNif9H39V7+6UhHcWcMEggSuC4JgE6WDeDUBq04GdzpoBgi+FMG4mTgTWZKtOzxcFO4EyVzG8peKRP1O2BBaBMSY3yn4P+9NXxnS9JTPFPg/2RzGTtmOzMwm/hBEQAGWdvWhJpTGWXZGl5FHtLohDE1nab0/fzVmm84+g1y+1GgXsgbsqK8QKZ5kFg0+KQuUlEsKJwgIAB3CEWyumfOoyyA7ycmzYq6HfD/rH2+DHkhzigDThQL3ypZZNkLDfWBxYpBBVy2hu3qG4PFySDKGvwz/d99AciILcIesWbadRbLBwLdgnsKH37PxPOmcFMfHE4NfnLwwTIUN64kgmQoC/mi8pE+9UEggEcigB9U93+oeOKW2UVHUxk/ZZ/tZHfEwDDIEwD+H6xZxJsELxQaWmUDHvCZmcf9Sd9n+/vyEhhH5SgHRTnopuWgy5AmGK0blDVTL588AuBrcyLwEmevkhx6GyiZHpu9w3PL/Iu2zL0TOJG1FOzZ9PVeZICH2kAxyKybrKFpk47vFSQfmXytzPiiLOVHqSnmTLlBLTX6AdEPuE0/oNfIs532YE7gSjP7dGHMRR+HvO5Jdt1e5/hvCv5sGSu6zj+tgpypEgIBrKtUfDKMCsEgTwCuitkzWSjbedoMX3aMqRm1KlJrqfH93oZpYlo4poW7nRYeBK7y8hm5ZYP6NmCr15JO1u3M/z+k/ed0UmS1j+NLjtXHmmJgo+oE0Gnb/WurO+LVPV7inoCrg3Al/EHf75KIYNsWPPhu2UBg2MgLQIMISqmkdVLXI2X+lFWf6jlCZFEmHJkV9y+W+R8kKzsHimEF2TOdADIFQVxCWeC8WML5gMvKQfN60/+mYQ+8PtpEEM3haA73ozlcFowkzeg5s7X4VoH/uUhgtUQZPyCoN9T0/VkTv2sK/pTPWnUigBMRAF4js3pzF/XDQJtctjfbMaYbeUE3731bM3lm4/2hDAplUK+VQWVCK8fZc1kl4Xbg/3fV/ZfMy6hsGNGz3g76PykJ/JAj/czqQACuJW4q699QOWhawZHBFGRoZSQCJoYzvR5LN920KcwJnQSOchZkBDEEMVSVGLzxTMkHT6PHGqx8kixyL2NJ+MR2LKwni15o/A4t+GdD/qG2ktPASwv0rMZjpL3Idq7d4p5G1sf0vbEic111wUayJzUIIAigygTA8OesTsePpOl/KpXPVyKDxZImgC0lffj6/5JYPdMDHOpzPiwC8G8aWRQnAyRfJybzKjtGld3gJLpsO4Yzy/6PSyRrCwRuA+ZnpqXqYX3j1yKAx+ZNVJYBrxRNJXdrZvmwKUJAXjtUFOEEwIJ1thY91g9syU4CMyU/BVC7ZNw+U7ZPCcxH8BvJ9HBWERIM1BsjSdDHSXdVgf97lX6e6iTAMpeyJURfzDMJu4cXOgFsDsrnv1uMF2hA4lwngQ8qB03YUuyib/XpBtzEKJ2+0vc+J5Jb0ve+oWMjuuE2ggCCAMpOAEwUTyu4fyNDtyd6Fgj6y3o+aPaWKfhfmPdSw4wh/1e1/50iBf+iEAA2EaxG2xQB8H/D9rVKYD0fazKXpBZa0I3PlqBAoCqAACYU5Ns7e/9TUk9mgLgQT5QNLTV8G1b6Qf69MQyvn7IQAJ3wY7HkG9v6s2oSyrKskLwMDLvM2ao/mt3TiaEXS6FpDseSmVgyc5slM4MEKh+UPjPK7FdU7vlB1zc288OfL6Py70LBf1/Bfk3KRvb8ktAFASQE4CWOc7Hnum6CeR0PH+jP0BQqcz8gMxLDZAsCZBPTlLIkmkabMpPDfTFKQlESKmpJCPdOZNATCvAr6u99raz/uco+8wVJRG8D39qGw8ELVTK2VBI6tZ9NYTBeQBY9NL+c+yKDhwqWWNSWnQAcY2aCxwDcshpiL1U/xN+9fQOFl1B4CRXJSyiFBzj6Xezt/VdN9j4xA8iRinzP5zqtY/XwP6pkfCpa1l9kAmglu0U3dIRqB8TMSIB6YhVuHkpdHJMxv3osQjgXAUyqRzJuCiGspWPZTCyb6ceymZsMdo3bKXZJzy5Gbj+KAFZ1b3MCLjPOFbP2bOXtGyVvm0Wf7SkaAWTGlofWD2BCeMyMoKbMt7zMwECOwRiWfN8zr/UJGyLZUj3xIGfHQOwZiD0D/dgzcBmQdnL/zutaUul2RWXcb3Q9sjWwZceFns9dVSrayeorPavbek4Lvf+jiAQAWJzwxpRCLLEm+5+sAAGkoGmWmfnVQxsmWdO1oSt2DMSOgWHvGBg3YcNTs3JY0b27onLuikiibNr+q1bdbsnk7YWuLevZFS7rLxMBNBI9PIurR5MjZ9mPkXkEwFF6XjfSIxuOQ0E0qprjge0acG+RQt98gdJhJKfsw37vGQV51jV+p4C/ajJPSp1lD/4tUy3uSazxs+Ser/VMsiazcI3fMhHAiQW1SQt8eGi4tjjddVpW+E4BaqmZDcZM6RQ0q7mBdWUcH22vKHsGwmo6rKZ7ZTXtnv1k/Hj5rCSlnudS+9ADqEqzF+Dmu2sn89e6fMF74XtzRScAlC8nZqh0oYy3ZTVzbsoifz+3xbgeqDE9dA/1oK3Z0ROXQWwm4iQQJ4FengQ4cbt75wNl/d8r6C/r15aUqNypUMnHyz7YPLxRXPpgpo5D2e51ExQ9YNLUPBHbnphr5lTiE0RTuCo3Woq7eqju6ViNNPStHsSR5AQxktMgLvRxNFBIpFn/hO7BZZV82jX/P2dZ9heVfTgZ4OI7XrFn8ovq+5sK/Oj9afyy46MU5deiEwA/xDP90NmrO2ZNpcnEZ6dqTWHg8jrHlElnR0SIH23dHHsXIAyuUtyggaEglXXe1X02p57UomX6z2TrwGBXVXGuZKqhkutbBf6XUv/QiyuVEq/oBNBpWvhAjPt3WzQ/rmNpVQmgE8ZFhH/Sw7mhTGRLrzu2fpKl1BzJS3WzBgYCkqkxc6md0z32RBn/ipWA2N5VVv+ebuAN302VfXD4fFdEk7cqEoCXgz6LgSlzTNqJoIwLo2+DSTXfliS/29JNSnPqjZEithMsnQkE8kAZcUJBflV1/h81zfvEykEYuLXr/VUngG01el9qr+8LPWeNIix3qToBeDnoIKkrkoWwP4ChlDrgjmmw7+tnwS7iGTOam1IGw2mACWNu3CgL1bMsRKmHoE8Nf1rP0gMF/H9R8P9Rn1eprn9V0nmkkiruni9FBDR+C2v1UCUCyPPdxnb1jYL/hS1gv1+x+YBu0Er8V0b18UM7GSAZ3bOJ4nPJ1mIdZT3WUbpkmhr/XSUM1Pk5UT9QcsWilkkLjGV07bxu1n+sEs9raf3/oXjzsWje/nUhAIyXjixrxUXz2Hxz2jdv3TCqTH9cDzMSvUYiW8OillkLVAvRGK5HYzh9r++Yqo5g/8xM2x7qVDml+6oOidWIyc8/yOKhbcz4V32+J3FFqftoZSSAzBq/eOTjRULwZ4nMtPmL1wGjSTYHLlT6mdeJYEYPM7sJDjW8cmQ/WzeZi3mC8s4TuDzYbch5ZqZ1X8wp0GPX/HWynrEuJdXM7FX2NNj1WqWfX2zStxJ9tLISQJ4u96O+nzkpFFo6BcypHk5zuKpH1m5KQwvK8Mb18SOdDHZ1zP2kUxRy2xOTkMZ0cfmmi91CHZNBGrfTel0wixGsGzBxm7cp+7rg2IL/O5V8/qETwE5ix176uZqyEwAmcQ3bLUzGf6zBlH+yHaOlfrN6YDm9rAd/xQL9Z2U5GMztikxpFu+JYMNaonzWEhdmlzKjYI+OH8HEA2X5lHnu5axnrMsJOlOAP9Az8NbKPsirvexT+nhSdgLIFJiO9MZBAOP6/EKBv33je4mkThlNZqZdNIi9tHOo5dUPRAJbtpj+kwIHJMCpIK9EVPqHoQIlHr/oB82aNz/7p73Bu6qT4CM7Kadfqw7PS0vJ5L4C/btksxcWK5SdK4EqEADAO7+hAJaZVnlMGc6Csp66zQpklzzIF/q5nOnnggJkVw/DZxHAvr16mYg1lfQOggj6TwSp7Qc2DXdseGvayjuLVue/p1/nNED5Z0ZJQpViQjdoKamhksAu31e6WOl4Ulat/2Wo0puNOqgdoDK9aehzT5XBfmungcCvoDfA67EFeJbO7Kv+yX7inaRMxHaySj0cBYY35Tnx4hC7aPMgj6TkeazAT0IESfDKVbcpeieAIxv0+m+5DLBzgzW1lZuVqRIBZHqDyEohgjGr203r4VhIVBF1BqWCCWWEeAWx45R5i23J3+gVrOnvcVLgRIA6Iq2TpmWiSj1Ifczw01fuWwI/S9fJ6lcV8B9Kyvm1+mDT1hPIu6pspHhV8N9XUvNOSp+/6drXRdmzcvds1QigZfXpc2twfjEXwxk9HOzfrWM5qNNKSv9ZXCjAn9oiD0oMNBIfigA+6UHBfI6y0Hki2T1LSkWVy6h6AILxWFLe8feILH5aF2UdH+BiOp5FQhNJ7ToN9nUK/l/sHt1XD4x1jlg77yqhaVb5Pq0aAaREcKBsFesIDKsO5J/T/rzuBNDp4Wdht0sJCf6P9TNEJURJiH5Bw5rGnCI4IfhC+0o+VLcEZR3IFrmm1/bnTMmzYLV9v2ZtPy/3fZx4fz/le6D48EJKn59NBHFgSUxl79OqEkA6ybdvCqAzBaVMDwnBLR6OfFAaQEq6YJk9vZUdPTjeG8Bm4khXw04JafPYFUVZhweu218bNrrJrPNWK/rPmGA/Y0F91hw4l0y6yYpQTgM0crmqtpDltkAu/lllzTfS+f+XXpu6p0+qnPnXgQBoCpNp7uhoR4bFQ3amB4vtRVX2N7kuPDi5wR4B5YsemBlTnSyKdPcSAjiwi2GbM7OoPskpG6Uy04sOr/yfhvGw5kkmqbHn/Z6X3AjQDGhR2uGVMuU9/Xzx6lm0NYwL+jP8vdEc1Vfcz7/eT2eJvcM7STxfmQSa8nGlM/86EADgTTzU0e5YN8OIbog9lTRW9XDVaeS9W3QKJJSIuJfuKSMl8DcV1JnRaFrwJ9g3dGLYtXkDCAHNtfcRznM+HuYcAveXL1DxK63pQ6SUdtiu9UDlmjs2uQsROEFwMkDW6Y6vEeg7gz0i9AV/ltLnpbl6Nus211IHAgCntiWLoHFgi9TTYBYngd9OAleBzJNTgAdnSjxfOjSEWay9JonpZ9v+dpL8ecpGp8nHZG15trytPpd3CPoE9vSicetafd+udV9SzW/MwNBVOil58PWwbebfjjLPb2WeFGwU3FHwb2f8P0nu+Uq/d1iHjL/OBIBnEA+KTwuz/CJTBkvTzaciA/mgYcm9lNbx86SfbuS3mzQtIWm015DJaRcXx/Y3Jo8MAAANLUlEQVS0n9Dp/9S6gQQznY4lEKPOIRufyAn87rUPAaxIrvmtTqGtK/oF/n/J+38GfntvuXeOFPxZkkTZ57UUQEwBV2bCt1vUiQD8wTpUAwgCoDH0SeqgVR3LZ+w4H+iMm5Ik/ZiWeRXRJGY6My3/YEzHxT5kSkd+0vAdyL4L2Zt7eQHX6/dpNu5Z+WiyFWvSyID7xp03XcZJTX9e5Z924hGKtN5bxLAzZE1Bn+D/3qSepTd1uynqGtiQiFJnPtHN0G4CfZ8semDpfB2nJPsFz8rvKvhNKhB6cE/9higl+a+j5d4XCfhym7QU1cnq2ssn3sDN0+N7Rj9mfjs0Yikf+pU2iF2hw7a2uL96c3/xfqL0WbcBrxe2xvFQBFHrk1OdCaB9A2QKFuwZJhug8TamozrZXq1vlj6dGMiYsfDOrikHpZGP7NT7A+mJIe9k4F/PM/607k5jlqDNx1gw3LN7xr9eirzSTdxbvbm3LuzUSOb/XsH/Z2X/L3T6b9m9UFvUlQD8oW8qgJxaPZsZgoaN1c9Z5hZE0BsiyJLM+CagVzNpbo1p9u9qorQUlIJg7CUfsvY7OacBV+bEfdG7++ImwALmswQFbxT0X+rjdf1e6Vc59gp1JQAHZQRmBUZ0EmCq9cQCAbMD8XMrDvC3Ifv2zM7r/XlXlnMC6Ebbn/YFxu3/ESQweBKAyI9t9Sm2Dq/0+aaVCLM61/0dEch+fXBdWkg5qKFAgrRxWjcMDb024mEf/MPerQoJdHrIL3v4R6455RtKscuVYv2En+zYDMh07wspfdZ0Moj1pgmCAH4fDNgGdGr7UmcVZBrSbOMmytE/lBu9U27cFBGAhxeAhwE/5R0ruDdyBrzeiRDcGj5gCAL4Ixgq4obKdIOtSyL6zBwW22QQBDB8AgjUC+j2z1S2fa/rta43mu7dUV+o9qWeTggC+D0B+PAICpJ9ZREfrSxEUzCWy/x+uUwgMCjg7dNQsP9J2T/NXoI/z3UgB0EAvycAv1mYIExXHZ7p1/f0+tBUIO3XWDQTCPQeSHtJyvCOeqd6P8EfO5Gjuks8u0EQwB8JIK/W2NQN90U335ayjHX5uLRLQk81yBT20pfbSwcC1wGJV9OC/rqUPR/sYlVpQ8lbCDS6QBBAZwLwRtOZmk3YyL4XCbAE5UzloGX9nZjq7M1UZyBAID8zff8vVvJB2+97Jpj1CFyBIIDOBJAlFgToh490k43akNGIJkNPzdTMl80EIQQhBCF0Twg8c2ySOzEXz/fm6fNGSdhRHbZ39QNBAJcTQB5GTCXEUhSMpzasHLSqvsCM+QkFAoHLwcn7TCWfDQ13sbP3rciA03fTJr0D10QQwPUJAKXQvu0VPdIN2b5Zn5tLpO8hDgQCV4MJXfx88PLheqVSbLo0qPLrG/uBIIDrE0BmvQFUCS1bgp6JAE7VFMZaeso84sMyYDiWAYFigowf5R2rQ19L4UO55716cOz1uMw0MNAFggBuRgCd5KL42zd1bH1kKqFlDY7N57hGBgJ1BSq7hoL+thq9Wyr7vNHrtkpC7T8bU709QhDAzQkA0KyiIXyqctA7Bf9tHVmfiRxYHBIIBH7FieSdH1XieWEDXdu6fOFPoEcIArg9AdAT4Bh7ooD/SSeDY7tQEy3JZwhved8wFc3iaBZXtVnsu6FZxOS7ejfMux+FT0P9tvaz1UY0e3uIIIDbE0CWs7EKUsCe+FQ3ekPZzH2VhOa1Z2BGhNDuEcR70pv3JFAsfNFzwPrOPUuUNhX8N+XcuabPGyKJdtkn0AdEsOlPsBkxe9oLnQQ+Kct5rcbwU5WIVnSN6jQQCFQRXxTM903W+c4y/y2dBPYU+A9N2x/oE4IAek8ANIeZDWiqubWnG39DBMD0YsOWoJ/klIbC6rheVsdVAVJON237rGfgg0o9LxMbh309A+nu50CfEATQewLo9ACcihDoC3Ac3tXN76WhBZWH2DcQltNhOV0Wy2nKoZgmUu7ZVaD/YIva3+nXPlkiFBggggD6RwCXGct9tkEXHoYVzQ20S0Nfaxfxop0IAoEygF7YqQL7hhm2oeXfESHsm4dPqHuGgCCAwREApnI0ww70IEypEbwsAtizRjImcyO2rD69AoFhgoDvdf5TBfc1yTqxcPhFBLBven4UdKHuGQKCAAZHAJ2M5fZtpd2+ZUJNZVAPdDqYsd4AZSGmigOBQQP7BeScOOY2dO2afw97eSn5RKmnIAgCGBwBdAKGcthNj+lh2tIE8WMtnVlSX6B93VNpyE8GgcCggMz5zEqa+7p/t0zWiehhy0QPUeopEIIAhk8AlIYu9DAdqTT0WoH/mUjgkdRDKyoXLVrgd7VQkEGQQT/IoJUE/6aufbNuWLfdvGsqZyLrPDXztkBBEAQwfAJwtVCmk8C+3psDPWQMzezqWjHF0D1ZS9y18lD778ZUcUwV33aq2IcbWcJ+atLmA7NsXlejd00EsG6KN6Z4AwVDEMDwCSAFWXxLD89H01FvJQ3jZTsNLCTloTYpxPtbvPe3TMDbCtvzfZVyPukVCfMn3ac79vv49Gd2PwcKhggQxQwQqICYhtyVTQQZ/oKdAnAc/UolowuVhGKqOKaKbztVjGx53/ZdoOPf0ucfTet/aH5YsZqxBAgCKB4B+CQxsroU03rwlkQOjM5zHdkMga+lHLWrnZWFgqjeCiJXpnH5rgsm2HcU7FHyfLCa/46tbowsv2QIAigeAVwGGryUh/b0a5wS3qs0dN9UQzPaTzyti8U0d/UaJFA/EmglgR4bkmObVkfVQ5nno70yxHWoMg97MELhUzIEAZSLAFoK+PQEIIENBfRZZf70CLhQDi3pGrFGcaB+4PSHjv/QAj6BHjnnpuScn83aoWkNYVYyRvZfQgQBlIsAXIaXJ6cbUxN4QaeAVfUIdvXxAz3AqIfOdCKg8YxyKOSk1ZKTeqkHe/KmTeyiLnPd/rquTfPlZ3I3UBEEAZSPAK7CuU4G7YzNty1tqiS0qFMAJ4V5lYIm7WI3Af2CQDmR7tqlP4Si58BUO+7Pv2e/TmMXhKKnQggCqBYBtMxO98Sko1O6pq1MtGKnAogBOem4yCCCf3mDP8Gaoa3PVs7hwpSNoI8xGycEegNR6qkoggCqRQDuz9JMSjvj6hNMapZgVbJR5KT3rV/AUf9uh70E/pr+WqD/oKTT6WPugyNTiG2agofSDiTAtC6unHyd9GsHKoYggGoRAPAH1zeU+cQxqo1D82qnLLRie4tnkr0ESErH7XM3pwv0Byh36P94ExZHTYzZyN4xGDxUHZ/FK2T+n40gyPzDlbNGCAKoJgF0ahy73vtMR/5tnQomFOwXdFEOYtI4lZFO2YVTaaB/oPaO66bPfBD0GdqipONePO46i0UDRHFqg1uBGiEIoB4EkLeUhkEfBsRwFp1VQJ9TWYhFNXP6PWYKmC+YFVGcJkQw2qFM5KWiupeN/JR2WUmH3g6BnwEt6vZH9ntIOLFlIPg3E0O2dAAsSjw1RBBA/QiABz0v2xtLVlc2zZxuxspBNJQhgjmRwIx5EHlZiFJROpXs08kuQ60qPOCmk7fp+lDUO3zOkNaB6fbJ5sn+UX+ly9WP9DUoE+URT6CGCAKoFwFkVzz4NI/PLVukTMT0MH5EfDypU8CcnQpmTHEEcVA+8klkvg7EUOXg72UcD+wEe7z1DxS4yezJ+P1KSzju1HmclIb4N7y5Gwj8P4IA6ksA3ewnOFMwSX2EyNTHFMSnLMjP2eKaeesppCWkKes9TNhJYewS1VH6sWOQ5NG6QUnHg75bLxDEm/pZ47LpenyyeTJ6gr6vU3RbcTJ9L+9E8I/g/wcEAQQB5BEAr2eXBF8CNM6jBPRZs6WGBOaMACAKHzxzAvATwVhyUTZKp5X9c+89pP/nvM9vWpPncwJsXjnHrzT4U7KhfIOhGgNZbNmi1k/5B399D/x530OUeaLMcyWCAIIAUgIA3eq/vfxAaeIgp1eQZvxpSWnc1EVODEwpp3/eTyNpT8H7CXnN6G6+5zS4d7pSWSYB3uWYPlTlZRkas/wMIQFKOEf2M/W/G6ZrJTNdKyqCAIIAOhHATerarjLaT2YGvPnrMwT8/qhJUekf5PUQsKkYy/n6fJ1ODeYshwTyMui8YH/eocRC7T6tv1OzP0x09mmD9zzn3zjL0fd7xh92DBWyYxgmggCCAG5LAF4WITMdueKVAJ32Fu7mSEydCPwkQf8hJYFOXzstF+WdbPIy/zTop6Udz/o7NW0hAB/e4u9fXFJeinJOlHP6iiCAIIDbEkB2y5qzO5COW/a8Z8E+r2HsgT4v4OcF/256AOmVJ9dMTwZewnFJptf4OwX+QGBoCAIIAugVAVwXaSOXEwQ17hNTIKUN4dS2Ov38NoNneZl3HjGkJx8/LeSVb1yGyf85fHYq7LNTBgQBBAEMiwDyZIlk1FeVkNKP+y0Hbd1AOZT32s3XCwQGhiCAIIBhEUAeIiOOjHioGXHdEAQQBFAkAggEAgPE/wEfb1kKkiJGHQAAAABJRU5ErkJggg==";var Zi="#e3140c",Sn="#ffd800",Ei="#0d0b0c",jd="#c3c7c9",ra=-7.1,Gs=14.2,mh=.2,El=4,Qd=[4.15,-2.7,-4.15],ef=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=i}),gh=7,Jn=()=>(gh=gh*16807%2147483647)/2147483647;function Hs(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function Yx(i,e,t){let n=Hs(t,Math.round(t*El/Gs)),s=n.getContext("2d"),r=t/Gs,a=x=>(e?ra+Gs-x:x-ra)*r,o=x=>(mh+El-x)*r,l=(x,g)=>{s.fillStyle=g,s.beginPath(),x.forEach(([m,v],T)=>T?s.lineTo(a(m),o(v)):s.moveTo(a(m),o(v))),s.closePath(),s.fill()},c=(x,g,m)=>{s.strokeStyle=g,s.lineWidth=m*r,s.beginPath(),x.forEach(([v,T],y)=>y?s.lineTo(a(v),o(T)):s.moveTo(a(v),o(T))),s.stroke()};gh=11,s.fillStyle=Zi,s.fillRect(0,0,n.width,n.height),l([[3.75,2.5],[1.35,.2],[-3.9,.2],[-1.35,2.5]],Sn);let h=2.4/2.3,u=(x,g,m,v,T)=>l([[x,g],[x+v,g],[x+v-m*h,g-m],[x-m*h+v*.3,g-m*.96]],T);for(let x=0;x<26;x++){let g=.5+Jn()*1.9,m=1.35+(g-.2)*h;u(m+Jn()*.5-.1,g,.15+Jn()*.6,.05+Jn()*.1,Jn()>.35?Sn:Zi)}for(let x=0;x<34;x++){let g=.6+Jn()*1.8,m=-3.9+(g-.2)*1.108;u(m-Jn()*.9+.2,g,.2+Jn()*.9,.04+Jn()*.12,Jn()>.4?Sn:Zi)}[[-2.4,.07],[-3.1,.16],[-3.75,.06],[-4.6,.3],[-5.1,.08]].forEach(([x,g])=>l([[x,2.5],[x+g,2.5],[x+g-3,.2],[x-3,.2]],Sn)),l([[4.9,4.3],[4.5,3.3],[-2.6,3.3],[-1.9,4.3]],Sn),[[5.3,.16],[5.75,.08],[-2.8,.22],[-3.3,.1],[-3.7,.3]].forEach(([x,g])=>l([[x+.7,4.3],[x+.7+g,4.3],[x+g,3.3],[x,3.3]],Sn)),[[4.1,.1],[-1.2,.14]].forEach(([x,g])=>l([[x+.7,4.3],[x+.7+g,4.3],[x+g,3.3],[x,3.3]],Zi));let d=[[3.05,1.5],[1.05,.62],[.72,1.28],[-.42,.5],[-.62,1.78],[-2.05,1.42],[-3.1,1.2],[-4.1,1.28]];s.lineJoin="round",s.lineCap="butt",c(d.map(([x,g])=>[x+.13,g-.12]),Ei,.36),l([[-3.95,1.36],[-4.95,1.42],[-6.2,1.95],[-5.1,1.25],[-4,1.02]],Ei),c(d,jd,.36),l([[-4,1.45],[-5,1.5],[-6.3,2],[-5,1.34],[-4,1.09]],jd),s.fillStyle=Ei,s.beginPath(),s.moveTo(a(7.2),o(3.62)),s.lineTo(a(5.4),o(3.5)),s.lineTo(a(-6.1),o(3.42)),s.quadraticCurveTo(a(-6.45),o(3.38),a(-6.25),o(3)),s.lineTo(a(-5.2),o(2.42)),s.quadraticCurveTo(a(-4.9),o(2.28),a(-4.4),o(2.28)),s.lineTo(a(3.4),o(2.28)),s.quadraticCurveTo(a(5.5),o(2.2),a(5.95),o(1.3)),s.lineTo(a(6.1),o(1.02)),s.lineTo(a(7.2),o(1.02)),s.closePath(),s.fill(),[[5,3.3],[3.2,1.5],[1.4,-.3],[-.4,-2.1],[-2.2,-3.9],[-4,-5]].forEach(([x,g])=>{let m=s.createLinearGradient(0,o(3.36),0,o(2.34));m.addColorStop(0,"#2b3036"),m.addColorStop(.5,"#15171a"),m.addColorStop(1,"#22262b"),s.fillStyle=m;let v=Math.min(a(x),a(g));s.fillRect(v,o(3.36),(x-g)*r,1*r)}),s.strokeStyle="#d5d9db",s.lineWidth=.06*r,s.beginPath(),s.moveTo(a(1.9),o(2.24)),s.lineTo(a(3.4),o(2.27)),s.quadraticCurveTo(a(5.45),o(2.2),a(5.95),o(1.3)),s.stroke(),s.strokeStyle="rgba(20,8,6,.42)",s.lineWidth=.016*r;let p=(x,g,m,v)=>{s.beginPath(),s.moveTo(a(x),o(g)),s.lineTo(a(m),o(v)),s.stroke()};p(5.7,1.34,-6.9,1.34),[3.1,2.1,1,-.1,-1.2,-1.95,-4.95,-5.95].forEach(x=>p(x,1.34,x,.3)),e||(p(5.05,2.2,5.05,.35),p(6.15,2.6,6.15,.35),p(5.05,.42,6.15,.42)),[2.6,1.55,.45,-.65,-5.45].forEach(x=>{s.fillStyle="#d9dcdd",s.fillRect(a(x)-.03*r,o(.95),.06*r,.13*r)}),s.fillStyle=Ei;for(let x=0;x<11;x++)s.fillRect(a(-5.05-x*.085)-.02*r,o(1.26),.045*r,.78*r);s.fillStyle="#ff9d1c",[2.6,.2,-1.6,-5.7].forEach(x=>s.fillRect(a(x)-.05*r,o(.5),.1*r,.05*r)),s.drawImage(i.mot,a(2.25)-1*r,o(2.2),2*r,.76*r),s.drawImage(i.trait,a(.78)-.37*r,o(2.18),.74*r,.74*r),s.textAlign="center",s.fillStyle="#17100f";try{s.fontStretch="normal"}catch{}s.font=`800 ${.2*r}px Archivo, Arial`,s.fillText("PRESTIGE",a(2.55),o(1.42));try{s.fontStretch="expanded"}catch{}return s.fillStyle="#fff",s.font=`italic 900 ${.82*r}px Archivo, Arial Black, Arial`,s.fillText("G8",a(-3.5),o(2.55)),n}function qx(i){let e=Hs(1024,288),t=e.getContext("2d"),n=1024/Gs;return t.fillStyle="#000",t.fillRect(0,0,1024,288),[[5,3.3],[3.2,1.5],[1.4,-.3],[-.4,-2.1],[-2.2,-3.9],[-4,-5]].forEach(([s,r])=>{let a=i?ra+Gs-s:r-ra,o=t.createLinearGradient(0,(4.2-3.36)*n,0,(4.2-2.34)*n);o.addColorStop(0,"#ffcf87"),o.addColorStop(1,"#5a2c10"),t.fillStyle=o,t.fillRect((a+.06)*n,.84*n,(s-r-.12)*n,n),t.fillStyle="rgba(20,8,6,.75)";for(let l=0;l<2;l++)t.beginPath(),t.roundRect((a+.22+l*.8)*n,1.28*n,.5*n,.8*n,8),t.fill()}),e}function tf(i,e,t){let n=e.getContext("2d"),s=e.width,r=e.height,a=s/2.7,o=u=>(4.2-u)*a,l=s/2;n.fillStyle=Zi,n.fillRect(0,0,s,r),n.fillStyle=Sn,n.fillRect(0,0,s,o(3.62)),n.fillStyle=Zi,[[-.95,.2],[.7,.3],[-.5,.06]].forEach(([u,d])=>{n.beginPath(),n.moveTo(l+u*a,o(4.2)),n.lineTo(l+(u+d)*a,o(4.2)),n.lineTo(l+(u+d-.3)*a,o(3.6)),n.lineTo(l+(u-.3)*a,o(3.6)),n.fill()}),n.fillStyle=Ei,n.beginPath(),n.moveTo(0,o(3.62)),n.lineTo(s,o(3.62)),n.lineTo(s,o(1.42)),n.quadraticCurveTo(l,o(.98),0,o(1.42)),n.fill();let c=n.createLinearGradient(0,o(3.45),0,o(1.4));c.addColorStop(0,"#1a2026"),c.addColorStop(.45,"#3c4a53"),c.addColorStop(1,"#14181b"),n.fillStyle=c,n.beginPath(),n.moveTo(.16*a,o(3.42)),n.lineTo(s-.16*a,o(3.42)),n.lineTo(s-.1*a,o(1.66)),n.quadraticCurveTo(l,o(1.28),.1*a,o(1.66)),n.fill(),n.fillStyle=Ei,n.fillRect(l-.02*a,o(3.42),.04*a,1.9*a),n.strokeStyle="#08090a",n.lineWidth=.035*a,[[-.75,-.05],[.3,.98]].forEach(([u,d])=>{n.beginPath(),n.moveTo(l+u*a,o(1.36)),n.lineTo(l+d*a,o(2.35)),n.stroke()}),n.fillStyle="#050505",n.fillRect(l-.98*a,o(3.4),1.96*a,.34*a),n.fillStyle="#ffc02e",n.textAlign="center",n.textBaseline="middle";try{n.fontStretch="normal"}catch{}let h=.23;do n.font=`800 ${h*a}px Archivo, Arial`,h-=.01;while(n.measureText(t).width>1.86*a);n.fillText(t,l,o(3.22)),n.fillStyle="#d3d7d9",n.beginPath(),n.moveTo(.42*a,o(1.02)),n.quadraticCurveTo(l,o(.72),s-.42*a,o(1.02)),n.lineTo(s-.5*a,o(.88)),n.quadraticCurveTo(l,o(.56),.5*a,o(.88)),n.fill(),n.fillStyle="#1a1a1c",n.beginPath(),n.arc(l,o(.79),.1*a,0,7),n.fill(),n.strokeStyle="#e9ecee",n.lineWidth=.025*a,n.stroke(),n.textBaseline="alphabetic",n.fillStyle="#e9ecee",n.font=`700 ${.11*a}px Archivo, Arial`,n.fillText("Marcopolo",l,o(1.27)),[0,1].forEach(u=>{n.save(),u&&(n.translate(s,0),n.scale(-1,1)),n.fillStyle="#17181a",n.beginPath(),n.moveTo(.02*a,o(1.2)),n.lineTo(.62*a,o(1)),n.lineTo(.5*a,o(.84)),n.lineTo(.02*a,o(.98)),n.fill(),n.fillStyle="#fbfdff",[[.2,1.05],[.36,.985]].forEach(([d,f])=>{n.beginPath(),n.arc(d*a,o(f),.06*a,0,7),n.fill()}),n.fillStyle="#1b1c1e",n.beginPath(),n.roundRect(.2*a,o(.62),.34*a,.14*a,10),n.fill(),n.restore()}),n.fillStyle="#23235c",n.fillRect(l-.26*a,o(.48),.52*a,.13*a),n.fillStyle="#fff",n.font=`700 ${.1*a}px Archivo, Arial`,n.fillText("RAHIMO",l,o(.385)),n.drawImage(i.trait,l-.17*a,o(3.98),.34*a,.34*a)}function Zx(i){let e=Hs(1024,1517),t=e.getContext("2d"),n=1024,s=n/2.7,r=l=>(4.2-l)*s,a=n/2;t.fillStyle=Zi,t.fillRect(0,0,n,1517),t.fillStyle=Sn,((l,c)=>{t.beginPath(),t.moveTo(0,r(2.35-l)),t.lineTo(a,r(1.05-l)),t.lineTo(n,r(2.35-l)),t.lineTo(n,r(2.35-l-c)),t.lineTo(a,r(1.05-l-c)),t.lineTo(0,r(2.35-l-c)),t.fill()})(0,.55),t.strokeStyle=Sn,t.lineWidth=.05*s,[[0,3.1,1.6,1.4],[2.7,3.1,1.1,1.4],[.1,1.1,1,1.9],[2.6,1.1,1.7,1.9]].forEach(([l,c,h,u])=>{t.beginPath(),t.moveTo(l*s,r(c)),t.lineTo(h*s,r(u)),t.stroke()}),t.fillStyle=Ei,t.beginPath(),t.moveTo(.3*s,r(2.32)),t.lineTo(2.4*s,r(2.32)),t.lineTo(2.25*s,r(1.98)),t.lineTo(.45*s,r(1.98)),t.fill(),t.strokeStyle="#6d7276",t.lineWidth=.03*s,[2.22,2.1].forEach(l=>{t.beginPath(),t.moveTo(.42*s,r(l)),t.lineTo(2.28*s,r(l)),t.stroke()}),t.fillStyle=Ei,t.fillRect(0,0,n,.32*s),t.fillStyle="#ff3b22",t.fillRect(a-.35*s,r(3.98),.7*s,.05*s),t.save(),t.filter="none",t.drawImage(i.embJ,a-.33*s,r(3.7),.66*s,.66*s),t.restore(),t.textAlign="center",t.fillStyle=Sn,t.font=`800 ${.17*s}px Archivo, Arial`,t.fillText("PRESTIGE",a,r(2.84)),t.font=`600 ${.085*s}px Archivo, Arial`,t.fillText("+226 25 37 37 01  \xB7  +226 64 86 37 56",a,r(2.62)),t.fillText("www.rahimotransport.com",a,r(2.48));try{t.fontStretch="expanded"}catch{}return t.fillStyle="#fff",t.font=`italic 900 ${.3*s}px Archivo, Arial`,t.fillText("G8",2.05*s,r(1.62)),[0,1].forEach(l=>{t.save(),l&&(t.translate(n,0),t.scale(-1,1)),t.fillStyle="#2a0506",t.beginPath(),t.moveTo(0,r(1.95)),t.lineTo(.2*s,r(1.8)),t.lineTo(.42*s,r(.95)),t.lineTo(0,r(1)),t.fill(),t.strokeStyle="#ff2a1c",t.lineWidth=.05*s,t.beginPath(),t.moveTo(.1*s,r(1.8)),t.lineTo(.12*s,r(1.12)),t.lineTo(.33*s,r(1.02)),t.stroke(),t.restore()}),e}async function nf({leger:i,aniso:e}){let[t,n]=await Promise.all([ef(Kd),ef($d)]),s=Hs(384,384),r=s.getContext("2d");r.drawImage(n,0,0),r.globalCompositeOperation="source-in",r.fillStyle=Sn,r.fillRect(0,0,384,384);let a={mot:t,trait:n,embJ:s},o=i?2048:4096,l=X=>{let ie=new yn(X);return ie.colorSpace=Pt,ie.anisotropy=e,ie},c=Hs(1024,1517);tf(a,c,"RAHIMO PRESTIGE");let h=l(c),u=new gi;u.moveTo(-6.85,.45),[...Qd].reverse().forEach(X=>{u.lineTo(X-.66,.42),u.absarc(X,.56,.67,Math.PI+.2,-.2,!0)}),u.lineTo(6.6,.38),u.splineThru([[6.9,.5],[7.02,.9],[7,1.3],[6.82,1.95],[6.5,2.65],[6.12,3.3],[5.75,3.68],[5.2,3.88],[4.4,3.96]].map(X=>new le(...X))),u.lineTo(-5.9,3.98),u.splineThru([[-6.6,3.86],[-6.95,3.5],[-7,2.6],[-7.04,1.5],[-6.98,.8],[-6.85,.45]].map(X=>new le(...X)));let d=.2,f=new zi(u,{depth:2.6-2*d,steps:10,curveSegments:14,bevelEnabled:!0,bevelThickness:d,bevelSize:d,bevelOffset:-d,bevelSegments:5});f.translate(0,0,-(1.3-d));let p=f.attributes.position;for(let X=0;X<p.count;X++){let ie=p.getX(X),ne=p.getY(X),pe=p.getZ(X),Ae=Math.abs(pe)/1.3,De=bi.smoothstep(ie,4.6,6.8),He=bi.smoothstep(-ie,6,7);ie+=-.62*Ae**3*De+.16*Ae**4*He,pe*=1-.075*bi.smoothstep(ne,1.8,4),p.setXYZ(X,ie,ne,pe)}f.index&&(f=f.toNonIndexed()),f.deleteAttribute("uv"),f=Jd(f,.62);let x=f.attributes.position,g=f.attributes.normal,m=[[],[],[],[],[]],v=new L,T=new L,y=new L,A=new L;for(let X=0;X<x.count;X+=3){v.fromBufferAttribute(x,X),T.fromBufferAttribute(x,X+1),y.fromBufferAttribute(x,X+2),A.copy(T).sub(v).cross(y.clone().sub(v)).normalize();let ie=(v.x+T.x+y.x)/3,ne=(v.y+T.y+y.y)/3,pe=4;ie>5.5&&A.x>.3&&Math.abs(A.z)<.9&&ne>.4?pe=2:Math.abs(A.z)>.5?pe=A.z>0?0:1:A.x>.22&&ie>4.6?pe=2:A.x<-.3&&ie<-5.9?pe=3:A.y>.2&&ne>2&&(pe=0),m[pe].push([X,A.y>.2&&Math.abs(A.z)<=.5])}let S=new Float32Array(x.count*3),_=new Float32Array(x.count*3),b=new Float32Array(x.count*2),I=new bt,w=0;m.forEach((X,ie)=>{let ne=w;X.forEach(([pe,Ae])=>{for(let De=0;De<3;De++,w++){let He=x.getX(pe+De),tt=x.getY(pe+De),U=x.getZ(pe+De);S.set([He,tt,U],w*3),_.set([g.getX(pe+De),g.getY(pe+De),g.getZ(pe+De)],w*3);let pt=(He-ra)/Gs,Je=(tt-mh)/El;b.set(ie===0?Ae?[pt+U*.03,(3.86-mh)/El]:[pt,Je]:ie===1?[1-pt,Je]:ie===2?[.5-U/2.7,Je]:ie===3?[.5+U/2.7,Je]:[0,0],w*2)}}),w>ne&&I.addGroup(ne,w-ne,ie)}),I.setAttribute("position",new St(S,3)),I.setAttribute("normal",new St(_,3)),I.setAttribute("uv",new St(b,2));let D=X=>new Or({roughness:.5,metalness:0,clearcoat:.85,clearcoatRoughness:.08,...X}),z=[!1,!0].map(X=>D({map:l(Yx(a,X,o)),emissive:16777215,emissiveMap:l(qx(X)),emissiveIntensity:0})),P=[...z,D({map:h}),D({map:l(Zx(a))}),new Yt({color:1381140,roughness:.9})],k=new Nt,C=new Nt;k.add(C);let B=new at(I,P);B.castShadow=!0,C.add(B);let O=new Ls([[.3,-.15],[.47,-.16],[.52,-.11],[.53,0],[.52,.11],[.47,.16],[.3,.15]].map(X=>new le(...X)),40),W=new Ls([[0,.1],[.09,.1],[.1,.05],[.2,.02],[.24,.11],[.31,.15],[.33,.13]].map(X=>new le(...X)),40),V=li(Array.from({length:10},(X,ie)=>new un(.018,.018,.04,8).translate(Math.cos(ie*Math.PI/5)*.15,.06,Math.sin(ie*Math.PI/5)*.15))),J=li(Array.from({length:10},(X,ie)=>new un(.026,.026,.02,10).translate(Math.cos((ie+.5)*Math.PI/5)*.225,.078,Math.sin((ie+.5)*Math.PI/5)*.225))),$=new Yt({color:1644570,roughness:.92}),se=new Yt({color:14277854,roughness:.28,metalness:.85,side:qt}),Ce=new Yt({color:1118481}),q=[];Qd.forEach(X=>[1,-1].forEach(ie=>{let ne=new Nt,pe=new Nt;[[O,$],[W,se],[V,se],[J,Ce]].forEach(([Ae,De])=>pe.add(new at(Ae,De))),pe.children[0].castShadow=!0,ne.add(pe),ne.rotation.x=ie*Math.PI/2,ne.position.set(X,.53,ie*1.09),k.add(ne),q.push([pe,ie])}));let ue=new at(new Dt(11,.5,1.7),Ce);ue.position.set(0,.75,0),C.add(ue);let Me=D({color:15330284}),Be=D({color:1052689});[1,-1].forEach(X=>{let ie=new Is([[5.75,3.3,X*1.12],[6.4,3.42,X*1.3],[6.95,3.28,X*1.38],[7.08,3,X*1.39]].map(Ae=>new L(...Ae))),ne=new at(new Fr(ie,24,.05,10),(X>0,Me));ne.castShadow=!0,C.add(ne);let pe=new at(new Rs(.1,.3,6,14),Me);pe.scale.set(.7,1,1.1),pe.position.set(7.09,2.82,X*1.39),C.add(pe)});let fe=new at(new Rs(.78,1.5,6,20),D({color:Sn}));fe.rotation.z=Math.PI/2,fe.scale.set(.16,1,1),fe.position.set(-.4,3.98,0),C.add(fe);let Ie=new an({color:16774876,transparent:!0,opacity:0,depthWrite:!1,blending:Hi}),dt=Hs(128,128),he=dt.getContext("2d"),Re=he.createRadialGradient(64,64,2,64,64,64);Re.addColorStop(0,"#fff"),Re.addColorStop(.18,"rgba(255,240,205,.75)"),Re.addColorStop(1,"rgba(255,220,160,0)"),he.fillStyle=Re,he.fillRect(0,0,128,128);let Fe=new yn(dt),K=[];[1,-1].forEach(X=>{let ie=new Ts(new Oi({map:Fe,transparent:!0,opacity:0,depthWrite:!1,blending:Hi}));ie.position.set(6.95,1.02,X*.9),ie.scale.setScalar(1.25),C.add(ie),K.push(ie);let ne=new at(new Wn(1.7,10,24,1,!0).translate(0,-5,0),Ie);ne.rotation.z=Math.PI/2-.05,ne.position.set(6.95,1,X*.95),C.add(ne);let pe=new Ts(new Oi({map:Fe,color:16720401,transparent:!0,opacity:0,depthWrite:!1,blending:Hi}));pe.position.set(-7.05,1.4,X*1.1),pe.scale.setScalar(1.3),C.add(pe),K.push(pe)});let ce=new Gr(16771517,0,45,.42,.7,1.2);return ce.position.set(7,1.3,0),ce.target.position.set(22,0,0),k.add(ce,ce.target),{objet:k,mot:t,rouler(X,ie){q.forEach(([ne,pe])=>{ne.rotation.y=-pe*ie/.53}),C.position.y=Math.sin(X*5.1)*.008+Math.sin(X*2.3)*.01,C.rotation.x=Math.sin(X*1.7)*.0035},nuit(X,ie=X){z.forEach(ne=>ne.emissiveIntensity=X*.85),K.forEach(ne=>ne.material.opacity=ie),Ie.opacity=ie*.07*X,ce.intensity=ie*X*260,P[2].emissive.set(16777215),P[2].emissiveMap=h,P[2].emissiveIntensity=.06+X*.22},ligne(X){tf(a,c,X),h.needsUpdate=!0}}}var _h=99,vt=(i=0,e=1)=>(_h=_h*16807%2147483647,i+_h/2147483647*(e-i)),lt=(i=0,e=0,t=0,n=1,s=n,r=n,a=0,o=0)=>new ot().compose(new L(i,e,t),new sn().setFromEuler(new rn(0,a,o)),new L(n,s,r)),nn=class{constructor(){this.g=[]}plus(e,t,n){let s=e.index?e.toNonIndexed():e.clone();n&&s.applyMatrix4(n),s.deleteAttribute("uv"),s.computeVertexNormals();let r=s.attributes.position.count,a=new ke(t),o=new Float32Array(r*3);for(let l=0;l<r;l++)o.set([a.r,a.g,a.b],l*3);return s.setAttribute("color",new St(o,3)),this.g.push(s),this}fin(){return li(this.g)}},tn=(i,e,t,n=7)=>new un(i,e,t,n).translate(0,t/2,0),aa=i=>new Nr(1,i),Ti=(i,e,t)=>new Dt(i,e,t).translate(0,e/2,0),Tl=new ki({vertexColors:!0});function Jx(){let i=new nn;return i.plus(tn(.12,.22,2.6),"#5b3d2a",lt(0,0,0,1,1,1,0,.12)),i.plus(tn(.07,.12,2),"#5b3d2a",lt(-.3,2.3,0,1,1,1,0,.75)),i.plus(tn(.07,.12,1.9),"#5b3d2a",lt(-.3,2.3,0,1,1,1,0,-.6)),[[-1.7,3.9,0,1.7],[.9,4.1,.4,1.9],[-.2,4.5,-.6,2.1],[-.4,4,1,1.5]].forEach(([e,t,n,s],r)=>i.plus(aa(1),r%2?"#6f8a35":"#5c7a2f",lt(e,t,n,s,s*.28,s*.9,r))),i.fin()}function Kx(){let i=new nn;return i.plus(tn(.2,.32,2),"#4e3525"),[[0,3.2,0,1.7],[1,2.8,.4,1.2],[-1,2.9,-.3,1.25],[.1,4.1,.2,1.2]].forEach(([e,t,n,s],r)=>i.plus(aa(1),r%2?"#4a7a35":"#3f6b30",lt(e,t,n,s,s*.85,s,r))),i.fin()}function $x(){let i=new nn;i.plus(tn(.85,1.35,4.2,10),"#8a6a55");for(let e=0;e<7;e++){let t=e*.9;i.plus(tn(.1,.34,2.6),"#8a6a55",new ot().makeRotationY(t).multiply(lt(.3,3.9,0,1,1,1,0,-.75))),i.plus(aa(1),"#6d8a3b",lt(Math.cos(t)*2.2,6,-Math.sin(t)*2.2,.95,.5,.95))}return i.fin()}function jx(){let i=new nn;for(let e=0;e<6;e++)i.plus(new Wn(.05,.8,3).translate(0,.4,0),e%2?"#d8b25a":"#b99542",lt(vt(-.2,.2),0,vt(-.2,.2),1,vt(.7,1.3),1,vt(0,6),vt(-.4,.4)));return i.fin()}function Qx(){let i=new nn;return i.plus(new Wn(.6,2,7).translate(0,1,0),"#a8502b"),i.plus(new Wn(.4,1.3,6).translate(0,.6,0),"#9a4726",lt(.5,0,.2)),i.fin()}function ev(){let i=new nn;for(let e=0;e<6;e++)i.plus(tn(.13,.16,1.15),"#8a6d50",lt(Math.sin(e*.16)*e*.18,e*1.1,0,1,1,1,0,-e*.045));for(let e=0;e<9;e++){let t=new Xt(3,.55,6,1).rotateX(-Math.PI/2).translate(1.5,0,0),n=t.attributes.position;for(let r=0;r<n.count;r++)n.setY(r,.5*Math.sin(n.getX(r)*.9)-n.getX(r)**2*.16);i.plus(t,e%2?"#3f8a46":"#58a052",lt(.85,6.7,0,1,1,1,e*.7));let s=t.clone();s.index.array.reverse(),i.plus(s,"#2f6e38",lt(.85,6.69,0,1,1,1,e*.7))}return i.fin()}var rf=[-4,0,1,-3,1,-1,0,-4],sf={ouaga(){let i=new nn,e="#e9d3a8",t="#d79c55";for(let n=0;n<4;n++){let s=new gi;s.moveTo(11,0),s.quadraticCurveTo(4.6,3,3.2,13),s.lineTo(1.4,13),s.quadraticCurveTo(2.4,3.5,7.6,0),s.closePath(),i.plus(new zi(s,{depth:2.4,bevelEnabled:!1,curveSegments:10}).translate(0,0,-1.2),n%2?e:"#f3e2bd",lt(0,0,0,1,1,1,n*Math.PI/2+Math.PI/4))}return i.plus(tn(6.4,5.4,1.6,24),t,lt(0,6.6,0)),i.plus(tn(5.2,5.2,.5,24),"#fff1cf",lt(0,8.2,0)),i.plus(tn(2.2,2.8,13,12),e,lt(0,5,0)),i.plus(tn(5,2.4,1.9,24),e,lt(0,15.5,0)),i.plus(tn(3.1,3.1,1.6,18),"#8b5a3a",lt(0,17.4,0)),i.plus(aa(3),"#d9b777",lt(0,19.4,0,2.2)),i.plus(tn(.05,.25,5),"#c9a45e",lt(0,21.3,0)),i.fin()},bobo(){let i=new nn,e="#e2cba0",t="#5a3d28",n=(s,r,a,o)=>{i.plus(new un(o*.12,o,a,10).translate(0,a/2,0),e,lt(s,0,r));for(let l=1.6;l<a-1;l+=1.35)for(let c=0;c<6;c++){let h=c*1.047+l,u=o*(1-l/a*.88);i.plus(new un(.07,.07,1,4).rotateZ(Math.PI/2),t,lt(s+Math.cos(h)*(u+.3),l,r-Math.sin(h)*(u+.3),1,1,1,h))}};i.plus(Ti(26,4.6,10),"#d9bf92");for(let s=0;s<10;s++)n(-12.4+s*2.75,5.2,s%3?6.6:8.2,1.05);return n(4,0,17,3),n(-9,0,11.5,2.3),n(12,-1,9.5,1.9),i.fin()},banfora(){let i=new nn,e=(t,n,s,r)=>{let a=Math.round(s/.7);for(let o=0;o<a;o++){let l=o/a,c=r*Math.sqrt(1-l*l*.93)*(o%2?1:.94);i.plus(tn(c*.97,c,s/a,14),o%2?"#8f8272":"#6f6458",lt(t,o*s/a,n))}};[[-15,2,8,5],[-7,-5,12,6],[16,-3,10,6],[22,3,6.5,4.4],[9,-9,14,6.5]].forEach(t=>e(...t));for(let t=0;t<5;t++)i.plus(Ti(13-t*1.6,1.8,7),t%2?"#7d5f49":"#6a4f3d",lt(1.5,t*1.8,-4-t*.4));for(let t=0;t<5;t++)i.plus(Ti(4.4-t*.5,1.9,.3),t%2?"#eafaff":"#c5ebf5",lt(1.5,t*1.8,-.3-t*.4));return i.plus(tn(7,7.4,.12,24),"#5fc0d3",lt(1.5,.1,4)),i.fin()},abidjan(){let i=new nn;[[-22,13,5],[-16,21,5.4],[-10,16,5],[2,27,6],[9,19,5],[15,24,5.5],[21,15,5],[27,11,5]].forEach(([e,t,n],s)=>{i.plus(Ti(n,t,n),["#394a63","#4a5f7d","#2f3e55"][s%3],lt(e,0,rf[s]))}),i.plus(new Wn(6.4,13,4).translate(0,6.5,0),"#5b6d84",lt(-4,0,5,1,1,1,.78)),i.plus(Ti(90,.5,2.4),"#cfd3d6",lt(0,2.5,13));for(let e=-7;e<8;e++)i.plus(Ti(.8,2.6,1.6),"#aab0b5",lt(e*6,0,13));return i.fin()},lome(){let i=new nn;return[[-10,9,6],[-3,15,6],[12,7,9]].forEach(([e,t,n],s)=>i.plus(Ti(n,t,5),["#f2ead9","#e7d6bb","#fff6e6"][s],lt(e,0,-4))),i.fin()}};function tv(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d");e.fillStyle="#d8d8d8",e.fillRect(0,0,512,512);for(let n=0;n<5200;n++){let s=vt(150,255)|0;e.fillStyle=`rgba(${s},${s},${s},${vt(.05,.3)})`;let r=vt(1,9),a=vt(0,512),o=vt(0,512);e.beginPath(),e.ellipse(a,o,r*1.8,r,0,0,7),e.fill()}let t=new yn(i);return t.wrapS=t.wrapT=ni,t.colorSpace=Pt,t}function nv(){let i=document.createElement("canvas");i.width=1024,i.height=512;let e=i.getContext("2d");e.fillStyle="#4b484a",e.fillRect(0,0,1024,512);for(let n=0;n<9e3;n++){let s=vt(40,130)|0;e.fillStyle=`rgba(${s},${s},${s},.35)`,e.fillRect(vt(0,1024),vt(0,512),2,2)}e.fillStyle="rgba(20,18,20,.25)",[90,178,330,420].forEach(n=>e.fillRect(0,n,1024,34)),e.fillStyle="#f1ede2",e.fillRect(0,22,1024,9),e.fillRect(0,481,1024,9),e.fillRect(120,251,400,10);let t=new yn(i);return t.wrapS=ni,t.colorSpace=Pt,t}var qe=i=>new ke(i),ci=(i,e,t)=>new L(i,e,t),Al={matin:{haut:qe("#4db4ea"),bas:qe("#fff0cb"),soleil:qe("#ffe3b0"),ps:ci(14,15,16),is:3,hc:qe("#cfe8ff"),hs:qe("#c9784a"),ih:1.35,sol:qe("#d9713a"),env:.5,nuit:0},jour:{haut:qe("#2f8fcf"),bas:qe("#e4f3fa"),soleil:qe("#fff3da"),ps:ci(6,20,13),is:3.2,hc:qe("#dff0ff"),hs:qe("#c58255"),ih:1.6,sol:qe("#d17a47"),env:.55,nuit:0},bobo:{haut:qe("#e8743a"),bas:qe("#ffd58a"),soleil:qe("#ffc477"),ps:ci(-10,9,15),is:3,hc:qe("#ffd9ae"),hs:qe("#a4512c"),ih:1.3,sol:qe("#c9602f"),env:.45,nuit:.1},bord:{haut:qe("#e98a4c"),bas:qe("#ffe0a6"),soleil:qe("#ffd6a0"),ps:ci(-8,8,15),is:3.4,hc:qe("#fff1dc"),hs:qe("#d9b596"),ih:2.3,sol:qe("#cf7a45"),env:.75,nuit:0},banfora:{haut:qe("#3aa6c9"),bas:qe("#e6f7dd"),soleil:qe("#fff6d8"),ps:ci(8,18,12),is:3,hc:qe("#e2f7ff"),hs:qe("#7b9a4a"),ih:1.7,sol:qe("#8fae52"),env:.55,nuit:0},abidjan:{haut:qe("#1d1b4b"),bas:qe("#f0806a"),soleil:qe("#ffb08a"),ps:ci(-12,8,14),is:1.5,hc:qe("#8f8fd0"),hs:qe("#5a3b46"),ih:1.25,sol:qe("#6b5a55"),env:.5,nuit:.85},lome:{haut:qe("#1c93c4"),bas:qe("#d6f6f1"),soleil:qe("#fffbe6"),ps:ci(9,19,12),is:3.2,hc:qe("#dcfbff"),hs:qe("#cbb27c"),ih:1.7,sol:qe("#ecd29a"),env:.55,nuit:0},nuit:{haut:qe("#0b1030"),bas:qe("#57405f"),soleil:qe("#9db4ff"),ps:ci(8,14,14),is:1.1,hc:qe("#5a6bb0"),hs:qe("#4a3a48"),ih:1.35,sol:qe("#8a6a62"),env:.34,nuit:1}};function af(i,e){let t={};for(let C in Al.matin){let B=Al.matin[C];t[C]=B.clone?B.clone():B}let n=new at(new Dr(400,32,16),new Mn({side:zt,depthWrite:!1,fog:!1,uniforms:{haut:{value:t.haut},bas:{value:t.bas},sol:{value:t.soleil},dir:{value:ci(0,1,0)},nuit:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 haut,bas,sol,dir;uniform float nuit;
      float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
      void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 c=mix(bas,haut,pow(smoothstep(0.,.62,y),.62));float s=max(dot(n,normalize(dir)),0.);c+=sol*(pow(s,420.)*1.4+pow(s,9.)*.2)*(1.-nuit*.75);
      vec2 g=vec2(atan(n.z,n.x)*95.,asin(n.y)*95.);vec2 id=floor(g);float a1=h(vec3(id,1.)),a2=h(vec3(id,2.));float e=step(.965,h(vec3(id,3.)))*smoothstep(.13*a1+.05,0.,length(fract(g)-.2-.6*vec2(a1,a2)));c+=e*nuit*smoothstep(.12,.4,y)*vec3(.9);gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`}));i.add(n),i.fog=new gr(t.bas,45,190);let s=new Wr(16777215,3);s.castShadow=!0,s.shadow.mapSize.setScalar(e?1024:2048),Object.assign(s.shadow.camera,{left:-11,right:11,top:9,bottom:-7,near:1,far:60}),s.shadow.bias=-4e-4,s.shadow.normalBias=.03,s.shadow.radius=5,i.add(s,s.target);let r=new zr(16777215,16777215,1.4);i.add(r);let a=tv();a.repeat.set(50,50);let o=new at(new Xt(600,600),new ki({map:a,color:t.sol}));o.rotation.x=-Math.PI/2,o.position.y=-.03,o.receiveShadow=!0,i.add(o);let l=nv();l.repeat.set(50,1),l.anisotropy=8;let c=new at(new Xt(600,9),new Yt({map:l,roughness:.95}));c.rotation.x=-Math.PI/2,c.position.set(0,0,-1.9),c.receiveShadow=!0,i.add(c);let h=150,u=[new Nt,new Nt,new Nt],d=new Nt;i.add(d);let f=new At,p=(C,B,O,W,V,J,$)=>{let se=[];for(let Ce=0;Ce<B;Ce++){let q=vt()>.3?-1:1,ue=q*vt(O,W)+(q<0?-2:2);q>0&&J>.95&&ue<30&&(ue=-Math.abs(ue)-4),f.position.set(vt(0,h),0,ue),f.rotation.y=vt(0,6),f.scale.setScalar(vt(V,J)),f.updateMatrix(),se.push(f.matrix.clone())}u.forEach(Ce=>{let q=new Hn(C,Tl,B);se.forEach((ue,Me)=>q.setMatrixAt(Me,ue)),q.frustumCulled=!1,q.userData.palme=$,Ce.add(q)})},x=e?.55:1;p(Jx(),22*x|0,12,95,.8,1.7,!1),p(Kx(),16*x|0,14,95,.7,1.4,!1),p($x(),5,22,80,.9,1.4,!1),p(jx(),260*x|0,4.5,34,.5,.95),p(Qx(),12*x|0,8,45,.5,.9,!1),p(ev(),16,13,60,.8,1.3,!0),u.forEach(C=>d.add(C));let g=new nn;for(let C=0;C<15;C++)g.plus(Ti(.14,.75,.14),C%5?"#f3efe6":"#e3140c",lt(C*10,0,-7.2));let m=g.fin();u.forEach(C=>C.add(new at(m,Tl)));let v=new nn;for(let C=0;C<18;C++){let B=C/18*6.28;v.plus(aa(2),"#8c6a62",lt(Math.cos(B)*175,-3,Math.sin(B)*175,vt(30,55),vt(8,19),vt(20,30),B))}i.add(new at(v.fin(),Tl));let T=new at(new Xt(500,130),new Yt({color:2073528,roughness:.18,metalness:.1,transparent:!0,opacity:0}));T.rotation.x=-Math.PI/2,T.position.set(0,.02,-91),T.visible=!1,i.add(T);let y=new ki({vertexColors:!0,emissive:0}),A={};for(let C in sf){let B=new at(sf[C](),C==="abidjan"?y:Tl);B.position.set(47,-40,-42),B.visible=!1,B.rotation.y=-.42,B.userData.h=0,i.add(B),A[C]=B}{let C=[],B=A.abidjan;[[-22,13],[-16,21],[-10,16],[2,27],[9,19],[15,24],[21,15],[27,11]].forEach(([W,V],J)=>{for(let $=1.4;$<V-1;$+=1.5)for(let se=-2;se<3;se++)vt()>.35&&C.push(lt(W+se*.92,$,rf[J]+[5,5.4,5,6,5,5.5,5,5][J]/2+.06))});let O=new Hn(new Xt(.5,.8),new an({color:16766346}),C.length);C.forEach((W,V)=>O.setMatrixAt(V,W)),B.add(O)}let S=e?60:130,_=new Float32Array(S*3),b=Array.from({length:S},()=>[vt(),vt(-1.4,1.4),vt(.3,1.4),vt(.5,1)]),I=new bt;I.setAttribute("position",new St(_,3));let w=document.createElement("canvas");w.width=w.height=64;{let C=w.getContext("2d"),B=C.createRadialGradient(32,32,0,32,32,32);B.addColorStop(0,"rgba(255,255,255,.5)"),B.addColorStop(1,"rgba(255,255,255,0)"),C.fillStyle=B,C.fillRect(0,0,64,64)}let D=new yr(I,new ws({map:new yn(w),size:1.7,transparent:!0,opacity:.3,depthWrite:!1,color:14721130}));D.frustumCulled=!1,i.add(D);let z=Al.matin,P=null,k=!1;return{etat:t,sansOmbre(){s.castShadow=!1},ambiance(C,B){z=Al[C]||z,P=B||null,k=B==="lome"||B==="abidjan"},maj(C,B,O){let W=1-Math.exp(-B*2.6);for(let $ in t)t[$].isColor||t[$].isVector3?t[$].lerp(z[$],W):t[$]+=(z[$]-t[$])*W;i.fog.color.copy(t.bas),s.color.copy(t.soleil),s.intensity=t.is,s.position.copy(t.ps),r.color.copy(t.hc),r.groundColor.copy(t.hs),r.intensity=t.ih,i.environmentIntensity=t.env,n.material.uniforms.dir.value.copy(t.ps),n.material.uniforms.nuit.value=t.nuit,o.material.color.copy(t.sol),D.material.color.copy(t.sol).lerp(t.bas,.35),a.offset.x=C/12%1,l.offset.x=C/12%1;let V=C%h;u.forEach(($,se)=>$.position.x=(se-1)*h-V+h*0),u.forEach($=>$.children.forEach(se=>{se.userData.palme===!0?se.visible=k:se.userData.palme===!1&&(se.visible=!k)}));for(let $ in A){let se=A[$],Ce=$===P?1:0;se.userData.h+=(Ce-se.userData.h)*(1-Math.exp(-B*(Ce?2.4:6))),se.visible=se.userData.h>.01,se.position.y=-34*(1-se.userData.h)}let J=k?.95:0;T.material.opacity+=(J-T.material.opacity)*W,T.visible=T.material.opacity>.01,T.material.color.set(P==="abidjan"?3489902:2073528);for(let $=0;$<S;$++){let[se,Ce,q,ue]=b[$],Me=(se+C*.055*ue)%1;_[$*3]=-4.5-Me*11,_[$*3+1]=.15+Me*q,_[$*3+2]=Ce*(1+Me*.8)}I.attributes.position.needsUpdate=!0,D.material.opacity=.26*O}}}var oa=new L;function bn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;oa.copy(e),oa[n]=0,oa.normalize();let c=.5*a/(a+o),h=1-oa.angleTo(i)/l;return Math.sign(oa[t])===1?h*c:o/(a+o)+c+c*(1-h)}var wl=class i extends Dt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,h=new L(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,x=new L,g=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),f[v+0]=bn(x,c,"z","y",r,n),f[v+1]=1-bn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[v+0]=1-bn(x,c,"z","y",r,n),f[v+1]=1-bn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[v+0]=1-bn(x,c,"x","z",r,e),f[v+1]=bn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-bn(x,c,"x","z",r,e),f[v+1]=1-bn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-bn(x,c,"x","y",r,e),f[v+1]=1-bn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[v+0]=bn(x,c,"x","y",r,e),f[v+1]=1-bn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var xh=1.3,Ws="#25262b",of="#93989c",iv="#b4b8ba",Rl="#b02a22",sv="#596166",Cl="#c6c0b4",pn=(i=0,e=0,t=0,n=0,s=0,r=0)=>new ot().compose(new L(i,e,t),new sn().setFromEuler(new rn(r,s,n)),new L(1,1,1)),vh=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]},yh=i=>{let e=new yn(i);return e.colorSpace=Pt,e.anisotropy=8,e};function lf({leger:i,mot:e}){let t=new Nt;t.visible=!1;let n=i?1:2,s=(C,B,O)=>{C.index&&(C=C.toNonIndexed()),O&&C.applyMatrix4(O),C.deleteAttribute("uv");let W=C.attributes.position.count,V=new ke(B),J=new Float32Array(W*3);for(let $=0;$<W;$++)J.set([V.r,V.g,V.b],$*3);return C.setAttribute("color",new St(J,3)),C},r=(C,B,O,W=.04)=>new wl(C,B,O,n,Math.min(W,C/2.01,B/2.01,O/2.01)),a=new Yt({vertexColors:!0,roughness:.62}),o=new Yt({vertexColors:!0,roughness:.85,side:qt}),l=pn(-.2,.46,0,.2),c=(C,B,O,W)=>l.clone().multiply(pn(C,B,O,W)),h=li([s(r(.32,.3,.34),Ws,pn(0,.16,0)),s(r(.56,.17,.47,.07),of,pn(.04,.41,0)),s(r(.44,.06,.22),Rl,pn(.05,.485,0)),s(r(.1,.3,.4,.04),Rl,pn(.33,.27,0,.5)),s(r(.14,.82,.48,.06),Ws,c(0,.42,0)),s(r(.08,.56,.43,.035),of,c(.06,.37,0)),s(r(.07,.25,.29,.03),Rl,c(.085,.5,0)),s(r(.07,.22,.29,.03),Rl,c(.085,.24,0)),s(r(.17,.22,.45,.075),sv,c(.03,.84,0)),...[1,-1].map(C=>s(r(.14,.19,.13,.06),"#8d969a",c(.11,.83,C*.18))),...[1,-1].flatMap(C=>[s(r(.44,.075,.06,.03),Ws,pn(.03,.66,C*.245)),s(r(.4,.3,.035,.015),iv,pn(.02,.48,C*.245))])]),u=[];for(let C=0;C<9;C++)[-.93,-.44,.44,.93].forEach(B=>u.push([-5.1+C,B]));let d=new Hn(h,a,u.length);d.receiveShadow=!0,d.frustumCulled=!1;let[f,p]=vh(512,320);p.fillStyle="#ffd800",p.fillRect(0,0,512,320),p.fillStyle="#e3140c",p.beginPath(),p.moveTo(0,240),p.lineTo(512,190),p.lineTo(512,320),p.lineTo(0,320),p.fill(),p.drawImage(e,106,50,300,114),p.fillStyle="#fff",[0,1,2,3].forEach(C=>{p.beginPath(),p.roundRect(100+C*82,246,60,46,9),p.fill()}),p.fillStyle="#e3140c",p.beginPath(),p.moveTo(122,256),p.lineTo(144,269),p.lineTo(122,282),p.fill(),p.fillRect(200,258,30,22),p.beginPath(),p.arc(294,269,13,0,7),p.fill(),p.fillRect(363,262,26,4),p.fillRect(363,272,26,4);let x=new Hn(new Xt(.31,.195).rotateY(-Math.PI/2),new an({map:yh(f)}),u.length);x.frustumCulled=!1;let g=new Hn(s(r(.03,.25,.37,.012),"#0c0c0e"),a,u.length);g.frustumCulled=!1,u.forEach(([C,B],O)=>{let W=pn(C,xh,B);d.setMatrixAt(O,W),g.setMatrixAt(O,W.clone().multiply(c(-.07,.6,0))),x.setMatrixAt(O,W.clone().multiply(c(-.088,.6,0)))}),t.add(d,g,x);let m=[],v=(C,B,O,W,V,J,$,se)=>m.push(s(se?r(C,B,O,se):new Dt(C,B,O),W,pn(V,J,$))),T=[5.05,3.25,1.45,-.35,-2.15,-3.95,-5.05];[1,-1].forEach(C=>{v(11.7,.98,.05,Cl,-.55,1.78,C*1.24),v(11.7,.5,.05,Cl,-.55,3.62,C*1.24),v(1.35,2.5,.05,Cl,-5.72,2.5,C*1.24),v(11.4,.05,.09,Ws,-.55,2.28,C*1.2,.02),T.forEach(B=>v(.12,1.2,.07,"#8c8a86",B,2.82,C*1.23,.02)),v(9.9,.3,.46,"#d9d4c8",-1.2,3.52,C*.99,.11),v(9.9,.05,.1,Ws,-1.2,3.38,C*.8,.02),T.slice(1).forEach(B=>{let O=new Xt(.36,1.12,22,1),W=O.attributes.position;for(let V=0;V<W.count;V++)W.setZ(V,Math.sin(W.getX(V)*62)*.028);O.computeVertexNormals(),m.push(s(O,"#7f8288",pn(B,2.83,C*1.15)))}),m.push(s(new Dt(.09,2.3,.09),Ws,pn(6.05,2.75,C*1.16,.42)))}),v(12.3,.06,2.5,"#e9e2d2",-.2,3.84,0),v(.06,2.6,2.5,Cl,-6.38,2.55,0),v(.7,.55,2.4,"#2c2d31",6.35,1.62,0,.12),v(.5,.16,.9,"#3a3b40",6.1,1.95,-.65,.06),v(.5,.42,2.35,"#34353a",5.55,3.62,0,.1),v(1.7,.06,2.45,"#2a2b2e",5.9,1.27,0),m.push(s(new Ur(.25,.022,8,30),"#101013",pn(5.78,2.14,-.65,.5,Math.PI/2)));let y=new at(li(m),o);y.castShadow=y.receiveShadow=!0,t.add(y);let A=new at(h,a);A.position.set(5.05,xh,-.65),t.add(A);let[S,_]=vh(1024,256),b=["#7a5f4c","#6b5241","#856a55","#735947"];for(let C=0;C<8;C++)for(let B=-1;B<4;B++){let O=B*300+C*137%300;_.fillStyle=b[(B*3+C*5+8)%4],_.fillRect(O,C*32,298,31),_.strokeStyle="rgba(40,24,14,.2)";for(let W=0;W<5;W++)_.beginPath(),_.moveTo(O,C*32+4+W*6),_.lineTo(O+298,C*32+5+W*5.5),_.stroke()}let I=yh(S);I.wrapS=ni,I.repeat.x=3.4;let w=new at(new Xt(11.6,2.46),new Yt({map:I,roughness:.5}));w.rotation.x=-Math.PI/2,w.position.set(-.55,xh,0),w.receiveShadow=!0,t.add(w);let D=(C,B)=>t.add(new at(li(B),new an({color:C})));D("#fff0cf",[new Dt(9.8,.02,.5).translate(-1.2,3.8,0)]),D("#ffd23c",[1,-1].map(C=>new Dt(9.8,.02,.025).translate(-1.2,3.36,C*.735))),D("#dff0ff",u.map(([C,B])=>new un(.028,.028,.012,10).translate(C+.1,3.365,Math.sign(B)*(Math.abs(B)>.6?1.06:.93))));let[z,P]=vh(1024,128);P.fillStyle="#050505",P.fillRect(0,0,1024,128),P.fillStyle="#ffc02e",P.textAlign="center",P.textBaseline="middle",P.font="800 76px Archivo, Arial",P.fillText("BIENVENUE \xC0 BORD",512,68);let k=new at(new Xt(1.5,.1875),new an({map:yh(z)}));return k.rotation.y=-Math.PI/2,k.position.set(5.29,3.6,0),t.add(k),t}var Xs={aube:{p:[15.4,.95,5.4],c:[5.2,1.5,0],f:30,s:[.21,-.05],z:1.35,m:-.16,a:"nuit",v:0},bord:{a:"bord",v:1,s:[0,0]},accueil:{p:[18.2,1.9,14.6],c:[.4,1.95,0],f:30,s:[.165,-.13],z:1.62,m:-.2,a:"matin",v:1},face:{p:[18.6,1.6,8.2],c:[1.2,1.9,0],f:30,s:[.2,0],z:1.5,m:.2,a:"jour",v:.9},profil:{p:[.5,2.2,24],c:[0,1.95,0],f:36,s:[.18,0],z:1.75,m:.22,a:"jour",v:1},arriere:{p:[-16.8,3.9,-12.4],c:[-.6,1.8,0],f:32,s:[.17,0],z:1.45,m:.2,a:"bobo",v:1},haut:{p:[10,10,12.5],c:[0,1.2,0],f:34,s:[.18,0],z:1.5,m:.2,a:"jour",v:1},voyage:{p:[-16,3.6,13.5],c:[8,3.4,-9],f:42,s:[.14,0],z:1.18,m:.17,a:"matin",v:1.1},nuit:{p:[14.5,1.15,8.5],c:[.9,1.9,0],f:30,s:[.17,-.02],z:1.6,m:.18,a:"nuit",v:1}},Il=[[.12,[-5.5,2.92,0],[4,2.35,0]],[.5,[.6,2.8,0],[8,2.2,0]],[.57,[2.4,2.8,0],[8,2.3,.4]],[.72,[4.55,2.62,-.3],[1.6,1.95,.35]],[1,[4.9,2.6,-.35],[1.6,1.95,.35]]];async function cf(i,{sobre:e}){let t=matchMedia("(max-width: 820px)").matches||(navigator.hardwareConcurrency||8)<=4,n=new yl({canvas:i,antialias:!0,powerPreference:"high-performance"});n.toneMapping=Xr,n.toneMappingExposure=1,n.shadowMap.enabled=!0,n.shadowMap.type=Vi;let s=Math.min(devicePixelRatio||1,t?1.5:1.75),r=new ys,a=new Wt(30,1,.3,700);{let he=new ys,Re=(K,ce,X,ie,ne,pe,Ae,De)=>{let He=new at(new Dt(K,ce,X),new an({color:new ke(Ae).multiplyScalar(De),side:qt}));He.position.set(ie,ne,pe),he.add(He)};he.background=new ke("#a9c8dc"),Re(80,.1,80,0,-3,0,"#8f5538",.7),Re(80,1.4,.1,0,4,30,"#ffffff",3.5),Re(80,1.4,.1,0,4,-30,"#ffffff",3),Re(.1,2,40,30,7,0,"#fff3dc",3),Re(30,.1,5,0,22,4,"#ffffff",5),Re(80,3,.1,0,-1,31,"#4d3a30",1),Re(80,3,.1,0,-1,-31,"#4d3a30",1);let Fe=new zs(n);r.environment=Fe.fromScene(he,.02).texture,Fe.dispose()}let o=af(r,t),l=await nf({leger:t,aniso:Math.min(8,n.capabilities.getMaxAnisotropy())});r.add(l.objet);let c=lf({leger:t,mot:l.mot});r.add(c),i.addEventListener("webglcontextlost",he=>{he.preventDefault(),document.documentElement.classList.add("sans3d")}),i.addEventListener("webglcontextrestored",()=>document.documentElement.classList.remove("sans3d"));let h="accueil",u=0,d=0,f=0,p=0,x=0,g=!1,m=e?0:1,v=1,T=1,y=!0,A=0,S="",_=new L(24,3.2,9),b=new L(0,1.9,0),I=30,w=.1,D=0,z=!0,P=new L,k=new L;function C(){v=i.clientWidth||innerWidth,T=i.clientHeight||innerHeight,n.setPixelRatio(Math.min(s,Math.max(.7,Math.sqrt(32e5/(v*T))))),n.setSize(v,T,!1),a.aspect=v/T}C();let B;addEventListener("resize",()=>{clearTimeout(B),B=setTimeout(()=>{C(),e&&Ce(0,!0)},90)});let O=!e,W=0,V=!1,J=new L,$=new L;function se(he,Re){let Fe=0;for(;Fe<Il.length-2&&u>Il[Fe+1][0];)Fe++;let[K,ce,X]=Il[Fe],[ie,ne,pe]=Il[Fe+1],Ae=bi.smoothstep(u,K,ie);P.set(...ce).lerp(J.set(...ne),Ae),$.set(...X).sub(J.set(...ce)).normalize(),k.set(...pe).sub(J.set(...ne)).normalize();let De=Math.atan2($.z,$.x),He=Math.atan2(k.z,k.x);He-De>Math.PI&&(He-=2*Math.PI),De-He>Math.PI&&(He+=2*Math.PI),p+=(x-p)*(Re?1:1-Math.exp(-he*6));let tt=De+(He-De)*Ae-p,U=Math.asin($.y)+(Math.asin(k.y)-Math.asin($.y))*Ae,pt=Re?1:1-Math.exp(-he*5);_.lerp(P,pt),b.lerp($.set(Math.cos(tt)*Math.cos(U),Math.sin(U),Math.sin(tt)*Math.cos(U)),pt).normalize(),I=v/T<1.05?80:v/T>2?50:60;let Je=v/T<1.05;w=Je?0:.08,D=Je?.17:0,a.near=.06,a.position.copy(_),e||(a.position.y+=Math.sin(f*5.1)*.004+Math.sin(f*1.9)*.008,a.position.z+=Math.sin(f*1.3)*.006),a.fov=I,a.lookAt(J.copy(a.position).add(b)),a.setViewOffset(v,T,-w*v,D*T,v,T),a.updateProjectionMatrix(),m+=((e?0:1)-m)*pt,d+=m*he*15,o.maj(d,Re?10:he,m),n.render(r,a)}function Ce(he,Re){let Fe=h==="bord";if(Fe!==V&&(V=Fe,c.visible=Fe,l.objet.visible=!Fe,Re=!0,a.near=.3),Fe)return se(he,Re);O&&f>1.9&&(O=!1,o.ambiance(Xs[h].a),document.documentElement.classList.remove("avant-jour"));let K=Xs[O?"aube":h],ce=v/T<1.05,X=Re?1:1-Math.exp(-he*(z?1.25:2.5));P.set(...K.p),k.set(...K.c);let ie=ce?K.z*Math.max(1,.62/(v/T))**.55:Math.max(1,(1.62/(v/T))**.8);P.sub(k).multiplyScalar(ie).add(k),!e&&h!=="voyage"&&P.applyAxisAngle(At.DEFAULT_UP,(u-.5)*.34),p+=(x-p)*(Re?1:1-Math.exp(-he*6)),P.applyAxisAngle(At.DEFAULT_UP,p),P.y=Math.max(P.y,.7),_.lerp(P,X),b.lerp(k,X),I+=(K.f-I)*X,w+=((ce?0:K.s[0])-w)*X,D+=((ce?K.m:K.s[1])-D)*X,a.position.copy(_);let ne=Math.hypot(a.position.x*.72,a.position.z);if(ne<9){let De=9/Math.max(ne,.01);a.position.x*=De,a.position.z*=De}e||(a.position.y+=Math.sin(f*.7)*.04),a.fov=I,a.lookAt(b),a.setViewOffset(v,T,-w*v,D*T,v,T),a.updateProjectionMatrix(),m+=((e?0:K.v)-m)*X,d+=m*he*15,o.maj(d,Re?10:he,m),l.rouler(e?0:f,d);let pe=Math.max(o.etat.nuit,g?1:0);W=Math.max(0,W-he);let Ae=W>.7||W>0&&W<.45?1:0;l.nuit(pe,O?f>.55&&f<.68||f>.85?1:0:Math.max(pe,Ae)),n.render(r,a)}let q=0,ue=0,Me=0,Be=2;function fe(he){if(requestAnimationFrame(fe),!y||document.hidden){A=0;return}let Re=A?(he-A)/1e3:.016;A=he;let Fe=Math.min(Re,.05);f+=Fe,f>6&&(z=!1),Ce(Fe),++ue>150&&Re<.5&&(Me=Re<.019?Me+1:0,Me>240&&s<1.25&&Be>0&&(Be--,Me=q=0,s=Math.min(devicePixelRatio||1,s<1?1:1.25),C()),q=Re>(s>1?.022:.03)?q+1:Math.max(0,q-1),q>40&&s>.8?(s=s>1?Math.max(1,s*.8):.8,q=0,C()):q>90&&!t&&(o.sansOmbre(),q=-1e9))}O&&(o.ambiance("nuit"),_.set(...Xs.aube.p).multiplyScalar(1.04),b.set(...Xs.aube.c),m=0,o.maj(0,10,0)),Ce(0,e),n.compile(c,a,r),e||requestAnimationFrame(fe);let Ie=()=>{e&&Ce(1e-4,!0)};return{plan(he,Re,Fe,K){let ce=Xs[he];ce&&(u=Re,h!==he?(O&&(O=!1,document.documentElement.classList.remove("avant-jour")),h=he,x=0,o.ambiance(Fe||ce.a,K),Ie()):Fe&&o.ambiance(Fe,K),he==="bord"&&Ie())},ville(he,Re){o.ambiance(he,Re),Ie()},tourner(he){x+=he,Ie()},orienter(he){x=he,Ie()},phares(he){g=he,o.ambiance(he?"nuit":Xs[h].a),Ie()},girouette(he){he!==S&&(S=he,l.ligne(he),Ie())},clin(){W=1.15,Ie()},actif(he){y=he},infos:()=>({dpr:s,appels:n.info.render.calls,tri:n.info.render.triangles,plan:h})}}var ft=i=>document.querySelector(i),ha=i=>[...document.querySelectorAll(i)],Ll=document.documentElement;Ll.classList.add("js");var Ol=matchMedia("(prefers-reduced-motion: reduce)").matches,Ot=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!=null&&(n.textContent=t),n},rv="22677052088",df=i=>`https://wa.me/${rv}?text=${encodeURIComponent(i)}`,Th=i=>String(i).replace(/\B(?=(\d{3})+$)/g,"\u202F"),En=[0,1,2,3,4,5,6],Bl=[{de:"Ouagadougou",vers:"Bobo-Dioulasso",h:["07h30","10h00","10h30","14h00","14h30","18h30","23h30"],j:En,p:[7500,9e3]},{de:"Ouagadougou",vers:"Bobo-Dioulasso",h:["12h30"],j:En,p:[7500],n:"Convoi Classic, gare de Tanghin ou escale de Pissy"},{de:"Ouagadougou",vers:"Bobo-Dioulasso",h:["10h00"],j:[5,0],p:[15e3],g8:1},{de:"Bobo-Dioulasso",vers:"Ouagadougou",h:["07h30","10h00","10h30","14h00","14h30","18h30","23h55"],j:En,p:[7500,9e3]},{de:"Bobo-Dioulasso",vers:"Ouagadougou",h:["12h30"],j:En,p:[7500],n:"Convoi Classic, gare du Boulevard"},{de:"Bobo-Dioulasso",vers:"Ouagadougou",h:["23h00"],j:[5,0],p:[15e3],g8:1},{de:"Ouagadougou",vers:"Banfora",h:["07h30","10h00","10h30","14h00","14h30","23h30"],j:En,p:[9500,11e3]},{de:"Bobo-Dioulasso",vers:"Banfora",h:["06h00","08h30","12h30","15h30","18h00","20h30"],j:En,p:[2e3]},{de:"Ouagadougou",vers:"Abidjan",h:["09h00"],j:En,p:[29500,32500,37500],n:"Via Bouak\xE9 et Yamoussoukro"},{de:"Ouagadougou",vers:"Abidjan",h:["07h00"],j:[2,4,0],p:[8e4],g8:1},{de:"Abidjan",vers:"Ouagadougou",h:["08h00"],j:[2,4,6],p:[],g8:1},{de:"Bobo-Dioulasso",vers:"Abidjan",h:["15h00"],j:En,p:[22e3,25e3,3e4],n:"Via Bouak\xE9 et Yamoussoukro"},{de:"Ouagadougou",vers:"Bouak\xE9",h:["09h00"],j:En,p:[]},{de:"Ouagadougou",vers:"Yamoussoukro",h:["09h00"],j:En,p:[]},{de:"Bobo-Dioulasso",vers:"Bouak\xE9",h:["15h00"],j:En,p:[]},{de:"Bobo-Dioulasso",vers:"Yamoussoukro",h:["15h00"],j:En,p:[]},{de:"Ouagadougou",vers:"Lom\xE9",h:["04h00"],j:[1,2,3,4,5,0],p:[2e4]},{de:"Bobo-Dioulasso",vers:"Lom\xE9",h:["18h30"],j:[1,3,6,0],p:[27500]}],av=["Ouagadougou","Bobo-Dioulasso","Banfora","Bouak\xE9","Yamoussoukro","Abidjan","Lom\xE9"],wh=[{v:"Ouagadougou",a:"matin",r:"ouaga",t:"Le si\xE8ge, avenue des Arts, \xE0 Kalgondin. D\xE9parts aussi des gares de Tanghin et Wayalgin, et de l'escale de Pissy.",s:"OUAGADOUGOU",vers:"Bobo-Dioulasso",b:"Voir les d\xE9parts de Ouagadougou",depuis:1},{v:"Bobo-Dioulasso",a:"bobo",r:"bobo",t:"La ville de la grande mosqu\xE9e en banco. Huit d\xE9parts classiques par jour depuis Ouagadougou, et le G8 VVIP le vendredi et le dimanche.",s:"OUAGA - BOBO",arr:["Ouagadougou","Boromo","Bobo"]},{v:"Banfora",a:"banfora",r:"banfora",t:"Les cascades de Karfigu\xE9la et les d\xF4mes de Fab\xE9dougou. Six d\xE9parts par jour depuis Ouagadougou, six depuis Bobo.",s:"OUAGA - BANFORA",arr:["Ouagadougou","Bobo","Banfora"]},{v:"Abidjan",a:"abidjan",r:"abidjan",t:"Le Plateau et la lagune \xC9bri\xE9 au bout de la route. Un d\xE9part chaque jour, et le G8 VVIP le mardi, le jeudi et le dimanche.",s:"OUAGA - ABIDJAN",arr:["Ouagadougou","Bouak\xE9","Yamoussoukro","Abidjan"]},{v:"Lom\xE9",a:"lome",r:"lome",t:"L'oc\xE9an, sans prendre l'avion. Rahimo propose aussi des chambres climatis\xE9es ou ventil\xE9es sur place.",s:"OUAGA - LOM\xC9",arr:["Ouagadougou","Lom\xE9"]}],Jt=null,ff=0,zl=()=>{let i=new Date;return{iso:i.toISOString().slice(0,10),j:i.getUTCDay(),m:i.getUTCHours()*60+i.getUTCMinutes()}},Nl=i=>+i.slice(0,2)*60+ +i.slice(3);function pf(){let i=zl(),e=Bl.filter(s=>s.de==="Ouagadougou"&&s.vers==="Bobo-Dioulasso"&&!s.g8).flatMap(s=>s.h).sort(),t=e.find(s=>Nl(s)>i.m)||e[0],n=Nl(t)-i.m;n<=0&&(n+=1440),ft("#p-heure").textContent=t,ft("#p-attente").textContent=n<60?`Dans ${n} min`:`Dans ${Math.floor(n/60)} h ${String(n%60).padStart(2,"0")}`}pf();setInterval(pf,3e4);var mn=ft("#de"),gn=ft("#vers"),qs=ft("#jour"),Ah=ft("#places"),Pl=ft("#tableau");av.forEach(i=>{mn.add(new Option(i)),gn.add(new Option(i))});mn.value="Ouagadougou";gn.value="Bobo-Dioulasso";qs.value=qs.min=zl().iso;var hf=i=>new Date(i+"T12:00:00Z").toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"});function ua(){Pl.replaceChildren();let i=zl(),e=/^\d{4}-\d\d-\d\d$/.test(qs.value)?qs.value:i.iso,t=new Date(e+"T12:00:00Z").getUTCDay(),n=mn.value===gn.value,s=Bl.filter(l=>l.de===mn.value&&l.vers===gn.value),r=s.filter(l=>l.j.includes(t)).flatMap(l=>l.h.map(c=>({...l,h:c}))).sort((l,c)=>l.h.localeCompare(c.h)||(c.g8||0)-(l.g8||0)),a=l=>`Bonjour Rahimo, je souhaite r\xE9server un voyage ${mn.value} \u2013 ${gn.value}, le ${hf(e)}${l||""}, pour ${Ah.value} voyageur${Ah.value==="1"?"":"s"}. Merci de me confirmer la place et le tarif.`,o=(l,c,h)=>{let u=Ot("a","btn",l);return u.href=df(c),u.target="_blank",u.rel="noopener noreferrer",h&&u.setAttribute("aria-label",h),u};if(n){Pl.append(Ot("p","vide","Choisissez une ville d'arriv\xE9e diff\xE9rente du d\xE9part."));return}if(!r.length){let l=Ot("p","vide",s.length?`Pas de d\xE9part ${mn.value} \u2013 ${gn.value} le ${hf(e)}. Essayez un autre jour, ou demandez \xE0 l'agence.`:`L'horaire ${mn.value} \u2013 ${gn.value} n'est pas publi\xE9. L'agence vous r\xE9pond sur WhatsApp.`),c=Ot("p","vide");c.append(o("Demander l'horaire",a())),Pl.append(l,c);return}r.forEach((l,c)=>{let h=Ot("div","dep"+(l.g8?" vvip":"")),u=e===i.iso&&Nl(l.h)<=i.m;h.style.animationDelay=Math.min(c*45,400)+"ms",u&&h.classList.add("passe");let d=Ot("div","quoi");d.append(Ot("b","",l.g8?"G8 VVIP":"Autocar climatis\xE9"),Ot("span","",u?"Parti aujourd'hui":l.n||(l.g8?"Fauteuil allongeable, \xE9cran individuel":`${mn.value} \u2013 ${gn.value}`)));let f=l.p.length>1?`d\xE8s ${Th(l.p[0])} F`:l.p.length?`${Th(l.p[0])} F`:"Tarif en agence";h.append(Ot("time","",l.h),d,Ot("div","cout",f)),u||h.append(o("R\xE9server",a(` \xE0 ${l.h}${l.g8?" en G8 VVIP":""}`),`R\xE9server le d\xE9part de ${l.h}`)),Pl.append(h)})}[mn,gn,qs,Ah].forEach(i=>i.addEventListener("change",ua));ft("#trajet").addEventListener("submit",i=>i.preventDefault());ft("#inverse").addEventListener("click",i=>{[mn.value,gn.value]=[gn.value,mn.value],i.currentTarget.classList.toggle("tourne"),ua()});ua();var mf=ft("#villes"),ov=ft("#ville");function gf(i){ff=i;let e=wh[i];[...mf.children].forEach((a,o)=>a.setAttribute("aria-pressed",o===i));let t=Ot("h3","",e.v),n=Ot("p","",e.t),s=[t,n];if(e.arr){let a=Ot("ul","arrets");e.arr.forEach(l=>a.append(Ot("li","",l))),s.push(a);let o=Math.min(...Bl.filter(l=>l.de==="Ouagadougou"&&l.vers===e.v).flatMap(l=>l.p));s.push(Ot("p","prix",`Depuis Ouagadougou, d\xE8s ${Th(o)} F`))}else s.push(Ot("p","prix"));let r=Ot("a","btn plein",e.b||`Voir les d\xE9parts pour ${e.v}`);r.href="#horaires",r.addEventListener("click",()=>{mn.value="Ouagadougou",gn.value=e.depuis?e.vers:e.v,ua()}),s.push(r),ov.replaceChildren(...s),Jt&&Dl==="voyage"&&(Jt.ville(e.a,e.r),Jt.girouette(e.s))}wh.forEach((i,e)=>{let t=Ot("button","",i.v);t.type="button",t.addEventListener("click",()=>gf(e)),mf.append(t)});var _f=ha("[data-plan]"),uf=ft("#bande"),lv=ft("#tete"),Dl="accueil",Mh=scrollY;function Ul(){let i=innerHeight,e=scrollY,t=null,n=0,s=.5;for(let r of _f){let a=r.getBoundingClientRect(),o=Math.min(a.bottom,i)-Math.max(a.top,0);o>n&&(n=o,t=r,s=Math.min(1,Math.max(0,(i-a.top)/(i+a.height))))}if(Jt&&(Jt.actif(!!t),t)){let r=t.dataset.plan;if(hv(r))return;if(r!==Dl&&(Dl=r,yf(0,!0)),r==="voyage"){let a=wh[ff];Jt.plan(r,s,a.a,a.r),Jt.girouette(a.s)}else Jt.plan(r,s),Jt.girouette("RAHIMO PRESTIGE")}if(!Ol){let r=uf.getBoundingClientRect();r.top<i&&r.bottom>0&&(uf.style.transform=`translateX(${-(i-r.top)*.75}px)`)}Math.abs(e-Mh)>6&&(lv.classList.toggle("cache",e>Mh&&e>240&&!ft("#menu").classList.contains("ouvert")),Mh=e)}var Sh=!1,bh=!1,cv=[...ft("#volet").children];function hv(i){return Ol||bh||i==="bord"==(Dl==="bord")?!1:(Sh||(Sh=!0,cv.forEach((e,t)=>e.animate([{transform:"translateX(-130%) skewX(-18deg)"},{transform:"translateX(0) skewX(-18deg)",offset:.42},{transform:"translateX(0) skewX(-18deg)",offset:.58},{transform:"translateX(130%) skewX(-18deg)"}],{duration:900,delay:t*70,easing:"cubic-bezier(.6,0,.3,1)",fill:"backwards"})),setTimeout(()=>{bh=!0,Ul(),bh=!1},500),setTimeout(()=>{Sh=!1,Ul()},1150)),!0)}var Eh=!1,xf=()=>{Eh||(Eh=!0,requestAnimationFrame(()=>{Eh=!1,Ul()}))};addEventListener("scroll",xf,{passive:!0});addEventListener("resize",xf);var vf=ha("[data-angle]"),la=ft("#phares");function yf(i,e){vf.forEach(t=>t.setAttribute("aria-pressed",+t.dataset.angle===i)),la.getAttribute("aria-pressed")==="true"&&e&&(la.setAttribute("aria-pressed","false"),Jt?.phares(!1)),e||Jt?.orienter(i)}vf.forEach(i=>i.addEventListener("click",()=>yf(+i.dataset.angle)));la.addEventListener("click",()=>{let i=la.getAttribute("aria-pressed")!=="true";la.setAttribute("aria-pressed",i),Jt?.phares(i)});var Ji=null;ft("#klaxon").addEventListener("click",()=>{Jt?.clin();try{Ji??=new AudioContext,Ji.resume();let i=Ji.createBiquadFilter(),e=Ji.createGain(),t=Ji.currentTime+.02;i.type="lowpass",i.frequency.value=1900,e.gain.value=0,i.connect(e).connect(Ji.destination),[[0,.28],[.42,.62]].forEach(([n,s])=>{e.gain.setValueAtTime(0,t+n),e.gain.linearRampToValueAtTime(.13,t+n+.035),e.gain.setValueAtTime(.13,t+n+s-.08),e.gain.linearRampToValueAtTime(0,t+n+s)}),[233,294,349].forEach((n,s)=>{let r=Ji.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(n*.97,t),r.frequency.linearRampToValueAtTime(n,t+.07),r.detune.value=s*5-5,r.connect(i),r.start(t),r.stop(t+1.1)})}catch{}});ft("#g8-date").addEventListener("click",()=>{let i=Bl.find(n=>n.g8),e=zl(),t=new Date(e.iso+"T12:00:00Z");for(Nl(i.h[0])<=e.m&&t.setUTCDate(t.getUTCDate()+1);!i.j.includes(t.getUTCDay());)t.setUTCDate(t.getUTCDate()+1);mn.value=i.de,gn.value=i.vers,qs.value=t.toISOString().slice(0,10),ua()});var ca=null;_f.forEach(i=>{i.addEventListener("pointerdown",e=>{e.button||e.target.closest("a,button,.carte,.accueil-texte")||(ca=e.clientX)})});addEventListener("pointermove",i=>{ca!=null&&(Jt?.tourner((ca-i.clientX)*.0055),ca=i.clientX)});["pointerup","pointercancel","blur"].forEach(i=>addEventListener(i,()=>ca=null));var Ai=ft("#menu"),Fl=ft("#ouvrir"),da=i=>{Ai.classList.toggle("ouvert",i),Fl.setAttribute("aria-expanded",i),document.body.style.overflow=i?"hidden":"",i?setTimeout(()=>ft("#fermer").focus(),60):Ai.contains(document.activeElement)&&Fl.focus()};Fl.addEventListener("click",()=>da(!0));ft("#fermer").addEventListener("click",()=>da(!1));Ai.addEventListener("click",i=>{i.target.closest("a")&&da(!1)});addEventListener("keydown",i=>{if(Ai.classList.contains("ouvert")&&(i.key==="Escape"&&(da(!1),Fl.focus()),i.key==="Tab")){let e=[...Ai.querySelectorAll("a,button")],t=e[0],n=e.at(-1);i.shiftKey&&document.activeElement===t?(i.preventDefault(),n.focus()):!i.shiftKey&&document.activeElement===n&&(i.preventDefault(),t.focus())}});document.addEventListener("pointerdown",i=>{Ai.classList.contains("ouvert")&&!Ai.contains(i.target)&&da(!1)});var uv=i=>{for(;i&&!i.id;)i=i.previousElementSibling;return i?.id},dv=[...Ai.querySelectorAll("a")],fv=new IntersectionObserver(i=>i.forEach(e=>{e.isIntersecting&&dv.forEach(t=>t.hash==="#"+uv(e.target)?t.setAttribute("aria-current","location"):t.removeAttribute("aria-current"))}),{rootMargin:"-45% 0px -50%"});ha("main > *").forEach(i=>fv.observe(i));if(!Ol){let i=new IntersectionObserver(e=>e.forEach(t=>{t.isIntersecting&&(t.target.firstElementChild.classList.add("vu"),i.unobserve(t.target))}),{rootMargin:"0px 0px -8%"});ha(".cabine figure, .equipe figure, .palmares figure").forEach(e=>{let t=Ot("div","devoile"),n=e.querySelector("img");n.before(t),t.append(n),i.observe(e)})}var Ys=ft("#texte"),Mf=ft("#err-texte");ha("[data-sujet]").forEach(i=>i.addEventListener("click",()=>{ft("#sujet").value=i.dataset.sujet}));Ys.addEventListener("input",()=>{Ys.value.trim()&&(Ys.removeAttribute("aria-invalid"),Mf.textContent="")});ft("#message").addEventListener("submit",i=>{i.preventDefault();let e=Ys.value.trim();if(!e){Ys.setAttribute("aria-invalid","true"),Mf.textContent="\xC9crivez votre message avant de continuer.",Ys.focus();return}let t=ft("#nom").value.trim();window.open(df(`Bonjour Rahimo,
Sujet : ${ft("#sujet").value}
${t?"Nom : "+t+`
`:""}
${e}`),"_blank","noopener")});gf(0);(async()=>{try{await Promise.all(["800 20px Archivo","italic 900 20px Archivo"].map(i=>document.fonts.load(i))),Jt=await cf(ft("#monde"),{sobre:Ol}),Ll.classList.add("pret"),Ul(),location.hostname==="localhost"&&(window.__monde=Jt)}catch(i){Ll.classList.remove("avant-jour"),Ll.classList.add("sans3d"),console.warn("3D indisponible",i)}})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
