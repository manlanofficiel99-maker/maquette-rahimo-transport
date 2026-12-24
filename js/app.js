(()=>{var Lu=0,Nc=1,Uu=2;var $i=1,Nu=2,Hs=3,Pi=0,Ht=1,$t=2,ji=0,Ws=1,Qi=2,Dc=3,Fc=4,Du=5;var es=100,Fu=101,Ou=102,Bu=103,zu=104,ku=200,Vu=201,Gu=202,Hu=203,Oc=204,Bc=205,Wu=206,Xu=207,Yu=208,qu=209,Zu=210,Ju=211,Ku=212,$u=213,ju=214,to=0,no=1,io=2,Ts=3,so=4,ro=5,ao=6,oo=7,Do=0,Qu=1,ed=2,$n=0,zc=1,kc=2,Vc=3,Gc=4,Hc=5,Wc=6,Zr=7;var Xc=300,_i=301,Li=302,Jr=303,Kr=304,hi=1e3,Wn=1001,lo=1002,Ct=1003,Fo=1004;var Yc=1005;var nn=1006,td=1007;var ts=1008;var pn=1009,qc=1010,Zc=1011,Xs=1012,Oo=1013,Bn=1014,on=1015,zn=1016,Bo=1017,zo=1018,ns=1020,Jc=35902,Kc=35899,$c=1021,jc=1022,kn=1023,Xn=1026,jn=1027,ko=1028,Vo=1029,Ui=1030,Go=1031;var Ho=1033,$r=33776,jr=33777,Qr=33778,ea=33779,Wo=35840,Xo=35841,Yo=35842,qo=35843,Zo=36196,Jo=37492,Ko=37496,$o=37488,jo=37489,ta=37490,Qo=37491,el=37808,tl=37809,nl=37810,il=37811,sl=37812,rl=37813,al=37814,ol=37815,ll=37816,cl=37817,hl=37818,ul=37819,dl=37820,fl=37821,pl=36492,ml=36494,gl=36495,_l=36283,xl=36284,na=36285,vl=36286;var gr=2300,co=2301,Qa=2302,Sc=2303,bc=2400,Ec=2401,Tc=2402;var nd=3200;var ia=0,id=1,xi="",Ut="srgb",_r="srgb-linear",xr="linear",gt="srgb";var eo=7680;var sd=519,rd=512,ad=513,od=514,Qc=515,ld=516,cd=517,eh=518,th=519,nh=35044;var ih="300 es",bn=2e3,ws=2001;function Df(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Ff={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ff.Float16Array=Float16Array);function Of(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hd(){let i=vr("canvas");return i.style.display="block",i}var Yh={},As=null;function yr(...i){let e="THREE."+i.shift();As?As("log",e,...i):console.log(e,...i)}function ud(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=ud(i);let e="THREE."+i.shift();if(As)As("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=ud(i);let e="THREE."+i.shift();if(As)As("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function En(...i){let e=i.join(" ");e in Yh||(Yh[e]=!0,Ye(...i))}function dd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var fd={[to]:to,[io]:ao,[so]:so,[Ts]:ro,[no]:no,[ao]:io,[oo]:oo,[ro]:Ts},Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qh=1234567,dr=Math.PI/180,Yi=180/Math.PI;function vi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function sh(i,e){return(i%e+e)%e}function Bf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zf(i,e,t){return i!==e?(t-i)/(e-i):0}function fr(i,e,t){return(1-t)*i+t*e}function kf(i,e,t,n){return fr(i,e,1-Math.exp(-t*n))}function Vf(i,e=1){return e-Math.abs(sh(i,e*2)-e)}function Gf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xf(i,e){return i+Math.random()*(e-i)}function Yf(i){return i*(.5-Math.random())}function qf(i){i!==void 0&&(qh=i);let e=qh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zf(i){return i*dr}function Jf(i){return i*Yi}function Kf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function $f(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function sa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jf(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=yl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ah(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=yl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var wn={DEG2RAD:dr,RAD2DEG:Yi,generateUUID:vi,clamp:tt,euclideanModulo:sh,mapLinear:Bf,inverseLerp:zf,lerp:fr,damp:kf,pingpong:Vf,smoothstep:Gf,smootherstep:Hf,randInt:Wf,randFloat:Xf,randFloatSpread:Yf,seededRandom:qf,degToRad:Zf,radToDeg:Jf,isPowerOfTwo:Kf,ceilPowerOfTwo:$f,floorPowerOfTwo:sa,setQuaternionFromProperEuler:jf,normalize:ah,denormalize:rh},le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*x;p<0&&(d=-d,f=-f,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),E=Math.sin(v);m=Math.sin(m*v)/E,o=Math.sin(o*v)/E,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+x*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kl.copy(this).projectOnVector(e),this.sub(Kl)}reflect(e){return this.sub(Kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new U,Zh=new Jt,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],p=s[3],m=s[6],v=s[1],E=s[4],y=s[7],A=s[2],S=s[5],_=s[8];return r[0]=a*x+o*v+l*A,r[3]=a*p+o*E+l*S,r[6]=a*m+o*y+l*_,r[1]=c*x+h*v+u*A,r[4]=c*p+h*E+u*S,r[7]=c*m+h*y+u*_,r[2]=d*x+f*v+g*A,r[5]=d*p+f*E+g*S,r[8]=d*m+f*y+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return En("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($l.makeScale(e,t)),this}rotate(e){return En("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($l.makeRotation(-e)),this}translate(e,t){return En("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$l=new $e,Jh=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kh=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qf(){let i={enabled:!0,workingColorSpace:_r,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_r]:{primaries:e,whitePoint:n,transfer:xr,toXYZ:Jh,fromXYZ:Kh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Jh,fromXYZ:Kh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var ct=Qf();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,ho=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{as===void 0&&(as=vr("canvas")),as.width=e.width,as.height=e.height;let s=as.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=as}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ep=0,Rs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jl(s[a].image)):r.push(jl(s[a]))}else r=jl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var tp=0,Ql=new U,sn=class i extends Yn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=nn,a=ts,o=kn,l=pn,c=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=vi(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hi:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hi:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Xc;sn.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,y=(f+1)/2,A=(m+1)/2,S=(h+d)/4,_=(u+x)/4,M=(g+p)/4;return E>y&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=_/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=M/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uo=class extends Yn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends uo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Mr=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fo=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var at=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,x,p)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/os.setFromMatrixColumn(e,0).length(),r=1/os.setFromMatrixColumn(e,1).length(),a=1/os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(np,e,ip)}lookAt(e,t,n){let s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Si.crossVectors(n,mn),Si.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Si.crossVectors(n,mn)),Si.normalize(),ya.crossVectors(mn,Si),s[0]=Si.x,s[4]=ya.x,s[8]=mn.x,s[1]=Si.y,s[5]=ya.y,s[9]=mn.y,s[2]=Si.z,s[6]=ya.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],E=n[7],y=n[11],A=n[15],S=s[0],_=s[4],M=s[8],C=s[12],T=s[1],P=s[5],B=s[9],L=s[13],R=s[2],N=s[6],G=s[10],z=s[14],H=s[3],V=s[7],K=s[11],$=s[15];return r[0]=a*S+o*T+l*R+c*H,r[4]=a*_+o*P+l*N+c*V,r[8]=a*M+o*B+l*G+c*K,r[12]=a*C+o*L+l*z+c*$,r[1]=h*S+u*T+d*R+f*H,r[5]=h*_+u*P+d*N+f*V,r[9]=h*M+u*B+d*G+f*K,r[13]=h*C+u*L+d*z+f*$,r[2]=g*S+x*T+p*R+m*H,r[6]=g*_+x*P+p*N+m*V,r[10]=g*M+x*B+p*G+m*K,r[14]=g*C+x*L+p*z+m*$,r[3]=v*S+E*T+y*R+A*H,r[7]=v*_+E*P+y*N+A*V,r[11]=v*M+E*B+y*G+A*K,r[15]=v*C+E*L+y*z+A*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15],v=l*f-c*d,E=o*f-c*u,y=o*d-l*u,A=a*f-c*h,S=a*d-l*h,_=a*u-o*h;return t*(x*v-p*E+m*y)-n*(g*v-p*A+m*S)+s*(g*E-x*A+m*_)-r*(g*y-x*S+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],v=t*o-n*a,E=t*l-s*a,y=t*c-r*a,A=n*l-s*o,S=n*c-r*o,_=s*c-r*l,M=h*x-u*g,C=h*p-d*g,T=h*m-f*g,P=u*p-d*x,B=u*m-f*x,L=d*m-f*p,R=v*L-E*B+y*P+A*T-S*C+_*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/R;return e[0]=(o*L-l*B+c*P)*N,e[1]=(s*B-n*L-r*P)*N,e[2]=(x*_-p*S+m*A)*N,e[3]=(d*S-u*_-f*A)*N,e[4]=(l*T-a*L-c*C)*N,e[5]=(t*L-s*T+r*C)*N,e[6]=(p*y-g*_-m*E)*N,e[7]=(h*_-d*y+f*E)*N,e[8]=(a*B-o*T+c*M)*N,e[9]=(n*T-t*B-r*M)*N,e[10]=(g*S-x*y+m*v)*N,e[11]=(u*y-h*S-f*v)*N,e[12]=(o*C-a*P-l*M)*N,e[13]=(t*P-n*C+s*M)*N,e[14]=(x*E-g*A-p*v)*N,e[15]=(h*A-u*E+d*v)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,p=a*u,m=o*u,v=l*c,E=l*h,y=l*u,A=n.x,S=n.y,_=n.z;return s[0]=(1-(x+m))*A,s[1]=(f+y)*A,s[2]=(g-E)*A,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(d+m))*S,s[6]=(p+v)*S,s[7]=0,s[8]=(g+E)*_,s[9]=(p-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=os.set(s[0],s[1],s[2]).length(),o=os.set(s[4],s[5],s[6]).length(),l=os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let c=1/a,h=1/o,u=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,t.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=bn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===bn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ws)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=bn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===bn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===ws)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},os=new U,Ln=new at,np=new U(0,0,0),ip=new U(1,1,1),Si=new U,ya=new U,mn=new U,$h=new at,jh=new Jt,Kt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $h.makeRotationFromQuaternion(e),this.setFromRotationMatrix($h,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jh.setFromEuler(this),this.setFromQuaternion(jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kt.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sp=0,Qh=new U,ls=new Jt,si=new at,Ma=new U,nr=new U,rp=new U,ap=new Jt,eu=new U(1,0,0),tu=new U(0,1,0),nu=new U(0,0,1),iu={type:"added"},op={type:"removed"},cs={type:"childadded",child:null},ec={type:"childremoved",child:null},tc=!0,nc=!0,It=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Kt,n=new Jt,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new $e}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=tc,this.matrixWorldAutoUpdate=nc,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(eu,e)}rotateY(e){return this.rotateOnAxis(tu,e)}rotateZ(e){return this.rotateOnAxis(nu,e)}translateOnAxis(e,t){return Qh.copy(e).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eu,e)}translateY(e){return this.translateOnAxis(tu,e)}translateZ(e){return this.translateOnAxis(nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ma.copy(e):Ma.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(nr,Ma,this.up):si.lookAt(Ma,nr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(si),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(iu),cs.child=e,this.dispatchEvent(cs),cs.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(op),ec.child=e,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(iu),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,e,rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,ap,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return En('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){En('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return En('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){En('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nc=e}};It.DEFAULT_UP=new U(0,1,0);var Nt=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},lp={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},ki={h:0,s:0,l:0};function ic(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=sh(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ic(a,r,e+1/3),this.g=ic(a,r,e),this.b=ic(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=pd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return ct.workingToColorSpace(qt.copy(this),e),Math.round(tt(qt.r*255,0,255))*65536+Math.round(tt(qt.g*255,0,255))*256+Math.round(tt(qt.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(qt.copy(this),t);let n=qt.r,s=qt.g,r=qt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Ut){ct.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,s=qt.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Un),e.getHSL(ki),Un.s===0&&(Un.h=ki.h),ki.s===0&&(ki.h=Un.h);let n=fr(Un.h,ki.h,t),s=fr(Un.s,ki.s,t),r=fr(Un.l,ki.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Ve;Ve.NAMES=pd;var br=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Is=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kt,this.environmentIntensity=1,this.environmentRotation=new Kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nn=new U,ri=new U,sc=new U,ai=new U,hs=new U,us=new U,su=new U,rc=new U,ac=new U,oc=new U,lc=new yt,cc=new yt,hc=new yt,Ps=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Nn.subVectors(e,t),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Nn.subVectors(s,t),ri.subVectors(n,t),sc.subVectors(e,t);let a=Nn.dot(Nn),o=Nn.dot(ri),l=Nn.dot(sc),c=ri.dot(ri),h=ri.dot(sc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(a,ai.y),l.addScaledVector(o,ai.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return lc.setScalar(0),cc.setScalar(0),hc.setScalar(0),lc.fromBufferAttribute(e,t),cc.fromBufferAttribute(e,n),hc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lc,r.x),a.addScaledVector(cc,r.y),a.addScaledVector(hc,r.z),a}static isFrontFacing(e,t,n,s){return Nn.subVectors(n,t),ri.subVectors(e,t),Nn.cross(ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Nn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;hs.subVectors(s,n),us.subVectors(r,n),rc.subVectors(e,n);let l=hs.dot(rc),c=us.dot(rc);if(l<=0&&c<=0)return t.copy(n);ac.subVectors(e,s);let h=hs.dot(ac),u=us.dot(ac);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(hs,a);oc.subVectors(e,r);let f=hs.dot(oc),g=us.dot(oc);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(us,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return su.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(su,o);let m=1/(p+x+d);return a=x*m,o=d*m,t.copy(n).addScaledVector(hs,a).addScaledVector(us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ir),ba.subVectors(this.max,ir),ds.subVectors(e.a,ir),fs.subVectors(e.b,ir),ps.subVectors(e.c,ir),!uc(cp,ds,fs,ps,ba)))return!1;bi.subVectors(fs,ds),Ei.subVectors(ps,fs),Vi.subVectors(ds,ps);let t=[0,-bi.z,bi.y,0,-Ei.z,Ei.y,0,-Vi.z,Vi.y,bi.z,0,-bi.x,Ei.z,0,-Ei.x,Vi.z,0,-Vi.x,-bi.y,bi.x,0,-Ei.y,Ei.x,0,-Vi.y,Vi.x,0];return uc(t,ds,fs,ps,ba)?(Ea.crossVectors(bi,Ei),t=[Ea.x,Ea.y,Ea.z],uc(t,ds,fs,ps,ba)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oi=[new U,new U,new U,new U,new U,new U,new U,new U],Dn=new U,Sa=new qn,ds=new U,fs=new U,ps=new U,bi=new U,Ei=new U,Vi=new U,ir=new U,ba=new U,Ea=new U,Gi=new U,cp=[1,0,0,0,1,0,0,0,1];function uc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ft=new U,Ta=new le,hp=0,St=class extends Yn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nh,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=e!==void 0?yl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ah(e,this.array)}};var Ls=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Us=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},up=new qn,sr=new U,dc=new U,ui=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):up.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sr.subVectors(e,this.center);let t=sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(sr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sr.copy(e.center).add(dc)),this.expandByPoint(sr.copy(e.center).sub(dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dp=0,Sn=new at,fc=new It,ms=new U,gn=new qn,rr=new qn,Gn=new U,wa=new U,Aa=new U,At=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Df(e)?Us:Ls)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return fc.lookAt(e),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(wa.addVectors(this.boundingBox.min,gn.min),Aa.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(wa),this.boundingBox.expandByPoint(Aa)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];rr.setFromBufferAttribute(o),this.morphTargetsRelative?(wa.addVectors(gn.min,rr.min),Aa.addVectors(gn.max,rr.max),gn.expandByPoint(wa),gn.expandByPoint(Aa)):(gn.expandByPoint(rr.min),gn.expandByPoint(rr.max))}gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Gn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gn.fromBufferAttribute(o,c),l&&(ms.fromBufferAttribute(e,c),Gn.add(ms)),s=Math.max(s,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new St(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new U,l[C]=new U;let h=new U,u=new U,d=new U,f=new le,g=new le,x=new le,p=new U,m=new U;function v(C,T,P){c[C]=c[T]=c[P]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,T),x.fromBufferAttribute(r,P),u.sub(h),d.sub(h),g.sub(f),x.sub(f);let B=1/(g.x*x.y-x.x*g.y);isFinite(B)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(B),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(B),o[C].add(p),o[T].add(p),o[P].add(p),l[C].add(m),l[T].add(m),l[P].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let C=0,T=E.length;C<T;++C){let P=E[C],B=P.start,L=P.count;for(let R=B,N=Math.min(e.count,B+L);R<N;R+=3)v(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let y=new U,A=new U,S=new U,_=new U;function M(C){S.fromBufferAttribute(s,C),_.copy(S);let T=o[C];y.copy(T),y.sub(S.multiplyScalar(S.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),A.crossVectors(_,T);let B=A.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,B)}for(let C=0,T=n.count;C<T;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gn.fromBufferAttribute(e,t),Gn.normalize(),e.setXYZ(t,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new St(d,h,u)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Er=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nh,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ru(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ru(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ru(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=vi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var tn=new U,Ns=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?yl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){yr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){yr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ah(e,this.data.array)}},pc=new U,fp=new U,pp=new $e,Fn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pc.subVectors(n,t).cross(fp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pp.getNormalMatrix(e),s=this.coplanarPoint(pc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mp=0,On=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=Ws,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Bc,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qi=class extends On{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gs,ar=new U,_s=new U,xs=new U,vs=new le,or=new le,md=new at,Ra=new U,lr=new U,Ca=new U,au=new le,mc=new le,ou=new le,Ds=class extends It{constructor(e=new qi){if(super(),this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new At;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Er(t,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new Ns(n,3,0,!1)),gs.setAttribute("uv",new Ns(n,2,3,!1))}this.geometry=gs,this.material=e,this.center=new le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_s.setFromMatrixScale(this.matrixWorld),md.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_s.multiplyScalar(-xs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ia(Ra.set(-.5,-.5,0),xs,a,_s,s,r),Ia(lr.set(.5,-.5,0),xs,a,_s,s,r),Ia(Ca.set(.5,.5,0),xs,a,_s,s,r),au.set(0,0),mc.set(1,0),ou.set(1,1);let o=e.ray.intersectTriangle(Ra,lr,Ca,!1,ar);if(o===null&&(Ia(lr.set(-.5,.5,0),xs,a,_s,s,r),mc.set(0,1),o=e.ray.intersectTriangle(Ra,Ca,lr,!1,ar),o===null))return;let l=e.ray.origin.distanceTo(ar);l<e.near||l>e.far||t.push({distance:l,point:ar.clone(),uv:Ps.getInterpolation(ar,Ra,lr,Ca,au,mc,ou,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ia(i,e,t,n,s,r){vs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(or.x=r*vs.x-s*vs.y,or.y=s*vs.x+r*vs.y):or.copy(vs),i.copy(e),i.x+=or.x,i.y+=or.y,i.applyMatrix4(md)}var li=new U,gc=new U,Pa=new U,La=new U,Tr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gc.copy(e).add(t).multiplyScalar(.5),Pa.copy(t).sub(e).normalize(),La.copy(this.origin).sub(gc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Pa),o=La.dot(this.direction),l=-La.dot(Pa),c=La.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gc).addScaledVector(Pa,d),f}intersectSphere(e,t){if(e.radius<0)return null;li.subVectors(e.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,x=t.y-a.y,p=t.z-a.z,m=n.x-a.x,v=n.y-a.y,E=n.z-a.z,y=Math.abs(l),A=Math.abs(c),S=Math.abs(h),_,M,C,T,P,B,L,R,N,G,z,H;if(y>=A&&y>=S?(C=l,B=u,N=g,H=m,l>=0?(_=c,M=h,T=d,P=f,L=x,R=p,G=v,z=E):(_=h,M=c,T=f,P=d,L=p,R=x,G=E,z=v)):A>=S?(C=c,B=d,N=x,H=v,c>=0?(_=h,M=l,T=f,P=u,L=p,R=g,G=E,z=m):(_=l,M=h,T=u,P=f,L=g,R=p,G=m,z=E)):(C=h,B=f,N=p,H=E,h>=0?(_=l,M=c,T=u,P=d,L=g,R=x,G=m,z=v):(_=c,M=l,T=d,P=u,L=x,R=g,G=v,z=m)),C===0)return null;let V=_/C,K=M/C,$=1/C,se=T-V*B,Se=P-K*B,W=L-V*N,he=R-K*N,ge=G-V*H,Ne=z-K*H,me=ge*he-Ne*W,Ie=se*Ne-Se*ge,Qe=W*Se-he*se;if(s){if(me<0||Ie<0||Qe<0)return null}else if((me<0||Ie<0||Qe<0)&&(me>0||Ie>0||Qe>0))return null;let ue=me+Ie+Qe;if(ue===0)return null;let Pe=$*(me*B+Ie*N+Qe*H);return(ue>0?Pe<0:Pe>0)?null:this.at(Pe/ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lu=new at,Hi=new Tr,Ua=new ui,cu=new U,Na=new U,Da=new U,Fa=new U,hu=new U,uu=new U,du=new U,Oa=new le,Ba=new le,za=new le,_c=new yt,ka=new yt,fu=new U,Va=new U,nt=class extends It{constructor(e=new At,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ka.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(_c.fromBufferAttribute(a[c],t),o?ka.addScaledVector(_c,u):ka.addScaledVector(_c.sub(n),u))}n.add(ka)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(Ua.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Ua,cu)===null||Hi.origin.distanceToSquared(cu)>(e.far-e.near)**2))&&(lu.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(lu),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,A=E;y<A;y+=3){let S=o.getX(y),_=o.getX(y+1),M=o.getX(y+2);s=Ga(this,m,e,n,c,h,u,S,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=o.getX(p),E=o.getX(p+1),y=o.getX(p+2);s=Ga(this,a,e,n,c,h,u,v,E,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,A=E;y<A;y+=3){let S=y,_=y+1,M=y+2;s=Ga(this,m,e,n,c,h,u,S,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=p,E=p+1,y=p+2;s=Ga(this,a,e,n,c,h,u,v,E,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function gp(i,e,t,n,s,r,a,o){let l;if(e.side===Ht?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Pi,o),l===null)return null;Va.copy(o),Va.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Va);return c<t.near||c>t.far?null:{distance:c,point:Va.clone(),object:i}}function Ga(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Na),i.getVertexAttribute("position",l,Da),i.getVertexAttribute("position",c,Fa);let h=gp(i,e,t,n,Na,Da,Fa,fu);if(h){let u=new U;Ps.getBarycoord(fu,Na,Da,Fa,u),s&&(i.getVertexAttribute("uv",o,Oa),i.getVertexAttribute("uv",l,Ba),i.getVertexAttribute("uv",c,za),h.uv=new le().addScaledVector(Oa,u.x).addScaledVector(Ba,u.y).addScaledVector(za,u.z)),r&&(i.getVertexAttribute("uv1",o,Oa),i.getVertexAttribute("uv1",l,Ba),i.getVertexAttribute("uv1",c,za),h.uv1=new le().addScaledVector(Oa,u.x).addScaledVector(Ba,u.y).addScaledVector(za,u.z)),a&&(i.getVertexAttribute("normal",o,hu),i.getVertexAttribute("normal",l,uu),i.getVertexAttribute("normal",c,du),h.normal=new U().addScaledVector(hu,u.x).addScaledVector(uu,u.y).addScaledVector(du,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Ps.getNormal(Na,Da,Fa,d.normal),h.face=d,h.barycoord=u}return h}var wr=class extends sn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ct,h=Ct,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fs=class extends St{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ys=new at,pu=new at,Ha=[],mu=new qn,_p=new at,cr=new nt,hr=new ui,di=class extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_p)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ys),mu.copy(e.boundingBox).applyMatrix4(ys),this.boundingBox.union(mu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ys),hr.copy(e.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),e.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),pu.multiplyMatrices(n,ys),cr.matrixWorld=pu,cr.raycast(e,Ha);for(let a=0,o=Ha.length;a<o;a++){let l=Ha[a];l.instanceId=r,l.object=this,t.push(l)}Ha.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wr(new Float32Array(s*this.count),s,this.count,ko,on));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Wi=new ui,xp=new le(.5,.5),Wa=new U,wi=class{constructor(e=new Fn,t=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],E=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,m-g,A-v).normalize(),s[1].setComponents(c+a,f+h,m+g,A+v).normalize(),s[2].setComponents(c+o,f+u,m+x,A+E).normalize(),s[3].setComponents(c-o,f-u,m-x,A-E).normalize(),n)s[4].setComponents(l,d,p,y).normalize(),s[5].setComponents(c-l,f-d,m-p,A-y).normalize();else if(s[4].setComponents(c-l,f-d,m-p,A-y).normalize(),t===bn)s[5].setComponents(c+l,f+d,m+p,A+y).normalize();else if(t===ws)s[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){Wi.center.set(0,0,0);let t=xp.distanceTo(e.center);return Wi.radius=.7071067811865476+t,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Wa.x=s.normal.x>0?e.max.x:e.min.x,Wa.y=s.normal.y>0?e.max.y:e.min.y,Wa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gu=new at,po=class i{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];gu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new wi),n[s].setFromProjectionMatrix(gu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new wi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Os=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_u=new at,wc=new Tr,Xa=new ui,Ya=new U,Ar=class extends It{constructor(e=new At,t=new Os){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(s),Xa.radius+=r,e.ray.intersectsSphere(Xa)===!1)return;_u.copy(s).invert(),wc.copy(e.ray).applyMatrix4(_u);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let p=c.getX(g);Ya.fromBufferAttribute(u,p),xu(Ya,p,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,x=f;g<x;g++)Ya.fromBufferAttribute(u,g),xu(Ya,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xu(i,e,t,n,s,r,a){let o=wc.distanceSqToPoint(i);if(o<t){let l=new U;wc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Rr=class extends sn{constructor(e=[],t=_i,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dn=class extends sn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends sn{constructor(e,t,n=Bn,s,r,a,o=Ct,l=Ct,c,h=Xn,u=1){if(h!==Xn&&h!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Cr=class extends fi{constructor(e,t=Bn,n=_i,s,r,a=Ct,o=Ct,l,c=Xn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ir=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bt=class i extends At{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2));function g(x,p,m,v,E,y,A,S,_,M,C){let T=y/_,P=A/M,B=y/2,L=A/2,R=S/2,N=_+1,G=M+1,z=0,H=0,V=new U;for(let K=0;K<G;K++){let $=K*P-L;for(let se=0;se<N;se++){let Se=se*T-B;V[x]=Se*v,V[p]=$*E,V[m]=R,c.push(V.x,V.y,V.z),V[x]=0,V[p]=0,V[m]=S>0?1:-1,h.push(V.x,V.y,V.z),u.push(se/_),u.push(1-K/M),z+=1}}for(let K=0;K<M;K++)for(let $=0;$<_;$++){let se=d+$+N*K,Se=d+$+N*(K+1),W=d+($+1)+N*(K+1),he=d+($+1)+N*K;l.push(se,Se,he),l.push(Se,W,he),H+=6}o.addGroup(f,H,C),f+=H,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Bs=class i extends At{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,g=n*2+r,x=s+1,p=new U,m=new U;for(let v=0;v<=g;v++){let E=0,y=0,A=0,S=0;if(v<=n){let C=v/n,T=C*Math.PI/2;y=-h-e*Math.cos(T),A=e*Math.sin(T),S=-e*Math.cos(T),E=C*u}else if(v<=n+r){let C=(v-n)/r;y=-h+C*t,A=e,S=0,E=u+C*d}else{let C=(v-n-r)/n,T=C*Math.PI/2;y=h+e*Math.sin(T),A=e*Math.cos(T),S=e*Math.sin(T),E=u+d+C*u}let _=Math.max(0,Math.min(1,E/f)),M=0;v===0?M=-.5/s:v===g&&(M=.5/s);for(let C=0;C<=s;C++){let T=C/s,P=T*Math.PI*2,B=Math.sin(P),L=Math.cos(P);m.x=-A*L,m.y=y,m.z=A*B,o.push(m.x,m.y,m.z),p.set(-A*L,S,A*B),p.normalize(),l.push(p.x,p.y,p.z),c.push(T+M,_)}if(v>0){let C=(v-1)*x;for(let T=0;T<s;T++){let P=C+T,B=C+T+1,L=v*x+T,R=v*x+T+1;a.push(P,B,L),a.push(B,R,L)}}}this.setIndex(a),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var rn=class i extends At{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],p=n/2,m=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(f,2));function v(){let y=new U,A=new U,S=0,_=(t-e)/n;for(let M=0;M<=r;M++){let C=[],T=M/r,P=T*(t-e)+e;for(let B=0;B<=s;B++){let L=B/s,R=L*l+o,N=Math.sin(R),G=Math.cos(R);A.x=P*N,A.y=-T*n+p,A.z=P*G,u.push(A.x,A.y,A.z),y.set(N,_,G).normalize(),d.push(y.x,y.y,y.z),f.push(L,1-T),C.push(g++)}x.push(C)}for(let M=0;M<s;M++)for(let C=0;C<r;C++){let T=x[C][M],P=x[C+1][M],B=x[C+1][M+1],L=x[C][M+1];(e>0||C!==0)&&(h.push(T,P,L),S+=3),(t>0||C!==r-1)&&(h.push(P,B,L),S+=3)}c.addGroup(m,S,0),m+=S}function E(y){let A=g,S=new le,_=new U,M=0,C=y===!0?e:t,T=y===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,p*T,0),d.push(0,T,0),f.push(.5,.5),g++;let P=g;for(let B=0;B<=s;B++){let R=B/s*l+o,N=Math.cos(R),G=Math.sin(R);_.x=C*G,_.y=p*T,_.z=C*N,u.push(_.x,_.y,_.z),d.push(0,T,0),S.x=N*.5+.5,S.y=G*.5*T+.5,f.push(S.x,S.y),g++}for(let B=0;B<s;B++){let L=A+B,R=P+B;y===!0?h.push(R,R+1,L):h.push(R+1,R,L),M+=3}c.addGroup(m,M,y===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zn=class i extends rn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mo=class i extends At{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let E=new U,y=new U,A=new U;for(let S=0;S<t.length;S+=3)f(t[S+0],E),f(t[S+1],y),f(t[S+2],A),l(E,y,A,v)}function l(v,E,y,A){let S=A+1,_=[];for(let M=0;M<=S;M++){_[M]=[];let C=v.clone().lerp(y,M/S),T=E.clone().lerp(y,M/S),P=S-M;for(let B=0;B<=P;B++)B===0&&M===S?_[M][B]=C:_[M][B]=C.clone().lerp(T,B/P)}for(let M=0;M<S;M++)for(let C=0;C<2*(S-M)-1;C++){let T=Math.floor(C/2);C%2===0?(d(_[M][T+1]),d(_[M+1][T]),d(_[M][T])):(d(_[M][T+1]),d(_[M+1][T+1]),d(_[M+1][T]))}}function c(v){let E=new U;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(v),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){let v=new U;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let y=p(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;a.push(y,1-A)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){let E=a[v+0],y=a[v+2],A=a[v+4],S=Math.max(E,y,A),_=Math.min(E,y,A);S>.9&&_<.1&&(E<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,E){let y=v*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function g(){let v=new U,E=new U,y=new U,A=new U,S=new le,_=new le,M=new le;for(let C=0,T=0;C<r.length;C+=9,T+=6){v.set(r[C+0],r[C+1],r[C+2]),E.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),S.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),M.set(a[T+4],a[T+5]),A.copy(v).add(E).add(y).divideScalar(3);let P=p(A);x(S,T+0,v,P),x(_,T+2,E,P),x(M,T+4,y,P)}}function x(v,E,y,A){A<0&&v.x===1&&(a[E]=v.x-1),y.x===0&&y.z===0&&(a[E]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new le:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new at;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(tt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(tt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},zs=class extends xn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},go=class extends zs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function oh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var vu=new U,yu=new U,xc=new oh,vc=new oh,yc=new oh,Ai=class extends xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(yu.subVectors(s[0],s[1]).add(s[0]),c=yu);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),xc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,p),vc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,p),yc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(xc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),vc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),yc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(xc.calc(l),vc.calc(l),yc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Mu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function vp(i,e){let t=1-i;return t*t*e}function yp(i,e){return 2*(1-i)*i*e}function Mp(i,e){return i*i*e}function pr(i,e,t,n){return vp(i,e)+yp(i,t)+Mp(i,n)}function Sp(i,e){let t=1-i;return t*t*t*e}function bp(i,e){let t=1-i;return 3*t*t*i*e}function Ep(i,e){return 3*(1-i)*i*i*e}function Tp(i,e){return i*i*i*e}function mr(i,e,t,n,s){return Sp(i,e)+bp(i,t)+Ep(i,n)+Tp(i,s)}var Pr=class extends xn{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mr(e,s.x,r.x,a.x,o.x),mr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_o=class extends xn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mr(e,s.x,r.x,a.x,o.x),mr(e,s.y,r.y,a.y,o.y),mr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lr=class extends xn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends xn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends xn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(pr(e,s.x,r.x,a.x),pr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nr=class extends xn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(pr(e,s.x,r.x,a.x),pr(e,s.y,r.y,a.y),pr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zi=class extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Mu(o,l.x,c.x,h.x,u.x),Mu(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},vo=Object.freeze({__proto__:null,ArcCurve:go,CatmullRomCurve3:Ai,CubicBezierCurve:Pr,CubicBezierCurve3:_o,EllipseCurve:zs,LineCurve:Lr,LineCurve3:xo,QuadraticBezierCurve:Ur,QuadraticBezierCurve3:Nr,SplineCurve:Zi}),yo=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new vo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Dr=class extends yo{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Lr(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ur(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Pr(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zi(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new zs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jn=class extends Dr{constructor(e){super(e),this.uuid=vi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Dr().fromJSON(s))}return this}};function wp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=gd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Pp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Fr(r,a,t,o,l,c,0),a}function gd(i,e,t,n,s){let r;if(s===Gp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Su(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Su(a/n|0,i[a],i[a+1],r);return r&&ks(r,r.next)&&(Br(r),r=r.next),r}function Ji(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ks(t,t.next)||Rt(t.prev,t,t.next)===0)){if(Br(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Fr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Fp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Rp(i,n,s,r):Ap(i)){e.push(l.i,i.i,c.i),Br(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Cp(Ji(i),e),Fr(i,e,t,n,s,r,2)):a===2&&Ip(i,e,t,n,s,r):Fr(Ji(i),e,t,n,s,r,1);break}}}function Ap(i){let e=i.prev,t=i,n=i.next;if(Rt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ur(s,o,r,l,a,c,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Rp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Rt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),x=Math.max(o,l,c),p=Math.max(h,u,d),m=Ac(f,g,e,t,n),v=Ac(x,p,e,t,n),E=i.prevZ,y=i.nextZ;for(;E&&E.z>=m&&y&&y.z<=v;){if(E.x>=f&&E.x<=x&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&ur(o,h,l,u,c,d,E.x,E.y)&&Rt(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&ur(o,h,l,u,c,d,y.x,y.y)&&Rt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=x&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&ur(o,h,l,u,c,d,E.x,E.y)&&Rt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&ur(o,h,l,u,c,d,y.x,y.y)&&Rt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Cp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ks(n,s)&&xd(n,t,t.next,s)&&Or(n,s)&&Or(s,n)&&(e.push(n.i,t.i,s.i),Br(t),Br(t.next),t=i=s),t=t.next}while(t!==i);return Ji(t)}function Ip(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zp(a,o)){let l=vd(a,o);a=Ji(a,a.next),l=Ji(l,l.next),Fr(a,e,t,n,s,r,0),Fr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Pp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=gd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Bp(c))}s.sort(Lp);for(let r=0;r<s.length;r++)t=Up(s[r],t);return t}function Lp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Up(i,e){let t=Np(i,e);if(!t)return e;let n=vd(t,i);return Ji(n,n.next),Ji(t,t.next)}function Np(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ks(i,t))return t;do{if(ks(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&_d(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Or(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Dp(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Dp(i,e){return Rt(i.prev,i,e.prev)<0&&Rt(e.next,i,i.next)<0}function Fp(i,e,t,n){let s=i;do s.z===0&&(s.z=Ac(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Op(s)}function Op(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ac(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Bp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function _d(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ur(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&_d(i,e,t,n,s,r,a,o)}function zp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!kp(i,e)&&(Or(i,e)&&Or(e,i)&&Vp(i,e)&&(Rt(i.prev,i,e.prev)||Rt(i,e.prev,e))||ks(i,e)&&Rt(i.prev,i,i.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ks(i,e){return i.x===e.x&&i.y===e.y}function xd(i,e,t,n){let s=Za(Rt(i,e,t)),r=Za(Rt(i,e,n)),a=Za(Rt(t,n,i)),o=Za(Rt(t,n,e));return!!(s!==r&&a!==o||s===0&&qa(i,t,e)||r===0&&qa(i,n,e)||a===0&&qa(t,i,n)||o===0&&qa(t,e,n))}function qa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Za(i){return i>0?1:i<0?-1:0}function kp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&xd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Or(i,e){return Rt(i.prev,i,i.next)<0?Rt(i,e,i.next)>=0&&Rt(i,i.prev,e)>=0:Rt(i,e,i.prev)<0||Rt(i,i.next,e)<0}function Vp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function vd(i,e){let t=Rc(i.i,i.x,i.y),n=Rc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Su(i,e,t,n){let s=Rc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Cc=class{static triangulate(e,t,n=2){return wp(e,t,n)}},Xi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];bu(e),Eu(n,e);let a=e.length;t.forEach(bu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Eu(n,t[l]);let o=Cc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function bu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Eu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var pi=class i extends At{constructor(e=new Jn([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ht(s,3)),this.setAttribute("uv",new ht(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Hp,E,y=!1,A,S,_,M;if(m){E=m.getSpacedPoints(h),y=!0,d=!1;let ee=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,ee),S=new U,_=new U,M=new U}d||(p=0,f=0,g=0,x=0);let C=o.extractPoints(c),T=C.shape,P=C.holes;!Xi.isClockWise(T)&&(T=T.reverse());for(let ee=0,ce=P.length;ee<ce;ee++){let X=P[ee];Xi.isClockWise(X)&&(P[ee]=X.reverse())}function L(ee){let X=10000000000000001e-36,re=ee[0];for(let ae=1;ae<=ee.length;ae++){let O=ae%ee.length,Z=ee[O],Q=Z.x-re.x,xe=Z.y-re.y,De=Q*Q+xe*xe,F=Math.max(Math.abs(Z.x),Math.abs(Z.y),Math.abs(re.x),Math.abs(re.y)),rt=X*F*F;if(De<=rt){ee.splice(O,1),ae--;continue}re=Z}}L(T),P.forEach(L);let R=P.length,N=T;for(let ee=0;ee<R;ee++){let ce=P[ee];T=T.concat(ce)}function G(ee,ce,X){return ce||Xe("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(ce,X)}let z=T.length;function H(ee,ce,X){let re,ae,O,Z=ee.x-ce.x,Q=ee.y-ce.y,xe=X.x-ee.x,De=X.y-ee.y,F=Z*Z+Q*Q,rt=Z*De-Q*xe;if(Math.abs(rt)>Number.EPSILON){let He=Math.sqrt(F),xt=Math.sqrt(xe*xe+De*De),ve=ce.x-Q/He,Pt=ce.y+Z/He,We=X.x-De/xt,Ke=X.y+xe/xt,I=((We-ve)*De-(Ke-Pt)*xe)/(Z*De-Q*xe);re=ve+Z*I-ee.x,ae=Pt+Q*I-ee.y;let b=re*re+ae*ae;if(b<=2)return new le(re,ae);O=Math.sqrt(b/2)}else{let He=!1;Z>Number.EPSILON?xe>Number.EPSILON&&(He=!0):Z<-Number.EPSILON?xe<-Number.EPSILON&&(He=!0):Math.sign(Q)===Math.sign(De)&&(He=!0),He?(re=-Q,ae=Z,O=Math.sqrt(F)):(re=Z,ae=Q,O=Math.sqrt(F/2))}return new le(re/O,ae/O)}let V=[];for(let ee=0,ce=N.length,X=ce-1,re=ee+1;ee<ce;ee++,X++,re++)X===ce&&(X=0),re===ce&&(re=0),V[ee]=H(N[ee],N[X],N[re]);let K=[],$,se=V.concat();for(let ee=0,ce=R;ee<ce;ee++){let X=P[ee];$=[];for(let re=0,ae=X.length,O=ae-1,Z=re+1;re<ae;re++,O++,Z++)O===ae&&(O=0),Z===ae&&(Z=0),$[re]=H(X[re],X[O],X[Z]);K.push($),se=se.concat($)}let Se;if(p===0)Se=Xi.triangulateShape(N,P);else{let ee=[],ce=[];for(let X=0;X<p;X++){let re=X/p,ae=f*Math.cos(re*Math.PI/2),O=g*Math.sin(re*Math.PI/2)+x;for(let Z=0,Q=N.length;Z<Q;Z++){let xe=G(N[Z],V[Z],O);Ie(xe.x,xe.y,-ae),re===0&&ee.push(xe)}for(let Z=0,Q=R;Z<Q;Z++){let xe=P[Z];$=K[Z];let De=[];for(let F=0,rt=xe.length;F<rt;F++){let He=G(xe[F],$[F],O);Ie(He.x,He.y,-ae),re===0&&De.push(He)}re===0&&ce.push(De)}}Se=Xi.triangulateShape(ee,ce)}let W=Se.length,he=g+x;for(let ee=0;ee<z;ee++){let ce=d?G(T[ee],se[ee],he):T[ee];y?(_.copy(A.normals[0]).multiplyScalar(ce.x),S.copy(A.binormals[0]).multiplyScalar(ce.y),M.copy(E[0]).add(_).add(S),Ie(M.x,M.y,M.z)):Ie(ce.x,ce.y,0)}for(let ee=1;ee<=h;ee++)for(let ce=0;ce<z;ce++){let X=d?G(T[ce],se[ce],he):T[ce];y?(_.copy(A.normals[ee]).multiplyScalar(X.x),S.copy(A.binormals[ee]).multiplyScalar(X.y),M.copy(E[ee]).add(_).add(S),Ie(M.x,M.y,M.z)):Ie(X.x,X.y,u/h*ee)}for(let ee=p-1;ee>=0;ee--){let ce=ee/p,X=f*Math.cos(ce*Math.PI/2),re=g*Math.sin(ce*Math.PI/2)+x;for(let ae=0,O=N.length;ae<O;ae++){let Z=G(N[ae],V[ae],re);Ie(Z.x,Z.y,u+X)}for(let ae=0,O=P.length;ae<O;ae++){let Z=P[ae];$=K[ae];for(let Q=0,xe=Z.length;Q<xe;Q++){let De=G(Z[Q],$[Q],re);y?Ie(De.x,De.y+E[h-1].y,E[h-1].x+X):Ie(De.x,De.y,u+X)}}}ge(),Ne();function ge(){let ee=s.length/3;if(d){let ce=0,X=z*ce;for(let re=0;re<W;re++){let ae=Se[re];Qe(ae[2]+X,ae[1]+X,ae[0]+X)}ce=h+p*2,X=z*ce;for(let re=0;re<W;re++){let ae=Se[re];Qe(ae[0]+X,ae[1]+X,ae[2]+X)}}else{for(let ce=0;ce<W;ce++){let X=Se[ce];Qe(X[2],X[1],X[0])}for(let ce=0;ce<W;ce++){let X=Se[ce];Qe(X[0]+z*h,X[1]+z*h,X[2]+z*h)}}n.addGroup(ee,s.length/3-ee,0)}function Ne(){let ee=s.length/3,ce=0;me(N,ce),ce+=N.length;for(let X=0,re=P.length;X<re;X++){let ae=P[X];me(ae,ce),ce+=ae.length}n.addGroup(ee,s.length/3-ee,1)}function me(ee,ce){let X=ee.length;for(;--X>=0;){let re=X,ae=X-1;ae<0&&(ae=ee.length-1);for(let O=0,Z=h+p*2;O<Z;O++){let Q=z*O,xe=z*(O+1),De=ce+re+Q,F=ce+ae+Q,rt=ce+ae+xe,He=ce+re+xe;ue(De,F,rt,He)}}}function Ie(ee,ce,X){l.push(ee),l.push(ce),l.push(X)}function Qe(ee,ce,X){Pe(ee),Pe(ce),Pe(X);let re=s.length/3,ae=v.generateTopUV(n,s,re-3,re-2,re-1);Ue(ae[0]),Ue(ae[1]),Ue(ae[2])}function ue(ee,ce,X,re){Pe(ee),Pe(ce),Pe(re),Pe(ce),Pe(X),Pe(re);let ae=s.length/3,O=v.generateSideWallUV(n,s,ae-6,ae-3,ae-2,ae-1);Ue(O[0]),Ue(O[1]),Ue(O[3]),Ue(O[1]),Ue(O[2]),Ue(O[3])}function Pe(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function Ue(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Wp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new vo[s.type]().fromJSON(s)),new i(n,e.options)}},Hp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new le(r,a),new le(o,l),new le(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-u),new le(d,1-g),new le(x,1-m)]:[new le(o,1-l),new le(h,1-u),new le(f,1-g),new le(p,1-m)]}};function Wp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var zr=class i extends mo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},mi=class i extends At{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=tt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new U,d=new le,f=new U,g=new U,x=new U,p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=t;v++){let E=n+v*h*s,y=Math.sin(E),A=Math.cos(E);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*y,u.y=e[S].y,u.z=e[S].x*A,a.push(u.x,u.y,u.z),d.x=v/t,d.y=S/(e.length-1),o.push(d.x,d.y);let _=l[3*S+0]*y,M=l[3*S+1],C=l[3*S+0]*A;c.push(_,M,C)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){let y=E+v*e.length,A=y,S=y+e.length,_=y+e.length+1,M=y+1;r.push(A,S,M),r.push(_,M,S)}this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("uv",new ht(o,2)),this.setAttribute("normal",new ht(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Bt=class i extends At{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let v=m*d-a;for(let E=0;E<c;E++){let y=E*u-r;g.push(y,-v,0),x.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let E=v+c*m,y=v+c*(m+1),A=v+1+c*(m+1),S=v+1+c*m;f.push(E,y,S),f.push(y,A,S)}this.setIndex(f),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Kn=class i extends At{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let v=[],E=m/n,y=a+E*o,A=e*Math.cos(y),S=Math.sqrt(e*e-A*A),_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let C=M/t,T=s+C*r;u.x=-S*Math.cos(T),u.y=A,u.z=S*Math.sin(T),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(C+_,1-E),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let E=h[m][v+1],y=h[m][v],A=h[m+1][v],S=h[m+1][v+1];(m!==0||a>0)&&f.push(E,y,S),(m!==n-1||l<Math.PI)&&f.push(y,A,S)}this.setIndex(f),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var gi=class i extends At{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new U,f=new U,g=new U;for(let x=0;x<=n;x++){let p=a+x/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,E=(s+1)*(x-1)+p,y=(s+1)*x+p;l.push(m,v,y),l.push(v,E,y)}this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ki=class i extends At{constructor(e=new Nr(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new le,h=new U,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(f,2));function x(){for(let E=0;E<t;E++)p(E);p(r===!1?t:0),v(),m()}function p(E){h=e.getPointAt(E/t,h);let y=a.normals[E],A=a.binormals[E];for(let S=0;S<=s;S++){let _=S/s*Math.PI*2,M=Math.sin(_),C=-Math.cos(_);l.x=C*y.x+M*A.x,l.y=C*y.y+M*A.y,l.z=C*y.z+M*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let E=1;E<=t;E++)for(let y=1;y<=s;y++){let A=(s+1)*(E-1)+(y-1),S=(s+1)*E+(y-1),_=(s+1)*E+y,M=(s+1)*(E-1)+y;g.push(A,S,M),g.push(S,_,M)}}function v(){for(let E=0;E<=t;E++)for(let y=0;y<=s;y++)c.x=E/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new vo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Tu(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=is(i[t]);for(let s in n)e[s]=n[s]}return e}function Tu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var yd={clone:is,merge:jt},Yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=Xp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new at().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mo=class extends Tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},an=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kr=class extends an{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return En('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){En('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var fn=class extends On{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=Do,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},So=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bo=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ms(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ja(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ri=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Eo=class extends Ri{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bc,endingEnd:bc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ec:r=e,o=2*t-n;break;case Tc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ec:a=e,l=2*n-t;break;case Tc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,E=(-1-f)*p+(1.5+f)*x+.5*g,y=f*p-f*x;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+v*a[c+A]+E*a[l+A]+y*a[u+A];return r}},To=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},wo=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ao=class extends Ri{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),x=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let x=a[c+g],p=a[l+g],m=f*d+g*2,v=u[m],E=u[m+1],y=e*d+g*2,A=h[y],S=h[y+1],_=Jp(n,t,v,A,s);r[g]=Md(_,x,E,S,p)}return r}};function Md(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Zp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Jp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Md(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Zp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ms(t,this.TimeBufferType),this.values=Ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ms(e.times,Array),values:Ms(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ja(e.settings)&&(n.settings={inTangents:Ms(e.settings.inTangents,Array),outTangents:Ms(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ao(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gr:t=this.InterpolantFactoryMethodDiscrete;break;case co:t=this.InterpolantFactoryMethodLinear;break;case Qa:t=this.InterpolantFactoryMethodSmooth;break;case Sc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return co;case this.InterpolantFactoryMethodSmooth:return Qa;case this.InterpolantFactoryMethodBezier:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ja(this.settings)&&(wu(this.settings.inTangents,e),wu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ja(this.settings)&&(Au(this.settings.inTangents,e),Au(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Of(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ja(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Au(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=co;var Ci=class extends vn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=gr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};Ro.prototype.ValueTypeName="color";var Co=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};Co.prototype.ValueTypeName="number";var Io=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Jt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vr=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends vn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=gr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};Po.prototype.ValueTypeName="vector";var Lo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sd=new Lo,Uo=class{constructor(e){this.manager=e!==void 0?e:Sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=class extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Gr=class extends Vs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Mc=new at,Ru=new U,Cu=new U,Hr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wi,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ru.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ru),Cu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Mc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Mc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ws||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ka=new U,$a=new Jt,Hn=new U,Wr=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ka,$a,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,$a,Hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ka,$a,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,$a,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ti=new U,Iu=new le,Pu=new le,Zt=class extends Wr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yi*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,Iu,Pu),t.subVectors(Pu,Iu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ic=class extends Hr{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Yi*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Xr=class extends Vs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ic}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}};var Yr=class extends Wr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pc=class extends Hr{constructor(){super(new Yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends Vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Pc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ss=-90,bs=1,Gs=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Ss,bs,e,t);s.layers=this.layers,this.add(s);let r=new Zt(Ss,bs,e,t);r.layers=this.layers,this.add(r);let a=new Zt(Ss,bs,e,t);a.layers=this.layers,this.add(a);let o=new Zt(Ss,bs,e,t);o.layers=this.layers,this.add(o);let l=new Zt(Ss,bs,e,t);l.layers=this.layers,this.add(l);let c=new Zt(Ss,bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},No=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ch="\\[\\]\\.:\\/",Kp=new RegExp("["+ch+"]","g"),hh="[^"+ch+"]",$p="[^"+ch.replace("\\.","")+"]",jp=/((?:WC+[\/:])*)/.source.replace("WC",hh),Qp=/(WCOD+)?/.source.replace("WCOD",$p),em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),nm=new RegExp("^"+jp+Qp+em+tm+"$"),im=["material","materials","bones","map"],ja=["__proto__","constructor","prototype"],Lc=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kp,"")}static parseTrackName(e){let t=nm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(ja.includes(n)||ja.includes(t.objectIndex)||ja.includes(s)||ja.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Lc;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wv=new Float32Array(1);var Uc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function uh(i,e,t,n){let s=sm(n);switch(t){case $c:return i*e;case ko:return i*e/s.components*s.byteLength;case Vo:return i*e/s.components*s.byteLength;case Ui:return i*e*2/s.components*s.byteLength;case Go:return i*e*2/s.components*s.byteLength;case jc:return i*e*3/s.components*s.byteLength;case kn:return i*e*4/s.components*s.byteLength;case Ho:return i*e*4/s.components*s.byteLength;case $r:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qr:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xo:case qo:return Math.max(i,16)*Math.max(e,8)/4;case Wo:case Yo:return Math.max(i,8)*Math.max(e,8)/2;case Zo:case Jo:case $o:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ko:case ta:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pl:case ml:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _l:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case na:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sm(i){switch(i){case pn:case qc:return{byteLength:1,components:1};case Xs:case Zc:case zn:return{byteLength:2,components:1};case Bo:case zo:return{byteLength:2,components:4};case Bn:case Oo:case on:return{byteLength:4,components:1};case Jc:case Kc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function cm(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let x=d[f],p=d[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,d[f]=p)}d.length=f+1;for(let g=0,x=d.length;g<x;g++){let p=d[g];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,um=`#ifdef USE_ALPHAHASH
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
#endif`,dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xm=`#ifdef USE_BATCHING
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
#endif`,vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bm=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Um=`#define PI 3.141592653589793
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
} // validated`,Nm=`vec3 transformedNormal = objectNormal;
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
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Km=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tg=`#ifdef USE_ANISOTROPY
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
#endif`,ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ag=`PhysicalMaterial material;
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
#endif`,og=`uniform sampler2D dfgLUT;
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
}`,lg=`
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ug=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vg=`#if defined( USE_POINTS_UV )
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
#endif`,yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`#ifdef USE_MORPHTARGETS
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
#endif`,wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zg=`float getShadowMask() {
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
}`,Jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,$g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,Qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i0=`#ifdef USE_TRANSMISSION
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
#endif`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h0=`uniform sampler2D t2D;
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`uniform float backgroundBlurriness;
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`#include <common>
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
}`,g0=`#if DEPTH_PACKING == 3200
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
}`,_0=`#define DISTANCE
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
}`,x0=`#define DISTANCE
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`uniform float scale;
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
}`,S0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,E0=`uniform vec3 diffuse;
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
}`,T0=`#define LAMBERT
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
}`,w0=`#define LAMBERT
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
}`,A0=`#define MATCAP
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
}`,R0=`#define MATCAP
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
}`,C0=`#define NORMAL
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
}`,I0=`#define NORMAL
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
}`,P0=`#define PHONG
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
}`,L0=`#define PHONG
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
}`,U0=`#define STANDARD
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
}`,N0=`#define STANDARD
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
}`,D0=`#define TOON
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
}`,F0=`#define TOON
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
}`,O0=`uniform float size;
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
}`,B0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,k0=`uniform vec3 color;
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
}`,V0=`uniform float rotation;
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
}`,G0=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:hm,alphahash_pars_fragment:um,alphamap_fragment:dm,alphamap_pars_fragment:fm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:_m,batching_pars_vertex:xm,batching_vertex:vm,begin_vertex:ym,beginnormal_vertex:Mm,bsdfs:Sm,iridescence_fragment:bm,bumpmap_pars_fragment:Em,clipping_planes_fragment:Tm,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Am,clipping_planes_vertex:Rm,color_fragment:Cm,color_pars_fragment:Im,color_pars_vertex:Pm,color_vertex:Lm,common:Um,defaultnormal_vertex:Nm,displacementmap_pars_vertex:Dm,displacementmap_vertex:Fm,emissivemap_fragment:Om,emissivemap_pars_fragment:Bm,colorspace_fragment:zm,colorspace_pars_fragment:km,envmap_fragment:Vm,envmap_common_pars_fragment:Gm,envmap_pars_fragment:Hm,envmap_pars_vertex:Wm,envmap_physical_pars_fragment:tg,envmap_vertex:Xm,fog_vertex:Ym,fog_pars_vertex:qm,fog_fragment:Zm,fog_pars_fragment:Jm,gradientmap_pars_fragment:Km,lightmap_pars_fragment:$m,lights_lambert_fragment:jm,lights_lambert_pars_fragment:Qm,lights_pars_begin:eg,lights_toon_fragment:ng,lights_toon_pars_fragment:ig,lights_phong_fragment:sg,lights_phong_pars_fragment:rg,lights_physical_fragment:ag,lights_physical_pars_fragment:og,lights_fragment_begin:lg,lights_fragment_maps:cg,lights_fragment_end:hg,lightprobes_pars_fragment:ug,logdepthbuf_fragment:dg,logdepthbuf_pars_fragment:fg,logdepthbuf_pars_vertex:pg,logdepthbuf_vertex:mg,map_fragment:gg,map_pars_fragment:_g,map_particle_fragment:xg,map_particle_pars_fragment:vg,metalnessmap_fragment:yg,metalnessmap_pars_fragment:Mg,morphinstance_vertex:Sg,morphcolor_vertex:bg,morphnormal_vertex:Eg,morphtarget_pars_vertex:Tg,morphtarget_vertex:wg,normal_fragment_begin:Ag,normal_fragment_maps:Rg,normal_pars_fragment:Cg,normal_pars_vertex:Ig,normal_vertex:Pg,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Ug,clearcoat_normal_fragment_maps:Ng,clearcoat_pars_fragment:Dg,iridescence_pars_fragment:Fg,opaque_fragment:Og,packing:Bg,premultiplied_alpha_fragment:zg,project_vertex:kg,dithering_fragment:Vg,dithering_pars_fragment:Gg,roughnessmap_fragment:Hg,roughnessmap_pars_fragment:Wg,shadowmap_pars_fragment:Xg,shadowmap_pars_vertex:Yg,shadowmap_vertex:qg,shadowmask_pars_fragment:Zg,skinbase_vertex:Jg,skinning_pars_vertex:Kg,skinning_vertex:$g,skinnormal_vertex:jg,specularmap_fragment:Qg,specularmap_pars_fragment:e0,tonemapping_fragment:t0,tonemapping_pars_fragment:n0,transmission_fragment:i0,transmission_pars_fragment:s0,uv_pars_fragment:r0,uv_pars_vertex:a0,uv_vertex:o0,worldpos_vertex:l0,background_vert:c0,background_frag:h0,backgroundCube_vert:u0,backgroundCube_frag:d0,cube_vert:f0,cube_frag:p0,depth_vert:m0,depth_frag:g0,distance_vert:_0,distance_frag:x0,equirect_vert:v0,equirect_frag:y0,linedashed_vert:M0,linedashed_frag:S0,meshbasic_vert:b0,meshbasic_frag:E0,meshlambert_vert:T0,meshlambert_frag:w0,meshmatcap_vert:A0,meshmatcap_frag:R0,meshnormal_vert:C0,meshnormal_frag:I0,meshphong_vert:P0,meshphong_frag:L0,meshphysical_vert:U0,meshphysical_frag:N0,meshtoon_vert:D0,meshtoon_frag:F0,points_vert:O0,points_frag:B0,shadow_vert:z0,shadow_frag:k0,sprite_vert:V0,sprite_frag:G0},oa=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Rr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bt(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:ji});r.uniforms.tEquirect.value=t;let a=new nt(s,r),o=t.minFilter;return t.minFilter===ts&&(t.minFilter=nn),new Gs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},bl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Gs(1,10,null),this._boxMesh=new nt(new bt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===_i||e.mapping===Li?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function El(i,e,t){return new oa(i,{minFilter:ts,generateMipmaps:e,type:zn,colorSpace:_r,depthBuffer:t})}function Zs(i,e,t){return new Tn({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Ht,blending:ji,depthTest:!1,depthWrite:!1})}function bd(i){return Zs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ed(i){return Zs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var H0=256,Td=256,W0=512,ph=class{constructor(e){this._cubeMapGenerator=new bl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(sa(6/r),16),H0),o=Math.min(2*a,Td),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=El(a,!1,!1),n.texture.minFilter=nn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=X0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===_i||e.mapping===Li?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sa(s),Td),W0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=El(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function X0(){return Zs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ce={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ei={basic:{uniforms:jt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:jt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:jt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:jt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:jt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:jt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:jt([Ce.points,Ce.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:jt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:jt([Ce.common,Ce.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:jt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:jt([Ce.sprite,Ce.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:jt([Ce.common,Ce.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:jt([Ce.lights,Ce.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};ei.physical={uniforms:jt([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Ml={r:0,b:0,g:0},Y0=new at,Xd=new $e;Xd.set(-1,0,0,0,1,0,0,0,1);function q0(i,e,t,n,s,r){let a=new Ve(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function x(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let _=S.mapping;(_===_i||_===Li||_===Jr||_===Kr)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(A):S=e.get(S)}return S}function p(A){let S=A.background,_=f.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(A,_));let M=A.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==M){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new ph(i)),_.renderTarget=g.fromTexture(S,M,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function m(A){let S=!1,_=x(A);_===null?E(a,o):_&&_.isColor&&(E(_,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,S){let _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new nt(new bt(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:is(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Y0.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xd),c.material.toneMapped=ct.getTransfer(_.colorSpace)!==gt,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new nt(new Bt(2,2),new Tn({name:"BackgroundMaterial",uniforms:is(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ct.getTransfer(_.colorSpace)!==gt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,S){A.getRGB(Ml,lh(i)),t.buffers.color.setClear(Ml.r,Ml.g,Ml.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(a,o)},render:m,addToRenderList:v,dispose:y}}function Z0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,B,L,R,N){let G=!1,z=u(P,R,L,B);r!==z&&(r=z,c(r.object)),G=f(P,R,L,N),G&&g(P,R,L,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,y(P,B,L,R),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,B,L,R){let N=R.wireframe===!0,G=n[B.id];G===void 0&&(G={},n[B.id]=G);let z=P.isInstancedMesh===!0?P.id:0,H=G[z];H===void 0&&(H={},G[z]=H);let V=H[L.id];V===void 0&&(V={},H[L.id]=V);let K=V[N];return K===void 0&&(K=d(l()),V[N]=K),K}function d(P){let B=[],L=[],R=[];for(let N=0;N<t;N++)B[N]=0,L[N]=0,R[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:L,attributeDivisors:R,object:P,attributes:{},index:null}}function f(P,B,L,R){let N=r.attributes,G=B.attributes,z=0,H=L.getAttributes();for(let V in H)if(H[V].location>=0){let $=N[V],se=G[V];if(se===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(se=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(se=P.instanceColor)),$===void 0||$.attribute!==se||se&&$.data!==se.data)return!0;z++}return r.attributesNum!==z||r.index!==R}function g(P,B,L,R){let N={},G=B.attributes,z=0,H=L.getAttributes();for(let V in H)if(H[V].location>=0){let $=G[V];$===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&($=P.instanceColor));let se={};se.attribute=$,$&&$.data&&(se.data=$.data),N[V]=se,z++}r.attributes=N,r.attributesNum=z,r.index=R}function x(){let P=r.newAttributes;for(let B=0,L=P.length;B<L;B++)P[B]=0}function p(P){m(P,0)}function m(P,B){let L=r.newAttributes,R=r.enabledAttributes,N=r.attributeDivisors;L[P]=1,R[P]===0&&(i.enableVertexAttribArray(P),R[P]=1),N[P]!==B&&(i.vertexAttribDivisor(P,B),N[P]=B)}function v(){let P=r.newAttributes,B=r.enabledAttributes;for(let L=0,R=B.length;L<R;L++)B[L]!==P[L]&&(i.disableVertexAttribArray(L),B[L]=0)}function E(P,B,L,R,N,G,z){z===!0?i.vertexAttribIPointer(P,B,L,N,G):i.vertexAttribPointer(P,B,L,R,N,G)}function y(P,B,L,R){x();let N=R.attributes,G=L.getAttributes(),z=B.defaultAttributeValues;for(let H in G){let V=G[H];if(V.location>=0){let K=N[H];if(K===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let $=K.normalized,se=K.itemSize,Se=e.get(K);if(Se===void 0)continue;let W=Se.buffer,he=Se.type,ge=Se.bytesPerElement,Ne=he===i.INT||he===i.UNSIGNED_INT||K.gpuType===Oo;if(K.isInterleavedBufferAttribute){let me=K.data,Ie=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Qe=K.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let ue=0;ue<V.locationSize;ue++)m(V.location+ue,me.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ue=0;ue<V.locationSize;ue++)p(V.location+ue);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ue=0;ue<V.locationSize;ue++)E(V.location+ue,se/V.locationSize,he,$,Ie*ge,(Qe+se/V.locationSize*ue)*ge,Ne)}else{if(K.isInstancedBufferAttribute){for(let me=0;me<V.locationSize;me++)m(V.location+me,K.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let me=0;me<V.locationSize;me++)p(V.location+me);i.bindBuffer(i.ARRAY_BUFFER,W);for(let me=0;me<V.locationSize;me++)E(V.location+me,se/V.locationSize,he,$,se*ge,se/V.locationSize*me*ge,Ne)}}else if(z!==void 0){let $=z[H];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(V.location,$);break;case 3:i.vertexAttrib3fv(V.location,$);break;case 4:i.vertexAttrib4fv(V.location,$);break;default:i.vertexAttrib1fv(V.location,$)}}}}v()}function A(){C();for(let P in n){let B=n[P];for(let L in B){let R=B[L];for(let N in R){let G=R[N];for(let z in G)h(G[z].object),delete G[z];delete R[N]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let B=n[P.id];for(let L in B){let R=B[L];for(let N in R){let G=R[N];for(let z in G)h(G[z].object),delete G[z];delete R[N]}}delete n[P.id]}function _(P){for(let B in n){let L=n[B];for(let R in L){let N=L[R];if(N[P.id]===void 0)continue;let G=N[P.id];for(let z in G)h(G[z].object),delete G[z];delete N[P.id]}}}function M(P){for(let B in n){let L=n[B],R=P.isInstancedMesh===!0?P.id:0,N=L[R];if(N!==void 0){for(let G in N){let z=N[G];for(let H in z)h(z[H].object),delete z[H];delete N[G]}delete L[R],Object.keys(L).length===0&&delete n[B]}}}function C(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function J0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function K0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==kn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==pn&&_!==on&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:y,maxSamples:A,samples:S}}function $0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Fn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,E=v*4,y=m.clippingState||null;l.value=y,y=h(g,d,E,f);for(let A=0;A!==E;++A)y[A]=t[A];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,y=f;E!==x;++E,y+=4)a.copy(u[E]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var wd=256,j0=3,Q0=20,Yd=256,qd=16,e_=3,t_=new U,n_=new Ve,qs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=t_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(n_));let p=new Gs(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wd,sa(e))}_fromTexture(e,t){e.mapping===_i||e.mapping===Li?this._setSize(e.image.length===0?wd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=El(e,!1,!1),n=Math.log2(e)-j0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=El(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=i_(),this._integrationMaterial=s_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/qd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-e_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Yd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=r_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function i_(){return Zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yd}u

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
	`)}function s_(){return Zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qd}},`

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
	`)}function r_(){return Zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q0}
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
	`)}function a_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Jr||f===Kr)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new oa(g.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Jr||f===Kr,x=f===_i||f===Li;if(g||x){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new qs(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return g&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new qs(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Jr?d.mapping=_i:f===Kr&&(d.mapping=Li),d}function l(d){let f=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function o_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&En("WebGLRenderer: "+n+" extension not supported."),s}}}function l_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function u(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,E=p.count>=65535?Us:Ls,y=new E(Math.ceil(v/3)*6,1),A=y.array;if(x!==null){let _=x.array;m=x.version;for(let M=0,C=0;M<v;M+=3){let T=_[M+0],P=_[M+1],B=_[M+2];A[C++]=T,A[C++]=P,A[C++]=P,A[C++]=B,A[C++]=B,A[C++]=T}}else{m=p.version;for(let _=0,M=0;_<v;_+=3){let C=_+0,T=_+1,P=_+2;A[M++]=C,A[M++]=T,A[M++]=T,A[M++]=P,A[M++]=P,A[M++]=C}}y.version=m;let S=r.get(g);S&&e.remove(S),r.set(g,y)}function d(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function c_(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function h_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function u_(i,e,t){let n=new WeakMap,s=new yt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let C=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let y=o.attributes.position.count*E,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*A*4*u),_=new Mr(S,y,A,u);_.type=on,_.needsUpdate=!0;let M=E*4;for(let T=0;T<u;T++){let P=p[T],B=m[T],L=v[T],R=y*A*4*T;for(let N=0;N<P.count;N++){let G=N*M;f===!0&&(s.fromBufferAttribute(P,N),S[R+G+0]=s.x,S[R+G+1]=s.y,S[R+G+2]=s.z,S[R+G+3]=0),g===!0&&(s.fromBufferAttribute(B,N),S[R+G+4]=s.x,S[R+G+5]=s.y,S[R+G+6]=s.z,S[R+G+7]=0),x===!0&&(s.fromBufferAttribute(L,N),S[R+G+8]=s.x,S[R+G+9]=s.y,S[R+G+10]=s.z,S[R+G+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new le(y,A)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function d_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var f_={[zc]:"LINEAR_TONE_MAPPING",[kc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[Gc]:"ACES_FILMIC_TONE_MAPPING",[Wc]:"AGX_TONE_MAPPING",[Zr]:"NEUTRAL_TONE_MAPPING",[Hc]:"CUSTOM_TONE_MAPPING"};function p_(i,e,t,n,s,r){let a=new _n(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new At;h.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ht([0,2,0,0,2,0],2));let u=new Mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new nt(h,u),f=new Yr(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,v=null,E=[],y=!1,A=performance.now();this.setSize=function(S,_){a.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let M=0;M<E.length;M++){let C=E[M];C.setSize&&C.setSize(S,_)}},this.setEffects=function(S){E=S,y=E.length>0&&E[0].isRenderPass===!0;let _=a.width,M=a.height;E.length>0&&o===null&&(o=new _n(_,M,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(_,M,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&E.some(T=>T.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new fi(_,M),r===!0&&(c.format=jn,c.type=ns)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let T=0;T<E.length;T++){let P=E[T];P.setSize&&P.setSize(_,M),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,_){if(p||S.toneMapping===$n&&E.length===0)return!1;if(v=_,_!==null){let M=_.width,C=_.height;(a.width!==M||a.height!==C)&&this.setSize(M,C)}return y===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=$n,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=m,p=!0;let _=performance.now(),M=(_-A)/1e3;A=_;let C=a,T=o;for(let P=0;P<E.length;P++){let B=E[P];B.enabled!==!1&&(B.render(S,T,C,M),B.needsSwap!==!1&&(C=T,T=T===o?l:o))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,u.defines={},ct.getTransfer(g)===gt&&(u.defines.SRGB_TRANSFER="");let P=f_[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(v),S.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Zd=new sn,Jd=new fi(1,1),Kd=new Cr(1),$d=new Mr,jd=new fo,Qd=new Rr,Ad=[],Rd=[],Cd=new Float32Array(16),Id=new Float32Array(9),Pd=new Float32Array(4);function Js(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wl(i,e){let t=Rd[e];t===void 0&&(t=new Int32Array(e),Rd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function m_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function g_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function __(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function x_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function v_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;Pd.set(n),i.uniformMatrix2fv(this.addr,!1,Pd),kt(t,n)}}function y_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;Id.set(n),i.uniformMatrix3fv(this.addr,!1,Id),kt(t,n)}}function M_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;Cd.set(n),i.uniformMatrix4fv(this.addr,!1,Cd),kt(t,n)}}function S_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function b_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function T_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function w_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function Al(i){return i.version===0&&(i.compareFunction=th,i.needsUpdate=!0),i}function I_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Al(Jd):r=Zd,t.setTexture2D(e||r,s)}function P_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jd,s)}function L_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Al(Kd):r=Qd,t.setTextureCube(e||r,s)}function U_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$d,s)}function N_(i){switch(i){case 5126:return m_;case 35664:return g_;case 35665:return __;case 35666:return x_;case 35674:return v_;case 35675:return y_;case 35676:return M_;case 5124:case 35670:return S_;case 35667:case 35671:return b_;case 35668:case 35672:return E_;case 35669:case 35673:return T_;case 5125:return w_;case 36294:return A_;case 36295:return R_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return P_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return U_}}function D_(i,e){i.uniform1fv(this.addr,e)}function F_(i,e){let t=Js(e,this.size,2);i.uniform2fv(this.addr,t)}function O_(i,e){let t=Js(e,this.size,3);i.uniform3fv(this.addr,t)}function B_(i,e){let t=Js(e,this.size,4);i.uniform4fv(this.addr,t)}function z_(i,e){let t=Js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function k_(i,e){let t=Js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function V_(i,e){let t=Js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function G_(i,e){i.uniform1iv(this.addr,e)}function H_(i,e){i.uniform2iv(this.addr,e)}function W_(i,e){i.uniform3iv(this.addr,e)}function X_(i,e){i.uniform4iv(this.addr,e)}function Y_(i,e){i.uniform1uiv(this.addr,e)}function q_(i,e){i.uniform2uiv(this.addr,e)}function Z_(i,e){i.uniform3uiv(this.addr,e)}function J_(i,e){i.uniform4uiv(this.addr,e)}function K_(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Al(Jd):a=Zd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function $_(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jd,r[a])}function j_(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Al(Kd):a=Qd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Q_(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||$d,r[a])}function ex(i){switch(i){case 5126:return D_;case 35664:return F_;case 35665:return O_;case 35666:return B_;case 35674:return z_;case 35675:return k_;case 35676:return V_;case 5124:case 35670:return G_;case 35667:case 35671:return H_;case 35668:case 35672:return W_;case 35669:case 35673:return X_;case 5125:return Y_;case 36294:return q_;case 36295:return Z_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return Q_}}var mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=N_(t.type)}},gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ex(t.type)}},_h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},dh=/(\w+)(\])?(\[|\.)?/g;function Ld(i,e){i.seq.push(e),i.map[e.id]=e}function tx(i,e,t){let n=i.name,s=n.length;for(dh.lastIndex=0;;){let r=dh.exec(n),a=dh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ld(t,c===void 0?new mh(o,i,e):new gh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new _h(o),Ld(t,u)),t=u}}}var Ys=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);tx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ud(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var nx=37297,ix=0;function sx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Nd=new $e;function rx(i){ct._getMatrix(Nd,ct.workingColorSpace,i);let e=`mat3( ${Nd.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case xr:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Dd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+sx(i.getShaderSource(e),o)}else return r}function ax(i,e){let t=rx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ox={[zc]:"Linear",[kc]:"Reinhard",[Vc]:"Cineon",[Gc]:"ACESFilmic",[Wc]:"AgX",[Zr]:"Neutral",[Hc]:"Custom"};function lx(i,e){let t=ox[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sl=new U;function cx(){ct.getLuminanceCoefficients(Sl);let i=Sl.x.toFixed(4),e=Sl.y.toFixed(4),t=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function ux(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function aa(i){return i!==""}function Fd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Od(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(i){return i.replace(fx,px)}function px(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xh(t)}var mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bd(i){return i.replace(mx,gx)}function gx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var _x={[$i]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};function xx(i){return _x[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vx={[Li]:"ENVMAP_MODE_REFRACTION"};function yx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mx={[Do]:"ENVMAP_BLENDING_MULTIPLY",[Qu]:"ENVMAP_BLENDING_MIX",[ed]:"ENVMAP_BLENDING_ADD"};function Sx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Mx[i.combine]||"ENVMAP_BLENDING_NONE"}function bx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=xx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=yx(t),u=Sx(t),d=hx(t),f=ux(r),g=s.createProgram(),x,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(aa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(aa).join(`
`),p.length>0&&(p+=`
`)):(x=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),p=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?st.tonemapping_pars_fragment:"",t.toneMapping!==$n?lx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,ax("linearToOutputTexel",t.outputColorSpace),cx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),a=xh(a),a=Fd(a,t),a=Od(a,t),o=xh(o),o=Fd(o,t),o=Od(o,t),a=Bd(a),o=Bd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+x+a,E=m+p+o,y=Ud(s,s.VERTEX_SHADER,v),A=Ud(s,s.FRAGMENT_SHADER,E);s.attachShader(g,y),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(T){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(A)||"",R=P.trim(),N=B.trim(),G=L.trim(),z=!0,H=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,A);else{let V=Dd(s,y,"vertex"),K=Dd(s,A,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+R+`
`+V+`
`+K)}else R!==""?Ye("WebGLProgram: Program Info Log:",R):(N===""||G==="")&&(H=!1);H&&(T.diagnostics={runnable:z,programLog:R,vertexShader:{log:N,prefix:x},fragmentShader:{log:G,prefix:p}})}s.deleteShader(y),s.deleteShader(A),_=new Ys(s,g),M=dx(s,g)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,nx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ix++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=A,this}var Ex=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yh(e),t.set(e,n)),n}},yh=class{constructor(e){this.id=Ex++,this.code=e,this.usedTimes=0}};function Tx(i){return i===Ui||i===ta||i===na}function wx(i,e,t,n,s,r){let a=new Sr,o=new vh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,C,T,P,B){let L=T.fog,R=P.geometry,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||N,G),H=d[_.type],V=n.precision;_.precision!==null&&(V=n.getMaxPrecision(_.precision),V!==_.precision&&Ye("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let K=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,$=K!==void 0?K.length:0,se=0;R.morphAttributes.position!==void 0&&(se=1),R.morphAttributes.normal!==void 0&&(se=2),R.morphAttributes.color!==void 0&&(se=3);let Se,W,he,ge;if(H){let Re=ei[H];Se=Re.vertexShader,W=Re.fragmentShader}else{Se=_.vertexShader,W=_.fragmentShader;let Re=o.getVertexShaderStage(_),it=o.getFragmentShaderStage(_);o.update(_,Re,it),he=Re.id,ge=it.id}let Ne=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Ie=P.isInstancedMesh===!0,Qe=P.isBatchedMesh===!0,ue=!!_.map,Pe=!!_.matcap,Ue=!!z,ee=Ue&&z.isPMREMTexture===!0,ce=!!_.aoMap,X=!!_.lightMap,re=!!_.bumpMap&&_.wireframe===!1,ae=!!_.normalMap,O=!!_.displacementMap,Z=!!_.emissiveMap,Q=!!_.metalnessMap,xe=!!_.roughnessMap,De=_.anisotropy>0,F=_.clearcoat>0,rt=_.diffuseRoughness>0,He=_.dispersion>0,xt=_.retroreflectivity>0,ve=_.iridescence>0,Pt=_.sheen>0,We=_.transmission>0,Ke=De&&!!_.anisotropyMap,I=F&&!!_.clearcoatMap,b=F&&!!_.clearcoatNormalMap,Y=F&&!!_.clearcoatRoughnessMap,de=rt&&!!_.diffuseRoughnessMap,oe=ve&&!!_.iridescenceMap,ye=ve&&!!_.iridescenceThicknessMap,be=Pt&&!!_.sheenColorMap,ne=Pt&&!!_.sheenRoughnessMap,ie=!!_.specularMap,Me=!!_.specularColorMap,Fe=!!_.specularIntensityMap,D=We&&!!_.transmissionMap,te=We&&!!_.thicknessMap,fe=!!_.gradientMap,_e=!!_.alphaMap,we=_.alphaTest>0,Ae=!!_.alphaHash,qe=!!_.extensions,pe=$n;_.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(pe=i.toneMapping);let et=ee?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ke={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:Se,fragmentShader:W,defines:_.defines,customVertexShaderID:he,customFragmentShaderID:ge,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:Qe,batchingColor:Qe&&P._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&P.instanceColor!==null,instancingMorph:Ie&&P.morphTexture!==null,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ue,matcap:Pe,envMap:Ue,envMapMode:Ue&&z.mapping,envMapPMREM:ee,envMapMaxLod:ee?et.length-1:null,envMapSize:ee?et[0].width:null,aoMap:ce,lightMap:X,bumpMap:re,normalMap:ae,displacementMap:O,emissiveMap:Z,normalMapObjectSpace:ae&&_.normalMapType===id,normalMapTangentSpace:ae&&_.normalMapType===ia,packedNormalMap:ae&&_.normalMapType===ia&&Tx(_.normalMap.format),metalnessMap:Q,roughnessMap:xe,anisotropy:De,anisotropyMap:Ke,clearcoat:F,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:Y,diffuseRoughness:rt,diffuseRoughnessMap:de,dispersion:He,retroreflection:xt,iridescence:ve,iridescenceMap:oe,iridescenceThicknessMap:ye,sheen:Pt,sheenColorMap:be,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:Me,specularIntensityMap:Fe,transmission:We,transmissionMap:D,thicknessMap:te,gradientMap:fe,opaque:_.transparent===!1&&_.blending===Ws&&_.alphaToCoverage===!1,alphaMap:_e,alphaTest:we,alphaHash:Ae,combine:_.combine,mapUv:ue&&f(_.map.channel),aoMapUv:ce&&f(_.aoMap.channel),lightMapUv:X&&f(_.lightMap.channel),bumpMapUv:re&&f(_.bumpMap.channel),normalMapUv:ae&&f(_.normalMap.channel),displacementMapUv:O&&f(_.displacementMap.channel),emissiveMapUv:Z&&f(_.emissiveMap.channel),metalnessMapUv:Q&&f(_.metalnessMap.channel),roughnessMapUv:xe&&f(_.roughnessMap.channel),anisotropyMapUv:Ke&&f(_.anisotropyMap.channel),clearcoatMapUv:I&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:be&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(_.sheenRoughnessMap.channel),specularMapUv:ie&&f(_.specularMap.channel),specularColorMapUv:Me&&f(_.specularColorMap.channel),specularIntensityMapUv:Fe&&f(_.specularIntensityMap.channel),transmissionMapUv:D&&f(_.transmissionMap.channel),thicknessMapUv:te&&f(_.thicknessMap.channel),alphaMapUv:_e&&f(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ae||De),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!R.attributes.uv&&(ue||_e),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&ae===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:se,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:ue&&_.map.isVideoTexture===!0&&ct.getTransfer(_.map.colorSpace)===gt,decodeVideoTextureEmissive:Z&&_.emissiveMap.isVideoTexture===!0&&ct.getTransfer(_.emissiveMap.colorSpace)===gt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===$t,flipSided:_.side===Ht,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:qe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&_.extensions.multiDraw===!0||Qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function x(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)M.push(C),M.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(p(M,_),m(M,_)),M.push(_.customProgramCacheKey),M.join()}function p(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function m(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let M=d[_.type],C;if(M){let T=ei[M];C=yd.clone(T.uniforms)}else C=_.uniforms;return C}function E(_,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new bx(i,M,_,s),c.push(C),h.set(M,C)),C}function y(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:E,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:S}}function Ax(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Rx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function kd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,x,p,m){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:m},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=p,v.group=m),e++,v}function l(d,f,g,x,p,m,v){v.reversedDepth===!0&&(p=-p);let E=o(d,f,g,x,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(d,f,g,x,p,m){let v=o(d,f,g,x,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||Rx),n.length>1&&n.sort(f||kd),s.length>1&&s.sort(f||kd)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Cx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Vd,i.set(n,[a])):s>=r.length?(a=new Vd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ix(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ve};break;case"SpotLight":t={position:new U,direction:new U,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Px(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Lx=0;function Ux(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Nx(i){let e=new Ix,t=Px(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new at,a=new at;function o(c){let h=0,u=0,d=0,f=0,g=0,x=0,p=0,m=0,v=0,E=0,y=0,A=0,S=0,_=0,M=0,C=0;c.sort(Ux);for(let P=0,B=c.length;P<B;P++){let L=c[P],R=L.color,N=L.intensity,G=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ui?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=R.r*N,u+=R.g*N,d+=R.b*N;else if(L.isSunLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,K=t.get(L);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[g]=K,n.sunShadowMap[g]=z;let $=V.getViewportCount();for(let se=0;se<$;se++)n.sunShadowMatrix[x+se]=V.getMatrix(se),n.sunShadowCascade[x+se]=V._cascadeData[se];x+=$,g++}n.sun[f]=H,f++}else if(L.isDirectionalLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,K=t.get(L);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=L.shadow.matrix,A++}n.directional[p]=H,p++}else if(L.isSpotLight){let H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(R).multiplyScalar(N),H.distance=G,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,n.spot[v]=H;let V=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,V.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[v]=V.matrix,L.castShadow){let K=t.get(L);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=z,_++}v++}else if(L.isRectAreaLight){let H=e.get(L);H.color.copy(R).multiplyScalar(N),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=H,E++}else if(L.isPointLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let V=L.shadow,K=t.get(L);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,K.shadowCameraNear=V.camera.near,K.shadowCameraFar=V.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=L.shadow.matrix,S++}n.point[m]=H,m++}else if(L.isHemisphereLight){let H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(N),H.groundColor.copy(L.groundColor).multiplyScalar(N),n.hemi[y]=H,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.sunLength!==f||T.directionalLength!==p||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==E||T.hemiLength!==y||T.numSunShadows!==g||T.numDirectionalShadows!==A||T.numPointShadows!==S||T.numSpotShadows!==_||T.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=E,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,T.sunLength=f,T.directionalLength=p,T.pointLength=m,T.spotLength=v,T.rectAreaLength=E,T.hemiLength=y,T.numSunShadows=g,T.numDirectionalShadows=A,T.numPointShadows=S,T.numSpotShadows=_,T.numSpotMaps=M,n.version=Lx++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let y=c[v];if(y.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(y.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Gd(i){let e=new Nx(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Dx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Gd(i),e.set(s,[o])):r>=a.length?(o=new Gd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ox=`uniform sampler2D shadow_pass;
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
}`,Bx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],zx=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Hd=new at,ra=new U,fh=new U;function kx(i,e,t){let n=new wi,s=new le,r=new le,a=new yt,o=new So,l=new bo,c={},h=t.maxTextureSize,u={[Pi]:Ht,[Ht]:Pi,[$t]:$t},d=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Fx,fragmentShader:Ox}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new At;g.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new nt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$i;let m=this.type;this.render=function(S,_,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Nu&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$i);let C=i.getRenderTarget(),T=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),B=i.state;B.setBlending(ji),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let L=m!==this.type;L&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(N=>N.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,N=S.length;R<N;R++){let G=S[R],z=G.shadow;if(z===void 0){Ye("WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let H=z.getFrameExtents();s.multiply(H),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,z.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=V,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Hs){if(G.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new _n(s.x,s.y,{format:Ui,type:zn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),z.map.texture.name=G.name+".shadowMap",z.map.depthTexture=new fi(s.x,s.y,on),z.map.depthTexture.name=G.name+".shadowMapDepth",z.map.depthTexture.format=Xn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ct,z.map.depthTexture.magFilter=Ct}else G.isPointLight?(z.map=new oa(s.x),z.map.depthTexture=new Cr(s.x,Bn)):(z.map=new _n(s.x,s.y),z.map.depthTexture=new fi(s.x,s.y,Bn)),z.map.depthTexture.name=G.name+".shadowMap",z.map.depthTexture.format=Xn,this.type===$i?(z.map.depthTexture.compareFunction=V?eh:Qc,z.map.depthTexture.minFilter=nn,z.map.depthTexture.magFilter=nn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ct,z.map.depthTexture.magFilter=Ct);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();G.isPointLight!==!0&&z.updateMatrices(G,M);let $=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let se=0;se<K;se++){let Se=z.getCamera(se);if(G.isPointLight){let W=z.camera,he=z.matrix,ge=G.distance||W.far;ge!==W.far&&(W.far=ge,W.updateProjectionMatrix()),ra.setFromMatrixPosition(G.matrixWorld),W.position.copy(ra),fh.copy(W.position),fh.add(Bx[se]),W.up.copy(zx[se]),W.lookAt(fh),W.updateMatrixWorld(),he.makeTranslation(-ra.x,-ra.y,-ra.z),Hd.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Hd,W.coordinateSystem,W.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,se),i.clear();else{se===0&&(i.setRenderTarget(z.map),i.clear());let W=z.getViewport(se);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),B.viewport(a)}n=z.getFrustum(se),y(_,M,Se,G,$,this.type)}z.isPointLightShadow!==!0&&this.type===Hs&&v(z,M),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(C,T,P)};function v(S,_){let M=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new _n(s.x,s.y,{format:Ui,type:zn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,M,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,M,f,x,null)}function E(S,_,M,C){let T=null,P=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)T=P;else if(T=M.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=T.uuid,L=_.uuid,R=c[B];R===void 0&&(R={},c[B]=R);let N=R[L];N===void 0&&(N=T.clone(),R[L]=N,_.addEventListener("dispose",A)),T=N}if(T.visible=_.visible,T.wireframe=_.wireframe,C===Hs?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:u[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let B=i.properties.get(T);B.light=M}return T}function y(S,_,M,C,T,P){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Hs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let R=e.update(S),N=S.material;if(Array.isArray(N)){let G=R.groups;for(let z=0,H=G.length;z<H;z++){let V=G[z],K=N[V.materialIndex];if(K&&K.visible){let $=E(S,K,C,P);S.onBeforeShadow(i,S,_,M,R,$,V),i.renderBufferDirect(M,null,R,$,S,V),S.onAfterShadow(i,S,_,M,R,$,V)}}}else if(N.visible){let G=E(S,N,C,P);S.onBeforeShadow(i,S,_,M,R,G,null),i.renderBufferDirect(M,null,R,G,S,null),S.onAfterShadow(i,S,_,M,R,G,null)}}let L=S.children;for(let R=0,N=L.length;R<N;R++)y(L[R],_,M,C,T,P)}function A(S){S.target.removeEventListener("dispose",A);for(let M in c){let C=c[M],T=S.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function Vx(i,e){function t(){let D=!1,te=new yt,fe=null,_e=new yt(0,0,0,0);return{setMask:function(we){fe!==we&&!D&&(i.colorMask(we,we,we,we),fe=we)},setLocked:function(we){D=we},setClear:function(we,Ae,qe,pe,et){et===!0&&(we*=pe,Ae*=pe,qe*=pe),te.set(we,Ae,qe,pe),_e.equals(te)===!1&&(i.clearColor(we,Ae,qe,pe),_e.copy(te))},reset:function(){D=!1,fe=null,_e.set(-1,0,0,0)}}}function n(){let D=!1,te=!1,fe=null,_e=null,we=null;return{setReversed:function(Ae){if(te!==Ae){let qe=e.get("EXT_clip_control");Ae?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),te=Ae;let pe=we;we=null,this.setClear(pe)}},getReversed:function(){return te},setTest:function(Ae){Ae?me(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(Ae){fe!==Ae&&!D&&(i.depthMask(Ae),fe=Ae)},setFunc:function(Ae){if(te&&(Ae=fd[Ae]),_e!==Ae){switch(Ae){case to:i.depthFunc(i.NEVER);break;case no:i.depthFunc(i.ALWAYS);break;case io:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case so:i.depthFunc(i.EQUAL);break;case ro:i.depthFunc(i.GEQUAL);break;case ao:i.depthFunc(i.GREATER);break;case oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Ae}},setLocked:function(Ae){D=Ae},setClear:function(Ae){we!==Ae&&(we=Ae,te&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){D=!1,fe=null,_e=null,we=null,te=!1}}}function s(){let D=!1,te=null,fe=null,_e=null,we=null,Ae=null,qe=null,pe=null,et=null;return{setTest:function(ke){D||(ke?me(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(ke){te!==ke&&!D&&(i.stencilMask(ke),te=ke)},setFunc:function(ke,Re,it){(fe!==ke||_e!==Re||we!==it)&&(i.stencilFunc(ke,Re,it),fe=ke,_e=Re,we=it)},setOp:function(ke,Re,it){(Ae!==ke||qe!==Re||pe!==it)&&(i.stencilOp(ke,Re,it),Ae=ke,qe=Re,pe=it)},setLocked:function(ke){D=ke},setClear:function(ke){et!==ke&&(i.clearStencil(ke),et=ke)},reset:function(){D=!1,te=null,fe=null,_e=null,we=null,Ae=null,qe=null,pe=null,et=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,E=null,y=null,A=null,S=null,_=null,M=new Ve(0,0,0),C=0,T=!1,P=null,B=null,L=null,R=null,N=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,H=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=H>=1):V.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=H>=2);let K=null,$={},se=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),W=new yt().fromArray(se),he=new yt().fromArray(Se);function ge(D,te,fe,_e){let we=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(D,Ae),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<fe;qe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(te+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Ae}let Ne={};Ne[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(i.DEPTH_TEST),a.setFunc(Ts),ae(!1),O(Nc),me(i.CULL_FACE),X(ji);function me(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Ie(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Qe(D,te){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===te&&d[i.READ_FRAMEBUFFER]===te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,te),d[i.DRAW_FRAMEBUFFER]=te,d[i.READ_FRAMEBUFFER]=te,!0):d[D]===te?!1:(i.bindFramebuffer(D,te),d[D]=te,!0)}function ue(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function Pe(D,te){let fe=g,_e=!1;if(D){fe=f.get(te),fe===void 0&&(fe=[],f.set(te,fe));let we=D.textures;if(fe.length!==we.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,qe=we.length;Ae<qe;Ae++)fe[Ae]=i.COLOR_ATTACHMENT0+Ae;fe.length=we.length,_e=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,_e=!0);_e&&i.drawBuffers(fe)}function Ue(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let ee={[es]:i.FUNC_ADD,[Fu]:i.FUNC_SUBTRACT,[Ou]:i.FUNC_REVERSE_SUBTRACT};ee[Bu]=i.MIN,ee[zu]=i.MAX;let ce={[ku]:i.ZERO,[Vu]:i.ONE,[Gu]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[Zu]:i.SRC_ALPHA_SATURATE,[Yu]:i.DST_COLOR,[Wu]:i.DST_ALPHA,[Hu]:i.ONE_MINUS_SRC_COLOR,[Bc]:i.ONE_MINUS_SRC_ALPHA,[qu]:i.ONE_MINUS_DST_COLOR,[Xu]:i.ONE_MINUS_DST_ALPHA,[Ju]:i.CONSTANT_COLOR,[Ku]:i.ONE_MINUS_CONSTANT_COLOR,[$u]:i.CONSTANT_ALPHA,[ju]:i.ONE_MINUS_CONSTANT_ALPHA};function X(D,te,fe,_e,we,Ae,qe,pe,et,ke){if(D===ji){p===!0&&(Ie(i.BLEND),p=!1);return}if(p===!1&&(me(i.BLEND),p=!0),D!==Du){if(D!==m||ke!==T){if((v!==es||A!==es)&&(i.blendEquation(i.FUNC_ADD),v=es,A=es),ke)switch(D){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qi:i.blendFunc(i.ONE,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",D);break}else switch(D){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dc:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",D);break}E=null,y=null,S=null,_=null,M.set(0,0,0),C=0,m=D,T=ke}return}we=we||te,Ae=Ae||fe,qe=qe||_e,(te!==v||we!==A)&&(i.blendEquationSeparate(ee[te],ee[we]),v=te,A=we),(fe!==E||_e!==y||Ae!==S||qe!==_)&&(i.blendFuncSeparate(ce[fe],ce[_e],ce[Ae],ce[qe]),E=fe,y=_e,S=Ae,_=qe),(pe.equals(M)===!1||et!==C)&&(i.blendColor(pe.r,pe.g,pe.b,et),M.copy(pe),C=et),m=D,T=!1}function re(D,te){D.side===$t?Ie(i.CULL_FACE):me(i.CULL_FACE);let fe=D.side===Ht;te&&(fe=!fe),ae(fe),D.blending===Ws&&D.transparent===!1?X(ji):X(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let _e=D.stencilWrite;o.setTest(_e),_e&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Q(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(D){P!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),P=D)}function O(D){D!==Lu?(me(i.CULL_FACE),D!==B&&(D===Nc?i.cullFace(i.BACK):D===Uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),B=D}function Z(D){D!==L&&(z&&i.lineWidth(D),L=D)}function Q(D,te,fe){D?(me(i.POLYGON_OFFSET_FILL),(R!==te||N!==fe)&&(R=te,N=fe,a.getReversed()&&(te=-te,fe=-fe),i.polygonOffset(te,fe))):Ie(i.POLYGON_OFFSET_FILL)}function xe(D){D?me(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function De(D){D===void 0&&(D=i.TEXTURE0+G-1),K!==D&&(i.activeTexture(D),K=D)}function F(D,te,fe){fe===void 0&&(K===null?fe=i.TEXTURE0+G-1:fe=K);let _e=$[fe];_e===void 0&&(_e={type:void 0,texture:void 0},$[fe]=_e),(_e.type!==D||_e.texture!==te)&&(K!==fe&&(i.activeTexture(fe),K=fe),i.bindTexture(D,te||Ne[D]),_e.type=D,_e.texture=te)}function rt(){let D=$[K];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function He(){try{i.compressedTexImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function ve(){try{i.texSubImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function I(){try{i.texStorage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function b(){try{i.texStorage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Y(){try{i.texImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function de(){try{i.texImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function oe(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function ye(D,te){u[D]!==te&&(i.pixelStorei(D,te),u[D]=te)}function be(D){W.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),W.copy(D))}function ne(D){he.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),he.copy(D))}function ie(D,te){let fe=c.get(te);fe===void 0&&(fe=new WeakMap,c.set(te,fe));let _e=fe.get(D);_e===void 0&&(_e=i.getUniformBlockIndex(te,D.name),i.uniformBlockBinding(te,_e,_e),fe.set(D,_e))}function Me(D,te,fe){let we=c.get(te).get(D);l[we]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,fe),l[we]=fe)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,$={},d={},l={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,E=null,y=null,A=null,S=null,_=null,M=new Ve(0,0,0),C=0,T=!1,P=null,B=null,L=null,R=null,N=null,W.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:Ie,bindFramebuffer:Qe,getBoundFramebuffer:ue,drawBuffers:Pe,useProgram:Ue,setBlending:X,setMaterial:re,setFlipSided:ae,setCullFace:O,setLineWidth:Z,setPolygonOffset:Q,setScissorTest:xe,activeTexture:De,bindTexture:F,unbindTexture:rt,compressedTexImage2D:He,compressedTexImage3D:xt,texImage2D:Y,texImage3D:de,pixelStorei:ye,getParameter:oe,updateUBOMapping:ie,uniformBlockBinding:Me,texStorage2D:I,texStorage3D:b,texSubImage2D:ve,texSubImage3D:Pt,compressedTexSubImage2D:We,compressedTexSubImage3D:Ke,scissor:be,viewport:ne,reset:Fe}}function Gx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,x=new FinalizationRegistry(I=>g.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,b){return p?new OffscreenCanvas(I,b):vr("canvas")}function v(I,b,Y){let de=1,oe=Ke(I);if((oe.width>Y||oe.height>Y)&&(de=Y/Math.max(oe.width,oe.height)),de<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ye=Math.floor(de*oe.width),be=Math.floor(de*oe.height);d===void 0&&(d=m(ye,be));let ne=b?m(ye,be):d;return ne.width=ye,ne.height=be,ne.getContext("2d").drawImage(I,0,0,ye,be),Ye("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ye+"x"+be+")."),ne}else return"data"in I&&Ye("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),I;return I}function E(I){return I.type===on&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){i.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,b,Y,de,oe,ye=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let be;de&&(be=e.get("EXT_texture_norm16"),be||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=b;if(b===i.RED&&(Y===i.FLOAT&&(ne=i.R32F),Y===i.HALF_FLOAT&&(ne=i.R16F),Y===i.UNSIGNED_BYTE&&(ne=i.R8),Y===i.UNSIGNED_SHORT&&be&&(ne=be.R16_EXT),Y===i.SHORT&&be&&(ne=be.R16_SNORM_EXT)),b===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.R8UI),Y===i.UNSIGNED_SHORT&&(ne=i.R16UI),Y===i.UNSIGNED_INT&&(ne=i.R32UI),Y===i.BYTE&&(ne=i.R8I),Y===i.SHORT&&(ne=i.R16I),Y===i.INT&&(ne=i.R32I)),b===i.RG&&(Y===i.FLOAT&&(ne=i.RG32F),Y===i.HALF_FLOAT&&(ne=i.RG16F),Y===i.UNSIGNED_BYTE&&(ne=i.RG8),Y===i.UNSIGNED_SHORT&&be&&(ne=be.RG16_EXT),Y===i.SHORT&&be&&(ne=be.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RG16UI),Y===i.UNSIGNED_INT&&(ne=i.RG32UI),Y===i.BYTE&&(ne=i.RG8I),Y===i.SHORT&&(ne=i.RG16I),Y===i.INT&&(ne=i.RG32I)),b===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),Y===i.UNSIGNED_INT&&(ne=i.RGB32UI),Y===i.BYTE&&(ne=i.RGB8I),Y===i.SHORT&&(ne=i.RGB16I),Y===i.INT&&(ne=i.RGB32I)),b===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ne=i.RGBA32UI),Y===i.BYTE&&(ne=i.RGBA8I),Y===i.SHORT&&(ne=i.RGBA16I),Y===i.INT&&(ne=i.RGBA32I)),b===i.RGB&&(Y===i.UNSIGNED_SHORT&&be&&(ne=be.RGB16_EXT),Y===i.SHORT&&be&&(ne=be.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),b===i.RGBA){let ie=ye?xr:ct.getTransfer(oe);Y===i.FLOAT&&(ne=i.RGBA32F),Y===i.HALF_FLOAT&&(ne=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ne=ie===gt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&be&&(ne=be.RGBA16_EXT),Y===i.SHORT&&be&&(ne=be.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(I,b){let Y;return I?b===null||b===Bn||b===ns?Y=i.DEPTH24_STENCIL8:b===on?Y=i.DEPTH32F_STENCIL8:b===Xs&&(Y=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Bn||b===ns?Y=i.DEPTH_COMPONENT24:b===on?Y=i.DEPTH_COMPONENT32F:b===Xs&&(Y=i.DEPTH_COMPONENT16),Y}function M(I,b){return E(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ct&&I.minFilter!==nn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function C(I){let b=new WeakRef(I);n.get(I).__ref=b,g.add(b),x.register(I,b,b)}function T(I){let b=n.get(I).__ref;b!==void 0&&(g.delete(b),x.unregister(b))}function P(I){L(I.target)}function B(I){R(I.target)}function L(I){I.removeEventListener("dispose",P),T(I),G(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function R(I){I.removeEventListener("dispose",B),T(I),H(I)}function N(){for(let I of g){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?R(b):L(b))}g.clear(),u.clear()}function G(I){let b=n.get(I);if(b.__webglInit===void 0)return;let Y=I.source,de=f.get(Y);if(de){let oe=de[b.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&z(I),Object.keys(de).length===0&&f.delete(Y)}n.remove(I)}function z(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let Y=I.source,de=f.get(Y);delete de[b.__cacheKey],a.memory.textures--}function H(I){let b=n.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let Y=I.depthTexture;if(Y&&Y.renderTarget===I&&L(Y),I.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(b.__webglFramebuffer[oe]))for(let ye=0;ye<b.__webglFramebuffer[oe].length;ye++)i.deleteFramebuffer(b.__webglFramebuffer[oe][ye]);else i.deleteFramebuffer(b.__webglFramebuffer[oe]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[oe])}else{if(Array.isArray(b.__webglFramebuffer))for(let oe=0;oe<b.__webglFramebuffer.length;oe++)i.deleteFramebuffer(b.__webglFramebuffer[oe]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let oe=0;oe<b.__webglColorRenderbuffer.length;oe++)b.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[oe]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let de=I.textures;for(let oe=0,ye=de.length;oe<ye;oe++){let be=n.get(de[oe]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(de[oe])}n.remove(I)}let V=0;function K(){V=0}function $(){return V}function se(I){V=I}function Se(){let I=V;return I>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,I}function W(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function he(I,b){let Y=n.get(I);if(I.isVideoTexture&&Pt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let de=I.image;if(de===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{X(Y,I,b);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+b)}function ge(I,b){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){X(Y,I,b);return}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+b)}function Ne(I,b){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){X(Y,I,b);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+b)}function me(I,b){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){re(Y,I,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+b)}let Ie={[hi]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[lo]:i.MIRRORED_REPEAT},Qe={[Ct]:i.NEAREST,[Fo]:i.NEAREST_MIPMAP_NEAREST,[Yc]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[td]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},ue={[rd]:i.NEVER,[th]:i.ALWAYS,[ad]:i.LESS,[Qc]:i.LEQUAL,[od]:i.EQUAL,[eh]:i.GEQUAL,[ld]:i.GREATER,[cd]:i.NOTEQUAL};function Pe(I,b){let Y=b.magFilter,de=b.minFilter;if(b.type===on&&b.format!==Xn&&b.format!==jn&&e.has("OES_texture_float_linear")===!1&&((Y!==Ct||de!==Ct&&de!==Fo)&&En("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Ct,de=de!==Ct&&de!==nn&&b.mipmaps.length>0?Fo:Ct),i.texParameteri(I,i.TEXTURE_WRAP_S,Ie[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ie[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ie[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Qe[Y]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Qe[de]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ue[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ct||b.minFilter!==Yc&&b.minFilter!==ts||b.type===on&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ue(I,b){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",P),C(b));let de=b.source,oe=f.get(de);oe===void 0&&(oe={},f.set(de,oe));let ye=W(b);if(ye!==I.__cacheKey){oe[ye]===void 0&&(oe[ye]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),oe[ye].usedTimes++;let be=oe[I.__cacheKey];be!==void 0&&(oe[I.__cacheKey].usedTimes--,be.usedTimes===0&&z(b)),I.__cacheKey=ye,I.__webglTexture=oe[ye].texture}return Y}function ee(I,b,Y){return Math.floor(Math.floor(I/Y)/b)}function ce(I,b,Y,de){let ye=I.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Y,de,b.data);else{ye.sort((Fe,D)=>Fe.start-D.start);let be=0;for(let Fe=1;Fe<ye.length;Fe++){let D=ye[be],te=ye[Fe],fe=D.start+D.count,_e=ee(te.start,b.width,4),we=ee(D.start,b.width,4);te.start<=fe+1&&_e===we&&ee(te.start+te.count-1,b.width,4)===_e?D.count=Math.max(D.count,te.start+te.count-D.start):(++be,ye[be]=te)}ye.length=be+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Fe=0,D=ye.length;Fe<D;Fe++){let te=ye[Fe],fe=Math.floor(te.start/4),_e=Math.ceil(te.count/4),we=fe%b.width,Ae=Math.floor(fe/b.width),qe=_e,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(i.TEXTURE_2D,0,we,Ae,qe,pe,Y,de,b.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function X(I,b,Y){let de=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(de=i.TEXTURE_3D);let oe=Ue(I,b),ye=b.source;t.bindTexture(de,I.__webglTexture,i.TEXTURE0+Y);let be=n.get(ye);if(ye.version!==be.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let pe=ct.getPrimaries(ct.workingColorSpace),et=b.colorSpace===xi?null:ct.getPrimaries(b.colorSpace),ke=b.colorSpace===xi||pe===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ie=v(b.image,!1,s.maxTextureSize);ie=We(b,ie);let Me=r.convert(b.format,b.colorSpace),Fe=r.convert(b.type),D=S(b.internalFormat,Me,Fe,b.normalized,b.colorSpace,b.isVideoTexture);Pe(de,b);let te,fe=b.mipmaps,_e=b.isVideoTexture!==!0,we=be.__version===void 0||oe===!0,Ae=ye.dataReady,qe=M(b,ie);if(b.isDepthTexture)D=_(b.format===jn,b.type),we&&(_e?t.texStorage2D(i.TEXTURE_2D,1,D,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,D,ie.width,ie.height,0,Me,Fe,null));else if(b.isDataTexture)if(fe.length>0){_e&&we&&t.texStorage2D(i.TEXTURE_2D,qe,D,fe[0].width,fe[0].height);for(let pe=0,et=fe.length;pe<et;pe++)te=fe[pe],_e?Ae&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,te.width,te.height,Me,Fe,te.data):t.texImage2D(i.TEXTURE_2D,pe,D,te.width,te.height,0,Me,Fe,te.data);b.generateMipmaps=!1}else _e?(we&&t.texStorage2D(i.TEXTURE_2D,qe,D,ie.width,ie.height),Ae&&ce(b,ie,Me,Fe)):t.texImage2D(i.TEXTURE_2D,0,D,ie.width,ie.height,0,Me,Fe,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){_e&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,D,fe[0].width,fe[0].height,ie.depth);for(let pe=0,et=fe.length;pe<et;pe++)if(te=fe[pe],b.format!==kn)if(Me!==null)if(_e){if(Ae)if(b.layerUpdates.size>0){let ke=uh(te.width,te.height,b.format,b.type);for(let Re of b.layerUpdates){let it=te.data.subarray(Re*ke/te.data.BYTES_PER_ELEMENT,(Re+1)*ke/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Re,te.width,te.height,1,Me,it)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,te.width,te.height,ie.depth,Me,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,D,te.width,te.height,ie.depth,0,te.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,te.width,te.height,ie.depth,Me,Fe,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,D,te.width,te.height,ie.depth,0,Me,Fe,te.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{_e&&we&&t.texStorage2D(i.TEXTURE_2D,qe,D,fe[0].width,fe[0].height);for(let pe=0,et=fe.length;pe<et;pe++)te=fe[pe],b.format!==kn?Me!==null?_e?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,te.width,te.height,Me,te.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,D,te.width,te.height,0,te.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Ae&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,te.width,te.height,Me,Fe,te.data):t.texImage2D(i.TEXTURE_2D,pe,D,te.width,te.height,0,Me,Fe,te.data)}else if(b.isDataArrayTexture)if(_e){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,D,ie.width,ie.height,ie.depth),Ae)if(b.layerUpdates.size>0){let pe=uh(ie.width,ie.height,b.format,b.type);for(let et of b.layerUpdates){let ke=ie.data.subarray(et*pe/ie.data.BYTES_PER_ELEMENT,(et+1)*pe/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ie.width,ie.height,1,Me,Fe,ke)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Me,Fe,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,ie.width,ie.height,ie.depth,0,Me,Fe,ie.data);else if(b.isData3DTexture)_e?(we&&t.texStorage3D(i.TEXTURE_3D,qe,D,ie.width,ie.height,ie.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Me,Fe,ie.data)):t.texImage3D(i.TEXTURE_3D,0,D,ie.width,ie.height,ie.depth,0,Me,Fe,ie.data);else if(b.isFramebufferTexture){if(we)if(_e)t.texStorage2D(i.TEXTURE_2D,qe,D,ie.width,ie.height);else{let pe=ie.width,et=ie.height;for(let ke=0;ke<qe;ke++)t.texImage2D(i.TEXTURE_2D,ke,D,pe,et,0,Me,Fe,null),pe>>=1,et>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pe=i.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==pe){pe.appendChild(ie),u.add(b),pe.onpaint=it=>{let Dt=it.changedElements;for(let In of u)Dt.includes(In.image)&&(In.needsUpdate=!0)},pe.requestPaint();return}let et;try{et=pe.getElementImageDefaultSize(ie)}catch(it){if(it.name!=="InvalidStateError")throw it;pe.requestPaint();return}let ke=Math.ceil(et.width),Re=Math.ceil(et.height);if(ke===0||Re===0)return;(we||I.__width!==ke||I.__height!==Re)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ke,Re,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=ke,I.__height=Re),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ie,{width:ke,height:Re}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(_e&&we){let pe=Ke(fe[0]);t.texStorage2D(i.TEXTURE_2D,qe,D,pe.width,pe.height)}for(let pe=0,et=fe.length;pe<et;pe++)te=fe[pe],_e?Ae&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Me,Fe,te):t.texImage2D(i.TEXTURE_2D,pe,D,Me,Fe,te);b.generateMipmaps=!1}else if(_e){if(we){let pe=Ke(ie);t.texStorage2D(i.TEXTURE_2D,qe,D,pe.width,pe.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Fe,ie)}else t.texImage2D(i.TEXTURE_2D,0,D,Me,Fe,ie);E(b)&&b.mipmapsAutoUpdate===!0&&y(de),be.__version=ye.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function re(I,b,Y){if(b.image.length!==6)return;let de=Ue(I,b),oe=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Y);let ye=n.get(oe);if(oe.version!==ye.__version||de===!0){t.activeTexture(i.TEXTURE0+Y);let be=ct.getPrimaries(ct.workingColorSpace),ne=b.colorSpace===xi?null:ct.getPrimaries(b.colorSpace),ie=b.colorSpace===xi||be===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Me=b.isCompressedTexture||b.image[0].isCompressedTexture,Fe=b.image[0]&&b.image[0].isDataTexture,D=[];for(let Re=0;Re<6;Re++)!Me&&!Fe?D[Re]=v(b.image[Re],!0,s.maxCubemapSize):D[Re]=Fe?b.image[Re].image:b.image[Re],D[Re]=We(b,D[Re]);let te=D[0],fe=r.convert(b.format,b.colorSpace),_e=r.convert(b.type),we=S(b.internalFormat,fe,_e,b.normalized,b.colorSpace),Ae=b.isVideoTexture!==!0,qe=ye.__version===void 0||de===!0,pe=oe.dataReady,et=M(b,te);Pe(i.TEXTURE_CUBE_MAP,b);let ke;if(b.isDepthTexture){if(we=_(b.format===jn,b.type),qe)if(Ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,te.width,te.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,we,te.width,te.height,0,fe,_e,null)}else if(Me){Ae&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,we,te.width,te.height);for(let Re=0;Re<6;Re++){ke=D[Re].mipmaps;for(let it=0;it<ke.length;it++){let Dt=ke[it];b.format!==kn?fe!==null?Ae?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,it,0,0,Dt.width,Dt.height,fe,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,it,we,Dt.width,Dt.height,0,Dt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,it,0,0,Dt.width,Dt.height,fe,_e,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,it,we,Dt.width,Dt.height,0,fe,_e,Dt.data)}}}else{if(ke=b.mipmaps,Ae&&qe){ke.length>0&&et++;let Re=Ke(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,we,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Fe){Ae?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,D[Re].width,D[Re].height,fe,_e,D[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,we,D[Re].width,D[Re].height,0,fe,_e,D[Re].data);for(let it=0;it<ke.length;it++){let In=ke[it].image[Re].image;Ae?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,it+1,0,0,In.width,In.height,fe,_e,In.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,it+1,we,In.width,In.height,0,fe,_e,In.data)}}else{Ae?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,fe,_e,D[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,we,fe,_e,D[Re]);for(let it=0;it<ke.length;it++){let Dt=ke[it];Ae?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,it+1,0,0,fe,_e,Dt.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,it+1,we,fe,_e,Dt.image[Re])}}}E(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ye.__version=oe.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function ae(I,b,Y,de,oe,ye){let be=r.convert(Y.format,Y.colorSpace),ne=r.convert(Y.type),ie=S(Y.internalFormat,be,ne,Y.normalized,Y.colorSpace),Me=n.get(b),Fe=n.get(Y);if(Fe.__renderTarget=b,!Me.__hasExternalTextures){let D=Math.max(1,b.width>>ye),te=Math.max(1,b.height>>ye);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,ye,ie,D,te,b.depth,0,be,ne,null):t.texImage2D(oe,ye,ie,D,te,0,be,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ve(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,oe,Fe.__webglTexture,0,xt(b)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,oe,Fe.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function O(I,b,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let de=b.depthTexture,oe=de&&de.isDepthTexture?de.type:null,ye=_(b.stencilBuffer,oe),be=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(b),ye,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(b),ye,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ye,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,I)}else{let de=b.textures;for(let oe=0;oe<de.length;oe++){let ye=de[oe],be=r.convert(ye.format,ye.colorSpace),ne=r.convert(ye.type),ie=S(ye.internalFormat,be,ne,ye.normalized,ye.colorSpace);ve(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(b),ie,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(b),ie,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ie,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Z(I,b,Y){let de=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(b.depthTexture);oe.__renderTarget=b;let ye=de?b.depthTexture.image[0]:b.depthTexture.image;(!oe.__webglTexture||ye.width!==b.width||ye.height!==b.height)&&(ye.width=b.width,ye.height=b.height,b.depthTexture.needsUpdate=!0),de?me(b.depthTexture,0):he(b.depthTexture,0);let be=oe.__webglTexture,ne=xt(b),ie=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Me=b.depthTexture.format===jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Xn)ve(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ie,be,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ie,be,0);else if(b.depthTexture.format===jn)ve(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ie,be,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ie,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Q(I){let b=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let de=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),de){let oe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,de.removeEventListener("dispose",oe)};de.addEventListener("dispose",oe),b.__depthDisposeCallback=oe}b.__boundDepthTexture=de}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(Y)for(let de=0;de<6;de++)Z(b.__webglFramebuffer[de],I,de);else I.texture.mipmaps.length>0?Z(b.__webglFramebuffer[0],I,0):Z(b.__webglFramebuffer,I,0);else if(Y){b.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[de]),b.__webglDepthbuffer[de]===void 0)b.__webglDepthbuffer[de]=i.createRenderbuffer(),O(b.__webglDepthbuffer[de],I,!1);else{let oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=b.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ye)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),O(b.__webglDepthbuffer,I,!1);else{let oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(I,b,Y){let de=n.get(I);b!==void 0&&ae(de.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Q(I)}function De(I){let b=I.texture,Y=n.get(I),de=n.get(b);I.addEventListener("dispose",B),C(I);let oe=I.textures,ye=I.isWebGLCubeRenderTarget===!0,be=oe.length>1;if(be||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=b.version,a.memory.textures++),ye){Y.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(b.mipmaps.length>0){Y.__webglFramebuffer[ne]=[];for(let ie=0;ie<b.mipmaps.length;ie++)Y.__webglFramebuffer[ne][ie]=i.createFramebuffer()}else Y.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ne=0;ne<b.mipmaps.length;ne++)Y.__webglFramebuffer[ne]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(be)for(let ne=0,ie=oe.length;ne<ie;ne++){let Me=n.get(oe[ne]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&ve(I)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ne=0;ne<oe.length;ne++){let ie=oe[ne];Y.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ne]);let Me=r.convert(ie.format,ie.colorSpace),Fe=r.convert(ie.type),D=S(ie.internalFormat,Me,Fe,ie.normalized,ie.colorSpace,I.isXRRenderTarget===!0),te=xt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,D,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),O(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,b);for(let ne=0;ne<6;ne++)if(b.mipmaps.length>0)for(let ie=0;ie<b.mipmaps.length;ie++)ae(Y.__webglFramebuffer[ne][ie],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else ae(Y.__webglFramebuffer[ne],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);E(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(be){for(let ne=0,ie=oe.length;ne<ie;ne++){let Me=oe[ne],Fe=n.get(Me),D=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Fe.__webglTexture),Pe(D,Me),ae(Y.__webglFramebuffer,I,Me,i.COLOR_ATTACHMENT0+ne,D,0),E(Me)&&y(D)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ne=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,de.__webglTexture),Pe(ne,b),b.mipmaps.length>0)for(let ie=0;ie<b.mipmaps.length;ie++)ae(Y.__webglFramebuffer[ie],I,b,i.COLOR_ATTACHMENT0,ne,ie);else ae(Y.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,ne,0);E(b)?y(ne):b.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Q(I)}function F(I){let b=I.textures;for(let Y=0,de=b.length;Y<de;Y++){let oe=b[Y];if(E(oe)&&oe.mipmapsAutoUpdate===!0){let ye=A(I),be=n.get(oe).__webglTexture;t.bindTexture(ye,be),y(ye),t.unbindTexture()}}}let rt=[];function He(I){if(I.samples>0){if(ve(I)===!1){let b=I.textures,Y=I.width,de=I.height,oe=i.COLOR_BUFFER_BIT,ye=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(I),ne=b.length>1;if(ne)for(let Me=0;Me<b.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Me=0;Me<b.length;Me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Me]);let Fe=n.get(b[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,Y,de,0,0,Y,de,oe,i.NEAREST),l===!0&&(rt.length=0,rt.push(i.COLOR_ATTACHMENT0+Me),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&rt.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let Me=0;Me<b.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,be.__webglColorRenderbuffer[Me]);let Fe=n.get(b[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function xt(I){return Math.min(s.maxSamples,I.samples)}function ve(I){let b=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pt(I){let b=a.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function We(I,b){let Y=I.colorSpace,de=I.format,oe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==_r&&Y!==xi&&(ct.getTransfer(Y)===gt?(de!==kn||oe!==pn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",Y)),b}function Ke(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Se,this.resetTextureUnits=K,this.getTextureUnits=$,this.setTextureUnits=se,this.setTexture2D=he,this.setTexture2DArray=ge,this.setTexture3D=Ne,this.setTextureCube=me,this.rebindTextures=xe,this.setupRenderTarget=De,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ve,this.dispose=N}function Hx(i,e){function t(n,s=xi){let r,a=ct.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===Bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qc)return i.BYTE;if(n===Zc)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===Oo)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===$c)return i.ALPHA;if(n===jc)return i.RGB;if(n===kn)return i.RGBA;if(n===Xn)return i.DEPTH_COMPONENT;if(n===jn)return i.DEPTH_STENCIL;if(n===ko)return i.RED;if(n===Vo)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===Go)return i.RG_INTEGER;if(n===Ho)return i.RGBA_INTEGER;if(n===$r||n===jr||n===Qr||n===ea)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wo||n===Xo||n===Yo||n===qo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zo||n===Jo||n===Ko||n===$o||n===jo||n===ta||n===Qo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zo||n===Jo)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ko)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$o)return r.COMPRESSED_R11_EAC;if(n===jo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ta)return r.COMPRESSED_RG11_EAC;if(n===Qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===al)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pl||n===ml||n===gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pl)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===xl||n===na||n===vl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xx=`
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

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tn({vertexShader:Wx,fragmentShader:Xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sh=class extends Yn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new Mh,m={},v=t.getContextAttributes(),E=null,y=null,A=[],S=[],_=new le,M=null,C=null,T=new Zt;T.viewport=new yt;let P=new Zt;P.viewport=new yt;let B=[T,P],L=new No,R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let he=A[W];return he===void 0&&(he=new Cs,A[W]=he),he.getTargetRaySpace()},this.getControllerGrip=function(W){let he=A[W];return he===void 0&&(he=new Cs,A[W]=he),he.getGripSpace()},this.getHand=function(W){let he=A[W];return he===void 0&&(he=new Cs,A[W]=he),he.getHandSpace()};function G(W){let he=S.indexOf(W.inputSource);if(he===-1)return;let ge=A[he];ge!==void 0&&(ge.update(W.inputSource,W.frame,c||a),ge.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",H);for(let W=0;W<A.length;W++){let he=S[W];he!==null&&(S[W]=null,A[W].disconnect(he))}R=null,N=null,p.reset();for(let W in m)delete m[W];if(e.setRenderTarget(E),f=null,d=null,u=null,s=null,y=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),C!==null){let W=C.camera;W.fov=C.fov,W.zoom=C.zoom,W.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",z),s.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ne=null,me=null;v.depth&&(me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=v.stencil?jn:Xn,Ne=v.stencil?ns:Bn);let Ie={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new _n(d.textureWidth,d.textureHeight,{format:kn,type:pn,depthTexture:new fi(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new _n(f.framebufferWidth,f.framebufferHeight,{format:kn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(W){for(let he=0;he<W.removed.length;he++){let ge=W.removed[he],Ne=S.indexOf(ge);Ne>=0&&(S[Ne]=null,A[Ne].disconnect(ge))}for(let he=0;he<W.added.length;he++){let ge=W.added[he],Ne=S.indexOf(ge);if(Ne===-1){for(let Ie=0;Ie<A.length;Ie++)if(Ie>=S.length){S.push(ge),Ne=Ie;break}else if(S[Ie]===null){S[Ie]=ge,Ne=Ie;break}if(Ne===-1)break}let me=A[Ne];me&&me.connect(ge)}}function V(W,he){he===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(he.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let he=W.near,ge=W.far;p.texture!==null&&(p.depthNear>0&&(he=p.depthNear),p.depthFar>0&&(ge=p.depthFar)),L.near=P.near=T.near=he,L.far=P.far=T.far=ge,(R!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),R=L.near,N=L.far),L.layers.mask=W.layers.mask|6,T.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let Ne=W.parent,me=L.cameras;V(L,Ne);for(let Ie=0;Ie<me.length;Ie++)V(me[Ie],Ne);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&W.isPerspectiveCamera&&(C={camera:W,fov:W.fov,zoom:W.zoom}),K(W,L,Ne)};function K(W,he,ge){ge===null?W.matrix.copy(he.matrixWorld):(W.matrix.copy(ge.matrixWorld),W.matrix.invert(),W.matrix.multiply(he.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(he.projectionMatrix),W.projectionMatrixInverse.copy(he.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Yi*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(W){return m[W]};let $=null;function se(W,he){if(h=he.getViewerPose(c||a),g=he,h!==null){let ge=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ne=!1;ge.length!==L.cameras.length&&(L.cameras.length=0,Ne=!0);for(let ue=0;ue<ge.length;ue++){let Pe=ge[ue],Ue=null;if(f!==null)Ue=f.getViewport(Pe);else{let ce=u.getViewSubImage(d,Pe);Ue=ce.viewport,ue===0&&(e.setRenderTargetTextures(y,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(y))}let ee=B[ue];ee===void 0&&(ee=new Zt,ee.layers.enable(ue),ee.viewport=new yt,B[ue]=ee),ee.matrix.fromArray(Pe.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Pe.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),ue===0&&(L.matrix.copy(ee.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ne===!0&&L.cameras.push(ee)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let ue=u.getDepthInformation(ge[0]);ue&&ue.isValid&&ue.texture&&p.init(ue,s.renderState)}if(me&&me.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let ue=0;ue<ge.length;ue++){let Pe=ge[ue].camera;if(Pe){let Ue=m[Pe];Ue||(Ue=new Ir,m[Pe]=Ue);let ee=u.getCameraImage(Pe);Ue.sourceTexture=ee}}}}for(let ge=0;ge<A.length;ge++){let Ne=S[ge],me=A[ge];Ne!==null&&me!==void 0&&me.update(Ne,he,c||a)}$&&$(W,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),g=null}let Se=new Wd;Se.setAnimationLoop(se),this.setAnimationLoop=function(W){$=W},this.dispose=function(){}}},Yx=new at,ef=new $e;ef.set(-1,0,0,0,1,0,0,0,1);function qx(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,lh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,E,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ht&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ht&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),E=v.envMap,y=v.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ef),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ht&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zx(i,e,t,n){let s={},r={};function a(v,E){let y=E.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,E){let y=s[v.id];y===void 0&&(g(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",p));let A=E.program;n.updateUBOMapping(v,A);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let E=i.createBuffer(),y=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],y=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,_=y.length;S<_;S++){let M=y[S];if(Array.isArray(M))for(let C=0,T=M.length;C<T;C++)h(M[C],S,C,A);else h(M,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,y,A){if(d(v,E,y,A)===!0){let S=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let C=0;C<_.length;C++){let T=_[C],P=x(T,!0);u(T,v.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,E,y){typeof v=="number"||typeof v=="boolean"?E[y]=v:v.isMatrix3?(E[y]=v.elements[0],E[y+1]=v.elements[1],E[y+2]=v.elements[2],E[y+3]=0,E[y+4]=v.elements[3],E[y+5]=v.elements[4],E[y+6]=v.elements[5],E[y+7]=0,E[y+8]=v.elements[6],E[y+9]=v.elements[7],E[y+10]=v.elements[8],E[y+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-y),y):v.toArray(E,y)}function d(v,E,y,A){let S=v.value,_=E+"_"+y;if(Array.isArray(S)){A[_]===void 0&&(A[_]=[]);let M=A[_],C=!1;for(let T=0;T<S.length;T++)f(S[T],M,T)===!0&&(C=!0);return C}return f(S,A,_)}function f(v,E,y){if(E[y]===void 0)return typeof v=="number"||typeof v=="boolean"?E[y]=v:ArrayBuffer.isView(v)?E[y]=v.slice():E[y]=v.clone(),!0;{let A=E[y];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return E[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){let E=v.uniforms,y=0,A=16;for(let _=0,M=E.length;_<M;_++){let C=Array.isArray(E[_])?E[_]:[E[_]];for(let T=0,P=C.length;T<P;T++){let B=C[T],L=Array.isArray(B.value)?B.value:[B.value],R=Array.isArray(E[_])||Array.isArray(B.value),N=y;for(let z=0,H=L.length;z<H;z++){let V=L[z],K=x(V,R),$=y%A,se=$%K.boundary,Se=$+se;y+=se,Se!==0&&A-Se<K.storage&&(y+=A-Se),z===0&&(N=y),y+=K.storage}let G=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new G((y-N)/Float32Array.BYTES_PER_ELEMENT),B.__offset=N}}let S=y%A;return S>0&&(y+=A-S),v.__size=y,v.__cache={},this}function x(v,E){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let E=v.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var Jx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;function Kx(){return Qn===null&&(Qn=new wr(Jx,16,16,Ui,zn),Qn.name="DFG_LUT",Qn.minFilter=nn,Qn.magFilter=nn,Qn.wrapS=Wn,Qn.wrapT=Wn,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}var Tl=class{constructor(e={}){let{canvas:t=hd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=pn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=f,p=new Set([Ho,Go,Vo]),m=new Set([pn,Bn,Xs,ns,Bo,zo]),v=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,_=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,P=!1,B=null,L=null,R=null,N=null;this._outputColorSpace=Ut;let G=0,z=0,H=null,V=-1,K=null,$=new yt,se=new yt,Se=null,W=new Ve(0),he=0,ge=t.width,Ne=t.height,me=1,Ie=null,Qe=null,ue=new yt(0,0,ge,Ne),Pe=new yt(0,0,ge,Ne),Ue=!1,ee=new wi,ce=new po,X=!1,re=!1,ae=new at,O=new U,Z=new yt,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function De(){return H===null?me:1}let F=n;function rt(w,k){return t.getContext(w,k)}let He,xt,ve,Pt,We,Ke,I,b,Y,de,oe,ye,be,ne,ie,Me,Fe,D,te,fe,_e,we,Ae;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Re,!1),F===null){let k="webgl2";if(F=rt(k,w),F===null)throw rt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(w){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Xe("WebGLRenderer: "+w.message),w}function qe(){He=new o_(F),He.init(),_e=new Hx(F,He),xt=new K0(F,He,e,_e),ve=new Vx(F,He),xt.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),L=F.createFramebuffer(),R=F.createFramebuffer(),N=F.createFramebuffer(),Pt=new h_(F),We=new Ax,Ke=new Gx(F,He,ve,We,xt,_e,Pt),I=new a_(T),b=new cm(F),we=new Z0(F,b),Y=new l_(F,b,Pt,we),de=new d_(F,Y,b,we,Pt),D=new u_(F,xt,Ke),ie=new $0(We),oe=new wx(T,I,He,xt,we,ie),ye=new qx(T,We),be=new Cx,ne=new Dx(He),Fe=new q0(T,I,ve,de,g,l),Me=new kx(T,de,xt),Ae=new Zx(F,Pt,xt,ve),te=new J0(F,He,Pt),fe=new c_(F,He,Pt),Pt.programs=oe.programs,T.capabilities=xt,T.extensions=He,T.properties=We,T.renderLists=be,T.shadowMap=Me,T.state=ve,T.info=Pt}x!==pn&&(C=new p_(x,t.width,t.height,o,s,r));let pe=new Sh(T,F);this.xr=pe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=He.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=He.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(w){w===void 0||w===me||(me=w,this.setSize(ge,Ne,!1))},this.getSize=function(w){return w.set(ge,Ne)},this.setSize=function(w,k,j=!0){if(pe.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=w,Ne=k,t.width=Math.floor(w*me),t.height=Math.floor(k*me),j===!0&&(t.style.width=w+"px",t.style.height=k+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(ge*me,Ne*me).floor()},this.setDrawingBufferSize=function(w,k,j){ge=w,Ne=k,me=j,t.width=Math.floor(w*j),t.height=Math.floor(k*j),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(x===pn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy($)},this.getViewport=function(w){return w.copy(ue)},this.setViewport=function(w,k,j,q){w.isVector4?ue.set(w.x,w.y,w.z,w.w):ue.set(w,k,j,q),ve.viewport($.copy(ue).multiplyScalar(De()).round())},this.getScissor=function(w){return w.copy(Pe)},this.setScissor=function(w,k,j,q){w.isVector4?Pe.set(w.x,w.y,w.z,w.w):Pe.set(w,k,j,q),ve.scissor(se.copy(Pe).multiplyScalar(De()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(w){ve.setScissorTest(Ue=w)},this.setOpaqueSort=function(w){Ie=w},this.setTransparentSort=function(w){Qe=w},this.getClearColor=function(w){return w.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,j=!0){let q=0;if(w){let J=!1;if(H!==null){let Ee=H.texture.format;J=p.has(Ee)}if(J){let Ee=H.texture.type,Oe=m.has(Ee),Te=Fe.getClearColor(),Le=Fe.getClearAlpha(),Ge=Te.r,Ze=Te.g,lt=Te.b;Oe?(v[0]=Ge,v[1]=Ze,v[2]=lt,v[3]=Le,F.clearBufferuiv(F.COLOR,0,v)):(E[0]=Ge,E[1]=Ze,E[2]=lt,E[3]=Le,F.clearBufferiv(F.COLOR,0,E))}else q|=F.COLOR_BUFFER_BIT}k&&(q|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),B=w},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),C!==null&&C.dispose(),Fe.dispose(),be.dispose(),ne.dispose(),Ke.dispose(),We.dispose(),I.dispose(),de.dispose(),Y.dispose(),we.dispose(),Ae.dispose(),oe.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Fh),pe.removeEventListener("sessionend",Oh),Oi.stop()};function et(w){w.preventDefault(),yr("WebGLRenderer: Context Lost."),P=!0}function ke(){yr("WebGLRenderer: Context Restored."),P=!1;let w=Pt.autoReset,k=Me.enabled,j=Me.autoUpdate,q=Me.needsUpdate,J=Me.type;qe(),Pt.autoReset=w,Me.enabled=k,Me.autoUpdate=j,Me.needsUpdate=q,Me.type=J}function Re(w){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function it(w){let k=w.target;k.removeEventListener("dispose",it),Dt(k)}function Dt(w){In(w),We.remove(w)}function In(w){let k=We.get(w).programs;k!==void 0&&(k.forEach(function(j){oe.releaseProgram(j)}),(w.isShaderMaterial||w.isNodeMaterial)&&oe.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,j,q,J,Ee){k===null&&(k=Q);let Oe=J.isMesh&&J.matrixWorld.determinantAffine()<0,Te=Lf(w,k,j,q,J);ve.setMaterial(q,Oe);let Le=j.index,Ge=1;if(q.wireframe===!0){if(Le=Y.getWireframeAttribute(j),Le===void 0)return;Ge=2}let Ze=j.drawRange,lt=j.attributes.position,ze=Ze.start*Ge,ot=(Ze.start+Ze.count)*Ge;Ee!==null&&(ze=Math.max(ze,Ee.start*Ge),ot=Math.min(ot,(Ee.start+Ee.count)*Ge)),Le!==null?(ze=Math.max(ze,0),ot=Math.min(ot,Le.count)):lt!=null&&(ze=Math.max(ze,0),ot=Math.min(ot,lt.count));let Lt=ot-ze;if(Lt<0||Lt===1/0)return;we.setup(J,q,Te,j,Le);let Mt,vt=te;if(Le!==null&&(Mt=b.get(Le),vt=fe,vt.setIndex(Mt)),J.isMesh)q.wireframe===!0?(ve.setLineWidth(q.wireframeLinewidth*De()),vt.setMode(F.LINES)):vt.setMode(F.TRIANGLES);else if(J.isLine){let Wt=q.linewidth;Wt===void 0&&(Wt=1),ve.setLineWidth(Wt*De()),J.isLineSegments?vt.setMode(F.LINES):J.isLineLoop?vt.setMode(F.LINE_LOOP):vt.setMode(F.LINE_STRIP)}else J.isPoints?vt.setMode(F.POINTS):J.isSprite&&vt.setMode(F.TRIANGLES);if(J.isBatchedMesh)if(He.get("WEBGL_multi_draw"))vt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Wt=J._multiDrawStarts,Be=J._multiDrawCounts,en=J._multiDrawCount,pt=Le?b.get(Le).bytesPerElement:1,Bi=We.get(q).currentProgram.getUniforms();for(let Xt=0;Xt<en;Xt++)Bi.setValue(F,"_gl_DrawID",Xt),vt.render(Wt[Xt]/pt,Be[Xt])}else if(J.isInstancedMesh)vt.renderInstances(ze,Lt,J.count);else if(j.isInstancedBufferGeometry){let Wt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Be=Math.min(j.instanceCount,Wt);vt.renderInstances(ze,Lt,Be)}else vt.render(ze,Lt)};function Dh(w,k,j,q){B!==null&&w.isNodeMaterial&&B.setObject(q,w),X===!0&&ie.setState(w,j,!1),w.transparent===!0&&w.side===$t&&w.forceSinglePass===!1?(w.side=Ht,w.needsUpdate=!0,tr(w,k,q),w.side=Pi,w.needsUpdate=!0,tr(w,k,q),w.side=$t):tr(w,k,q)}this.compile=function(w,k,j=null){j===null&&(j=w),B!==null&&B.renderStart(w,k,j),S=ne.get(j),S.init(k),M.push(S),j.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),w!==j&&w.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),re=this.localClippingEnabled,X=ie.init(this.clippingPlanes,re),X===!0&&ie.setGlobalState(this.clippingPlanes,k),B!==null&&Me.render(S.state.shadowsArray,j,k);let q=new Set;return w.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ee=J.material;if(Ee)if(Array.isArray(Ee))for(let Oe=0;Oe<Ee.length;Oe++){let Te=Ee[Oe];Dh(Te,j,k,J),q.add(Te)}else Dh(Ee,j,k,J),q.add(Ee)}),S=M.pop(),B!==null&&B.renderEnd(),q},this.compileAsync=function(w,k,j=null){let q=this.compile(w,k,j);return new Promise(J=>{function Ee(){if(q.forEach(function(Oe){let Le=We.get(Oe).currentProgram;(Le===void 0||Le.isReady())&&q.delete(Oe)}),q.size===0){J(w);return}setTimeout(Ee,10)}He.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Zl=null;function If(w){Zl&&Zl(w)}function Fh(){Oi.stop()}function Oh(){Oi.start()}let Oi=new Wd;Oi.setAnimationLoop(If),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(w){Zl=w,pe.setAnimationLoop(w),w===null?Oi.stop():Oi.start()},pe.addEventListener("sessionstart",Fh),pe.addEventListener("sessionend",Oh),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;B!==null&&B.renderStart(w,k);let j=pe.enabled===!0&&pe.isPresenting===!0,q=C!==null&&(H===null||j)&&C.begin(T,H);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(k),k=pe.getCamera()),w.isScene===!0&&w.onBeforeRender(T,w,k,H),S=ne.get(w,M.length),S.init(k),S.state.textureUnits=Ke.getTextureUnits(),M.push(S),ae.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ce.setFromArrayCamera(k):ee.setFromProjectionMatrix(ae,bn,k.reversedDepth),re=this.localClippingEnabled,X=ie.init(this.clippingPlanes,re),A=be.get(w,_.length),A.init(),_.push(A),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Oe=T.xr.getDepthSensingMesh();Oe!==null&&Jl(Oe,k,-1/0,T.sortObjects)}Jl(w,k,0,T.sortObjects),A.finish(),B!==null&&B.updateLights(S.state.lightsArray),T.sortObjects===!0&&A.sort(Ie,Qe),xe=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,xe&&Fe.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),X===!0&&ie.beginShadows();let J=S.state.shadowsArray;if(Me.render(J,w,k),X===!0&&ie.endShadows(),(q&&C.hasRenderPass())===!1){let Oe=A.opaque,Te=A.transmissive;if(S.setupLights(),k.isArrayCamera){let Le=k.cameras;if(Te.length>0)for(let Ge=0,Ze=Le.length;Ge<Ze;Ge++){let lt=Le[Ge];zh(Oe,Te,w,lt)}xe&&Fe.render(w);for(let Ge=0,Ze=Le.length;Ge<Ze;Ge++){let lt=Le[Ge];Bh(A,w,lt,lt.viewport)}}else Te.length>0&&zh(Oe,Te,w,k),xe&&Fe.render(w),Bh(A,w,k)}H!==null&&z===0&&(Ke.updateMultisampleRenderTarget(H),Ke.updateRenderTargetMipmap(H)),q&&C.end(T),w.isScene===!0&&w.onAfterRender(T,w,k),we.resetDefaultState(),V=-1,K=null,M.pop(),M.length>0?(S=M[M.length-1],Ke.setTextureUnits(S.state.textureUnits),X===!0&&ie.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,B!==null&&B.renderEnd()};function Jl(w,k,j,q){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let Oe=k.isArrayCamera?ce:ee;if(!w.frustumCulled||w.intersectsFrustum(Oe)){q&&Z.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ae);let Te=de.update(w),Le=w.material;Le.visible&&A.push(w,Te,Le,j,Z.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let Oe=k.isArrayCamera?ce:ee;if(!w.frustumCulled||w.intersectsFrustum(Oe)){let Te=de.update(w),Le=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Z.copy(w.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Z.copy(Te.boundingSphere.center)),Z.applyMatrix4(w.matrixWorld).applyMatrix4(ae)),Array.isArray(Le)){let Ge=Te.groups;for(let Ze=0,lt=Ge.length;Ze<lt;Ze++){let ze=Ge[Ze],ot=Le[ze.materialIndex];ot&&ot.visible&&A.push(w,Te,ot,j,Z.z,ze,k)}}else Le.visible&&A.push(w,Te,Le,j,Z.z,null,k)}}}let Ee=w.children;for(let Oe=0,Te=Ee.length;Oe<Te;Oe++)Jl(Ee[Oe],k,j,q)}function Bh(w,k,j,q){let{opaque:J,transmissive:Ee,transparent:Oe}=w;S.setupLightsView(j),X===!0&&ie.setGlobalState(T.clippingPlanes,j),q&&ve.viewport($.copy(q)),J.length>0&&xa(J,k,j),Ee.length>0&&xa(Ee,k,j),Oe.length>0&&xa(Oe,k,j),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function zh(w,k,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let ze=He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new _n(1,1,{generateMipmaps:!0,type:ze?zn:pn,minFilter:ts,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let Ee=S.state.transmissionRenderTarget[q.id],Oe=q.viewport||$;Ee.setSize(Oe.z*T.transmissionResolutionScale,Oe.w*T.transmissionResolutionScale);let Te=T.getRenderTarget(),Le=T.getActiveCubeFace(),Ge=T.getActiveMipmapLevel();T.setRenderTarget(Ee),T.getClearColor(W),he=T.getClearAlpha(),he<1&&T.setClearColor(16777215,.5),T.clear(),xe&&Fe.render(j);let Ze=T.toneMapping;T.toneMapping=$n;let lt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),X===!0&&ie.setGlobalState(T.clippingPlanes,q),xa(w,j,q),Ke.updateMultisampleRenderTarget(Ee),Ke.updateRenderTargetMipmap(Ee),He.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let ot=0,Lt=k.length;ot<Lt;ot++){let Mt=k[ot],{object:vt,geometry:Wt,material:Be,group:en}=Mt;if(Be.side===$t&&vt.layers.test(q.layers)){let pt=Be.side;Be.side=Ht,Be.needsUpdate=!0,kh(vt,j,q,Wt,Be,en),Be.side=pt,Be.needsUpdate=!0,ze=!0}}ze===!0&&(Ke.updateMultisampleRenderTarget(Ee),Ke.updateRenderTargetMipmap(Ee))}T.setRenderTarget(Te,Le,Ge),T.setClearColor(W,he),lt!==void 0&&(q.viewport=lt),T.toneMapping=Ze}function xa(w,k,j){let q=k.isScene===!0?k.overrideMaterial:null;for(let J=0,Ee=w.length;J<Ee;J++){let Oe=w[J],{object:Te,geometry:Le,group:Ge}=Oe,Ze=Oe.material;Ze.allowOverride===!0&&q!==null&&(Ze=q),Te.layers.test(j.layers)&&kh(Te,k,j,Le,Ze,Ge)}}function kh(w,k,j,q,J,Ee){B!==null&&J.isNodeMaterial&&B.setObject(w,J),w.onBeforeRender(T,k,j,q,J,Ee),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),J.onBeforeRender(T,k,j,q,w,Ee),J.transparent===!0&&J.side===$t&&J.forceSinglePass===!1?(J.side=Ht,J.needsUpdate=!0,T.renderBufferDirect(j,k,q,J,w,Ee),J.side=Pi,J.needsUpdate=!0,T.renderBufferDirect(j,k,q,J,w,Ee),J.side=$t):T.renderBufferDirect(j,k,q,J,w,Ee),w.onAfterRender(T,k,j,q,J,Ee)}function Vh(w){let k=0;for(let j of w)j.texture!==null&&k++;return k}function tr(w,k,j){k.isScene!==!0&&(k=Q);let q=We.get(w),J=S.state.lights,Ee=S.state.shadowsArray,Oe=J.state.version,Te=oe.getParameters(w,J.state,Ee,k,j,S.state.lightProbeGridArray),Le=oe.getProgramCacheKey(Te),Ge=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let Ze=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=I.get(w.envMap||q.environment,Ze),q.envMapRotation=q.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Ge===void 0&&(w.addEventListener("dispose",it),Ge=new Map,q.programs=Ge,q.programVariants=new Map);let lt=Ge.get(Le);if(lt!==void 0){if(q.currentProgram===lt&&q.lightsStateVersion===Oe)return Hh(w,Te),lt}else Te.uniforms=oe.getUniforms(w),B!==null&&w.isNodeMaterial&&B.build(w,j,Te),w.onBeforeCompile(Te,T),lt=oe.acquireProgram(Te,Le),Ge.set(Le,lt),q.uniforms=Te.uniforms;let ze=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ze.clippingPlanes=ie.uniform),Hh(w,Te),q.needsLights=Nf(w),q.lightsStateVersion=Oe,q.needsLights&&(ze.ambientLightColor.value=J.state.ambient,ze.sunLights.value=J.state.sun,ze.sunLightShadows.value=J.state.sunShadow,ze.directionalLights.value=J.state.directional,ze.directionalLightShadows.value=J.state.directionalShadow,ze.spotLights.value=J.state.spot,ze.spotLightShadows.value=J.state.spotShadow,ze.rectAreaLights.value=J.state.rectArea,ze.ltc_1.value=J.state.rectAreaLTC1,ze.ltc_2.value=J.state.rectAreaLTC2,ze.pointLights.value=J.state.point,ze.pointLightShadows.value=J.state.pointShadow,ze.hemisphereLights.value=J.state.hemi,ze.sunShadowMatrix.value=J.state.sunShadowMatrix,ze.sunShadowCascade.value=J.state.sunShadowCascade,ze.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ze.spotLightMatrix.value=J.state.spotLightMatrix,ze.spotLightMap.value=J.state.spotLightMap,ze.pointShadowMatrix.value=J.state.pointShadowMatrix),q.numLightProbeGrids=Vh(S.state.lightProbeGridArray),q.currentProgram=lt,q.uniformsList=null,lt}function Pf(w,k,j,q,J){let Ee=We.get(w),Oe=Ee.currentProgram.id+","+q+","+J,Te=Ee.programVariants.get(Oe);return Te===void 0?(Te=tr(w,k,j),Ee.programVariants.set(Oe,Te)):(Ee.currentProgram=Te,Ee.uniformsList=null,Ee.outputColorSpace=q,Ee.toneMapping=J),Te}function Gh(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=Ys.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Hh(w,k){let j=We.get(w);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function Lf(w,k,j,q,J){k.isScene!==!0&&(k=Q),Ke.resetTextureUnits();let Ee=k.fog,Oe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,Te=H===null?T.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ct.workingColorSpace,Le=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ge=I.get(q.envMap||Oe,Le),Ze=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,lt=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ze=!!j.morphAttributes.position,ot=!!j.morphAttributes.normal,Lt=!!j.morphAttributes.color,Mt=$n;q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Mt=T.toneMapping);let vt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Wt=vt!==void 0?vt.length:0,Be=We.get(q),en=S.state.lights;if(X===!0&&(re===!0||w!==K)){let Tt=w===K&&q.id===V;ie.setState(q,w,Tt)}let pt=!1,Bi=!1;q.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==en.state.version||J.isBatchedMesh&&Be.batching===!1||!J.isBatchedMesh&&Be.batching===!0||J.isBatchedMesh&&Be.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Be.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Be.instancing===!1||!J.isInstancedMesh&&Be.instancing===!0||J.isSkinnedMesh&&Be.skinning===!1||!J.isSkinnedMesh&&Be.skinning===!0||J.isInstancedMesh&&Be.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Be.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Be.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Be.instancingMorph===!1&&J.morphTexture!==null||Be.envMap!==Ge||q.fog===!0&&Be.fog!==Ee||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ie.numPlanes||Be.numIntersection!==ie.numIntersection)||Be.vertexAlphas!==Ze||Be.vertexTangents!==lt||Be.morphTargets!==ze||Be.morphNormals!==ot||Be.morphColors!==Lt||Be.morphTargetsCount!==Wt||Be.numLightProbeGrids!==Vh(S.state.lightProbeGridArray)?pt=!0:(Be.outputColorSpace!==Te||Be.toneMapping!==Mt)&&(Bi=!0):(pt=!0,Be.__version=q.version);let Xt=Be.currentProgram;(pt===!0||Bi===!0)&&(Xt=Bi===!0?Pf(q,k,J,Te,Mt):tr(q,k,J),B&&q.isNodeMaterial&&B.onUpdateProgram(q,Xt,Be));let va=!1,Mi=!1,zi=!1,dt=Xt.getUniforms(),Gt=Be.uniforms;if(ve.useProgram(Xt.program)&&(va=!0,Mi=!0,zi=!0),q.id!==V&&(V=q.id,Mi=!0),va||K!==w){ve.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),dt.setValue(F,"projectionMatrix",w.projectionMatrix),dt.setValue(F,"viewMatrix",w.matrixWorldInverse);let Ot=dt.map.cameraPosition;Ot!==void 0&&Ot.setValue(F,O.setFromMatrixPosition(w.matrixWorld)),xt.logarithmicDepthBuffer&&dt.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&dt.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,Mi=!0,zi=!0)}if(Be.needsLights&&(en.state.sunShadowMap.length>0&&dt.setValue(F,"sunShadowMap",en.state.sunShadowMap,Ke),en.state.directionalShadowMap.length>0&&dt.setValue(F,"directionalShadowMap",en.state.directionalShadowMap,Ke),en.state.spotShadowMap.length>0&&dt.setValue(F,"spotShadowMap",en.state.spotShadowMap,Ke),en.state.pointShadowMap.length>0&&dt.setValue(F,"pointShadowMap",en.state.pointShadowMap,Ke)),J.isSkinnedMesh){dt.setOptional(F,J,"bindMatrix"),dt.setOptional(F,J,"bindMatrixInverse");let Tt=J.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),dt.setValue(F,"boneTexture",Tt.boneTexture,Ke))}J.isBatchedMesh&&(dt.setOptional(F,J,"batchingTexture"),dt.setValue(F,"batchingTexture",J._matricesTexture,Ke),dt.setOptional(F,J,"batchingIdTexture"),dt.setValue(F,"batchingIdTexture",J._indirectTexture,Ke),dt.setOptional(F,J,"batchingColorTexture"),J._colorsTexture!==null&&dt.setValue(F,"batchingColorTexture",J._colorsTexture,Ke));let Pn=j.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&D.update(J,j,Xt),(Mi||Be.receiveShadow!==J.receiveShadow)&&(Be.receiveShadow=J.receiveShadow,dt.setValue(F,"receiveShadow",J.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(Gt.envMapIntensity.value=k.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=Kx()),Mi){if(dt.setValue(F,"toneMappingExposure",T.toneMappingExposure),Be.needsLights&&Uf(Gt,zi),Ee&&q.fog===!0&&ye.refreshFogUniforms(Gt,Ee),ye.refreshMaterialUniforms(Gt,q,me,Ne,S.state.transmissionRenderTarget[w.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Tt=y,Ot=0;for(let Vn of S.state.lightProbeGridArray)Vn.texture!==null&&(Tt.textures[Ot]=Vn.texture,Tt.min[Ot]=Vn.boundingBox.min,Tt.max[Ot]=Vn.boundingBox.max,Tt.resolution[Ot]=Vn.resolution,Tt.intensity[Ot]=Vn.intensity,Ot++);for(let Vn in Tt)Tt[Vn].length=Ot;Gt.probesSH.value=Tt.textures,Gt.probesMin.value=Tt.min,Gt.probesMax.value=Tt.max,Gt.probesResolution.value=Tt.resolution,Gt.probesIntensity.value=Tt.intensity}Ys.upload(F,Gh(Be),Gt,Ke)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ys.upload(F,Gh(Be),Gt,Ke),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&dt.setValue(F,"center",J.center),dt.setValue(F,"modelViewMatrix",J.modelViewMatrix),dt.setValue(F,"normalMatrix",J.normalMatrix),dt.setValue(F,"modelMatrix",J.matrixWorld),q.uniformsGroups!==void 0){let Tt=q.uniformsGroups;for(let Ot=0,Vn=Tt.length;Ot<Vn;Ot++){let Xh=Tt[Ot];Ae.update(Xh,Xt),Ae.bind(Xh,Xt)}}return Xt}function Uf(w,k){w.ambientLightColor.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Nf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(w,k,j){let q=We.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),We.get(w.texture).__webglTexture=k,We.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let j=We.get(w);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,j=0){H=w,G=k,z=j;let q=null,J=!1,Ee=!1;if(w){let Te=We.get(w);if(Te.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(F.FRAMEBUFFER,Te.__webglFramebuffer),$.copy(w.viewport),se.copy(w.scissor),Se=w.scissorTest,ve.viewport($),ve.scissor(se),ve.setScissorTest(Se),V=-1;return}else if(Te.__webglFramebuffer===void 0)Ke.setupRenderTarget(w);else if(Te.__hasExternalTextures)Ke.rebindTextures(w,We.get(w.texture).__webglTexture,We.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ze=w.depthTexture;if(Te.__boundDepthTexture!==Ze){if(Ze!==null&&We.has(Ze)&&(w.width!==Ze.image.width||w.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(w)}}let Le=w.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Ee=!0);let Ge=We.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ge[k])?q=Ge[k][j]:q=Ge[k],J=!0):w.samples>0&&Ke.useMultisampledRTT(w)===!1?q=We.get(w).__webglMultisampledFramebuffer:Array.isArray(Ge)?q=Ge[j]:q=Ge,$.copy(w.viewport),se.copy(w.scissor),Se=w.scissorTest}else $.copy(ue).multiplyScalar(me).round(),se.copy(Pe).multiplyScalar(me).round(),Se=Ue;if(j!==0&&(q=L),ve.bindFramebuffer(F.FRAMEBUFFER,q)&&ve.drawBuffers(w,q),ve.viewport($),ve.scissor(se),ve.setScissorTest(Se),J){let Te=We.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,Te.__webglTexture,j)}else if(Ee){let Te=k;for(let Le=0;Le<w.textures.length;Le++){let Ge=We.get(w.textures[Le]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Le,Ge.__webglTexture,j,Te)}}else if(w!==null&&j!==0){let Te=We.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Te.__webglTexture,j)}V=-1};function Wh(w){let k=We.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=xt.textureFormatReadable(w.format),k.__typeReadable=xt.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,j,q,J,Ee,Oe,Te=0){if(!(w&&w.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=We.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Oe!==void 0&&(Le=Le[Oe]),Array.isArray(Le)&&(Le=Le[0]),Le){let Ge=ve.getBoundFramebuffer(F.READ_FRAMEBUFFER);ve.bindFramebuffer(F.READ_FRAMEBUFFER,Le);try{let Ze=w.textures[Te],lt=Ze.format,ze=Ze.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Te);let ot=Wh(Ze);if(ot.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-q&&j>=0&&j<=w.height-J&&F.readPixels(k,j,q,J,_e.convert(lt),_e.convert(ze),Ee)}finally{ve.bindFramebuffer(F.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(w,k,j,q,J,Ee,Oe,Te=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=We.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Oe!==void 0&&(Le=Le[Oe]),Array.isArray(Le)&&(Le=Le[0]),Le)if(k>=0&&k<=w.width-q&&j>=0&&j<=w.height-J){let Ge=ve.getBoundFramebuffer(F.READ_FRAMEBUFFER);ve.bindFramebuffer(F.READ_FRAMEBUFFER,Le);let Ze=w.textures[Te],lt=Ze.format,ze=Ze.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Te);let ot=Wh(Ze);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Lt),F.bufferData(F.PIXEL_PACK_BUFFER,Ee.byteLength,F.STREAM_READ),F.readPixels(k,j,q,J,_e.convert(lt),_e.convert(ze),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(F.READ_FRAMEBUFFER,Ge);let Mt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await dd(F,Mt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Lt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ee),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Lt),F.deleteSync(Mt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,j=0){let q=Math.pow(2,-j),J=Math.floor(w.image.width*q),Ee=Math.floor(w.image.height*q),Oe=k!==null?k.x:0,Te=k!==null?k.y:0;Ke.setTexture2D(w,0),ve.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,Oe,Te,J,Ee),ve.unbindTexture()},this.copyTextureToTexture=function(w,k,j=null,q=null,J=0,Ee=0){let Oe,Te,Le,Ge,Ze,lt,ze,ot,Lt,Mt=w.isCompressedTexture?w.mipmaps[Ee]:w.image;if(j!==null)Oe=j.max.x-j.min.x,Te=j.max.y-j.min.y,Le=j.isBox3?j.max.z-j.min.z:1,Ge=j.min.x,Ze=j.min.y,lt=j.isBox3?j.min.z:0;else{let dt=Math.pow(2,-J);Oe=Math.floor(w.width*dt),Te=Math.floor(w.height*dt),w.isDataArrayTexture?Le=Mt.depth:w.isData3DTexture?Le=Math.floor(Mt.depth*dt):Le=1,Ge=0,Ze=0,lt=0}q!==null?(ze=q.x,ot=q.y,Lt=q.z):(ze=0,ot=0,Lt=0);let vt=_e.convert(k.format),Wt=_e.convert(k.type),Be;k.isData3DTexture?(Ke.setTexture3D(k,0),Be=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ke.setTexture2DArray(k,0),Be=F.TEXTURE_2D_ARRAY):(Ke.setTexture2D(k,0),Be=F.TEXTURE_2D),ve.activeTexture(F.TEXTURE0),ve.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),ve.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ve.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let en=ve.getParameter(F.UNPACK_ROW_LENGTH),pt=ve.getParameter(F.UNPACK_IMAGE_HEIGHT),Bi=ve.getParameter(F.UNPACK_SKIP_PIXELS),Xt=ve.getParameter(F.UNPACK_SKIP_ROWS),va=ve.getParameter(F.UNPACK_SKIP_IMAGES);ve.pixelStorei(F.UNPACK_ROW_LENGTH,Mt.width),ve.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Mt.height),ve.pixelStorei(F.UNPACK_SKIP_PIXELS,Ge),ve.pixelStorei(F.UNPACK_SKIP_ROWS,Ze),ve.pixelStorei(F.UNPACK_SKIP_IMAGES,lt);let Mi=w.isDataArrayTexture||w.isData3DTexture,zi=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let dt=We.get(w),Gt=We.get(k),Pn=We.get(dt.__renderTarget),Tt=We.get(Gt.__renderTarget);ve.bindFramebuffer(F.READ_FRAMEBUFFER,Pn.__webglFramebuffer),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Ot=0;Ot<Le;Ot++)Mi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,We.get(w).__webglTexture,J,lt+Ot),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,We.get(k).__webglTexture,Ee,Lt+Ot)),F.blitFramebuffer(Ge,Ze,Ge+Oe,Ze+Te,ze,ot,ze+Oe,ot+Te,F.DEPTH_BUFFER_BIT,F.NEAREST);ve.bindFramebuffer(F.READ_FRAMEBUFFER,null),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(J!==0||w.isRenderTargetTexture||We.has(w)){let dt=We.get(w),Gt=We.get(k);ve.bindFramebuffer(F.READ_FRAMEBUFFER,R),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,N);for(let Pn=0;Pn<Le;Pn++)Mi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,dt.__webglTexture,J,lt+Pn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dt.__webglTexture,J),zi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.__webglTexture,Ee,Lt+Pn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Gt.__webglTexture,Ee),J!==0?F.blitFramebuffer(Ge,Ze,Ge+Oe,Ze+Te,ze,ot,ze+Oe,ot+Te,F.COLOR_BUFFER_BIT,F.NEAREST):zi?F.copyTexSubImage3D(Be,Ee,ze,ot,Lt+Pn,Ge,Ze,Oe,Te):F.copyTexSubImage2D(Be,Ee,ze,ot,Ge,Ze,Oe,Te);ve.bindFramebuffer(F.READ_FRAMEBUFFER,null),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else zi?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Be,Ee,ze,ot,Lt,Oe,Te,Le,vt,Wt,Mt.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(Be,Ee,ze,ot,Lt,Mt.width,Mt.height,Le,vt,Mt.data):F.texSubImage3D(Be,Ee,ze,ot,Lt,Oe,Te,Le,vt,Wt,Mt):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ee,ze,ot,Oe,Te,vt,Wt,Mt.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ee,ze,ot,Mt.width,Mt.height,vt,Mt.data):F.texSubImage2D(F.TEXTURE_2D,Ee,ze,ot,Oe,Te,vt,Wt,Mt);ve.pixelStorei(F.UNPACK_ROW_LENGTH,en),ve.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pt),ve.pixelStorei(F.UNPACK_SKIP_PIXELS,Bi),ve.pixelStorei(F.UNPACK_SKIP_ROWS,Xt),ve.pixelStorei(F.UNPACK_SKIP_IMAGES,va),Ee===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&F.generateMipmap(Be),ve.unbindTexture()},this.initRenderTarget=function(w){We.get(w).__webglFramebuffer===void 0&&Ke.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ke.setTextureCube(w,0):w.isData3DTexture?Ke.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ke.setTexture2DArray(w,0):Ke.setTexture2D(w,0),ve.unbindTexture()},this.resetState=function(){G=0,z=0,H=null,ve.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};function ln(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new At;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=tf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let g=tf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function tf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?on:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new St(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);o.setComponent(d+u,g,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var $x=new Float64Array(1),ES=new Int32Array($x.buffer);function Rl(i,e=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let A=0;A<r;A++)a[3*A+0]=s.getX(A),a[3*A+1]=s.getY(A),a[3*A+2]=s.getZ(A)}let o=Math.cos(e),l=(1+1e-10)/t,c=r/3,h=new Float64Array(c*3);for(let A=0;A<c;A++){let S=9*A,_=a[S+0],M=a[S+1],C=a[S+2],T=a[S+3],P=a[S+4],B=a[S+5],L=a[S+6],R=a[S+7],N=a[S+8],G=L-T,z=R-P,H=N-B,V=_-T,K=M-P,$=C-B,se=z*$-H*K,Se=H*V-G*$,W=G*K-z*V,he=1/(Math.sqrt(se*se+Se*Se+W*W)||1);h[3*A+0]=se*he,h[3*A+1]=Se*he,h[3*A+2]=W*he}let u=new Int32Array(r),d=new Float64Array(r*3),f=1;for(;f<r*2;)f<<=1;let g=f-1,x=new Int32Array(f),p=0;for(let A=0;A<r;A++){let S=3*A,_=Math.trunc(a[S+0]*l),M=Math.trunc(a[S+1]*l),C=Math.trunc(a[S+2]*l),T=(Math.imul(_,73856093)^Math.imul(M,19349663)^Math.imul(C,83492791))&g;for(;;){let P=x[T];if(P===0){let L=3*p;d[L+0]=_,d[L+1]=M,d[L+2]=C,x[T]=p+1,u[A]=p++;break}let B=3*(P-1);if(d[B+0]===_&&d[B+1]===M&&d[B+2]===C){u[A]=P-1;break}T=T+1&g}}let m=new Int32Array(p+1);for(let A=0;A<r;A++)m[u[A]+1]++;for(let A=0;A<p;A++)m[A+1]+=m[A];let v=new Int32Array(r),E=m.slice(0,p);for(let A=0;A<c;A++){let S=3*A;v[E[u[S+0]]++]=A,v[E[u[S+1]]++]=A,v[E[u[S+2]]++]=A}let y=new Float32Array(r*3);for(let A=0;A<c;A++){let S=3*A,_=h[S+0],M=h[S+1],C=h[S+2];for(let T=0;T<3;T++){let P=S+T,B=u[P],L=0,R=0,N=0;for(let z=m[B],H=m[B+1];z<H;z++){let V=3*v[z],K=h[V+0],$=h[V+1],se=h[V+2];_*K+M*$+C*se>o&&(L+=K,R+=$,N+=se)}let G=1/(Math.sqrt(L*L+R*R+N*N)||1);y[3*P+0]=L*G,y[3*P+1]=R*G,y[3*P+2]=N*G}}return n.setAttribute("normal",new St(y,3,!1)),n}var nf="data:image/png;base64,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";var sf="data:image/png;base64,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";var ss="#e3140c",An="#ffd800",Ni="#0d0b0c",rf="#c3c7c9",ca=-7.1,Ks=14.2,bh=.2,Cl=4,af=[4.15,-2.7,-4.15],of=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=i}),Eh=7,ti=()=>(Eh=Eh*16807%2147483647)/2147483647;function $s(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function ev(i,e,t){let n=$s(t,Math.round(t*Cl/Ks)),s=n.getContext("2d"),r=t/Ks,a=x=>(e?ca+Ks-x:x-ca)*r,o=x=>(bh+Cl-x)*r,l=(x,p)=>{s.fillStyle=p,s.beginPath(),x.forEach(([m,v],E)=>E?s.lineTo(a(m),o(v)):s.moveTo(a(m),o(v))),s.closePath(),s.fill()},c=(x,p,m)=>{s.strokeStyle=p,s.lineWidth=m*r,s.beginPath(),x.forEach(([v,E],y)=>y?s.lineTo(a(v),o(E)):s.moveTo(a(v),o(E))),s.stroke()};Eh=11,s.fillStyle=ss,s.fillRect(0,0,n.width,n.height),l([[3.75,2.5],[1.35,.2],[-3.9,.2],[-1.35,2.5]],An);let h=2.4/2.3,u=(x,p,m,v,E)=>l([[x,p],[x+v,p],[x+v-m*h,p-m],[x-m*h+v*.3,p-m*.96]],E);for(let x=0;x<26;x++){let p=.5+ti()*1.9,m=1.35+(p-.2)*h;u(m+ti()*.5-.1,p,.15+ti()*.6,.05+ti()*.1,ti()>.35?An:ss)}for(let x=0;x<34;x++){let p=.6+ti()*1.8,m=-3.9+(p-.2)*1.108;u(m-ti()*.9+.2,p,.2+ti()*.9,.04+ti()*.12,ti()>.4?An:ss)}[[-2.4,.07],[-3.1,.16],[-3.75,.06],[-4.6,.3],[-5.1,.08]].forEach(([x,p])=>l([[x,2.5],[x+p,2.5],[x+p-3,.2],[x-3,.2]],An)),l([[4.9,4.3],[4.5,3.3],[-2.6,3.3],[-1.9,4.3]],An),[[5.3,.16],[5.75,.08],[-2.8,.22],[-3.3,.1],[-3.7,.3]].forEach(([x,p])=>l([[x+.7,4.3],[x+.7+p,4.3],[x+p,3.3],[x,3.3]],An)),[[4.1,.1],[-1.2,.14]].forEach(([x,p])=>l([[x+.7,4.3],[x+.7+p,4.3],[x+p,3.3],[x,3.3]],ss));let d=[[3.05,1.5],[1.05,.62],[.72,1.28],[-.42,.5],[-.62,1.78],[-2.05,1.42],[-3.1,1.2],[-4.1,1.28]];s.lineJoin="round",s.lineCap="butt",c(d.map(([x,p])=>[x+.13,p-.12]),Ni,.36),l([[-3.95,1.36],[-4.95,1.42],[-6.2,1.95],[-5.1,1.25],[-4,1.02]],Ni),c(d,rf,.36),l([[-4,1.45],[-5,1.5],[-6.3,2],[-5,1.34],[-4,1.09]],rf),s.fillStyle=Ni,s.beginPath(),s.moveTo(a(7.2),o(3.62)),s.lineTo(a(5.4),o(3.5)),s.lineTo(a(-6.1),o(3.42)),s.quadraticCurveTo(a(-6.45),o(3.38),a(-6.25),o(3)),s.lineTo(a(-5.2),o(2.42)),s.quadraticCurveTo(a(-4.9),o(2.28),a(-4.4),o(2.28)),s.lineTo(a(3.4),o(2.28)),s.quadraticCurveTo(a(5.5),o(2.2),a(5.95),o(1.3)),s.lineTo(a(6.1),o(1.02)),s.lineTo(a(7.2),o(1.02)),s.closePath(),s.fill(),[[5,3.3],[3.2,1.5],[1.4,-.3],[-.4,-2.1],[-2.2,-3.9],[-4,-5]].forEach(([x,p])=>{let m=s.createLinearGradient(0,o(3.36),0,o(2.34));m.addColorStop(0,"#2b3036"),m.addColorStop(.5,"#15171a"),m.addColorStop(1,"#22262b"),s.fillStyle=m;let v=Math.min(a(x),a(p));s.fillRect(v,o(3.36),(x-p)*r,1*r)}),s.strokeStyle="#d5d9db",s.lineWidth=.06*r,s.beginPath(),s.moveTo(a(1.9),o(2.24)),s.lineTo(a(3.4),o(2.27)),s.quadraticCurveTo(a(5.45),o(2.2),a(5.95),o(1.3)),s.stroke(),s.strokeStyle="rgba(20,8,6,.42)",s.lineWidth=.016*r;let g=(x,p,m,v)=>{s.beginPath(),s.moveTo(a(x),o(p)),s.lineTo(a(m),o(v)),s.stroke()};g(5.7,1.34,-6.9,1.34),[3.1,2.1,1,-.1,-1.2,-1.95,-4.95,-5.95].forEach(x=>g(x,1.34,x,.3)),e||(g(5.05,2.2,5.05,.35),g(6.15,2.6,6.15,.35),g(5.05,.42,6.15,.42)),[2.6,1.55,.45,-.65,-5.45].forEach(x=>{s.fillStyle="#d9dcdd",s.fillRect(a(x)-.03*r,o(.95),.06*r,.13*r)}),s.fillStyle=Ni;for(let x=0;x<11;x++)s.fillRect(a(-5.05-x*.085)-.02*r,o(1.26),.045*r,.78*r);s.fillStyle="#ff9d1c",[2.6,.2,-1.6,-5.7].forEach(x=>s.fillRect(a(x)-.05*r,o(.5),.1*r,.05*r)),s.drawImage(i.mot,a(2.25)-1*r,o(2.2),2*r,.76*r),s.drawImage(i.trait,a(.78)-.37*r,o(2.18),.74*r,.74*r),s.textAlign="center",s.fillStyle="#17100f";try{s.fontStretch="normal"}catch{}s.font=`800 ${.2*r}px Archivo, Arial`,s.fillText("PRESTIGE",a(2.55),o(1.42));try{s.fontStretch="expanded"}catch{}return s.fillStyle="#fff",s.font=`italic 900 ${.82*r}px Archivo, Arial Black, Arial`,s.fillText("G8",a(-3.5),o(2.55)),n}function tv(i){let e=$s(1024,288),t=e.getContext("2d"),n=1024/Ks;return t.fillStyle="#000",t.fillRect(0,0,1024,288),[[5,3.3],[3.2,1.5],[1.4,-.3],[-.4,-2.1],[-2.2,-3.9],[-4,-5]].forEach(([s,r])=>{let a=i?ca+Ks-s:r-ca,o=t.createLinearGradient(0,(4.2-3.36)*n,0,(4.2-2.34)*n);o.addColorStop(0,"#ffcf87"),o.addColorStop(1,"#5a2c10"),t.fillStyle=o,t.fillRect((a+.06)*n,.84*n,(s-r-.12)*n,n),t.fillStyle="rgba(20,8,6,.75)";for(let l=0;l<2;l++)t.beginPath(),t.roundRect((a+.22+l*.8)*n,1.28*n,.5*n,.8*n,8),t.fill()}),e}function lf(i,e,t){let n=e.getContext("2d"),s=e.width,r=e.height,a=s/2.7,o=u=>(4.2-u)*a,l=s/2;n.fillStyle=ss,n.fillRect(0,0,s,r),n.fillStyle=An,n.fillRect(0,0,s,o(3.62)),n.fillStyle=ss,[[-.95,.2],[.7,.3],[-.5,.06]].forEach(([u,d])=>{n.beginPath(),n.moveTo(l+u*a,o(4.2)),n.lineTo(l+(u+d)*a,o(4.2)),n.lineTo(l+(u+d-.3)*a,o(3.6)),n.lineTo(l+(u-.3)*a,o(3.6)),n.fill()}),n.fillStyle=Ni,n.beginPath(),n.moveTo(0,o(3.62)),n.lineTo(s,o(3.62)),n.lineTo(s,o(1.42)),n.quadraticCurveTo(l,o(.98),0,o(1.42)),n.fill();let c=n.createLinearGradient(0,o(3.45),0,o(1.4));c.addColorStop(0,"#1a2026"),c.addColorStop(.45,"#3c4a53"),c.addColorStop(1,"#14181b"),n.fillStyle=c,n.beginPath(),n.moveTo(.16*a,o(3.42)),n.lineTo(s-.16*a,o(3.42)),n.lineTo(s-.1*a,o(1.66)),n.quadraticCurveTo(l,o(1.28),.1*a,o(1.66)),n.fill(),n.fillStyle=Ni,n.fillRect(l-.02*a,o(3.42),.04*a,1.9*a),n.strokeStyle="#08090a",n.lineWidth=.035*a,[[-.75,-.05],[.3,.98]].forEach(([u,d])=>{n.beginPath(),n.moveTo(l+u*a,o(1.36)),n.lineTo(l+d*a,o(2.35)),n.stroke()}),n.fillStyle="#050505",n.fillRect(l-.98*a,o(3.4),1.96*a,.34*a),n.fillStyle="#ffc02e",n.textAlign="center",n.textBaseline="middle";try{n.fontStretch="normal"}catch{}let h=.23;do n.font=`800 ${h*a}px Archivo, Arial`,h-=.01;while(n.measureText(t).width>1.86*a);n.fillText(t,l,o(3.22)),n.fillStyle="#d3d7d9",n.beginPath(),n.moveTo(.42*a,o(1.02)),n.quadraticCurveTo(l,o(.72),s-.42*a,o(1.02)),n.lineTo(s-.5*a,o(.88)),n.quadraticCurveTo(l,o(.56),.5*a,o(.88)),n.fill(),n.fillStyle="#1a1a1c",n.beginPath(),n.arc(l,o(.79),.1*a,0,7),n.fill(),n.strokeStyle="#e9ecee",n.lineWidth=.025*a,n.stroke(),n.textBaseline="alphabetic",n.fillStyle="#e9ecee",n.font=`700 ${.11*a}px Archivo, Arial`,n.fillText("Marcopolo",l,o(1.27)),[0,1].forEach(u=>{n.save(),u&&(n.translate(s,0),n.scale(-1,1)),n.fillStyle="#17181a",n.beginPath(),n.moveTo(.02*a,o(1.2)),n.lineTo(.62*a,o(1)),n.lineTo(.5*a,o(.84)),n.lineTo(.02*a,o(.98)),n.fill(),n.fillStyle="#fbfdff",[[.2,1.05],[.36,.985]].forEach(([d,f])=>{n.beginPath(),n.arc(d*a,o(f),.06*a,0,7),n.fill()}),n.fillStyle="#1b1c1e",n.beginPath(),n.roundRect(.2*a,o(.62),.34*a,.14*a,10),n.fill(),n.restore()}),n.fillStyle="#23235c",n.fillRect(l-.26*a,o(.48),.52*a,.13*a),n.fillStyle="#fff",n.font=`700 ${.1*a}px Archivo, Arial`,n.fillText("RAHIMO",l,o(.385)),n.drawImage(i.trait,l-.17*a,o(3.98),.34*a,.34*a)}function nv(i){let e=$s(1024,1517),t=e.getContext("2d"),n=1024,s=n/2.7,r=l=>(4.2-l)*s,a=n/2;t.fillStyle=ss,t.fillRect(0,0,n,1517),t.fillStyle=An,((l,c)=>{t.beginPath(),t.moveTo(0,r(2.35-l)),t.lineTo(a,r(1.05-l)),t.lineTo(n,r(2.35-l)),t.lineTo(n,r(2.35-l-c)),t.lineTo(a,r(1.05-l-c)),t.lineTo(0,r(2.35-l-c)),t.fill()})(0,.55),t.strokeStyle=An,t.lineWidth=.05*s,[[0,3.1,1.6,1.4],[2.7,3.1,1.1,1.4],[.1,1.1,1,1.9],[2.6,1.1,1.7,1.9]].forEach(([l,c,h,u])=>{t.beginPath(),t.moveTo(l*s,r(c)),t.lineTo(h*s,r(u)),t.stroke()}),t.fillStyle=Ni,t.beginPath(),t.moveTo(.3*s,r(2.32)),t.lineTo(2.4*s,r(2.32)),t.lineTo(2.25*s,r(1.98)),t.lineTo(.45*s,r(1.98)),t.fill(),t.strokeStyle="#6d7276",t.lineWidth=.03*s,[2.22,2.1].forEach(l=>{t.beginPath(),t.moveTo(.42*s,r(l)),t.lineTo(2.28*s,r(l)),t.stroke()}),t.fillStyle=Ni,t.fillRect(0,0,n,.32*s),t.fillStyle="#ff3b22",t.fillRect(a-.35*s,r(3.98),.7*s,.05*s),t.save(),t.filter="none",t.drawImage(i.embJ,a-.33*s,r(3.7),.66*s,.66*s),t.restore(),t.textAlign="center",t.fillStyle=An,t.font=`800 ${.17*s}px Archivo, Arial`,t.fillText("PRESTIGE",a,r(2.84)),t.font=`600 ${.085*s}px Archivo, Arial`,t.fillText("+226 25 37 37 01  \xB7  +226 64 86 37 56",a,r(2.62)),t.fillText("www.rahimotransport.com",a,r(2.48));try{t.fontStretch="expanded"}catch{}return t.fillStyle="#fff",t.font=`italic 900 ${.3*s}px Archivo, Arial`,t.fillText("G8",2.05*s,r(1.62)),[0,1].forEach(l=>{t.save(),l&&(t.translate(n,0),t.scale(-1,1)),t.fillStyle="#2a0506",t.beginPath(),t.moveTo(0,r(1.95)),t.lineTo(.2*s,r(1.8)),t.lineTo(.42*s,r(.95)),t.lineTo(0,r(1)),t.fill(),t.strokeStyle="#ff2a1c",t.lineWidth=.05*s,t.beginPath(),t.moveTo(.1*s,r(1.8)),t.lineTo(.12*s,r(1.12)),t.lineTo(.33*s,r(1.02)),t.stroke(),t.restore()}),e}async function cf({leger:i,aniso:e}){let[t,n]=await Promise.all([of(nf),of(sf)]),s=$s(384,384),r=s.getContext("2d");r.drawImage(n,0,0),r.globalCompositeOperation="source-in",r.fillStyle=An,r.fillRect(0,0,384,384);let a={mot:t,trait:n,embJ:s},o=i?2048:4096,l=X=>{let re=new dn(X);return re.colorSpace=Ut,re.anisotropy=e,re},c=$s(1024,1517);lf(a,c,"RAHIMO PRESTIGE");let h=l(c),u=new Jn;u.moveTo(-6.85,.45),[...af].reverse().forEach(X=>{u.lineTo(X-.66,.42),u.absarc(X,.56,.67,Math.PI+.2,-.2,!0)}),u.lineTo(6.6,.38),u.splineThru([[6.9,.5],[7.02,.9],[7,1.3],[6.82,1.95],[6.5,2.65],[6.12,3.3],[5.75,3.68],[5.2,3.88],[4.4,3.96]].map(X=>new le(...X))),u.lineTo(-5.9,3.98),u.splineThru([[-6.6,3.86],[-6.95,3.5],[-7,2.6],[-7.04,1.5],[-6.98,.8],[-6.85,.45]].map(X=>new le(...X)));let d=.2,f=new pi(u,{depth:2.6-2*d,steps:10,curveSegments:14,bevelEnabled:!0,bevelThickness:d,bevelSize:d,bevelOffset:-d,bevelSegments:5});f.translate(0,0,-(1.3-d));let g=f.attributes.position;for(let X=0;X<g.count;X++){let re=g.getX(X),ae=g.getY(X),O=g.getZ(X),Z=Math.abs(O)/1.3,Q=wn.smoothstep(re,4.6,6.8),xe=wn.smoothstep(-re,6,7);re+=-.62*Z**3*Q+.16*Z**4*xe,O*=1-.075*wn.smoothstep(ae,1.8,4),g.setXYZ(X,re,ae,O)}f.index&&(f=f.toNonIndexed()),f.deleteAttribute("uv"),f=Rl(f,.62);let x=f.attributes.position,p=f.attributes.normal,m=[[],[],[],[],[]],v=new U,E=new U,y=new U,A=new U;for(let X=0;X<x.count;X+=3){v.fromBufferAttribute(x,X),E.fromBufferAttribute(x,X+1),y.fromBufferAttribute(x,X+2),A.copy(E).sub(v).cross(y.clone().sub(v)).normalize();let re=(v.x+E.x+y.x)/3,ae=(v.y+E.y+y.y)/3,O=4;re>5.5&&A.x>.3&&Math.abs(A.z)<.9&&ae>.4?O=2:Math.abs(A.z)>.5?O=A.z>0?0:1:A.x>.22&&re>4.6?O=2:A.x<-.3&&re<-5.9?O=3:A.y>.2&&ae>2&&(O=0),m[O].push([X,A.y>.2&&Math.abs(A.z)<=.5])}let S=new Float32Array(x.count*3),_=new Float32Array(x.count*3),M=new Float32Array(x.count*2),C=new At,T=0;m.forEach((X,re)=>{let ae=T;X.forEach(([O,Z])=>{for(let Q=0;Q<3;Q++,T++){let xe=x.getX(O+Q),De=x.getY(O+Q),F=x.getZ(O+Q);S.set([xe,De,F],T*3),_.set([p.getX(O+Q),p.getY(O+Q),p.getZ(O+Q)],T*3);let rt=(xe-ca)/Ks,He=(De-bh)/Cl;M.set(re===0?Z?[rt+F*.03,(3.86-bh)/Cl]:[rt,He]:re===1?[1-rt,He]:re===2?[.5-F/2.7,He]:re===3?[.5+F/2.7,He]:[0,0],T*2)}}),T>ae&&C.addGroup(ae,T-ae,re)}),C.setAttribute("position",new St(S,3)),C.setAttribute("normal",new St(_,3)),C.setAttribute("uv",new St(M,2));let P=X=>new kr({roughness:.5,metalness:0,clearcoat:.85,clearcoatRoughness:.08,...X}),B=[!1,!0].map(X=>P({map:l(ev(a,X,o)),emissive:16777215,emissiveMap:l(tv(X)),emissiveIntensity:0})),L=[...B,P({map:h}),P({map:l(nv(a))}),new an({color:1381140,roughness:.9})],R=new Nt,N=new Nt;R.add(N);let G=new nt(C,L);G.castShadow=!0,N.add(G);let z=new mi([[.3,-.15],[.47,-.16],[.52,-.11],[.53,0],[.52,.11],[.47,.16],[.3,.15]].map(X=>new le(...X)),40),H=new mi([[0,.1],[.09,.1],[.1,.05],[.2,.02],[.24,.11],[.31,.15],[.33,.13]].map(X=>new le(...X)),40),V=ln(Array.from({length:10},(X,re)=>new rn(.018,.018,.04,8).translate(Math.cos(re*Math.PI/5)*.15,.06,Math.sin(re*Math.PI/5)*.15))),K=ln(Array.from({length:10},(X,re)=>new rn(.026,.026,.02,10).translate(Math.cos((re+.5)*Math.PI/5)*.225,.078,Math.sin((re+.5)*Math.PI/5)*.225))),$=new an({color:1644570,roughness:.92}),se=new an({color:14277854,roughness:.28,metalness:.85,side:$t}),Se=new an({color:1118481}),W=[];af.forEach(X=>[1,-1].forEach(re=>{let ae=new Nt,O=new Nt;[[z,$],[H,se],[V,se],[K,Se]].forEach(([Z,Q])=>O.add(new nt(Z,Q))),O.children[0].castShadow=!0,ae.add(O),ae.rotation.x=re*Math.PI/2,ae.position.set(X,.53,re*1.09),R.add(ae),W.push([O,re])}));let he=new nt(new bt(11,.5,1.7),Se);he.position.set(0,.75,0),N.add(he);let ge=P({color:15330284}),Ne=P({color:1052689});[1,-1].forEach(X=>{let re=new Ai([[5.75,3.3,X*1.12],[6.4,3.42,X*1.3],[6.95,3.28,X*1.38],[7.08,3,X*1.39]].map(Z=>new U(...Z))),ae=new nt(new Ki(re,24,.05,10),(X>0,ge));ae.castShadow=!0,N.add(ae);let O=new nt(new Bs(.1,.3,6,14),ge);O.scale.set(.7,1,1.1),O.position.set(7.09,2.82,X*1.39),N.add(O)});let me=new nt(new Bs(.78,1.5,6,20),P({color:An}));me.rotation.z=Math.PI/2,me.scale.set(.16,1,1),me.position.set(-.4,3.98,0),N.add(me);let Ie=new un({color:16774876,transparent:!0,opacity:0,depthWrite:!1,blending:Qi}),Qe=$s(128,128),ue=Qe.getContext("2d"),Pe=ue.createRadialGradient(64,64,2,64,64,64);Pe.addColorStop(0,"#fff"),Pe.addColorStop(.18,"rgba(255,240,205,.75)"),Pe.addColorStop(1,"rgba(255,220,160,0)"),ue.fillStyle=Pe,ue.fillRect(0,0,128,128);let Ue=new dn(Qe),ee=[];[1,-1].forEach(X=>{let re=new Ds(new qi({map:Ue,transparent:!0,opacity:0,depthWrite:!1,blending:Qi}));re.position.set(6.95,1.02,X*.9),re.scale.setScalar(1.25),N.add(re),ee.push(re);let ae=new nt(new Zn(1.7,10,24,1,!0).translate(0,-5,0),Ie);ae.rotation.z=Math.PI/2-.05,ae.position.set(6.95,1,X*.95),N.add(ae);let O=new Ds(new qi({map:Ue,color:16720401,transparent:!0,opacity:0,depthWrite:!1,blending:Qi}));O.position.set(-7.05,1.4,X*1.1),O.scale.setScalar(1.3),N.add(O),ee.push(O)});let ce=new Xr(16771517,0,45,.42,.7,1.2);return ce.position.set(7,1.3,0),ce.target.position.set(22,0,0),R.add(ce,ce.target),{objet:R,mot:t,rouler(X,re){W.forEach(([ae,O])=>{ae.rotation.y=-O*re/.53}),N.position.y=Math.sin(X*5.1)*.008+Math.sin(X*2.3)*.01,N.rotation.x=Math.sin(X*1.7)*.0035},nuit(X,re=X){B.forEach(ae=>ae.emissiveIntensity=X*.85),ee.forEach(ae=>ae.material.opacity=re),Ie.opacity=re*.07*X,ce.intensity=re*X*260,L[2].emissive.set(16777215),L[2].emissiveMap=h,L[2].emissiveIntensity=.06+X*.22},ligne(X){lf(a,c,X),h.needsUpdate=!0}}}var Th=99,Et=(i=0,e=1)=>(Th=Th*16807%2147483647,i+Th/2147483647*(e-i)),ut=(i=0,e=0,t=0,n=1,s=n,r=n,a=0,o=0)=>new at().compose(new U(i,e,t),new Jt().setFromEuler(new Kt(0,a,o)),new U(n,s,r)),hn=class{constructor(){this.g=[]}plus(e,t,n){let s=e.index?e.toNonIndexed():e.clone();n&&s.applyMatrix4(n),s.deleteAttribute("uv"),s.computeVertexNormals();let r=s.attributes.position.count,a=new Ve(t),o=new Float32Array(r*3);for(let l=0;l<r;l++)o.set([a.r,a.g,a.b],l*3);return s.setAttribute("color",new St(o,3)),this.g.push(s),this}fin(){return ln(this.g)}},cn=(i,e,t,n=7)=>new rn(i,e,t,n).translate(0,t/2,0),ha=i=>new zr(1,i),Di=(i,e,t)=>new bt(i,e,t).translate(0,e/2,0),Il=new fn({vertexColors:!0});function iv(){let i=new hn;return i.plus(cn(.12,.22,2.6),"#5b3d2a",ut(0,0,0,1,1,1,0,.12)),i.plus(cn(.07,.12,2),"#5b3d2a",ut(-.3,2.3,0,1,1,1,0,.75)),i.plus(cn(.07,.12,1.9),"#5b3d2a",ut(-.3,2.3,0,1,1,1,0,-.6)),[[-1.7,3.9,0,1.7],[.9,4.1,.4,1.9],[-.2,4.5,-.6,2.1],[-.4,4,1,1.5]].forEach(([e,t,n,s],r)=>i.plus(ha(1),r%2?"#6f8a35":"#5c7a2f",ut(e,t,n,s,s*.28,s*.9,r))),i.fin()}function sv(){let i=new hn;return i.plus(cn(.2,.32,2),"#4e3525"),[[0,3.2,0,1.7],[1,2.8,.4,1.2],[-1,2.9,-.3,1.25],[.1,4.1,.2,1.2]].forEach(([e,t,n,s],r)=>i.plus(ha(1),r%2?"#4a7a35":"#3f6b30",ut(e,t,n,s,s*.85,s,r))),i.fin()}function rv(){let i=new hn;i.plus(cn(.85,1.35,4.2,10),"#8a6a55");for(let e=0;e<7;e++){let t=e*.9;i.plus(cn(.1,.34,2.6),"#8a6a55",new at().makeRotationY(t).multiply(ut(.3,3.9,0,1,1,1,0,-.75))),i.plus(ha(1),"#6d8a3b",ut(Math.cos(t)*2.2,6,-Math.sin(t)*2.2,.95,.5,.95))}return i.fin()}function av(){let i=new hn;for(let e=0;e<6;e++)i.plus(new Zn(.05,.8,3).translate(0,.4,0),e%2?"#d8b25a":"#b99542",ut(Et(-.2,.2),0,Et(-.2,.2),1,Et(.7,1.3),1,Et(0,6),Et(-.4,.4)));return i.fin()}function ov(){let i=new hn;return i.plus(new Zn(.6,2,7).translate(0,1,0),"#a8502b"),i.plus(new Zn(.4,1.3,6).translate(0,.6,0),"#9a4726",ut(.5,0,.2)),i.fin()}function lv(){let i=new hn;for(let e=0;e<6;e++)i.plus(cn(.13,.16,1.15),"#8a6d50",ut(Math.sin(e*.16)*e*.18,e*1.1,0,1,1,1,0,-e*.045));for(let e=0;e<9;e++){let t=new Bt(3,.55,6,1).rotateX(-Math.PI/2).translate(1.5,0,0),n=t.attributes.position;for(let r=0;r<n.count;r++)n.setY(r,.5*Math.sin(n.getX(r)*.9)-n.getX(r)**2*.16);i.plus(t,e%2?"#3f8a46":"#58a052",ut(.85,6.7,0,1,1,1,e*.7));let s=t.clone();s.index.array.reverse(),i.plus(s,"#2f6e38",ut(.85,6.69,0,1,1,1,e*.7))}return i.fin()}var uf=[-4,0,1,-3,1,-1,0,-4],hf={ouaga(){let i=new hn,e="#e9d3a8",t="#d79c55";for(let n=0;n<4;n++){let s=new Jn;s.moveTo(11,0),s.quadraticCurveTo(4.6,3,3.2,13),s.lineTo(1.4,13),s.quadraticCurveTo(2.4,3.5,7.6,0),s.closePath(),i.plus(new pi(s,{depth:2.4,bevelEnabled:!1,curveSegments:10}).translate(0,0,-1.2),n%2?e:"#f3e2bd",ut(0,0,0,1,1,1,n*Math.PI/2+Math.PI/4))}return i.plus(cn(6.4,5.4,1.6,24),t,ut(0,6.6,0)),i.plus(cn(5.2,5.2,.5,24),"#fff1cf",ut(0,8.2,0)),i.plus(cn(2.2,2.8,13,12),e,ut(0,5,0)),i.plus(cn(5,2.4,1.9,24),e,ut(0,15.5,0)),i.plus(cn(3.1,3.1,1.6,18),"#8b5a3a",ut(0,17.4,0)),i.plus(ha(3),"#d9b777",ut(0,19.4,0,2.2)),i.plus(cn(.05,.25,5),"#c9a45e",ut(0,21.3,0)),i.fin()},bobo(){let i=new hn,e="#e2cba0",t="#5a3d28",n=(s,r,a,o)=>{i.plus(new rn(o*.12,o,a,10).translate(0,a/2,0),e,ut(s,0,r));for(let l=1.6;l<a-1;l+=1.35)for(let c=0;c<6;c++){let h=c*1.047+l,u=o*(1-l/a*.88);i.plus(new rn(.07,.07,1,4).rotateZ(Math.PI/2),t,ut(s+Math.cos(h)*(u+.3),l,r-Math.sin(h)*(u+.3),1,1,1,h))}};i.plus(Di(26,4.6,10),"#d9bf92");for(let s=0;s<10;s++)n(-12.4+s*2.75,5.2,s%3?6.6:8.2,1.05);return n(4,0,17,3),n(-9,0,11.5,2.3),n(12,-1,9.5,1.9),i.fin()},banfora(){let i=new hn,e=(t,n,s,r)=>{let a=Math.round(s/.7);for(let o=0;o<a;o++){let l=o/a,c=r*Math.sqrt(1-l*l*.93)*(o%2?1:.94);i.plus(cn(c*.97,c,s/a,14),o%2?"#8f8272":"#6f6458",ut(t,o*s/a,n))}};[[-15,2,8,5],[-7,-5,12,6],[16,-3,10,6],[22,3,6.5,4.4],[9,-9,14,6.5]].forEach(t=>e(...t));for(let t=0;t<5;t++)i.plus(Di(13-t*1.6,1.8,7),t%2?"#7d5f49":"#6a4f3d",ut(1.5,t*1.8,-4-t*.4));for(let t=0;t<5;t++)i.plus(Di(4.4-t*.5,1.9,.3),t%2?"#eafaff":"#c5ebf5",ut(1.5,t*1.8,-.3-t*.4));return i.plus(cn(7,7.4,.12,24),"#5fc0d3",ut(1.5,.1,4)),i.fin()},abidjan(){let i=new hn;[[-22,13,5],[-16,21,5.4],[-10,16,5],[2,27,6],[9,19,5],[15,24,5.5],[21,15,5],[27,11,5]].forEach(([e,t,n],s)=>{i.plus(Di(n,t,n),["#394a63","#4a5f7d","#2f3e55"][s%3],ut(e,0,uf[s]))}),i.plus(new Zn(6.4,13,4).translate(0,6.5,0),"#5b6d84",ut(-4,0,5,1,1,1,.78)),i.plus(Di(90,.5,2.4),"#cfd3d6",ut(0,2.5,13));for(let e=-7;e<8;e++)i.plus(Di(.8,2.6,1.6),"#aab0b5",ut(e*6,0,13));return i.fin()},lome(){let i=new hn;return[[-10,9,6],[-3,15,6],[12,7,9]].forEach(([e,t,n],s)=>i.plus(Di(n,t,5),["#f2ead9","#e7d6bb","#fff6e6"][s],ut(e,0,-4))),i.fin()}};function cv(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d");e.fillStyle="#d8d8d8",e.fillRect(0,0,512,512);for(let n=0;n<5200;n++){let s=Et(150,255)|0;e.fillStyle=`rgba(${s},${s},${s},${Et(.05,.3)})`;let r=Et(1,9),a=Et(0,512),o=Et(0,512);e.beginPath(),e.ellipse(a,o,r*1.8,r,0,0,7),e.fill()}let t=new dn(i);return t.wrapS=t.wrapT=hi,t.colorSpace=Ut,t}function hv(){let i=document.createElement("canvas");i.width=1024,i.height=512;let e=i.getContext("2d");e.fillStyle="#4b484a",e.fillRect(0,0,1024,512);for(let n=0;n<9e3;n++){let s=Et(40,130)|0;e.fillStyle=`rgba(${s},${s},${s},.35)`,e.fillRect(Et(0,1024),Et(0,512),2,2)}e.fillStyle="rgba(20,18,20,.25)",[90,178,330,420].forEach(n=>e.fillRect(0,n,1024,34)),e.fillStyle="#f1ede2",e.fillRect(0,22,1024,9),e.fillRect(0,481,1024,9),e.fillRect(120,251,400,10);let t=new dn(i);return t.wrapS=hi,t.colorSpace=Ut,t}var Je=i=>new Ve(i),yi=(i,e,t)=>new U(i,e,t),Pl={matin:{haut:Je("#4db4ea"),bas:Je("#fff0cb"),soleil:Je("#ffe3b0"),ps:yi(14,15,16),is:3,hc:Je("#cfe8ff"),hs:Je("#c9784a"),ih:1.35,sol:Je("#d9713a"),env:.5,nuit:0},jour:{haut:Je("#2f8fcf"),bas:Je("#e4f3fa"),soleil:Je("#fff3da"),ps:yi(6,20,13),is:3.2,hc:Je("#dff0ff"),hs:Je("#c58255"),ih:1.6,sol:Je("#d17a47"),env:.55,nuit:0},bobo:{haut:Je("#e8743a"),bas:Je("#ffd58a"),soleil:Je("#ffc477"),ps:yi(-10,9,15),is:3,hc:Je("#ffd9ae"),hs:Je("#a4512c"),ih:1.3,sol:Je("#c9602f"),env:.45,nuit:.1},bord:{haut:Je("#e98a4c"),bas:Je("#ffe0a6"),soleil:Je("#ffd6a0"),ps:yi(-8,8,15),is:3.4,hc:Je("#fff1dc"),hs:Je("#d9b596"),ih:2.3,sol:Je("#cf7a45"),env:.75,nuit:0},banfora:{haut:Je("#3aa6c9"),bas:Je("#e6f7dd"),soleil:Je("#fff6d8"),ps:yi(8,18,12),is:3,hc:Je("#e2f7ff"),hs:Je("#7b9a4a"),ih:1.7,sol:Je("#8fae52"),env:.55,nuit:0},abidjan:{haut:Je("#1d1b4b"),bas:Je("#f0806a"),soleil:Je("#ffb08a"),ps:yi(-12,8,14),is:1.5,hc:Je("#8f8fd0"),hs:Je("#5a3b46"),ih:1.25,sol:Je("#6b5a55"),env:.5,nuit:.85},lome:{haut:Je("#1c93c4"),bas:Je("#d6f6f1"),soleil:Je("#fffbe6"),ps:yi(9,19,12),is:3.2,hc:Je("#dcfbff"),hs:Je("#cbb27c"),ih:1.7,sol:Je("#ecd29a"),env:.55,nuit:0},nuit:{haut:Je("#0b1030"),bas:Je("#57405f"),soleil:Je("#9db4ff"),ps:yi(8,14,14),is:1.1,hc:Je("#5a6bb0"),hs:Je("#4a3a48"),ih:1.35,sol:Je("#8a6a62"),env:.34,nuit:1}};function df(i,e){let t={};for(let N in Pl.matin){let G=Pl.matin[N];t[N]=G.clone?G.clone():G}let n=new nt(new Kn(400,32,16),new Tn({side:Ht,depthWrite:!1,fog:!1,uniforms:{haut:{value:t.haut},bas:{value:t.bas},sol:{value:t.soleil},dir:{value:yi(0,1,0)},nuit:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 haut,bas,sol,dir;uniform float nuit;
      float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
      void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 c=mix(bas,haut,pow(smoothstep(0.,.62,y),.62));float s=max(dot(n,normalize(dir)),0.);c+=sol*(pow(s,420.)*1.4+pow(s,9.)*.2)*(1.-nuit*.75);
      vec2 g=vec2(atan(n.z,n.x)*95.,asin(n.y)*95.);vec2 id=floor(g);float a1=h(vec3(id,1.)),a2=h(vec3(id,2.));float e=step(.965,h(vec3(id,3.)))*smoothstep(.13*a1+.05,0.,length(fract(g)-.2-.6*vec2(a1,a2)));c+=e*nuit*smoothstep(.12,.4,y)*vec3(.9);gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`}));i.add(n),i.fog=new br(t.bas,45,190);let s=new qr(16777215,3);s.castShadow=!0,s.shadow.mapSize.setScalar(e?1024:2048),Object.assign(s.shadow.camera,{left:-11,right:11,top:9,bottom:-7,near:1,far:60}),s.shadow.bias=-4e-4,s.shadow.normalBias=.03,s.shadow.radius=5,i.add(s,s.target);let r=new Gr(16777215,16777215,1.4);i.add(r);let a=cv();a.repeat.set(50,50);let o=new nt(new Bt(600,600),new fn({map:a,color:t.sol}));o.rotation.x=-Math.PI/2,o.position.y=-.03,o.receiveShadow=!0,i.add(o);let l=hv();l.repeat.set(50,1),l.anisotropy=8;let c=new nt(new Bt(600,9),new an({map:l,roughness:.95}));c.rotation.x=-Math.PI/2,c.position.set(0,0,-1.9),c.receiveShadow=!0,i.add(c);let h=150,u=[new Nt,new Nt,new Nt],d=new Nt;i.add(d);let f=new It,g=(N,G,z,H,V,K,$)=>{let se=[];for(let Se=0;Se<G;Se++){let W=Et()>.3?-1:1,he=W*Et(z,H)+(W<0?-2:2);W>0&&K>.95&&he<30&&(he=-Math.abs(he)-4),f.position.set(Et(0,h),0,he),f.rotation.y=Et(0,6),f.scale.setScalar(Et(V,K)),f.updateMatrix(),se.push(f.matrix.clone())}u.forEach(Se=>{let W=new di(N,Il,G);se.forEach((he,ge)=>W.setMatrixAt(ge,he)),W.frustumCulled=!1,W.userData.palme=$,Se.add(W)})},x=e?.55:1;g(iv(),22*x|0,12,95,.8,1.7,!1),g(sv(),16*x|0,14,95,.7,1.4,!1),g(rv(),5,22,80,.9,1.4,!1),g(av(),260*x|0,4.5,34,.5,.95),g(ov(),12*x|0,8,45,.5,.9,!1),g(lv(),16,13,60,.8,1.3,!0),u.forEach(N=>d.add(N));let p=new hn;for(let N=0;N<15;N++)p.plus(Di(.14,.75,.14),N%5?"#f3efe6":"#e3140c",ut(N*10,0,-7.2));let m=p.fin();u.forEach(N=>N.add(new nt(m,Il)));let v=new hn;for(let N=0;N<18;N++){let G=N/18*6.28;v.plus(ha(2),"#8c6a62",ut(Math.cos(G)*175,-3,Math.sin(G)*175,Et(30,55),Et(8,19),Et(20,30),G))}i.add(new nt(v.fin(),Il));let E=new nt(new Bt(500,130),new an({color:2073528,roughness:.18,metalness:.1,transparent:!0,opacity:0}));E.rotation.x=-Math.PI/2,E.position.set(0,.02,-91),E.visible=!1,i.add(E);let y=new fn({vertexColors:!0,emissive:0}),A={};for(let N in hf){let G=new nt(hf[N](),N==="abidjan"?y:Il);G.position.set(47,-40,-42),G.visible=!1,G.rotation.y=-.42,G.userData.h=0,i.add(G),A[N]=G}{let N=[],G=A.abidjan;[[-22,13],[-16,21],[-10,16],[2,27],[9,19],[15,24],[21,15],[27,11]].forEach(([H,V],K)=>{for(let $=1.4;$<V-1;$+=1.5)for(let se=-2;se<3;se++)Et()>.35&&N.push(ut(H+se*.92,$,uf[K]+[5,5.4,5,6,5,5.5,5,5][K]/2+.06))});let z=new di(new Bt(.5,.8),new un({color:16766346}),N.length);N.forEach((H,V)=>z.setMatrixAt(V,H)),G.add(z)}let S=e?60:130,_=new Float32Array(S*3),M=Array.from({length:S},()=>[Et(),Et(-1.4,1.4),Et(.3,1.4),Et(.5,1)]),C=new At;C.setAttribute("position",new St(_,3));let T=document.createElement("canvas");T.width=T.height=64;{let N=T.getContext("2d"),G=N.createRadialGradient(32,32,0,32,32,32);G.addColorStop(0,"rgba(255,255,255,.5)"),G.addColorStop(1,"rgba(255,255,255,0)"),N.fillStyle=G,N.fillRect(0,0,64,64)}let P=new Ar(C,new Os({map:new dn(T),size:1.7,transparent:!0,opacity:.3,depthWrite:!1,color:14721130}));P.frustumCulled=!1,i.add(P);let B=Pl.matin,L=null,R=!1;return{etat:t,sansOmbre(){s.castShadow=!1},ambiance(N,G){B=Pl[N]||B,L=G||null,R=G==="lome"||G==="abidjan"},maj(N,G,z){let H=1-Math.exp(-G*2.6);for(let $ in t)t[$].isColor||t[$].isVector3?t[$].lerp(B[$],H):t[$]+=(B[$]-t[$])*H;i.fog.color.copy(t.bas),s.color.copy(t.soleil),s.intensity=t.is,s.position.copy(t.ps),r.color.copy(t.hc),r.groundColor.copy(t.hs),r.intensity=t.ih,i.environmentIntensity=t.env,n.material.uniforms.dir.value.copy(t.ps),n.material.uniforms.nuit.value=t.nuit,o.material.color.copy(t.sol),P.material.color.copy(t.sol).lerp(t.bas,.35),a.offset.x=N/12%1,l.offset.x=N/12%1;let V=N%h;u.forEach(($,se)=>$.position.x=(se-1)*h-V+h*0),u.forEach($=>$.children.forEach(se=>{se.userData.palme===!0?se.visible=R:se.userData.palme===!1&&(se.visible=!R)}));for(let $ in A){let se=A[$],Se=$===L?1:0;se.userData.h+=(Se-se.userData.h)*(1-Math.exp(-G*(Se?2.4:6))),se.visible=se.userData.h>.01,se.position.y=-34*(1-se.userData.h)}let K=R?.95:0;E.material.opacity+=(K-E.material.opacity)*H,E.visible=E.material.opacity>.01,E.material.color.set(L==="abidjan"?3489902:2073528);for(let $=0;$<S;$++){let[se,Se,W,he]=M[$],ge=(se+N*.055*he)%1;_[$*3]=-4.5-ge*11,_[$*3+1]=.15+ge*W,_[$*3+2]=Se*(1+ge*.8)}C.attributes.position.needsUpdate=!0,P.material.opacity=.26*z}}}var ua=new U;function Rn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ua.copy(e),ua[n]=0,ua.normalize();let c=.5*a/(a+o),h=1-ua.angleTo(i)/l;return Math.sign(ua[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Ll=class i extends bt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,c=new U,h=new U(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new U,p=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/g)){case 0:x.set(1,0,0),f[v+0]=Rn(x,c,"z","y",r,n),f[v+1]=1-Rn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[v+0]=1-Rn(x,c,"z","y",r,n),f[v+1]=1-Rn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[v+0]=1-Rn(x,c,"x","z",r,e),f[v+1]=Rn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-Rn(x,c,"x","z",r,e),f[v+1]=1-Rn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-Rn(x,c,"x","y",r,e),f[v+1]=1-Rn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[v+0]=Rn(x,c,"x","y",r,e),f[v+1]=1-Rn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var ft=(i,e,t)=>new U(i,e,t),uv=ft(0,1,0),wh=["#5b3a29","#6d4631","#4a2e21","#7c5239","#54341f"],ni="#17120f";function dv(){let i=document.createElement("canvas");i.width=i.height=768;let e=i.getContext("2d"),t=256;[()=>{e.fillStyle="#fff",e.fillRect(0,0,t,t)},()=>{e.fillStyle="#c8281f",e.fillRect(0,0,t,t);for(let r=0;r<5;r++)for(let a=0;a<5;a++){let o=a*52+r%2*26+12,l=r*52+24;e.fillStyle="#f5b91c",e.beginPath(),e.arc(o,l,17,0,7),e.fill(),e.fillStyle="#5b1410",e.beginPath(),e.arc(o,l,9,0,7),e.fill()}},()=>{e.fillStyle="#17508f",e.fillRect(0,0,t,t);for(let r=-1;r<5;r++)for(let a=0;a<4;a++){let o=a*64+32,l=r*64+32+a%2*32;e.fillStyle="#ff9d1e",e.beginPath(),e.moveTo(o,l-26),e.lineTo(o+20,l),e.lineTo(o,l+26),e.lineTo(o-20,l),e.fill(),e.fillStyle="#fff2cf",e.beginPath(),e.arc(o,l,8,0,7),e.fill()}},()=>{e.fillStyle="#1d7a52",e.fillRect(0,0,t,t),e.lineWidth=9;for(let r=-1;r<7;r++){e.strokeStyle=r%2?"#ffd42e":"#0d3f2b",e.beginPath();for(let a=0;a<=8;a++)e.lineTo(a*32,r*42+(a%2?0:26));e.stroke()}},()=>{e.fillStyle="#7b2a6b",e.fillRect(0,0,t,t);for(let r=0;r<4;r++)for(let a=0;a<4;a++){e.save(),e.translate(a*64+32,r*64+32),e.fillStyle="#f7a8c4";for(let o=0;o<6;o++)e.rotate(Math.PI/3),e.beginPath(),e.ellipse(0,-14,6,13,0,0,7),e.fill();e.fillStyle="#ffd42e",e.beginPath(),e.arc(0,0,7,0,7),e.fill(),e.restore()}},()=>{e.fillStyle="#efe6d2",e.fillRect(0,0,t,t),["#1d2c4d","#1d2c4d","#a5301f"].forEach((r,a)=>{e.fillStyle=r;for(let o=a*14;o<t;o+=64)e.fillRect(o,0,6,t)})},()=>{e.fillStyle="#e8761b",e.fillRect(0,0,t,t);for(let r=0;r<6;r++)for(let a=0;a<6;a++)e.fillStyle=(a+r)%2?"#2a1b4a":"#fbe08a",e.beginPath(),e.moveTo(a*43,r*43+40),e.lineTo(a*43+21,r*43+6),e.lineTo(a*43+40,r*43+40),e.fill()},()=>{e.fillStyle="#d3170f",e.fillRect(0,0,t,t)},()=>{e.fillStyle="#f4c80f",e.fillRect(0,0,t,t)}].forEach((r,a)=>{e.save(),e.translate(a%3*t,Math.floor(a/3)*t),e.beginPath(),e.rect(0,0,t,t),e.clip(),r(),e.restore()});let s=new dn(i);return s.colorSpace=Ut,s.anisotropy=4,s}function ff({leger:i,places:e,vide:t}){let n=new Nt,s=new fn({vertexColors:!0,map:dv()}),r=i?8:11,a=(C,T,P)=>{C.index&&(C=C.toNonIndexed()),P&&C.applyMatrix4(P);let B=typeof T=="number"?T:0,L=new Ve(B?"#ffffff":T),R=C.attributes.uv,N=R.count,G=new Float32Array(N*3),z=B%3,H=Math.floor(B/3);for(let V=0;V<N;V++){G.set([L.r,L.g,L.b],V*3);let K=B?.02+.96*wn.clamp(R.getX(V),0,1):.5,$=B?.02+.96*wn.clamp(R.getY(V),0,1):.5;R.setXY(V,(z+K)/3,1-(H+1-$)/3)}return C.setAttribute("color",new St(G,3)),C},o=(C,T)=>{if(typeof T!="number")return C;let P=C.attributes.position,B=C.attributes.uv,L=R=>.02+.96*wn.clamp(R,0,1);for(let R=0;R<P.count;R++)B.setXY(R,(T%3+L((P.getZ(R)+.3)/.6))/3,1-(Math.floor(T/3)+L((P.getX(R)+.15+.68-P.getY(R))/1.15))/3);return C},l=(C,T,P)=>new Kn(1,...Math.max(C,T,P)<.03?[8,5]:Math.max(C,T,P)<.06?[10,7]:[r+3,r-1]).scale(C,T,P),c=(C,T,P,B,L)=>{let R=C.distanceTo(T),N=[];for(let G=0;G<=4;G++){let z=G/4*Math.PI/2;N.push(new le(Math.max(1e-4,Math.sin(z)*P),-Math.cos(z)*P))}for(let G=0;G<=4;G++){let z=G/4*Math.PI/2;N.push(new le(Math.max(1e-4,Math.cos(z)*B),R+Math.sin(z)*B))}return a(new mi(N,r),L,new at().compose(C,new Jt().setFromUnitVectors(uv,T.clone().sub(C).normalize()),ft(1,1,1)))},h=(C,T)=>a(new mi([[.001,-.07],[.1,-.06],[.158,0],[C?.128:.146,.17],[C?.15:.165,.34],[C?.156:.174,.42],[C?.142:.16,.475],[C?.1:.112,.52],[.066,.548],[.052,.56]].map(P=>new le(...P)),r+6).scale(.68,1,1.08),T);function u({peau:C,poil:T="ras",coiffe:P="#d3170f",f:B=!1,lunettes:L=!1,casque:R=!1,dort:N=!1}){let G=[],z=(V,K,$,se,Se,W,he,ge=0,Ne=0,me=0)=>G.push(a(l(V,K,$),se,je(Se,W,he,ge,Ne,me)));G.push(c(ft(0,-.04,0),ft(.012,.06,0),.052,.047,C)),z(.1,.117,.083,C,.012,.17,0),z(.074,.068,.062,C,.036,.105,0),z(.016,.02,.017,C,.112,.148,0),z(.02,.013,.022,C,.104,.137,0),[1,-1].forEach(V=>{z(.014,.026,.01,C,.008,.158,V*.083),N?z(.006,.003,.015,"#20130d",.1,.17,V*.034,0,-V*.35):(z(.009,.0082,.0145,"#efe8de",.0965,.173,V*.034,0,-V*.35),z(.005,.008,.008,"#1a0f0a",.1035,.173,V*.035,0,-V*.3)),z(.005,.0034,.018,ni,.1,.198,V*.035,0,-V*.35,V*.2)}),z(.01,.006,.021,B?"#8c3a36":"#6b3730",.1,.106,0),[1,-1].forEach(V=>z(.006,.0045,.011,B?"#8c3a36":"#6b3730",.097,.1105,V*.019,0,-V*.4,-V*.5)),N||z(.004,.0026,.015,"#f7f2ea",.1085,.1085,0);let H=(V,K,$=1.52)=>G.push(a(new Kn(1,r+6,r,0,Math.PI*2,0,$).scale(.1*V,.117*V,.083*V),K,je(.011,.172,0,.3)));if(T==="ras"&&H(1.07,ni,1.5),T==="afro"&&z(.128,.125,.125,ni,-.028,.225,0),T==="chignon"&&(H(1.06,ni),z(.05,.05,.05,ni,-.055,.305,0)),T==="tresses"){H(1.07,ni,1.52);for(let V=0;V<9;V++){let K=Math.PI*(.42+V/8*1.16);G.push(c(ft(Math.cos(K)*.09,.2,Math.sin(K)*.08),ft(Math.cos(K)*.115-.01,-.05-V%2*.02,Math.sin(K)*.115),.015,.011,ni))}}return T==="natte"&&(H(1.06,ni),G.push(c(ft(-.085,.2,0),ft(-.125,-.2,0),.03,.016,ni))),T==="foulard"&&(H(1.13,P,1.7),z(.075,.062,.085,P,-.05,.29,0,.5),z(.03,.03,.05,P,.075,.275,0)),T==="gris"&&H(1.07,"#8b8782",1.56),T==="casquette"&&(H(1.04,ni,1.75),H(1.1,P,1.35),G.push(a(new rn(.075,.075,.009,18).scale(1,1,.92),P,je(.105,.222,0,-.12)))),B&&T!=="foulard"&&[1,-1].forEach(V=>z(.007,.012,.007,"#e2b53a",.008,.126,V*.09)),L&&([1,-1].forEach(V=>{G.push(a(new gi(.021,.0032,5,16),"#141416",je(.114,.172,V*.034,0,Math.PI/2-V*.2))),G.push(c(ft(.1,.176,V*.056),ft(.01,.176,V*.088),.003,.003,"#141416"))}),G.push(c(ft(.118,.175,.012),ft(.118,.175,-.012),.003,.003,"#141416"))),R&&(G.push(a(new gi(.1,.009,6,20,Math.PI),"#1c1c20",je(.004,.172,0,0,Math.PI/2,0,1.12))),[1,-1].forEach(V=>z(.032,.04,.02,(V>0,"#e3140c"),.006,.158,V*.1))),ln(G)}let d=[],f=[];function g(C,T,P){let{peau:B,haut:L="#ffffff",bas:R="#25304a",manche:N=L,f:G}=T,z=C.clone().multiply(P.tronc),H=[];H.push(h(G,L).applyMatrix4(P.tronc));let V=(se,Se,W)=>ft(se,Se,W).applyMatrix4(P.tronc);if(T.col&&H.push(a(new gi(.057,.014,6,16),T.col,P.tronc.clone().multiply(je(.004,.545,0,0,0,Math.PI/2)))),T.blason&&H.push(a(l(.008,.026,.026),"#f7d417",P.tronc.clone().multiply(je(.108,.4,.07,.1,-.45)))),[1,-1].forEach((se,Se)=>{let W=V(.004,.455,se*(G?.15:.166)),[he,ge]=P.bras[Se],Ne=W.clone().lerp(he,.72);H.push(c(W,Ne,.061,.054,N)),T.bord&&H.push(c(W.clone().lerp(he,.66),Ne,.056,.0555,T.bord)),H.push(c(W,he,.042,.036,B),c(he,ge,.036,.026,B),a(l(.045,.022,.034),B,je(ge.x,ge.y,ge.z)));let[me,Ie,Qe]=P.jambes[Se];T.jupe?H.push(...[c(me,Ie,.105,.1,R),c(Ie,Qe.clone().lerp(Ie,.22),.1,.095,R)].map(ue=>o(ue,R))):H.push(c(me,Ie,.088,.066,R),c(Ie,Qe,.064,.045,R)),H.push(a(l(.105,.038,.043),T.pied||"#1c1a1b",je(Qe.x+.06,Qe.y-.045,Qe.z))),T.pied&&H.push(a(l(.108,.016,.046),"#f2f2f0",je(Qe.x+.06,Qe.y-.07,Qe.z)))}),T.jupe&&H.push(o(a(l(.31,.122,.212),R,je(P.jambes[0][0].x+.19,P.jambes[0][0].y+.012,0,.03)),R)),T.tel){let se=P.bras[0][1];H.push(a(new bt(.012,.13,.07),"#101014",je(se.x+.02,se.y+.05,se.z-.03,-.5)))}if(T.livre){let se=P.bras[0][1];[1,-1].forEach(Se=>H.push(a(new bt(.13,.012,.1),Se>0?"#f3efe4":"#fbf8ef",je(se.x+.03,se.y+.035,Se*.052,.5,0,Se*-.22)))),H.push(a(new bt(.135,.008,.215),"#17508f",je(se.x+.036,se.y+.018,0,.5)))}d.push(ln(H).applyMatrix4(C));let K=new nt(u(T),s),$=z.clone().multiply(je(.01,.565,0,-(P.redresse||0)+(T.dort?.02:0),T.regard||0,T.dort?.3:0));return K.matrixAutoUpdate=!1,n.add(K),f.push({m:K,h:$,ph:f.length*1.7,a:T.dort?.15:1}),K.matrix.copy($),K}let x=(C={})=>{let T=je(-.03,.565,0,C.penche??.2,0,C.cote||0),P=C.allonge?[.44,.56,.8,.3]:[.4,.575,.45,.13],B=C.bras||"cuisses",L=[1,-1].map(R=>B==="accoudoirs"?[ft(-.03,.72,R*.235),ft(.21,.69,R*.235)]:B==="devant"?[ft(.02,.73,R*.2),ft(.24,.84,R*.05)]:B==="croises"?[ft(-.01,.74,R*.215),ft(.17,.75,-R*.045)]:[ft(-.02,.74,R*.215),ft(.2,.665,R*.1)]);return{tronc:T,redresse:(C.penche??.2)-.04,bras:L,jambes:[1,-1].map(R=>[ft(-.01,.57,R*.085),ft(P[0],P[1],R*.1),ft(P[2],P[3],R*.1)])}},p=(C,T=.9)=>({tronc:je(0,T,0),redresse:0,bras:C,jambes:[1,-1].map(P=>[ft(0,T,P*.085),ft(.015,T/2,P*.09),ft(-.01,.09,P*.095)])});[[8,0,{haut:2,bas:2,jupe:!0,f:!0,poil:"foulard",coiffe:"#17508f",regard:.25},{bras:"croises"}],[8,1,{haut:"#f3f3f0",bas:"#23407a",poil:"ras",col:"#e2e2df",pied:"#c8281f",regard:-.3},{bras:"accoudoirs"}],[8,3,{haut:"#e6b422",bas:"#2a2a30",f:!0,poil:"tresses",regard:.4},{bras:"cuisses"}],[7,0,{haut:"#1f7a55",bas:"#27406f",poil:"gris",lunettes:!0,col:"#17614a"},{bras:"croises"}],[7,1,{haut:4,bas:4,jupe:!0,f:!0,poil:"chignon",regard:.35},{bras:"accoudoirs"}],[7,2,{haut:"#3f6fb5",bas:"#25252b",poil:"casquette",coiffe:"#22242a",casque:!1,tel:!0,regard:0},{bras:"devant"}],[7,3,{haut:5,bas:"#5a4a3b",poil:"ras",dort:!0},{bras:"croises",penche:.24}],[6,0,{haut:"#d9d2c5",bas:"#36332f",poil:"afro",f:!0,casque:!1},{bras:"cuisses"}],[6,1,{haut:6,bas:"#2d2a2a",poil:"ras",regard:-.5},{bras:"cuisses"}],[6,2,{haut:1,bas:1,jupe:!0,f:!0,poil:"foulard",coiffe:"#c8281f",regard:.2},{bras:"accoudoirs"}],[6,3,{haut:"#8c2f3b",bas:"#2c3e63",poil:"ras",casque:!0},{bras:"cuisses"}],[5,0,{haut:3,bas:"#2a2a30",poil:"casquette",coiffe:"#d3170f"},{bras:"accoudoirs"}],[5,2,{haut:"#f0efe9",bas:"#3a4660",f:!0,poil:"chignon",lunettes:!0,livre:!0},{bras:"devant"}],[5,3,{haut:"#4d7f96",bas:"#25252b",poil:"gris"},{bras:"croises"}],[4,1,{haut:2,bas:"#2a2a30",f:!0,poil:"tresses"},{bras:"accoudoirs",cote:-.16,penche:.1}],[4,2,{haut:"#e9e4d8",bas:"#4a3d33",poil:"ras"},{bras:"accoudoirs"}],[3,0,{haut:1,bas:1,jupe:!0,f:!0,poil:"foulard",coiffe:"#f4c80f"},{bras:"croises",penche:.08}],[3,2,{haut:6,bas:"#2a2a30",poil:"casquette",coiffe:"#f4c80f"},{bras:"accoudoirs",cote:.17,penche:.1}],[2,1,{haut:"#3b6fa8",bas:"#25252b",poil:"ras"},{bras:"accoudoirs",cote:-.12,penche:.12}],[2,3,{haut:4,bas:4,jupe:!0,f:!0,poil:"chignon"},{bras:"cuisses",penche:.1}],[1,2,{haut:3,bas:"#2a2a30",f:!0,poil:"tresses"},{bras:"accoudoirs",cote:.1,penche:.1}]].filter((C,T)=>!i||T<18).forEach(([C,T,P,B],L)=>{let[R,N]=e[C*4+T];t(R,N)||g(je(R,ii,N),{peau:wh[(L*3+C)%5],...P},x(B))}),g(je(5.5,ii,-.65),{peau:wh[1],haut:8,manche:8,bas:"#5c1c22",poil:"casquette",coiffe:"#d3170f",col:"#d3170f"},{...x({penche:.1}),bras:[1,-1].map(C=>[ft(.12,.8,C*.26),ft(.36,.9,C*.16)])});let v=new nt(ln(d.splice(0)),s);n.add(v);let E=new Nt,y=f.length;g(new at,{peau:wh[3],haut:7,manche:7,bord:"#f4c80f",col:"#f4c80f",blason:!0,bas:"#17171b",f:!0,poil:"natte",pied:"#1c1a1b"},p([[ft(.02,1.17,.29),ft(.13,1.02,.25)],[ft(.06,1.2,-.3),ft(.2,1.42,-.33)]]));let A=f[y];A.a=.6,E.add(new nt(d[0],s),A.m),n.add(E);let S=new at,_=new Kt,M=(C,T,P)=>{T?(E.position.set(-1.05,ii,.02),E.rotation.y=0):(E.position.set(4.7,ii,.1),E.rotation.y=Math.PI),P||f.forEach(({m:B,h:L,ph:R,a:N})=>{B.matrix.multiplyMatrices(L,S.makeRotationFromEuler(_.set(Math.sin(C*.5+R)*.04*N,Math.sin(C*.37+R*2)*.22*N,Math.sin(C*.6+R)*.035*N))),B.matrixWorldNeedsUpdate=!0})};return M(0,!1,!0),{objet:n,anime:M}}var ii=1.3,Ul="#2b2c31",da="#1b1b1f",pf="#8b8f92",Nl="#a32c26",Dl="#a9aeb2",fv="#989da2",pv="#5d666c",mv="#87919a",gv="#39434a",Ah="#d3cec3",mf="#b8343a",je=(i=0,e=0,t=0,n=0,s=0,r=0,a=1)=>new at().compose(new U(i,e,t),new Jt().setFromEuler(new Kt(r,s,n)),new U(a,a,a)),Fl=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]},Ol=i=>{let e=new dn(i);return e.colorSpace=Ut,e.anisotropy=8,e},mt=(i,e,t)=>{i.index&&(i=i.toNonIndexed()),t&&i.applyMatrix4(t),i.deleteAttribute("uv");let n=i.attributes.position.count,s=new Ve(e),r=new Float32Array(n*3);for(let a=0;a<n;a++)r.set([s.r,s.g,s.b],a*3);return i.setAttribute("color",new St(r,3)),i};function gf({leger:i,mot:e}){let t=new Nt;t.visible=!1;let n=i?1:2,s=(O,Z)=>new le(O,Z),r=(O,Z,Q)=>new U(O,Z,Q),a=(O,Z,Q,xe=.04)=>new Ll(O,Z,Q,xe>.04?n:1,Math.min(xe,O/2.01,Z/2.01,Q/2.01)),o=(O,Z,Q)=>new Kn(1,i?10:14,i?7:9).scale(O,Z,Q),l=(O,Z,Q,xe=20)=>{let De=new Jn(new Zi([...O,O[0]].map(F=>s(...F))).getPoints(i?14:xe));return Rl(new pi(De,{depth:Z,bevelEnabled:!0,bevelThickness:Q,bevelSize:Q,bevelOffset:-Q,bevelSegments:Q>.02?n:1,steps:1}).translate(0,0,-Z/2),.9)},c=(O,Z,Q)=>l(O,Z,Q).rotateY(Math.PI/2),h=O=>new Ki(new Ai(O.map(Z=>r(...Z))),8,.0034,3),u=O=>[...O,...O.slice().reverse().map(([Z,Q])=>[-Z,Q])],d=new an({vertexColors:!0,roughness:.5}),f=new fn({vertexColors:!0,side:$t}),g=je(-.2,.46,0,.2),x=(O,Z,Q,xe,De,F)=>g.clone().multiply(je(O,Z,Q,xe,De,F)),p=[mt(c(u([[.18,0],[.222,.12],[.236,.4],[.232,.62],[.205,.8],[.19,.92],[.12,.965]]),.07,.035),Ul,x(0,0,0)),mt(c(u([[.165,.03],[.178,.3],[.172,.56],[.15,.66]]),.03,.015),pf,x(.075,0,0)),mt(c(u([[.118,.345],[.128,.45],[.126,.585],[.09,.605]]),.03,.022),Nl,x(.1,0,0)),mt(c(u([[.115,.05],[.122,.2],[.124,.31],[.09,.33]]),.03,.022),Nl,x(.1,0,0)),mt(a(.17,.29,.33,.075),pv,x(.045,.81,0)),...[1,-1].map(O=>mt(o(.075,.125,.07),mv,x(.105,.815,O*.165,.1,O*.35,O*.16))),...i?[]:[1,-1].map(O=>mt(h([[.078,.1,O*.2],[.085,.35,O*.213],[.085,.58,O*.205],[.07,.7,O*.185]]),mf,x(0,0,0))),mt(a(.56,.17,.47,.075),Ul,je(.05,.4,0)),mt(a(.5,.07,.41,.034),pf,je(.075,.47,0)),mt(a(.4,.03,.2,.014),Nl,je(.02,.502,0)),mt(a(.36,.3,.3,.05),gv,je(-.02,.19,0)),mt(a(.46,.04,.34,.018),da,je(0,.035,0)),mt(a(.03,.46,.4,.014),"#303238",x(-.045,.24,0)),mt(a(.045,.3,.39,.02),da,x(-.05,.67,0)),mt(a(.03,.245,.335,.012),"#0b0b0d",x(-.07,.665,0)),mt(a(.03,.05,.4,.012),"#77787b",x(-.055,.03,0))],m=[[-.23,.55],[-.02,.6],[.2,.585],[.315,.49],[.325,.3],[.27,.1],[.13,.05],[-.04,.1],[-.19,.3]],v=(O,Z)=>[mt(l(m,.03,.014),Dl,je(0,0,O)),mt(l(m.map(([Q,xe])=>[.05+(Q-.05)*.68,.33+(xe-.33)*.62]),.012,.006),fv,je(0,0,O+Z*.018))],E=(O,Z=.05)=>[mt(l([[-.25,.56],[-.18,.635],[0,.675],[.2,.65],[.315,.565],[.315,.5],[.24,.515],[.08,.575],[-.12,.56]],Z,.02),Ul,je(0,0,O)),mt(a(.07,.012,.034,.005),Dl,je(.235,.622,O,-.6)),...i?[]:[1,-1].map(Q=>mt(h([[-.18,.63,O+Q*Z*.55],[0,.67,O+Q*Z*.55],[.2,.645,O+Q*Z*.55],[.3,.565,O+Q*Z*.55]]),mf))],y=.245,A=ln([...[y,-y].flatMap(O=>p.map(Z=>Z.clone().applyMatrix4(je(0,0,O)))),...[1,-1].flatMap(O=>[...v(O*(2*y+.005),O),...E(O*(2*y-.005))]),...E(0,.055),mt(a(.5,.26,.06,.02),Dl,je(.03,.43,0)),mt(a(.17,.12,.1,.03),Dl,je(.36,.4,0)),...[.325,.395].map(O=>mt(new rn(.03,.03,.006,14),"#4b4f53",je(O,.462,0)))]),S=[0,1,2,3,4,5,6,7,8].map(O=>O-5.1),_=S.flatMap(O=>[[O,-.685],[O,.685]]),M=_.flatMap(([O,Z])=>[[O,Z-y],[O,Z+y]]),C=(O,Z,Q)=>{let xe=new di(O,Z,Q);return xe.frustumCulled=!1,t.add(xe),xe};S.forEach((O,Z)=>{let Q=new di(A,d,2);[0,1].forEach(xe=>Q.setMatrixAt(xe,je(0,0,_[Z*2+xe][1]))),Q.position.set(O,ii,0),Q.computeBoundingSphere(),t.add(Q)});let T=[2.9,.685-y],P=(O,Z)=>Math.abs(O-T[0])<.01&&Math.abs(Z-T[1])<.01,B=C(ln([mt(a(.075,.4,.4,.03),Ul),mt(a(.03,.37,.36,.014),Nl,je(.034,0,0))]),new an({vertexColors:!0,roughness:.28}),M.length);M.forEach(([O,Z],Q)=>B.setMatrixAt(Q,je(O,ii,Z).multiply(P(O,Z)?je(.47,.3,0,1.02):je(.325,.25,0,.1))));let[L,R]=Fl(640,420);R.fillStyle="#08080a",R.fillRect(0,0,640,420),R.save(),R.beginPath(),R.rect(30,20,580,350),R.clip(),R.fillStyle="#f2dc12",R.fillRect(30,20,580,350),R.fillStyle="#b8261b",R.beginPath(),R.moveTo(30,285),R.bezierCurveTo(180,300,260,215,350,225),R.lineTo(385,300),R.lineTo(480,262),R.lineTo(610,240),R.lineTo(610,370),R.lineTo(30,370),R.fill();let N=(O,Z,Q)=>{R.strokeStyle=Z,R.lineWidth=Q,R.lineJoin="round",R.beginPath(),R.moveTo(20,276+O),R.bezierCurveTo(180,290+O,260,208+O,340,216+O),R.lineTo(330,300+O),R.lineTo(440,250+O),R.lineTo(450,290+O),R.lineTo(620,236+O),R.stroke()};N(9,"#2b4a63",20),N(0,"#5fa9d8",17),R.drawImage(e,205,62,230,88),R.fillStyle="#7c1712",R.font="700 14px Archivo, Arial",R.textAlign="center",R.fillText("LE PLAISIR DE PRENDRE LA ROUTE",320,172),R.strokeStyle=R.fillStyle="#fff",["MUSIQUE","FILMS","CARTE","ENQU\xCATE"].forEach((O,Z)=>{let Q=72+Z*134;R.lineWidth=3,R.beginPath(),R.roundRect(Q,198,94,94,9),R.stroke(),R.font="700 13px Archivo, Arial",R.fillText(O,Q+47,280),R.lineWidth=5,R.beginPath(),Z===0&&(R.arc(Q+47,236,19,Math.PI,0),R.stroke(),R.fillRect(Q+24,234,9,20),R.fillRect(Q+61,234,9,20)),Z===1&&(R.strokeRect(Q+27,226,40,28),R.moveTo(Q+27,220),R.lineTo(Q+66,212),R.stroke()),Z===2&&(R.moveTo(Q+27,252),R.lineTo(Q+27,222),R.lineTo(Q+40,216),R.lineTo(Q+54,222),R.lineTo(Q+67,216),R.lineTo(Q+67,246),R.lineTo(Q+54,252),R.lineTo(Q+40,246),R.closePath(),R.stroke()),Z===3&&(R.strokeRect(Q+30,212,32,42),R.moveTo(Q+38,226),R.lineTo(Q+54,226),R.moveTo(Q+38,238),R.lineTo(Q+54,238),R.stroke())}),R.fillStyle="#1b6fc0",R.fillRect(58,34,9,15),R.fillStyle="#fff",R.fillRect(67,34,9,15),R.fillStyle="#d3231a",R.fillRect(76,34,9,15),R.fillStyle="#8fc6ea",[150,232,314,396].forEach(O=>{R.beginPath(),R.arc(O,41,6,0,7),R.fill()}),R.restore(),R.fillStyle="#d8dadd",R.font="800 18px Archivo, Arial",R.fillText("ACTIA",320,401),R.fillStyle="#777",[500,522].forEach(O=>{R.beginPath(),R.arc(O,395,5,0,7),R.fill()});let G=C(new Bt(.315,.207).rotateY(-Math.PI/2),new un({map:Ol(L)}),M.length),[z,H]=Fl(256,128);H.fillStyle="#232428",H.fillRect(0,0,256,128),H.strokeStyle="#0a0a0c",H.lineWidth=5;for(let O=-8;O<20;O++)H.beginPath(),H.moveTo(O*18,0),H.lineTo(O*18+74,128),H.moveTo(O*18+74,0),H.lineTo(O*18,128),H.stroke();H.fillStyle="#4a4b50",H.fillRect(0,0,9,128),H.fillRect(247,0,9,128);let V=C(new Bt(.31,.14).rotateY(-Math.PI/2),new fn({map:Ol(z)}),M.length);M.forEach(([O,Z],Q)=>{let xe=je(O,ii,Z);G.setMatrixAt(Q,xe.clone().multiply(x(-.0865,.665,0))),V.setMatrixAt(Q,xe.clone().multiply(x(-.062,.39,0)))});let K=[],$=(O,Z,Q,xe,De,F,rt,He)=>K.push(mt(He?a(O,Z,Q,He):new bt(O,Z,Q),xe,je(De,F,rt))),se=[5.05,3.25,1.45,-.35,-2.15,-3.95,-5.05],Se=[[1.22,3.27],[1,3.26],[.82,3.31],[.735,3.4],[.74,3.5],[.8,3.62],[.86,3.8]],W=["#a3adb7","#98a2ac","#8a939c","#d9d6cd","#e2ded4","#e6e2d8"];[1,-1].forEach(O=>{$(11.7,.98,.05,Ah,-.55,1.78,O*1.24),$(11.7,.5,.05,"#84868a",-.55,3.55,O*1.24),$(1.35,2.5,.05,Ah,-5.72,2.5,O*1.24),$(11.4,.1,.08,"#7f7f80",-.55,2.25,O*1.2,.03),$(11.4,.1,.06,da,-.55,1.36,O*1.2,.02),se.forEach(Z=>$(.12,1.2,.07,"#85868a",Z,2.82,O*1.23,.02));for(let Z=0;Z<6;Z++){let[Q,xe]=Se[Z],[De,F]=Se[Z+1],rt=Math.hypot(De-Q,F-xe);K.push(mt(new Bt(9.9,rt),W[Z],je(-1.2,(xe+F)/2,O*(Q+De)/2,0,0,Math.atan2(O*(De-Q),F-xe))))}$(9.9,.035,.035,"#f0ede4",-1.2,3.41,O*.73,.015);for(let Z=-5.2;Z<3.8;Z+=1.5)$(.012,.06,.4,"#55585c",Z,3.27,O*1.02);se.slice(1).forEach(Z=>{let Q=new Bt(1,1.06,i?30:60,5),xe=Q.attributes.position;for(let De=0;De<xe.count;De++){let F=xe.getX(De),rt=.5-xe.getY(De)/1.06,He=.36+.16*rt*rt;xe.setXYZ(De,F*He+Math.sin(rt*3)*.02,xe.getY(De)+Math.sin(F*9)*.012*rt,Math.sin(F*52+rt*1.3)*(.02+.014*rt))}Q.computeVertexNormals(),K.push(mt(Q,"#8b949c",je(Z,2.74,O*1.14)))}),$(10.4,.025,.025,"#c9c9c6",-.9,3.26,O*1.15),K.push(mt(new bt(.09,2.3,.09),da,je(6.05,2.75,O*1.16,.42))),$(.06,2.4,.06,da,5.32,2.5,O*.4,.02)}),$(.08,.42,2.4,"#33353a",5.32,3.58,0,.03),$(.06,2.6,2.5,Ah,-6.38,2.55,0),$(.7,.55,2.4,"#2c2d31",6.35,1.62,0,.12),$(.5,.16,.9,"#3a3b40",6.1,1.95,-.65,.06),$(1.7,.06,2.45,"#2a2b2e",5.9,1.27,0),K.push(mt(new gi(.25,.022,8,30),"#101013",je(5.98,2.1,-.65,.5,Math.PI/2))),[-4,-.4,3.2].forEach(O=>$(1.04,.04,.66,"#b9b3a6",O,3.805,0,.02));let he=new nt(ln(K),f);t.add(he);let ge=new nt(ln([...p,...E(y)]),d);ge.position.set(5.5,ii,-.65),ge.scale.setScalar(.96),t.add(ge);let[Ne,me]=Fl(8,256),Ie=me.createLinearGradient(0,0,0,256);[[0,"#fff3d2"],[.09,"#ffefc6"],[.24,"#efe3c9"],[.5,"#d8cfbd"],[.76,"#efe3c9"],[.91,"#ffefc6"],[1,"#fff3d2"]].forEach(O=>Ie.addColorStop(...O)),me.fillStyle=Ie,me.fillRect(0,0,8,256);let Qe=new nt(new Bt(9.9,1.74),new un({map:Ol(Ne)}));Qe.rotation.x=Math.PI/2,Qe.position.set(-1.2,3.82,0),t.add(Qe);let ue=new nt(new Bt(2.5,2.5),new fn({color:"#6d6c6a"}));ue.rotation.x=Math.PI/2,ue.position.set(5,3.82,0),t.add(ue);let[Pe,Ue]=Fl(1024,512),ee=["#75665a","#685a4f","#807166","#6f6156","#5f5349"];for(let O=0;O<14;O++)for(let Z=-1;Z<4;Z++){let Q=Z*341+O*151%341,xe=512/14;Ue.fillStyle=ee[(Z*3+O*7+10)%5],Ue.fillRect(Q,O*xe,340,xe-1);for(let De=0;De<9;De++)Ue.strokeStyle=De%3?"rgba(45,34,26,.16)":"rgba(190,172,152,.13)",Ue.beginPath(),Ue.moveTo(Q,O*xe+2+De*4),Ue.bezierCurveTo(Q+110,O*xe+De*4+Math.sin(De*3+O)*5,Q+220,O*xe+4+De*4,Q+340,O*xe+2+De*4),Ue.stroke()}let ce=Ol(Pe);ce.wrapS=hi,ce.repeat.x=3;let X=new nt(new Bt(11.6,2.46),new fn({map:ce}));X.rotation.x=-Math.PI/2,X.position.set(-.55,ii,0),t.add(X);let re=(O,Z)=>t.add(new nt(ln(Z),new un({color:O})));re("#eef6ff",_.flatMap(([O,Z])=>[-.04,.04].map(Q=>new bt(.055,.012,.04).rotateX(Math.sign(Z)*.8).translate(O+.15+Q,3.352,Math.sign(Z)*.768)))),re("#ff3a26",_.filter((O,Z)=>Z%4<2).map(([O,Z])=>new bt(.018,.035,.17).translate(O+.5,3.24,Math.sign(Z)*.98))),re("#ece4d2",[-4,-.4,3.2].map(O=>new bt(.98,.012,.6).translate(O,3.782,0))),re("#8f897c",[-4,-.4,3.2].flatMap(O=>[0,1,2,3,4,5].map(Z=>new bt(.5,.012,.018).translate(O,3.774,-.125+Z*.05)))),re("#58b4ff",[new bt(.012,.022,.78).translate(5.275,3.42,0)]);let ae=ff({leger:i,places:M,vide:P});return t.add(ae.objet),t.traverse(O=>{O.isMesh&&(O.renderOrder=-1)}),t.children.filter(O=>O.geometry===A).concat(ae.objet).forEach(O=>O.traverse(Z=>{Z.renderOrder=-2})),t.userData.anime=ae.anime,t}var js={aube:{p:[15.4,.95,5.4],c:[5.2,1.5,0],f:30,s:[.21,-.05],z:1.35,m:-.16,a:"nuit",v:0},bord:{a:"bord",v:1,s:[0,0]},accueil:{p:[18.2,1.9,14.6],c:[.4,1.95,0],f:30,s:[.165,-.13],z:1.62,m:-.2,a:"matin",v:1},face:{p:[18.6,1.6,8.2],c:[1.2,1.9,0],f:30,s:[.2,0],z:1.5,m:.2,a:"jour",v:.9},profil:{p:[.5,2.2,24],c:[0,1.95,0],f:36,s:[.18,0],z:1.75,m:.22,a:"jour",v:1},arriere:{p:[-16.8,3.9,-12.4],c:[-.6,1.8,0],f:32,s:[.17,0],z:1.45,m:.2,a:"bobo",v:1},haut:{p:[10,10,12.5],c:[0,1.2,0],f:34,s:[.18,0],z:1.5,m:.2,a:"jour",v:1},voyage:{p:[-16,3.6,13.5],c:[8,3.4,-9],f:42,s:[.14,0],z:1.18,m:.17,a:"matin",v:1.1},nuit:{p:[14.5,1.15,8.5],c:[.9,1.9,0],f:30,s:[.17,-.02],z:1.6,m:.18,a:"nuit",v:1}},Bl=[[.12,[-5.5,2.92,0],[4,2.35,0]],[.5,[.6,2.8,0],[8,2.2,0]],[.57,[2.4,2.8,0],[8,2.3,.4]],[.72,[4.55,2.62,-.3],[1.6,1.95,.35]],[1,[4.9,2.6,-.35],[1.6,1.95,.35]]];async function _f(i,{sobre:e}){let t=matchMedia("(max-width: 820px)").matches||(navigator.hardwareConcurrency||8)<=4,n=new Tl({canvas:i,antialias:!0,powerPreference:"high-performance"});n.toneMapping=Zr,n.toneMappingExposure=1,n.shadowMap.enabled=!0,n.shadowMap.type=$i;let s=Math.min(devicePixelRatio||1,t?1.5:1.75),r=new Is,a=new Zt(30,1,.3,700);{let ue=new Is,Pe=(ee,ce,X,re,ae,O,Z,Q)=>{let xe=new nt(new bt(ee,ce,X),new un({color:new Ve(Z).multiplyScalar(Q),side:$t}));xe.position.set(re,ae,O),ue.add(xe)};ue.background=new Ve("#a9c8dc"),Pe(80,.1,80,0,-3,0,"#8f5538",.7),Pe(80,1.4,.1,0,4,30,"#ffffff",3.5),Pe(80,1.4,.1,0,4,-30,"#ffffff",3),Pe(.1,2,40,30,7,0,"#fff3dc",3),Pe(30,.1,5,0,22,4,"#ffffff",5),Pe(80,3,.1,0,-1,31,"#4d3a30",1),Pe(80,3,.1,0,-1,-31,"#4d3a30",1);let Ue=new qs(n);r.environment=Ue.fromScene(ue,.02).texture,Ue.dispose()}let o=df(r,t),l=await cf({leger:t,aniso:Math.min(8,n.capabilities.getMaxAnisotropy())});r.add(l.objet);let c=gf({leger:t,mot:l.mot});r.add(c),i.addEventListener("webglcontextlost",ue=>{ue.preventDefault(),document.documentElement.classList.add("sans3d")}),i.addEventListener("webglcontextrestored",()=>document.documentElement.classList.remove("sans3d"));let h="accueil",u=0,d=0,f=0,g=0,x=0,p=!1,m=e?0:1,v=1,E=1,y=!0,A=0,S="",_=new U(24,3.2,9),M=new U(0,1.9,0),C=30,T=.1,P=0,B=!0,L=new U,R=new U;function N(){v=i.clientWidth||innerWidth,E=i.clientHeight||innerHeight,n.setPixelRatio(Math.min(s,Math.max(.7,Math.sqrt(32e5/(v*E))))),n.setSize(v,E,!1),a.aspect=v/E}N();let G;addEventListener("resize",()=>{clearTimeout(G),G=setTimeout(()=>{N(),e&&Se(0,!0)},90)});let z=!e,H=0,V=!1,K=new U,$=new U;function se(ue,Pe){let Ue=0;for(;Ue<Bl.length-2&&u>Bl[Ue+1][0];)Ue++;let[ee,ce,X]=Bl[Ue],[re,ae,O]=Bl[Ue+1],Z=wn.smoothstep(u,ee,re);L.set(...ce).lerp(K.set(...ae),Z),$.set(...X).sub(K.set(...ce)).normalize(),R.set(...O).sub(K.set(...ae)).normalize();let Q=Math.atan2($.z,$.x),xe=Math.atan2(R.z,R.x);xe-Q>Math.PI&&(xe-=2*Math.PI),Q-xe>Math.PI&&(xe+=2*Math.PI),g+=(x-g)*(Pe?1:1-Math.exp(-ue*6));let De=Q+(xe-Q)*Z-g,F=Math.asin($.y)+(Math.asin(R.y)-Math.asin($.y))*Z,rt=Pe?1:1-Math.exp(-ue*5);_.lerp(L,rt),M.lerp($.set(Math.cos(De)*Math.cos(F),Math.sin(F),Math.sin(De)*Math.cos(F)),rt).normalize(),C=v/E<1.05?80:v/E>2?50:60;let He=v/E<1.05;T=He?0:.08,P=He?.17:0,a.near=.06,a.position.copy(_),e||(a.position.y+=Math.sin(f*5.1)*.004+Math.sin(f*1.9)*.008,a.position.z+=Math.sin(f*1.3)*.006),a.fov=C,a.lookAt(K.copy(a.position).add(M)),a.setViewOffset(v,E,-T*v,P*E,v,E),a.updateProjectionMatrix(),c.userData.anime(f,M.x<0,e),m+=((e?0:1)-m)*rt,d+=m*ue*15,o.maj(d,Pe?10:ue,m),n.render(r,a)}function Se(ue,Pe){let Ue=h==="bord";if(Ue!==V&&(V=Ue,c.visible=Ue,l.objet.visible=!Ue,Pe=!0,a.near=.3,n.shadowMap.autoUpdate=!Ue,n.shadowMap.needsUpdate=!0),Ue)return se(ue,Pe);z&&f>1.9&&(z=!1,o.ambiance(js[h].a),document.documentElement.classList.remove("avant-jour"));let ee=js[z?"aube":h],ce=v/E<1.05,X=Pe?1:1-Math.exp(-ue*(B?1.25:2.5));L.set(...ee.p),R.set(...ee.c);let re=ce?ee.z*Math.max(1,.62/(v/E))**.55:Math.max(1,(1.62/(v/E))**.8);L.sub(R).multiplyScalar(re).add(R),!e&&h!=="voyage"&&L.applyAxisAngle(It.DEFAULT_UP,(u-.5)*.34),g+=(x-g)*(Pe?1:1-Math.exp(-ue*6)),L.applyAxisAngle(It.DEFAULT_UP,g),L.y=Math.max(L.y,.7),_.lerp(L,X),M.lerp(R,X),C+=(ee.f-C)*X,T+=((ce?0:ee.s[0])-T)*X,P+=((ce?ee.m:ee.s[1])-P)*X,a.position.copy(_);let ae=Math.hypot(a.position.x*.72,a.position.z);if(ae<9){let Q=9/Math.max(ae,.01);a.position.x*=Q,a.position.z*=Q}e||(a.position.y+=Math.sin(f*.7)*.04),a.fov=C,a.lookAt(M),a.setViewOffset(v,E,-T*v,P*E,v,E),a.updateProjectionMatrix(),m+=((e?0:ee.v)-m)*X,d+=m*ue*15,o.maj(d,Pe?10:ue,m),l.rouler(e?0:f,d);let O=Math.max(o.etat.nuit,p?1:0);H=Math.max(0,H-ue);let Z=H>.7||H>0&&H<.45?1:0;l.nuit(O,z?f>.55&&f<.68||f>.85?1:0:Math.max(O,Z)),n.render(r,a)}let W=0,he=0,ge=0,Ne=2;function me(ue){if(requestAnimationFrame(me),!y||document.hidden){A=0;return}let Pe=A?(ue-A)/1e3:.016;A=ue;let Ue=Math.min(Pe,.05);f+=Ue,f>6&&(B=!1),Se(Ue),++he>150&&Pe<.5&&(ge=Pe<.019?ge+1:0,ge>240&&s<1.25&&Ne>0&&(Ne--,ge=W=0,s=Math.min(devicePixelRatio||1,s<1?1:1.25),N()),W=Pe>(s>1?.022:.03)?W+1:Math.max(0,W-1),W>40&&s>.8?(s=s>1?Math.max(1,s*.8):.8,W=0,N()):W>90&&!t&&(o.sansOmbre(),W=-1e9))}z&&(o.ambiance("nuit"),_.set(...js.aube.p).multiplyScalar(1.04),M.set(...js.aube.c),m=0,o.maj(0,10,0)),Se(0,e),n.compile(c,a,r),e||requestAnimationFrame(me);let Ie=()=>{e&&Se(1e-4,!0)};return{plan(ue,Pe,Ue,ee){let ce=js[ue];ce&&(u=Pe,h!==ue?(z&&(z=!1,document.documentElement.classList.remove("avant-jour")),h=ue,x=0,o.ambiance(Ue||ce.a,ee),Ie()):Ue&&o.ambiance(Ue,ee),ue==="bord"&&Ie())},ville(ue,Pe){o.ambiance(ue,Pe),Ie()},tourner(ue){x+=ue,Ie()},orienter(ue){x=ue,Ie()},phares(ue){p=ue,o.ambiance(ue?"nuit":js[h].a),Ie()},girouette(ue){ue!==S&&(S=ue,l.ligne(ue),Ie())},clin(){H=1.15,Ie()},actif(ue){y=ue},infos:()=>({dpr:s,appels:n.info.render.calls,tri:n.info.render.triangles,plan:h})}}var _t=i=>document.querySelector(i),ma=i=>[...document.querySelectorAll(i)],kl=document.documentElement;kl.classList.add("js");var Xl=matchMedia("(prefers-reduced-motion: reduce)").matches,Vt=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!=null&&(n.textContent=t),n},_v="22677052088",yf=i=>`https://wa.me/${_v}?text=${encodeURIComponent(i)}`,Lh=i=>String(i).replace(/\B(?=(\d{3})+$)/g,"\u202F"),Cn=[0,1,2,3,4,5,6],Yl=[{de:"Ouagadougou",vers:"Bobo-Dioulasso",h:["07h30","10h00","10h30","14h00","14h30","18h30","23h30"],j:Cn,p:[7500,9e3]},{de:"Ouagadougou",vers:"Bobo-Dioulasso",h:["12h30"],j:Cn,p:[7500],n:"Convoi Classic, gare de Tanghin ou escale de Pissy"},{de:"Ouagadougou",vers:"Bobo-Dioulasso",h:["10h00"],j:[5,0],p:[15e3],g8:1},{de:"Bobo-Dioulasso",vers:"Ouagadougou",h:["07h30","10h00","10h30","14h00","14h30","18h30","23h55"],j:Cn,p:[7500,9e3]},{de:"Bobo-Dioulasso",vers:"Ouagadougou",h:["12h30"],j:Cn,p:[7500],n:"Convoi Classic, gare du Boulevard"},{de:"Bobo-Dioulasso",vers:"Ouagadougou",h:["23h00"],j:[5,0],p:[15e3],g8:1},{de:"Ouagadougou",vers:"Banfora",h:["07h30","10h00","10h30","14h00","14h30","23h30"],j:Cn,p:[9500,11e3]},{de:"Bobo-Dioulasso",vers:"Banfora",h:["06h00","08h30","12h30","15h30","18h00","20h30"],j:Cn,p:[2e3]},{de:"Ouagadougou",vers:"Abidjan",h:["09h00"],j:Cn,p:[29500,32500,37500],n:"Via Bouak\xE9 et Yamoussoukro"},{de:"Ouagadougou",vers:"Abidjan",h:["07h00"],j:[2,4,0],p:[8e4],g8:1},{de:"Abidjan",vers:"Ouagadougou",h:["08h00"],j:[2,4,6],p:[],g8:1},{de:"Bobo-Dioulasso",vers:"Abidjan",h:["15h00"],j:Cn,p:[22e3,25e3,3e4],n:"Via Bouak\xE9 et Yamoussoukro"},{de:"Ouagadougou",vers:"Bouak\xE9",h:["09h00"],j:Cn,p:[]},{de:"Ouagadougou",vers:"Yamoussoukro",h:["09h00"],j:Cn,p:[]},{de:"Bobo-Dioulasso",vers:"Bouak\xE9",h:["15h00"],j:Cn,p:[]},{de:"Bobo-Dioulasso",vers:"Yamoussoukro",h:["15h00"],j:Cn,p:[]},{de:"Ouagadougou",vers:"Lom\xE9",h:["04h00"],j:[1,2,3,4,5,0],p:[2e4]},{de:"Bobo-Dioulasso",vers:"Lom\xE9",h:["18h30"],j:[1,3,6,0],p:[27500]}],xv=["Ouagadougou","Bobo-Dioulasso","Banfora","Bouak\xE9","Yamoussoukro","Abidjan","Lom\xE9"],Nh=[{v:"Ouagadougou",a:"matin",r:"ouaga",t:"Le si\xE8ge, avenue des Arts, \xE0 Kalgondin. D\xE9parts aussi des gares de Tanghin et Wayalgin, et de l'escale de Pissy.",s:"OUAGADOUGOU",vers:"Bobo-Dioulasso",b:"Voir les d\xE9parts de Ouagadougou",depuis:1},{v:"Bobo-Dioulasso",a:"bobo",r:"bobo",t:"La ville de la grande mosqu\xE9e en banco. Huit d\xE9parts classiques par jour depuis Ouagadougou, et le G8 VVIP le vendredi et le dimanche.",s:"OUAGA - BOBO",arr:["Ouagadougou","Boromo","Bobo"]},{v:"Banfora",a:"banfora",r:"banfora",t:"Les cascades de Karfigu\xE9la et les d\xF4mes de Fab\xE9dougou. Six d\xE9parts par jour depuis Ouagadougou, six depuis Bobo.",s:"OUAGA - BANFORA",arr:["Ouagadougou","Bobo","Banfora"]},{v:"Abidjan",a:"abidjan",r:"abidjan",t:"Le Plateau et la lagune \xC9bri\xE9 au bout de la route. Un d\xE9part chaque jour, et le G8 VVIP le mardi, le jeudi et le dimanche.",s:"OUAGA - ABIDJAN",arr:["Ouagadougou","Bouak\xE9","Yamoussoukro","Abidjan"]},{v:"Lom\xE9",a:"lome",r:"lome",t:"L'oc\xE9an, sans prendre l'avion. Rahimo propose aussi des chambres climatis\xE9es ou ventil\xE9es sur place.",s:"OUAGA - LOM\xC9",arr:["Ouagadougou","Lom\xE9"]}],Qt=null,Mf=0,ql=()=>{let i=new Date;return{iso:i.toISOString().slice(0,10),j:i.getUTCDay(),m:i.getUTCHours()*60+i.getUTCMinutes()}},Vl=i=>+i.slice(0,2)*60+ +i.slice(3);function Sf(){let i=ql(),e=Yl.filter(s=>s.de==="Ouagadougou"&&s.vers==="Bobo-Dioulasso"&&!s.g8).flatMap(s=>s.h).sort(),t=e.find(s=>Vl(s)>i.m)||e[0],n=Vl(t)-i.m;n<=0&&(n+=1440),_t("#p-heure").textContent=t,_t("#p-attente").textContent=n<60?`Dans ${n} min`:`Dans ${Math.floor(n/60)} h ${String(n%60).padStart(2,"0")}`}Sf();setInterval(Sf,3e4);var yn=_t("#de"),Mn=_t("#vers"),er=_t("#jour"),Uh=_t("#places"),zl=_t("#tableau");xv.forEach(i=>{yn.add(new Option(i)),Mn.add(new Option(i))});yn.value="Ouagadougou";Mn.value="Bobo-Dioulasso";er.value=er.min=ql().iso;var xf=i=>new Date(i+"T12:00:00Z").toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"});function ga(){zl.replaceChildren();let i=ql(),e=/^\d{4}-\d\d-\d\d$/.test(er.value)?er.value:i.iso,t=new Date(e+"T12:00:00Z").getUTCDay(),n=yn.value===Mn.value,s=Yl.filter(l=>l.de===yn.value&&l.vers===Mn.value),r=s.filter(l=>l.j.includes(t)).flatMap(l=>l.h.map(c=>({...l,h:c}))).sort((l,c)=>l.h.localeCompare(c.h)||(c.g8||0)-(l.g8||0)),a=l=>`Bonjour Rahimo, je souhaite r\xE9server un voyage ${yn.value} \u2013 ${Mn.value}, le ${xf(e)}${l||""}, pour ${Uh.value} voyageur${Uh.value==="1"?"":"s"}. Merci de me confirmer la place et le tarif.`,o=(l,c,h)=>{let u=Vt("a","btn",l);return u.href=yf(c),u.target="_blank",u.rel="noopener noreferrer",h&&u.setAttribute("aria-label",h),u};if(n){zl.append(Vt("p","vide","Choisissez une ville d'arriv\xE9e diff\xE9rente du d\xE9part."));return}if(!r.length){let l=Vt("p","vide",s.length?`Pas de d\xE9part ${yn.value} \u2013 ${Mn.value} le ${xf(e)}. Essayez un autre jour, ou demandez \xE0 l'agence.`:`L'horaire ${yn.value} \u2013 ${Mn.value} n'est pas publi\xE9. L'agence vous r\xE9pond sur WhatsApp.`),c=Vt("p","vide");c.append(o("Demander l'horaire",a())),zl.append(l,c);return}r.forEach((l,c)=>{let h=Vt("div","dep"+(l.g8?" vvip":"")),u=e===i.iso&&Vl(l.h)<=i.m;h.style.animationDelay=Math.min(c*45,400)+"ms",u&&h.classList.add("passe");let d=Vt("div","quoi");d.append(Vt("b","",l.g8?"G8 VVIP":"Autocar climatis\xE9"),Vt("span","",u?"Parti aujourd'hui":l.n||(l.g8?"Fauteuil allongeable, \xE9cran individuel":`${yn.value} \u2013 ${Mn.value}`)));let f=l.p.length>1?`d\xE8s ${Lh(l.p[0])} F`:l.p.length?`${Lh(l.p[0])} F`:"Tarif en agence";h.append(Vt("time","",l.h),d,Vt("div","cout",f)),u||h.append(o("R\xE9server",a(` \xE0 ${l.h}${l.g8?" en G8 VVIP":""}`),`R\xE9server le d\xE9part de ${l.h}`)),zl.append(h)})}[yn,Mn,er,Uh].forEach(i=>i.addEventListener("change",ga));_t("#trajet").addEventListener("submit",i=>i.preventDefault());_t("#inverse").addEventListener("click",i=>{[yn.value,Mn.value]=[Mn.value,yn.value],i.currentTarget.classList.toggle("tourne"),ga()});ga();var bf=_t("#villes"),vv=_t("#ville");function Ef(i){Mf=i;let e=Nh[i];[...bf.children].forEach((a,o)=>a.setAttribute("aria-pressed",o===i));let t=Vt("h3","",e.v),n=Vt("p","",e.t),s=[t,n];if(e.arr){let a=Vt("ul","arrets");e.arr.forEach(l=>a.append(Vt("li","",l))),s.push(a);let o=Math.min(...Yl.filter(l=>l.de==="Ouagadougou"&&l.vers===e.v).flatMap(l=>l.p));s.push(Vt("p","prix",`Depuis Ouagadougou, d\xE8s ${Lh(o)} F`))}else s.push(Vt("p","prix"));let r=Vt("a","btn plein",e.b||`Voir les d\xE9parts pour ${e.v}`);r.href="#horaires",r.addEventListener("click",()=>{yn.value="Ouagadougou",Mn.value=e.depuis?e.vers:e.v,ga()}),s.push(r),vv.replaceChildren(...s),Qt&&Gl==="voyage"&&(Qt.ville(e.a,e.r),Qt.girouette(e.s))}Nh.forEach((i,e)=>{let t=Vt("button","",i.v);t.type="button",t.addEventListener("click",()=>Ef(e)),bf.append(t)});var Tf=ma("[data-plan]"),vf=_t("#bande"),yv=_t("#tete"),Gl="accueil",Rh=scrollY;function Hl(){let i=innerHeight,e=scrollY,t=null,n=0,s=.5;for(let r of Tf){let a=r.getBoundingClientRect(),o=Math.min(a.bottom,i)-Math.max(a.top,0);o>n&&(n=o,t=r,s=Math.min(1,Math.max(0,(i-a.top)/(i+a.height))))}if(Qt&&(Qt.actif(!!t),t)){let r=t.dataset.plan;if(Sv(r))return;if(r!==Gl&&(Gl=r,Rf(0,!0)),r==="voyage"){let a=Nh[Mf];Qt.plan(r,s,a.a,a.r),Qt.girouette(a.s)}else Qt.plan(r,s),Qt.girouette("RAHIMO PRESTIGE")}if(!Xl){let r=vf.getBoundingClientRect();r.top<i&&r.bottom>0&&(vf.style.transform=`translateX(${-(i-r.top)*.75}px)`)}Math.abs(e-Rh)>6&&(yv.classList.toggle("cache",e>Rh&&e>240&&!_t("#menu").classList.contains("ouvert")),Rh=e)}var Ch=!1,Ih=!1,Mv=[..._t("#volet").children];function Sv(i){return Xl||Ih||i==="bord"==(Gl==="bord")?!1:(Ch||(Ch=!0,Mv.forEach((e,t)=>e.animate([{transform:"translateX(-130%) skewX(-18deg)"},{transform:"translateX(0) skewX(-18deg)",offset:.42},{transform:"translateX(0) skewX(-18deg)",offset:.58},{transform:"translateX(130%) skewX(-18deg)"}],{duration:900,delay:t*70,easing:"cubic-bezier(.6,0,.3,1)",fill:"backwards"})),setTimeout(()=>{Ih=!0,Hl(),Ih=!1},500),setTimeout(()=>{Ch=!1,Hl()},1150)),!0)}var Ph=!1,wf=()=>{Ph||(Ph=!0,requestAnimationFrame(()=>{Ph=!1,Hl()}))};addEventListener("scroll",wf,{passive:!0});addEventListener("resize",wf);var Af=ma("[data-angle]"),fa=_t("#phares");function Rf(i,e){Af.forEach(t=>t.setAttribute("aria-pressed",+t.dataset.angle===i)),fa.getAttribute("aria-pressed")==="true"&&e&&(fa.setAttribute("aria-pressed","false"),Qt?.phares(!1)),e||Qt?.orienter(i)}Af.forEach(i=>i.addEventListener("click",()=>Rf(+i.dataset.angle)));fa.addEventListener("click",()=>{let i=fa.getAttribute("aria-pressed")!=="true";fa.setAttribute("aria-pressed",i),Qt?.phares(i)});var rs=null;_t("#klaxon").addEventListener("click",()=>{Qt?.clin();try{rs??=new AudioContext,rs.resume();let i=rs.createBiquadFilter(),e=rs.createGain(),t=rs.currentTime+.02;i.type="lowpass",i.frequency.value=1900,e.gain.value=0,i.connect(e).connect(rs.destination),[[0,.28],[.42,.62]].forEach(([n,s])=>{e.gain.setValueAtTime(0,t+n),e.gain.linearRampToValueAtTime(.13,t+n+.035),e.gain.setValueAtTime(.13,t+n+s-.08),e.gain.linearRampToValueAtTime(0,t+n+s)}),[233,294,349].forEach((n,s)=>{let r=rs.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(n*.97,t),r.frequency.linearRampToValueAtTime(n,t+.07),r.detune.value=s*5-5,r.connect(i),r.start(t),r.stop(t+1.1)})}catch{}});_t("#g8-date").addEventListener("click",()=>{let i=Yl.find(n=>n.g8),e=ql(),t=new Date(e.iso+"T12:00:00Z");for(Vl(i.h[0])<=e.m&&t.setUTCDate(t.getUTCDate()+1);!i.j.includes(t.getUTCDay());)t.setUTCDate(t.getUTCDate()+1);yn.value=i.de,Mn.value=i.vers,er.value=t.toISOString().slice(0,10),ga()});var pa=null;Tf.forEach(i=>{i.addEventListener("pointerdown",e=>{e.button||e.target.closest("a,button,.carte,.accueil-texte")||(pa=e.clientX)})});addEventListener("pointermove",i=>{pa!=null&&(Qt?.tourner((pa-i.clientX)*.0055),pa=i.clientX)});["pointerup","pointercancel","blur"].forEach(i=>addEventListener(i,()=>pa=null));var Fi=_t("#menu"),Wl=_t("#ouvrir"),_a=i=>{Fi.classList.toggle("ouvert",i),Wl.setAttribute("aria-expanded",i),document.body.style.overflow=i?"hidden":"",i?setTimeout(()=>_t("#fermer").focus(),60):Fi.contains(document.activeElement)&&Wl.focus()};Wl.addEventListener("click",()=>_a(!0));_t("#fermer").addEventListener("click",()=>_a(!1));Fi.addEventListener("click",i=>{i.target.closest("a")&&_a(!1)});addEventListener("keydown",i=>{if(Fi.classList.contains("ouvert")&&(i.key==="Escape"&&(_a(!1),Wl.focus()),i.key==="Tab")){let e=[...Fi.querySelectorAll("a,button")],t=e[0],n=e.at(-1);i.shiftKey&&document.activeElement===t?(i.preventDefault(),n.focus()):!i.shiftKey&&document.activeElement===n&&(i.preventDefault(),t.focus())}});document.addEventListener("pointerdown",i=>{Fi.classList.contains("ouvert")&&!Fi.contains(i.target)&&_a(!1)});var bv=i=>{for(;i&&!i.id;)i=i.previousElementSibling;return i?.id},Ev=[...Fi.querySelectorAll("a")],Tv=new IntersectionObserver(i=>i.forEach(e=>{e.isIntersecting&&Ev.forEach(t=>t.hash==="#"+bv(e.target)?t.setAttribute("aria-current","location"):t.removeAttribute("aria-current"))}),{rootMargin:"-45% 0px -50%"});ma("main > *").forEach(i=>Tv.observe(i));if(!Xl){let i=new IntersectionObserver(e=>e.forEach(t=>{t.isIntersecting&&(t.target.firstElementChild.classList.add("vu"),i.unobserve(t.target))}),{rootMargin:"0px 0px -8%"});ma(".cabine figure, .equipe figure, .palmares figure").forEach(e=>{let t=Vt("div","devoile"),n=e.querySelector("img");n.before(t),t.append(n),i.observe(e)})}var Qs=_t("#texte"),Cf=_t("#err-texte");ma("[data-sujet]").forEach(i=>i.addEventListener("click",()=>{_t("#sujet").value=i.dataset.sujet}));Qs.addEventListener("input",()=>{Qs.value.trim()&&(Qs.removeAttribute("aria-invalid"),Cf.textContent="")});_t("#message").addEventListener("submit",i=>{i.preventDefault();let e=Qs.value.trim();if(!e){Qs.setAttribute("aria-invalid","true"),Cf.textContent="\xC9crivez votre message avant de continuer.",Qs.focus();return}let t=_t("#nom").value.trim();window.open(yf(`Bonjour Rahimo,
Sujet : ${_t("#sujet").value}
${t?"Nom : "+t+`
`:""}
${e}`),"_blank","noopener")});Ef(0);(async()=>{try{await Promise.all(["800 20px Archivo","italic 900 20px Archivo"].map(i=>document.fonts.load(i))),Qt=await _f(_t("#monde"),{sobre:Xl}),kl.classList.add("pret"),Hl(),location.hostname==="localhost"&&(window.__monde=Qt)}catch(i){kl.classList.remove("avant-jour"),kl.classList.add("sans3d"),console.warn("3D indisponible",i)}})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
