(()=>{var cu=0,oc=1,hu=2;var Fi=1,uu=2,Is=3,pi=0,Bt=1,Qt=2,Oi=0,Ps=1,Bi=2,lc=3,cc=4,du=5;var zi=100,fu=101,pu=102,mu=103,gu=104,_u=200,xu=201,vu=202,yu=203,hc=204,uc=205,Mu=206,Su=207,bu=208,Eu=209,Tu=210,Au=211,wu=212,Ru=213,Cu=214,Ga=0,Ha=1,Wa=2,cs=3,Xa=4,Ya=5,qa=6,Za=7,So=0,Iu=1,Pu=2,Gn=0,dc=1,fc=2,pc=3,mc=4,gc=5,_c=6,Or=7;var xc=300,ti=301,mi=302,Br=303,zr=304,Ii=1e3,Un=1001,Ja=1002,bt=1003,bo=1004;var vc=1005;var qt=1006,Lu=1007;var ki=1008;var en=1009,yc=1010,Mc=1011,Ls=1012,Eo=1013,Cn=1014,Jt=1015,In=1016,To=1017,Ao=1018,Vi=1020,Sc=35902,bc=35899,Ec=1021,Tc=1022,Pn=1023,Fn=1026,Hn=1027,wo=1028,Ro=1029,gi=1030,Co=1031;var Io=1033,kr=33776,Vr=33777,Gr=33778,Hr=33779,Po=35840,Lo=35841,No=35842,Do=35843,Uo=36196,Fo=37492,Oo=37496,Bo=37488,zo=37489,Wr=37490,ko=37491,Vo=37808,Go=37809,Ho=37810,Wo=37811,Xo=37812,Yo=37813,qo=37814,Zo=37815,Jo=37816,Ko=37817,$o=37818,jo=37819,Qo=37820,el=37821,tl=36492,nl=36494,il=36495,sl=36283,rl=36284,Xr=36285,al=36286;var nr=2300,Ka=2301,ka=2302,Jl=2303,Kl=2400,$l=2401,jl=2402;var Nu=3200;var Yr=0,Du=1,ni="",Ft="srgb",ir="srgb-linear",sr="linear",ut="srgb";var Va=7680;var Uu=519,Fu=512,Ou=513,Bu=514,Ac=515,zu=516,ku=517,wc=518,Rc=519,Cc=35044;var Ic="300 es",ln=2e3,hs=2001;function hf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var uf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(uf.Float16Array=Float16Array);function df(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vu(){let i=rr("canvas");return i.style.display="block",i}var bh={},us=null;function ar(...i){let e="THREE."+i.shift();us?us("log",e,...i):console.log(e,...i)}function Gu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ve(...i){i=Gu(i);let e="THREE."+i.shift();if(us)us("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=Gu(i);let e="THREE."+i.shift();if(us)us("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function cn(...i){let e=i.join(" ");e in bh||(bh[e]=!0,Ve(...i))}function Hu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Wu={[Ga]:Ga,[Wa]:qa,[Xa]:Xa,[cs]:Ya,[Ha]:Ha,[qa]:Wa,[Za]:Za,[Ya]:cs},On=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eh=1234567,js=Math.PI/180,Pi=180/Math.PI;function ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Pc(i,e){return(i%e+e)%e}function ff(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pf(i,e,t){return i!==e?(t-i)/(e-i):0}function Qs(i,e,t){return(1-t)*i+t*e}function mf(i,e,t,n){return Qs(i,e,1-Math.exp(-t*n))}function gf(i,e=1){return e-Math.abs(Pc(i,e*2)-e)}function _f(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function vf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yf(i,e){return i+Math.random()*(e-i)}function Mf(i){return i*(.5-Math.random())}function Sf(i){i!==void 0&&(Eh=i);let e=Eh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bf(i){return i*js}function Ef(i){return i*Pi}function Tf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Af(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function qr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wf(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*f,o*h,o*c);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ol(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lc(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ol(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Nc(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ol(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ns={DEG2RAD:js,RAD2DEG:Pi,generateUUID:ii,clamp:$e,euclideanModulo:Pc,mapLinear:ff,inverseLerp:pf,lerp:Qs,damp:mf,pingpong:gf,smoothstep:_f,smootherstep:xf,randInt:vf,randFloat:yf,randFloatSpread:Mf,seededRandom:Sf,degToRad:bf,radToDeg:Ef,isPowerOfTwo:Tf,ceilPowerOfTwo:Af,floorPowerOfTwo:qr,setQuaternionFromProperEuler:wf,normalize:Nc,denormalize:Lc},ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],_=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==_){let p=l*d+c*f+h*_+u*x;p<0&&(d=-d,f=-f,_=-_,x=-x,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),T=Math.sin(v);m=Math.sin(m*v)/T,o=Math.sin(o*v)/T,l=l*m+d*o,c=c*m+f*o,h=h*m+_*o,u=u*m+x*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+_*o,u=u*m+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+h*u+l*f-c*d,e[t+1]=l*_+h*d+c*u-o*f,e[t+2]=c*_+h*f+o*d-l*u,e[t+3]=h*_-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"YZX":this._x=d*h*u+c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u-d*f*_;break;case"XZY":this._x=d*h*u-c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u+d*f*_;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Th.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bl.copy(this).projectOnVector(e),this.sub(bl)}reflect(e){return this.sub(bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bl=new N,Th=new hn,Ye=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],_=n[8],x=s[0],p=s[3],m=s[6],v=s[1],T=s[4],M=s[7],A=s[2],S=s[5],g=s[8];return r[0]=a*x+o*v+l*A,r[3]=a*p+o*T+l*S,r[6]=a*m+o*M+l*g,r[1]=c*x+h*v+u*A,r[4]=c*p+h*T+u*S,r[7]=c*m+h*M+u*g,r[2]=d*x+f*v+_*A,r[5]=d*p+f*T+_*S,r[8]=d*m+f*M+_*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,_=t*u+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return cn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(El.makeScale(e,t)),this}rotate(e){return cn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(El.makeRotation(-e)),this}translate(e,t){return cn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(El.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},El=new Ye,Ah=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wh=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rf(){let i={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ir]:{primaries:e,whitePoint:n,transfer:sr,toXYZ:Ah,fromXYZ:wh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:Ah,fromXYZ:wh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var it=Rf();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wi,$a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wi===void 0&&(Wi=rr("canvas")),Wi.width=e.width,Wi.height=e.height;let s=Wi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Wi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(jn(t[n]/255)*255):t[n]=jn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cf=0,ds=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tl(s[a].image)):r.push(Tl(s[a]))}else r=Tl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var If=0,Al=new N,Zt=class i extends On{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Un,s=Un,r=qt,a=ki,o=Pn,l=en,c=i.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=ii(),this.name="",this.source=new ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Al).x}get height(){return this.source.getSize(Al).y}get depth(){return this.source.getSize(Al).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ii:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case Ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ii:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case Ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=xc;Zt.DEFAULT_ANISOTROPY=1;var mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=$e(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],_=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(_+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(f+1)/2,A=(m+1)/2,S=(h+d)/4,g=(u+x)/4,E=(_+p)/4;return T>M&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=S/n,r=g/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=E/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=g/r,s=E/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-_)*(p-_)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-_)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ja=class extends On{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ds(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},or=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,_,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,_,x,p)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,_,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=_,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Xi.setFromMatrixColumn(e,0).length(),r=1/Xi.setFromMatrixColumn(e,1).length(),a=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,_=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+_*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=_+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,_=c*h,x=c*u;t[0]=d+x*o,t[4]=_*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-_,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,_=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,_=o*h,x=o*u;t[0]=l*h,t[4]=_*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,_=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=_*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+_,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,_=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-_,t[2]=_*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pf,e,Lf)}lookAt(e,t,n){let s=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ri.crossVectors(n,tn),ri.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ri.crossVectors(n,tn)),ri.normalize(),oa.crossVectors(tn,ri),s[0]=ri.x,s[4]=oa.x,s[8]=tn.x,s[1]=ri.y,s[5]=oa.y,s[9]=tn.y,s[2]=ri.z,s[6]=oa.z,s[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],_=n[2],x=n[6],p=n[10],m=n[14],v=n[3],T=n[7],M=n[11],A=n[15],S=s[0],g=s[4],E=s[8],C=s[12],w=s[1],L=s[5],O=s[9],P=s[13],B=s[2],D=s[6],k=s[10],z=s[14],J=s[3],X=s[7],Z=s[11],ee=s[15];return r[0]=a*S+o*w+l*B+c*J,r[4]=a*g+o*L+l*D+c*X,r[8]=a*E+o*O+l*k+c*Z,r[12]=a*C+o*P+l*z+c*ee,r[1]=h*S+u*w+d*B+f*J,r[5]=h*g+u*L+d*D+f*X,r[9]=h*E+u*O+d*k+f*Z,r[13]=h*C+u*P+d*z+f*ee,r[2]=_*S+x*w+p*B+m*J,r[6]=_*g+x*L+p*D+m*X,r[10]=_*E+x*O+p*k+m*Z,r[14]=_*C+x*P+p*z+m*ee,r[3]=v*S+T*w+M*B+A*J,r[7]=v*g+T*L+M*D+A*X,r[11]=v*E+T*O+M*k+A*Z,r[15]=v*C+T*P+M*z+A*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],_=e[3],x=e[7],p=e[11],m=e[15],v=l*f-c*d,T=o*f-c*u,M=o*d-l*u,A=a*f-c*h,S=a*d-l*h,g=a*u-o*h;return t*(x*v-p*T+m*M)-n*(_*v-p*A+m*S)+s*(_*T-x*A+m*g)-r*(_*M-x*S+p*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],_=e[12],x=e[13],p=e[14],m=e[15],v=t*o-n*a,T=t*l-s*a,M=t*c-r*a,A=n*l-s*o,S=n*c-r*o,g=s*c-r*l,E=h*x-u*_,C=h*p-d*_,w=h*m-f*_,L=u*p-d*x,O=u*m-f*x,P=d*m-f*p,B=v*P-T*O+M*L+A*w-S*C+g*E;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/B;return e[0]=(o*P-l*O+c*L)*D,e[1]=(s*O-n*P-r*L)*D,e[2]=(x*g-p*S+m*A)*D,e[3]=(d*S-u*g-f*A)*D,e[4]=(l*w-a*P-c*C)*D,e[5]=(t*P-s*w+r*C)*D,e[6]=(p*M-_*g-m*T)*D,e[7]=(h*g-d*M+f*T)*D,e[8]=(a*O-o*w+c*E)*D,e[9]=(n*w-t*O-r*E)*D,e[10]=(_*S-x*M+m*v)*D,e[11]=(u*M-h*S-f*v)*D,e[12]=(o*C-a*L-l*E)*D,e[13]=(t*L-n*C+s*E)*D,e[14]=(x*T-_*A-p*v)*D,e[15]=(h*A-u*T+d*v)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,_=r*u,x=a*h,p=a*u,m=o*u,v=l*c,T=l*h,M=l*u,A=n.x,S=n.y,g=n.z;return s[0]=(1-(x+m))*A,s[1]=(f+M)*A,s[2]=(_-T)*A,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(d+m))*S,s[6]=(p+v)*S,s[7]=0,s[8]=(_+T)*g,s[9]=(p-v)*g,s[10]=(1-(d+x))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Xi.set(s[0],s[1],s[2]).length(),o=Xi.set(s[4],s[5],s[6]).length(),l=Xi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mn.copy(this);let c=1/a,h=1/o,u=1/l;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,t.setFromRotationMatrix(Mn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ln,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),_,x;if(l)_=r/(a-r),x=a*r/(a-r);else if(o===ln)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===hs)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ln,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),_,x;if(l)_=1/(a-r),x=a/(a-r);else if(o===ln)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===hs)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xi=new N,Mn=new ot,Pf=new N(0,0,0),Lf=new N(1,1,1),ri=new N,oa=new N,tn=new N,Rh=new ot,Ch=new hn,un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nf=0,Ih=new N,Yi=new hn,qn=new ot,la=new N,Gs=new N,Df=new N,Uf=new hn,Ph=new N(1,0,0),Lh=new N(0,1,0),Nh=new N(0,0,1),Dh={type:"added"},Ff={type:"removed"},qi={type:"childadded",child:null},wl={type:"childremoved",child:null},Rl=!0,Cl=!0,Et=class i extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new un,n=new hn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new Ye}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Rl,this.matrixWorldAutoUpdate=Cl,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.premultiply(Yi),this}rotateX(e){return this.rotateOnAxis(Ph,e)}rotateY(e){return this.rotateOnAxis(Lh,e)}rotateZ(e){return this.rotateOnAxis(Nh,e)}translateOnAxis(e,t){return Ih.copy(e).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ph,e)}translateY(e){return this.translateOnAxis(Lh,e)}translateZ(e){return this.translateOnAxis(Nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?la.copy(e):la.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Gs,la,this.up):qn.lookAt(la,Gs,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Yi.setFromRotationMatrix(qn),this.quaternion.premultiply(Yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dh),qi.child=e,this.dispatchEvent(qi),qi.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ff),wl.child=e,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dh),qi.child=e,this.dispatchEvent(qi),qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,e,Df),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,Uf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cl=e}};Et.DEFAULT_UP=new N(0,1,0);var Ot=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Of={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Of)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},Ei={h:0,s:0,l:0};function Il(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Pc(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Il(a,r,e+1/3),this.g=Il(a,r,e),this.b=Il(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=Xu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return it.workingToColorSpace(Gt.copy(this),e),Math.round($e(Gt.r*255,0,255))*65536+Math.round($e(Gt.g*255,0,255))*256+Math.round($e(Gt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Gt.copy(this),t);let n=Gt.r,s=Gt.g,r=Gt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Ft){it.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,n=Gt.g,s=Gt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Sn),this.setHSL(Sn.h+e,Sn.s+t,Sn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sn),e.getHSL(Ei),Sn.s===0&&(Sn.h=Ei.h),Ei.s===0&&(Ei.h=Sn.h);let n=Qs(Sn.h,Ei.h,t),s=Qs(Sn.s,Ei.s,t),r=Qs(Sn.l,Ei.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new ke;ke.NAMES=Xu;var cr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ps=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bn=new N,Zn=new N,Pl=new N,Jn=new N,Zi=new N,Ji=new N,Uh=new N,Ll=new N,Nl=new N,Dl=new N,Ul=new mt,Fl=new mt,Ol=new mt,ms=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bn.subVectors(e,t),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bn.subVectors(s,t),Zn.subVectors(n,t),Pl.subVectors(e,t);let a=bn.dot(bn),o=bn.dot(Zn),l=bn.dot(Pl),c=Zn.dot(Zn),h=Zn.dot(Pl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(a,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ul.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Ul.fromBufferAttribute(e,t),Fl.fromBufferAttribute(e,n),Ol.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ul,r.x),a.addScaledVector(Fl,r.y),a.addScaledVector(Ol,r.z),a}static isFrontFacing(e,t,n,s){return bn.subVectors(n,t),Zn.subVectors(e,t),bn.cross(Zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),bn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Zi.subVectors(s,n),Ji.subVectors(r,n),Ll.subVectors(e,n);let l=Zi.dot(Ll),c=Ji.dot(Ll);if(l<=0&&c<=0)return t.copy(n);Nl.subVectors(e,s);let h=Zi.dot(Nl),u=Ji.dot(Nl);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Zi,a);Dl.subVectors(e,r);let f=Zi.dot(Dl),_=Ji.dot(Dl);if(_>=0&&f<=_)return t.copy(r);let x=f*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Ji,o);let p=h*_-f*u;if(p<=0&&u-h>=0&&f-_>=0)return Uh.subVectors(r,s),o=(u-h)/(u-h+(f-_)),t.copy(s).addScaledVector(Uh,o);let m=1/(p+x+d);return a=x*m,o=d*m,t.copy(n).addScaledVector(Zi,a).addScaledVector(Ji,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Hs),ha.subVectors(this.max,Hs),Ki.subVectors(e.a,Hs),$i.subVectors(e.b,Hs),ji.subVectors(e.c,Hs),!Bl(Bf,Ki,$i,ji,ha)))return!1;ai.subVectors($i,Ki),oi.subVectors(ji,$i),Ti.subVectors(Ki,ji);let t=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-Ti.z,Ti.y,ai.z,0,-ai.x,oi.z,0,-oi.x,Ti.z,0,-Ti.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-Ti.y,Ti.x,0];return Bl(t,Ki,$i,ji,ha)?(ua.crossVectors(ai,oi),t=[ua.x,ua.y,ua.z],Bl(t,Ki,$i,ji,ha)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Kn=[new N,new N,new N,new N,new N,new N,new N,new N],En=new N,ca=new Bn,Ki=new N,$i=new N,ji=new N,ai=new N,oi=new N,Ti=new N,Hs=new N,ha=new N,ua=new N,Ai=new N,Bf=[1,0,0,0,1,0,0,0,1];function Bl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ai.fromArray(i,r);let o=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),l=e.dot(Ai),c=t.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var It=new N,da=new ce,zf=0,Rt=class extends On{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cc,this.updateRanges=[],this.gpuType=Jt,this.version=0,this._normalizationScale=e!==void 0?ol(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nc(e,this.array)}};var gs=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _s=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},kf=new Bn,Ws=new N,zl=new N,Qn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ws.subVectors(e,this.center);let t=Ws.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ws.copy(e.center).add(zl)),this.expandByPoint(Ws.copy(e.center).sub(zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vf=0,on=new ot,kl=new Et,Qi=new N,nn=new Bn,Xs=new Bn,Nn=new N,fa=new N,pa=new N,Tt=class i extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hf(e)?_s:gs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return kl.lookAt(e),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(fa.addVectors(this.boundingBox.min,nn.min),pa.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(fa),this.boundingBox.expandByPoint(pa)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Xs.setFromBufferAttribute(o),this.morphTargetsRelative?(fa.addVectors(nn.min,Xs.min),pa.addVectors(nn.max,Xs.max),nn.expandByPoint(fa),nn.expandByPoint(pa)):(nn.expandByPoint(Xs.min),nn.expandByPoint(Xs.max))}nn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Nn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Nn.fromBufferAttribute(o,c),l&&(Qi.fromBufferAttribute(e,c),Nn.add(Qi)),s=Math.max(s,n.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Rt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new N,l[C]=new N;let h=new N,u=new N,d=new N,f=new ce,_=new ce,x=new ce,p=new N,m=new N;function v(C,w,L){c[C]=c[w]=c[L]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,C),_.fromBufferAttribute(r,w),x.fromBufferAttribute(r,L),u.sub(h),d.sub(h),_.sub(f),x.sub(f);let O=1/(_.x*x.y-x.x*_.y);isFinite(O)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-_.y).multiplyScalar(O),m.copy(d).multiplyScalar(_.x).addScaledVector(u,-x.x).multiplyScalar(O),o[C].add(p),o[w].add(p),o[L].add(p),l[C].add(m),l[w].add(m),l[L].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let C=0,w=T.length;C<w;++C){let L=T[C],O=L.start,P=L.count;for(let B=O,D=Math.min(e.count,O+P);B<D;B+=3)v(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let M=new N,A=new N,S=new N,g=new N;function E(C){S.fromBufferAttribute(s,C),g.copy(S);let w=o[C];M.copy(w),M.sub(S.multiplyScalar(S.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),A.crossVectors(g,w);let O=A.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,O)}for(let C=0,w=n.count;C<w;++C)c[C]&&E(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nn.fromBufferAttribute(e,t),Nn.normalize(),e.setXYZ(t,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,_=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)d[_++]=c[f++]}return new Rt(d,h,u)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},hr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cc,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Fh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ii()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Yt=new N,xs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ol(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ar("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ar("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nc(e,this.data.array)}},Vl=new N,Gf=new N,Hf=new Ye,Tn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Vl.subVectors(n,t).cross(Gf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Vl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hf.getNormalMatrix(e),s=this.coplanarPoint(Vl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wf=0,An=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=Ps,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=uc,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Tn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Li=class extends An{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},es,Ys=new N,ts=new N,ns=new N,is=new ce,qs=new ce,Yu=new ot,ma=new N,Zs=new N,ga=new N,Oh=new ce,Gl=new ce,Bh=new ce,vs=class extends Et{constructor(e=new Li){if(super(),this.isSprite=!0,this.type="Sprite",es===void 0){es=new Tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hr(t,5);es.setIndex([0,1,2,0,2,3]),es.setAttribute("position",new xs(n,3,0,!1)),es.setAttribute("uv",new xs(n,2,3,!1))}this.geometry=es,this.material=e,this.center=new ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ts.setFromMatrixScale(this.matrixWorld),Yu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ts.multiplyScalar(-ns.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;_a(ma.set(-.5,-.5,0),ns,a,ts,s,r),_a(Zs.set(.5,-.5,0),ns,a,ts,s,r),_a(ga.set(.5,.5,0),ns,a,ts,s,r),Oh.set(0,0),Gl.set(1,0),Bh.set(1,1);let o=e.ray.intersectTriangle(ma,Zs,ga,!1,Ys);if(o===null&&(_a(Zs.set(-.5,.5,0),ns,a,ts,s,r),Gl.set(0,1),o=e.ray.intersectTriangle(ma,ga,Zs,!1,Ys),o===null))return;let l=e.ray.origin.distanceTo(Ys);l<e.near||l>e.far||t.push({distance:l,point:Ys.clone(),uv:ms.getInterpolation(Ys,ma,Zs,ga,Oh,Gl,Bh,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function _a(i,e,t,n,s,r){is.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(qs.x=r*is.x-s*is.y,qs.y=s*is.x+r*is.y):qs.copy(is),i.copy(e),i.x+=qs.x,i.y+=qs.y,i.applyMatrix4(Yu)}var $n=new N,Hl=new N,xa=new N,va=new N,ur=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hl.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),va.copy(this.origin).sub(Hl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(xa),o=va.dot(this.direction),l=-va.dot(xa),c=va.lengthSq(),h=Math.abs(1-a*a),u,d,f,_;if(h>0)if(u=a*l-o,d=a*o-l,_=r*h,u>=0)if(d>=-_)if(d<=_){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Hl).addScaledVector(xa,d),f}intersectSphere(e,t){if(e.radius<0)return null;$n.subVectors(e.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,_=t.x-a.x,x=t.y-a.y,p=t.z-a.z,m=n.x-a.x,v=n.y-a.y,T=n.z-a.z,M=Math.abs(l),A=Math.abs(c),S=Math.abs(h),g,E,C,w,L,O,P,B,D,k,z,J;if(M>=A&&M>=S?(C=l,O=u,D=_,J=m,l>=0?(g=c,E=h,w=d,L=f,P=x,B=p,k=v,z=T):(g=h,E=c,w=f,L=d,P=p,B=x,k=T,z=v)):A>=S?(C=c,O=d,D=x,J=v,c>=0?(g=h,E=l,w=f,L=u,P=p,B=_,k=T,z=m):(g=l,E=h,w=u,L=f,P=_,B=p,k=m,z=T)):(C=h,O=f,D=p,J=T,h>=0?(g=l,E=c,w=u,L=d,P=_,B=x,k=m,z=v):(g=c,E=l,w=d,L=u,P=x,B=_,k=v,z=m)),C===0)return null;let X=g/C,Z=E/C,ee=1/C,K=w-X*O,_e=L-Z*O,V=P-X*D,re=B-Z*D,de=k-X*J,De=z-Z*J,fe=de*re-De*V,Pe=K*De-_e*de,ht=V*_e-re*K;if(s){if(fe<0||Pe<0||ht<0)return null}else if((fe<0||Pe<0||ht<0)&&(fe>0||Pe>0||ht>0))return null;let Ue=fe+Pe+ht;if(Ue===0)return null;let Xe=ee*(fe*O+Pe*D+ht*J);return(Ue>0?Xe<0:Xe>0)?null:this.at(Xe/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zn=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zh=new ot,wi=new ur,ya=new Qn,kh=new N,Ma=new N,Sa=new N,ba=new N,Vh=new N,Gh=new N,Hh=new N,Ea=new ce,Ta=new ce,Aa=new ce,Wl=new mt,wa=new mt,Wh=new N,Ra=new N,dt=class extends Et{constructor(e=new Tt,t=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){wa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Wl.fromBufferAttribute(a[c],t),o?wa.addScaledVector(Wl,u):wa.addScaledVector(Wl.sub(n),u))}n.add(wa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),wi.copy(e.ray).recast(e.near),!(ya.containsPoint(wi.origin)===!1&&(wi.intersectSphere(ya,kh)===null||wi.origin.distanceToSquared(kh)>(e.far-e.near)**2))&&(zh.copy(r).invert(),wi.copy(e.ray).applyMatrix4(zh),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=d.length;_<x;_++){let p=d[_],m=a[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,A=T;M<A;M+=3){let S=o.getX(M),g=o.getX(M+1),E=o.getX(M+2);s=Ca(this,m,e,n,c,h,u,S,g,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=_,m=x;p<m;p+=3){let v=o.getX(p),T=o.getX(p+1),M=o.getX(p+2);s=Ca(this,a,e,n,c,h,u,v,T,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=d.length;_<x;_++){let p=d[_],m=a[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,A=T;M<A;M+=3){let S=M,g=M+1,E=M+2;s=Ca(this,m,e,n,c,h,u,S,g,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=_,m=x;p<m;p+=3){let v=p,T=p+1,M=p+2;s=Ca(this,a,e,n,c,h,u,v,T,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Xf(i,e,t,n,s,r,a,o){let l;if(e.side===Bt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===pi,o),l===null)return null;Ra.copy(o),Ra.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ra);return c<t.near||c>t.far?null:{distance:c,point:Ra.clone(),object:i}}function Ca(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ma),i.getVertexAttribute("position",l,Sa),i.getVertexAttribute("position",c,ba);let h=Xf(i,e,t,n,Ma,Sa,ba,Wh);if(h){let u=new N;ms.getBarycoord(Wh,Ma,Sa,ba,u),s&&(i.getVertexAttribute("uv",o,Ea),i.getVertexAttribute("uv",l,Ta),i.getVertexAttribute("uv",c,Aa),h.uv=new ce().addScaledVector(Ea,u.x).addScaledVector(Ta,u.y).addScaledVector(Aa,u.z)),r&&(i.getVertexAttribute("uv1",o,Ea),i.getVertexAttribute("uv1",l,Ta),i.getVertexAttribute("uv1",c,Aa),h.uv1=new ce().addScaledVector(Ea,u.x).addScaledVector(Ta,u.y).addScaledVector(Aa,u.z)),a&&(i.getVertexAttribute("normal",o,Vh),i.getVertexAttribute("normal",l,Gh),i.getVertexAttribute("normal",c,Hh),h.normal=new N().addScaledVector(Vh,u.x).addScaledVector(Gh,u.y).addScaledVector(Hh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};ms.getNormal(Ma,Sa,ba,d.normal),h.face=d,h.barycoord=u}return h}var dr=class extends Zt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=bt,h=bt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ys=class extends Rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ss=new ot,Xh=new ot,Ia=[],Yh=new Bn,Yf=new ot,Js=new dt,Ks=new Qn,Ms=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),Yh.copy(e.boundingBox).applyMatrix4(ss),this.boundingBox.union(Yh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),Ks.copy(e.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),e.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),Xh.multiplyMatrices(n,ss),Js.matrixWorld=Xh,Js.raycast(e,Ia);for(let a=0,o=Ia.length;a<o;a++){let l=Ia[a];l.instanceId=r,l.object=this,t.push(l)}Ia.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(s*this.count),s,this.count,wo,Jt));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ri=new Qn,qf=new ce(.5,.5),Pa=new N,ci=class{constructor(e=new Tn,t=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ln,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],_=r[8],x=r[9],p=r[10],m=r[11],v=r[12],T=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,m-_,A-v).normalize(),s[1].setComponents(c+a,f+h,m+_,A+v).normalize(),s[2].setComponents(c+o,f+u,m+x,A+T).normalize(),s[3].setComponents(c-o,f-u,m-x,A-T).normalize(),n)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,f-d,m-p,A-M).normalize();else if(s[4].setComponents(c-l,f-d,m-p,A-M).normalize(),t===ln)s[5].setComponents(c+l,f+d,m+p,A+M).normalize();else if(t===hs)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){Ri.center.set(0,0,0);let t=qf.distanceTo(e.center);return Ri.radius=.7071067811865476+t,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Pa.x=s.normal.x>0?e.max.x:e.min.x,Pa.y=s.normal.y>0?e.max.y:e.min.y,Pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qh=new ot,eo=class i{constructor(){this.coordinateSystem=ln,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];qh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ci),n[s].setFromProjectionMatrix(qh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ci),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ss=class extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zh=new ot,Ql=new ur,La=new Qn,Na=new N,fr=class extends Et{constructor(e=new Tt,t=new Ss){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,e.ray.intersectsSphere(La)===!1)return;Zh.copy(s).invert(),Ql.copy(e.ray).applyMatrix4(Zh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let _=d,x=f;_<x;_++){let p=c.getX(_);Na.fromBufferAttribute(u,p),Jh(Na,p,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let _=d,x=f;_<x;_++)Na.fromBufferAttribute(u,_),Jh(Na,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jh(i,e,t,n,s,r,a){let o=Ql.distanceSqToPoint(i);if(o<t){let l=new N;Ql.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var pr=class extends Zt{constructor(e=[],t=ti,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kn=class extends Zt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ei=class extends Zt{constructor(e,t,n=Cn,s,r,a,o=bt,l=bt,c,h=Fn,u=1){if(h!==Fn&&h!==Hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mr=class extends ei{constructor(e,t=Cn,n=ti,s,r,a=bt,o=bt,l,c=Fn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},gr=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},dn=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function _(x,p,m,v,T,M,A,S,g,E,C){let w=M/g,L=A/E,O=M/2,P=A/2,B=S/2,D=g+1,k=E+1,z=0,J=0,X=new N;for(let Z=0;Z<k;Z++){let ee=Z*L-P;for(let K=0;K<D;K++){let _e=K*w-O;X[x]=_e*v,X[p]=ee*T,X[m]=B,c.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[m]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(K/g),u.push(1-Z/E),z+=1}}for(let Z=0;Z<E;Z++)for(let ee=0;ee<g;ee++){let K=d+ee+D*Z,_e=d+ee+D*(Z+1),V=d+(ee+1)+D*(Z+1),re=d+(ee+1)+D*Z;l.push(K,_e,re),l.push(_e,V,re),J+=6}o.addGroup(f,J,C),f+=J,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},bs=class i extends Tt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,_=n*2+r,x=s+1,p=new N,m=new N;for(let v=0;v<=_;v++){let T=0,M=0,A=0,S=0;if(v<=n){let C=v/n,w=C*Math.PI/2;M=-h-e*Math.cos(w),A=e*Math.sin(w),S=-e*Math.cos(w),T=C*u}else if(v<=n+r){let C=(v-n)/r;M=-h+C*t,A=e,S=0,T=u+C*d}else{let C=(v-n-r)/n,w=C*Math.PI/2;M=h+e*Math.sin(w),A=e*Math.cos(w),S=e*Math.sin(w),T=u+d+C*u}let g=Math.max(0,Math.min(1,T/f)),E=0;v===0?E=-.5/s:v===_&&(E=.5/s);for(let C=0;C<=s;C++){let w=C/s,L=w*Math.PI*2,O=Math.sin(L),P=Math.cos(L);m.x=-A*P,m.y=M,m.z=A*O,o.push(m.x,m.y,m.z),p.set(-A*P,S,A*O),p.normalize(),l.push(p.x,p.y,p.z),c.push(w+E,g)}if(v>0){let C=(v-1)*x;for(let w=0;w<s;w++){let L=C+w,O=C+w+1,P=v*x+w,B=v*x+w+1;a.push(L,O,P),a.push(O,B,P)}}}this.setIndex(a),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var wn=class i extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],_=0,x=[],p=n/2,m=0;v(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function v(){let M=new N,A=new N,S=0,g=(t-e)/n;for(let E=0;E<=r;E++){let C=[],w=E/r,L=w*(t-e)+e;for(let O=0;O<=s;O++){let P=O/s,B=P*l+o,D=Math.sin(B),k=Math.cos(B);A.x=L*D,A.y=-w*n+p,A.z=L*k,u.push(A.x,A.y,A.z),M.set(D,g,k).normalize(),d.push(M.x,M.y,M.z),f.push(P,1-w),C.push(_++)}x.push(C)}for(let E=0;E<s;E++)for(let C=0;C<r;C++){let w=x[C][E],L=x[C+1][E],O=x[C+1][E+1],P=x[C][E+1];(e>0||C!==0)&&(h.push(w,L,P),S+=3),(t>0||C!==r-1)&&(h.push(L,O,P),S+=3)}c.addGroup(m,S,0),m+=S}function T(M){let A=_,S=new ce,g=new N,E=0,C=M===!0?e:t,w=M===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,p*w,0),d.push(0,w,0),f.push(.5,.5),_++;let L=_;for(let O=0;O<=s;O++){let B=O/s*l+o,D=Math.cos(B),k=Math.sin(B);g.x=C*k,g.y=p*w,g.z=C*D,u.push(g.x,g.y,g.z),d.push(0,w,0),S.x=D*.5+.5,S.y=k*.5*w+.5,f.push(S.x,S.y),_++}for(let O=0;O<s;O++){let P=A+O,B=L+O;M===!0?h.push(B,B+1,P):h.push(B+1,B,P),E+=3}c.addGroup(m,E,M===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vn=class i extends wn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},to=class i extends Tt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let T=new N,M=new N,A=new N;for(let S=0;S<t.length;S+=3)f(t[S+0],T),f(t[S+1],M),f(t[S+2],A),l(T,M,A,v)}function l(v,T,M,A){let S=A+1,g=[];for(let E=0;E<=S;E++){g[E]=[];let C=v.clone().lerp(M,E/S),w=T.clone().lerp(M,E/S),L=S-E;for(let O=0;O<=L;O++)O===0&&E===S?g[E][O]=C:g[E][O]=C.clone().lerp(w,O/L)}for(let E=0;E<S;E++)for(let C=0;C<2*(S-E)-1;C++){let w=Math.floor(C/2);C%2===0?(d(g[E][w+1]),d(g[E+1][w]),d(g[E][w])):(d(g[E][w+1]),d(g[E+1][w+1]),d(g[E+1][w]))}}function c(v){let T=new N;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(v),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function h(){let v=new N;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let M=p(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;a.push(M,1-A)}_(),u()}function u(){for(let v=0;v<a.length;v+=6){let T=a[v+0],M=a[v+2],A=a[v+4],S=Math.max(T,M,A),g=Math.min(T,M,A);S>.9&&g<.1&&(T<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,T){let M=v*3;T.x=e[M+0],T.y=e[M+1],T.z=e[M+2]}function _(){let v=new N,T=new N,M=new N,A=new N,S=new ce,g=new ce,E=new ce;for(let C=0,w=0;C<r.length;C+=9,w+=6){v.set(r[C+0],r[C+1],r[C+2]),T.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),S.set(a[w+0],a[w+1]),g.set(a[w+2],a[w+3]),E.set(a[w+4],a[w+5]),A.copy(v).add(T).add(M).divideScalar(3);let L=p(A);x(S,w+0,v,L),x(g,w+2,T,L),x(E,w+4,M,L)}}function x(v,T,M,A){A<0&&v.x===1&&(a[T]=v.x-1),M.x===0&&M.z===0&&(a[T]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ce:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new ot;for(let f=0;f<=e;f++){let _=f/e;s[f]=this.getTangentAt(_,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos($e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos($e(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Es=class extends rn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},no=class extends Es{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Dc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Kh=new N,$h=new N,Xl=new Dc,Yl=new Dc,ql=new Dc,Ts=class extends rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:($h.subVectors(s[0],s[1]).add(s[0]),c=$h);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Kh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Kh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),_<1e-4&&(_=x),p<1e-4&&(p=x),Xl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,_,x,p),Yl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,_,x,p),ql.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,_,x,p)}else this.curveType==="catmullrom"&&(Xl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Yl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ql.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Xl.calc(l),Yl.calc(l),ql.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Zf(i,e){let t=1-i;return t*t*e}function Jf(i,e){return 2*(1-i)*i*e}function Kf(i,e){return i*i*e}function er(i,e,t,n){return Zf(i,e)+Jf(i,t)+Kf(i,n)}function $f(i,e){let t=1-i;return t*t*t*e}function jf(i,e){let t=1-i;return 3*t*t*i*e}function Qf(i,e){return 3*(1-i)*i*i*e}function ep(i,e){return i*i*i*e}function tr(i,e,t,n,s){return $f(i,e)+jf(i,t)+Qf(i,n)+ep(i,s)}var _r=class extends rn{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(tr(e,s.x,r.x,a.x,o.x),tr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},io=class extends rn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(tr(e,s.x,r.x,a.x,o.x),tr(e,s.y,r.y,a.y,o.y),tr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xr=class extends rn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends rn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vr=class extends rn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(er(e,s.x,r.x,a.x),er(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yr=class extends rn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(er(e,s.x,r.x,a.x),er(e,s.y,r.y,a.y),er(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mr=class extends rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(jh(o,l.x,c.x,h.x,u.x),jh(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},ro=Object.freeze({__proto__:null,ArcCurve:no,CatmullRomCurve3:Ts,CubicBezierCurve:_r,CubicBezierCurve3:io,EllipseCurve:Es,LineCurve:xr,LineCurve3:so,QuadraticBezierCurve:vr,QuadraticBezierCurve3:yr,SplineCurve:Mr}),ao=class extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ro[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ro[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Sr=class extends ao{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xr(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new vr(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new _r(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Mr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Es(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hi=class extends Sr{constructor(e){super(e),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Sr().fromJSON(s))}return this}};function tp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=qu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ap(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],_=i[d+1];f<o&&(o=f),_<l&&(l=_),f>h&&(h=f),_>u&&(u=_)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return br(r,a,t,o,l,c,0),a}function qu(i,e,t,n,s){let r;if(s===_p(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Qh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Qh(a/n|0,i[a],i[a+1],r);return r&&As(r,r.next)&&(Tr(r),r=r.next),r}function Ni(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(As(t,t.next)||St(t.prev,t,t.next)===0)){if(Tr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function br(i,e,t,n,s,r,a){if(!i)return;!a&&r&&up(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ip(i,n,s,r):np(i)){e.push(l.i,i.i,c.i),Tr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=sp(Ni(i),e),br(i,e,t,n,s,r,2)):a===2&&rp(i,e,t,n,s,r):br(Ni(i),e,t,n,s,r,1);break}}}function np(i){let e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=f&&$s(s,o,r,l,a,c,_.x,_.y)&&St(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function ip(i,e,t,n){let s=i.prev,r=i,a=i.next;if(St(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),_=Math.min(h,u,d),x=Math.max(o,l,c),p=Math.max(h,u,d),m=ec(f,_,e,t,n),v=ec(x,p,e,t,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=m&&M&&M.z<=v;){if(T.x>=f&&T.x<=x&&T.y>=_&&T.y<=p&&T!==s&&T!==a&&$s(o,h,l,u,c,d,T.x,T.y)&&St(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=f&&M.x<=x&&M.y>=_&&M.y<=p&&M!==s&&M!==a&&$s(o,h,l,u,c,d,M.x,M.y)&&St(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=m;){if(T.x>=f&&T.x<=x&&T.y>=_&&T.y<=p&&T!==s&&T!==a&&$s(o,h,l,u,c,d,T.x,T.y)&&St(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=_&&M.y<=p&&M!==s&&M!==a&&$s(o,h,l,u,c,d,M.x,M.y)&&St(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function sp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!As(n,s)&&Ju(n,t,t.next,s)&&Er(n,s)&&Er(s,n)&&(e.push(n.i,t.i,s.i),Tr(t),Tr(t.next),t=i=s),t=t.next}while(t!==i);return Ni(t)}function rp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&pp(a,o)){let l=Ku(a,o);a=Ni(a,a.next),l=Ni(l,l.next),br(a,e,t,n,s,r,0),br(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ap(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=qu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(fp(c))}s.sort(op);for(let r=0;r<s.length;r++)t=lp(s[r],t);return t}function op(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function lp(i,e){let t=cp(i,e);if(!t)return e;let n=Ku(t,i);return Ni(n,n.next),Ni(t,t.next)}function cp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(As(i,t))return t;do{if(As(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Zu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Er(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&hp(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function hp(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function up(i,e,t,n){let s=i;do s.z===0&&(s.z=ec(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dp(s)}function dp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function ec(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function fp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function $s(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Zu(i,e,t,n,s,r,a,o)}function pp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!mp(i,e)&&(Er(i,e)&&Er(e,i)&&gp(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||As(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function As(i,e){return i.x===e.x&&i.y===e.y}function Ju(i,e,t,n){let s=Ua(St(i,e,t)),r=Ua(St(i,e,n)),a=Ua(St(t,n,i)),o=Ua(St(t,n,e));return!!(s!==r&&a!==o||s===0&&Da(i,t,e)||r===0&&Da(i,n,e)||a===0&&Da(t,i,n)||o===0&&Da(t,e,n))}function Da(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ua(i){return i>0?1:i<0?-1:0}function mp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ju(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Er(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function gp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ku(i,e){let t=tc(i.i,i.x,i.y),n=tc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Qh(i,e,t,n){let s=tc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function tc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _p(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var nc=class{static triangulate(e,t,n=2){return tp(e,t,n)}},Ci=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];eu(e),tu(n,e);let a=e.length;t.forEach(eu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,tu(n,t[l]);let o=nc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function eu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function tu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Di=class i extends Tt{constructor(e=new hi([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:xp,T,M=!1,A,S,g,E;if(m){T=m.getSpacedPoints(h),M=!0,d=!1;let ne=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,ne),S=new N,g=new N,E=new N}d||(p=0,f=0,_=0,x=0);let C=o.extractPoints(c),w=C.shape,L=C.holes;!Ci.isClockWise(w)&&(w=w.reverse());for(let ne=0,he=L.length;ne<he;ne++){let Y=L[ne];Ci.isClockWise(Y)&&(L[ne]=Y.reverse())}function P(ne){let Y=10000000000000001e-36,ie=ne[0];for(let se=1;se<=ne.length;se++){let Se=se%ne.length,we=ne[Se],Oe=we.x-ie.x,Je=we.y-ie.y,st=Oe*Oe+Je*Je,U=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(ie.x),Math.abs(ie.y)),Mt=Y*U*U;if(st<=Mt){ne.splice(Se,1),se--;continue}ie=we}}P(w),L.forEach(P);let B=L.length,D=w;for(let ne=0;ne<B;ne++){let he=L[ne];w=w.concat(he)}function k(ne,he,Y){return he||ze("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(he,Y)}let z=w.length;function J(ne,he,Y){let ie,se,Se,we=ne.x-he.x,Oe=ne.y-he.y,Je=Y.x-ne.x,st=Y.y-ne.y,U=we*we+Oe*Oe,Mt=we*st-Oe*Je;if(Math.abs(Mt)>Number.EPSILON){let qe=Math.sqrt(U),ft=Math.sqrt(Je*Je+st*st),pe=he.x-Oe/qe,At=he.y+we/qe,Be=Y.x-st/ft,We=Y.y+Je/ft,R=((Be-pe)*st-(We-At)*Je)/(we*st-Oe*Je);ie=pe+we*R-ne.x,se=At+Oe*R-ne.y;let y=ie*ie+se*se;if(y<=2)return new ce(ie,se);Se=Math.sqrt(y/2)}else{let qe=!1;we>Number.EPSILON?Je>Number.EPSILON&&(qe=!0):we<-Number.EPSILON?Je<-Number.EPSILON&&(qe=!0):Math.sign(Oe)===Math.sign(st)&&(qe=!0),qe?(ie=-Oe,se=we,Se=Math.sqrt(U)):(ie=we,se=Oe,Se=Math.sqrt(U/2))}return new ce(ie/Se,se/Se)}let X=[];for(let ne=0,he=D.length,Y=he-1,ie=ne+1;ne<he;ne++,Y++,ie++)Y===he&&(Y=0),ie===he&&(ie=0),X[ne]=J(D[ne],D[Y],D[ie]);let Z=[],ee,K=X.concat();for(let ne=0,he=B;ne<he;ne++){let Y=L[ne];ee=[];for(let ie=0,se=Y.length,Se=se-1,we=ie+1;ie<se;ie++,Se++,we++)Se===se&&(Se=0),we===se&&(we=0),ee[ie]=J(Y[ie],Y[Se],Y[we]);Z.push(ee),K=K.concat(ee)}let _e;if(p===0)_e=Ci.triangulateShape(D,L);else{let ne=[],he=[];for(let Y=0;Y<p;Y++){let ie=Y/p,se=f*Math.cos(ie*Math.PI/2),Se=_*Math.sin(ie*Math.PI/2)+x;for(let we=0,Oe=D.length;we<Oe;we++){let Je=k(D[we],X[we],Se);Pe(Je.x,Je.y,-se),ie===0&&ne.push(Je)}for(let we=0,Oe=B;we<Oe;we++){let Je=L[we];ee=Z[we];let st=[];for(let U=0,Mt=Je.length;U<Mt;U++){let qe=k(Je[U],ee[U],Se);Pe(qe.x,qe.y,-se),ie===0&&st.push(qe)}ie===0&&he.push(st)}}_e=Ci.triangulateShape(ne,he)}let V=_e.length,re=_+x;for(let ne=0;ne<z;ne++){let he=d?k(w[ne],K[ne],re):w[ne];M?(g.copy(A.normals[0]).multiplyScalar(he.x),S.copy(A.binormals[0]).multiplyScalar(he.y),E.copy(T[0]).add(g).add(S),Pe(E.x,E.y,E.z)):Pe(he.x,he.y,0)}for(let ne=1;ne<=h;ne++)for(let he=0;he<z;he++){let Y=d?k(w[he],K[he],re):w[he];M?(g.copy(A.normals[ne]).multiplyScalar(Y.x),S.copy(A.binormals[ne]).multiplyScalar(Y.y),E.copy(T[ne]).add(g).add(S),Pe(E.x,E.y,E.z)):Pe(Y.x,Y.y,u/h*ne)}for(let ne=p-1;ne>=0;ne--){let he=ne/p,Y=f*Math.cos(he*Math.PI/2),ie=_*Math.sin(he*Math.PI/2)+x;for(let se=0,Se=D.length;se<Se;se++){let we=k(D[se],X[se],ie);Pe(we.x,we.y,u+Y)}for(let se=0,Se=L.length;se<Se;se++){let we=L[se];ee=Z[se];for(let Oe=0,Je=we.length;Oe<Je;Oe++){let st=k(we[Oe],ee[Oe],ie);M?Pe(st.x,st.y+T[h-1].y,T[h-1].x+Y):Pe(st.x,st.y,u+Y)}}}de(),De();function de(){let ne=s.length/3;if(d){let he=0,Y=z*he;for(let ie=0;ie<V;ie++){let se=_e[ie];ht(se[2]+Y,se[1]+Y,se[0]+Y)}he=h+p*2,Y=z*he;for(let ie=0;ie<V;ie++){let se=_e[ie];ht(se[0]+Y,se[1]+Y,se[2]+Y)}}else{for(let he=0;he<V;he++){let Y=_e[he];ht(Y[2],Y[1],Y[0])}for(let he=0;he<V;he++){let Y=_e[he];ht(Y[0]+z*h,Y[1]+z*h,Y[2]+z*h)}}n.addGroup(ne,s.length/3-ne,0)}function De(){let ne=s.length/3,he=0;fe(D,he),he+=D.length;for(let Y=0,ie=L.length;Y<ie;Y++){let se=L[Y];fe(se,he),he+=se.length}n.addGroup(ne,s.length/3-ne,1)}function fe(ne,he){let Y=ne.length;for(;--Y>=0;){let ie=Y,se=Y-1;se<0&&(se=ne.length-1);for(let Se=0,we=h+p*2;Se<we;Se++){let Oe=z*Se,Je=z*(Se+1),st=he+ie+Oe,U=he+se+Oe,Mt=he+se+Je,qe=he+ie+Je;Ue(st,U,Mt,qe)}}}function Pe(ne,he,Y){l.push(ne),l.push(he),l.push(Y)}function ht(ne,he,Y){Xe(ne),Xe(he),Xe(Y);let ie=s.length/3,se=v.generateTopUV(n,s,ie-3,ie-2,ie-1);je(se[0]),je(se[1]),je(se[2])}function Ue(ne,he,Y,ie){Xe(ne),Xe(he),Xe(ie),Xe(he),Xe(Y),Xe(ie);let se=s.length/3,Se=v.generateSideWallUV(n,s,se-6,se-3,se-2,se-1);je(Se[0]),je(Se[1]),je(Se[3]),je(Se[1]),je(Se[2]),je(Se[3])}function Xe(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function je(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return vp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ro[s.type]().fromJSON(s)),new i(n,e.options)}},xp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ce(r,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],_=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-u),new ce(d,1-_),new ce(x,1-m)]:[new ce(o,1-l),new ce(h,1-u),new ce(f,1-_),new ce(p,1-m)]}};function vp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ar=class i extends to{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ws=class i extends Tt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=$e(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new N,d=new ce,f=new N,_=new N,x=new N,p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(_)}for(let v=0;v<=t;v++){let T=n+v*h*s,M=Math.sin(T),A=Math.cos(T);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*M,u.y=e[S].y,u.z=e[S].x*A,a.push(u.x,u.y,u.z),d.x=v/t,d.y=S/(e.length-1),o.push(d.x,d.y);let g=l[3*S+0]*M,E=l[3*S+1],C=l[3*S+0]*A;c.push(g,E,C)}}for(let v=0;v<t;v++)for(let T=0;T<e.length-1;T++){let M=T+v*e.length,A=M,S=M+e.length,g=M+e.length+1,E=M+1;r.push(A,S,E),r.push(g,E,S)}this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Rn=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],_=[],x=[],p=[];for(let m=0;m<h;m++){let v=m*d-a;for(let T=0;T<c;T++){let M=T*u-r;_.push(M,-v,0),x.push(0,0,1),p.push(T/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let T=v+c*m,M=v+c*(m+1),A=v+1+c*(m+1),S=v+1+c*m;f.push(T,M,S),f.push(M,A,S)}this.setIndex(f),this.setAttribute("position",new lt(_,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var wr=class i extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,f=[],_=[],x=[],p=[];for(let m=0;m<=n;m++){let v=[],T=m/n,M=a+T*o,A=e*Math.cos(M),S=Math.sqrt(e*e-A*A),g=0;m===0&&a===0?g=.5/t:m===n&&l===Math.PI&&(g=-.5/t);for(let E=0;E<=t;E++){let C=E/t,w=s+C*r;u.x=-S*Math.cos(w),u.y=A,u.z=S*Math.sin(w),_.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(C+g,1-T),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let T=h[m][v+1],M=h[m][v],A=h[m+1][v],S=h[m+1][v+1];(m!==0||a>0)&&f.push(T,M,S),(m!==n-1||l<Math.PI)&&f.push(M,A,S)}this.setIndex(f),this.setAttribute("position",new lt(_,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rr=class i extends Tt{constructor(e=new yr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new ce,h=new N,u=[],d=[],f=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function x(){for(let T=0;T<t;T++)p(T);p(r===!1?t:0),v(),m()}function p(T){h=e.getPointAt(T/t,h);let M=a.normals[T],A=a.binormals[T];for(let S=0;S<=s;S++){let g=S/s*Math.PI*2,E=Math.sin(g),C=-Math.cos(g);l.x=C*M.x+E*A.x,l.y=C*M.y+E*A.y,l.z=C*M.z+E*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let T=1;T<=t;T++)for(let M=1;M<=s;M++){let A=(s+1)*(T-1)+(M-1),S=(s+1)*T+(M-1),g=(s+1)*T+M,E=(s+1)*(T-1)+M;_.push(A,S,E),_.push(S,g,E)}}function v(){for(let T=0;T<=t;T++)for(let M=0;M<=s;M++)c.x=T/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ro[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Gi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(nu(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(nu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Wt(i){let e={};for(let t=0;t<i.length;t++){let n=Gi(i[t]);for(let s in n)e[s]=n[s]}return e}function nu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Uc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var $u={clone:Gi,merge:Wt},Mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mp,this.fragmentShader=Sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gi(e.uniforms),this.uniformsGroups=yp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oo=class extends fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pn=class extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yr,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cr=class extends pn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ui=class extends An{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yr,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=So,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lo=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},co=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ho=class extends ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kl,endingEnd:Kl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $l:r=e,o=2*t-n;break;case jl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $l:a=e,l=2*n-t;break;case jl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(s-t),x=_*_,p=x*_,m=-d*p+2*d*x-d*_,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*_+1,T=(-1-f)*p+(1.5+f)*x+.5*_,M=f*p-f*x;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+v*a[c+A]+T*a[l+A]+M*a[u+A];return r}},uo=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},fo=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},po=class extends ui{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let _=(n-t)/(s-t),x=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*_;return r}let d=o*2,f=e-1;for(let _=0;_!==o;++_){let x=a[c+_],p=a[l+_],m=f*d+_*2,v=u[m],T=u[m+1],M=e*d+_*2,A=h[M],S=h[M+1],g=Ep(n,t,v,A,s);r[_]=ju(g,x,T,S,p)}return r}};function ju(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function bp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ep(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=ju(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=bp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var an=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rs(t,this.TimeBufferType),this.values=rs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rs(e.times,Array),values:rs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Fa(e.settings)&&(n.settings={inTangents:rs(e.settings.inTangents,Array),outTangents:rs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new po(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case nr:t=this.InterpolantFactoryMethodDiscrete;break;case Ka:t=this.InterpolantFactoryMethodLinear;break;case ka:t=this.InterpolantFactoryMethodSmooth;break;case Jl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nr;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Fa(this.settings)&&(iu(this.settings.inTangents,e),iu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Fa(this.settings)&&(su(this.settings.inTangents,e),su(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&df(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ka,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let _=0;_!==n;++_){let x=t[u+_];if(x!==t[d+_]||x!==t[f+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function iu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function su(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=Ka;var di=class extends an{constructor(e,t,n){super(e,t,n)}};di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=nr;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};mo.prototype.ValueTypeName="color";var go=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};go.prototype.ValueTypeName="number";var _o=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ir=class extends an{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new _o(this.times,this.values,this.getValueSize(),e)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends an{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=nr;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};xo.prototype.ValueTypeName="vector";var vo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],_=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qu=new vo,yo=class{constructor(e){this.manager=e!==void 0?e:Qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rs=class extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Pr=class extends Rs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Zl=new ot,ru=new N,au=new N,Lr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ci,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ru.setFromMatrixPosition(e.matrixWorld),t.position.copy(ru),au.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(au),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===hs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oa=new N,Ba=new hn,Dn=new N,Nr=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oa,Ba,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Oa,Ba,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,Dn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},li=new N,ou=new ce,lu=new ce,Ht=class extends Nr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pi*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,ou,lu),t.subVectors(lu,ou)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(js*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ic=class extends Lr{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Pi*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Dr=class extends Rs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ic}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}};var Ur=class extends Nr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sc=class extends Lr{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fr=class extends Rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new sc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var as=-90,os=1,Cs=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(as,os,e,t);s.layers=this.layers,this.add(s);let r=new Ht(as,os,e,t);r.layers=this.layers,this.add(r);let a=new Ht(as,os,e,t);a.layers=this.layers,this.add(a);let o=new Ht(as,os,e,t);o.layers=this.layers,this.add(o);let l=new Ht(as,os,e,t);l.layers=this.layers,this.add(l);let c=new Ht(as,os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Mo=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Fc="\\[\\]\\.:\\/",Tp=new RegExp("["+Fc+"]","g"),Oc="[^"+Fc+"]",Ap="[^"+Fc.replace("\\.","")+"]",wp=/((?:WC+[\/:])*)/.source.replace("WC",Oc),Rp=/(WCOD+)?/.source.replace("WCOD",Ap),Cp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oc),Ip=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oc),Pp=new RegExp("^"+wp+Rp+Cp+Ip+"$"),Lp=["material","materials","bones","map"],za=["__proto__","constructor","prototype"],rc=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tp,"")}static parseTrackName(e){let t=Pp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(za.includes(n)||za.includes(t.objectIndex)||za.includes(s)||za.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=rc;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qx=new Float32Array(1);var ac=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Bc(i,e,t,n){let s=Np(n);switch(t){case Ec:return i*e;case wo:return i*e/s.components*s.byteLength;case Ro:return i*e/s.components*s.byteLength;case gi:return i*e*2/s.components*s.byteLength;case Co:return i*e*2/s.components*s.byteLength;case Tc:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case Io:return i*e*4/s.components*s.byteLength;case kr:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gr:case Hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:case Do:return Math.max(i,16)*Math.max(e,8)/4;case Po:case No:return Math.max(i,8)*Math.max(e,8)/2;case Uo:case Fo:case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oo:case Wr:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $o:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tl:case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sl:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xr:case al:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Np(i){switch(i){case en:case yc:return{byteLength:1,components:1};case Ls:case Mc:case In:return{byteLength:2,components:1};case To:case Ao:return{byteLength:2,components:4};case Cn:case Eo:case Jt:return{byteLength:4,components:1};case Sc:case bc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Md(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bp(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let _=1;_<d.length;_++){let x=d[f],p=d[_];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,d[f]=p)}d.length=f+1;for(let _=0,x=d.length;_<x;_++){let p=d[_];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kp=`#ifdef USE_ALPHAHASH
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
#endif`,Vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xp=`#ifdef USE_AOMAP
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
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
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
#endif`,Zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$p=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jp=`#ifdef USE_IRIDESCENCE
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
#endif`,Qp=`#ifdef USE_BUMPMAP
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lm=`#define PI 3.141592653589793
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
} // validated`,cm=`vec3 transformedNormal = objectNormal;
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
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tm=`#ifdef USE_GRADIENTMAP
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
}`,Am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Im=`#ifdef USE_ANISOTROPY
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
#endif`,Pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Um=`PhysicalMaterial material;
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
#endif`,Fm=`uniform sampler2D dfgLUT;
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
}`,Om=`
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,km=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zm=`#if defined( USE_POINTS_UV )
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
#endif`,Jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$m=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`#ifdef USE_MORPHTARGETS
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
#endif`,tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,og=`#ifdef USE_NORMALMAP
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
#endif`,lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bg=`float getShadowMask() {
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
}`,Eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zg=`uniform sampler2D t2D;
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform float backgroundBlurriness;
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`#include <common>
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
}`,Xg=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,qg=`#define DISTANCE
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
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
}`,$g=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Qg=`uniform vec3 diffuse;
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
}`,e0=`#define LAMBERT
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
}`,t0=`#define LAMBERT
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
}`,n0=`#define MATCAP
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
}`,i0=`#define MATCAP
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
}`,s0=`#define NORMAL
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
}`,r0=`#define NORMAL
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
}`,a0=`#define PHONG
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
}`,o0=`#define PHONG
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
}`,l0=`#define STANDARD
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
}`,c0=`#define STANDARD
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
}`,h0=`#define TOON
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
}`,u0=`#define TOON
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
}`,d0=`uniform float size;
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
}`,f0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 color;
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
}`,g0=`uniform float rotation;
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
}`,_0=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:zp,alphahash_pars_fragment:kp,alphamap_fragment:Vp,alphamap_pars_fragment:Gp,alphatest_fragment:Hp,alphatest_pars_fragment:Wp,aomap_fragment:Xp,aomap_pars_fragment:Yp,batching_pars_vertex:qp,batching_vertex:Zp,begin_vertex:Jp,beginnormal_vertex:Kp,bsdfs:$p,iridescence_fragment:jp,bumpmap_pars_fragment:Qp,clipping_planes_fragment:em,clipping_planes_pars_fragment:tm,clipping_planes_pars_vertex:nm,clipping_planes_vertex:im,color_fragment:sm,color_pars_fragment:rm,color_pars_vertex:am,color_vertex:om,common:lm,defaultnormal_vertex:cm,displacementmap_pars_vertex:hm,displacementmap_vertex:um,emissivemap_fragment:dm,emissivemap_pars_fragment:fm,colorspace_fragment:pm,colorspace_pars_fragment:mm,envmap_fragment:gm,envmap_common_pars_fragment:_m,envmap_pars_fragment:xm,envmap_pars_vertex:vm,envmap_physical_pars_fragment:Im,envmap_vertex:ym,fog_vertex:Mm,fog_pars_vertex:Sm,fog_fragment:bm,fog_pars_fragment:Em,gradientmap_pars_fragment:Tm,lightmap_pars_fragment:Am,lights_lambert_fragment:wm,lights_lambert_pars_fragment:Rm,lights_pars_begin:Cm,lights_toon_fragment:Pm,lights_toon_pars_fragment:Lm,lights_phong_fragment:Nm,lights_phong_pars_fragment:Dm,lights_physical_fragment:Um,lights_physical_pars_fragment:Fm,lights_fragment_begin:Om,lights_fragment_maps:Bm,lights_fragment_end:zm,lightprobes_pars_fragment:km,logdepthbuf_fragment:Vm,logdepthbuf_pars_fragment:Gm,logdepthbuf_pars_vertex:Hm,logdepthbuf_vertex:Wm,map_fragment:Xm,map_pars_fragment:Ym,map_particle_fragment:qm,map_particle_pars_fragment:Zm,metalnessmap_fragment:Jm,metalnessmap_pars_fragment:Km,morphinstance_vertex:$m,morphcolor_vertex:jm,morphnormal_vertex:Qm,morphtarget_pars_vertex:eg,morphtarget_vertex:tg,normal_fragment_begin:ng,normal_fragment_maps:ig,normal_pars_fragment:sg,normal_pars_vertex:rg,normal_vertex:ag,normalmap_pars_fragment:og,clearcoat_normal_fragment_begin:lg,clearcoat_normal_fragment_maps:cg,clearcoat_pars_fragment:hg,iridescence_pars_fragment:ug,opaque_fragment:dg,packing:fg,premultiplied_alpha_fragment:pg,project_vertex:mg,dithering_fragment:gg,dithering_pars_fragment:_g,roughnessmap_fragment:xg,roughnessmap_pars_fragment:vg,shadowmap_pars_fragment:yg,shadowmap_pars_vertex:Mg,shadowmap_vertex:Sg,shadowmask_pars_fragment:bg,skinbase_vertex:Eg,skinning_pars_vertex:Tg,skinning_vertex:Ag,skinnormal_vertex:wg,specularmap_fragment:Rg,specularmap_pars_fragment:Cg,tonemapping_fragment:Ig,tonemapping_pars_fragment:Pg,transmission_fragment:Lg,transmission_pars_fragment:Ng,uv_pars_fragment:Dg,uv_pars_vertex:Ug,uv_vertex:Fg,worldpos_vertex:Og,background_vert:Bg,background_frag:zg,backgroundCube_vert:kg,backgroundCube_frag:Vg,cube_vert:Gg,cube_frag:Hg,depth_vert:Wg,depth_frag:Xg,distance_vert:Yg,distance_frag:qg,equirect_vert:Zg,equirect_frag:Jg,linedashed_vert:Kg,linedashed_frag:$g,meshbasic_vert:jg,meshbasic_frag:Qg,meshlambert_vert:e0,meshlambert_frag:t0,meshmatcap_vert:n0,meshmatcap_frag:i0,meshnormal_vert:s0,meshnormal_frag:r0,meshphong_vert:a0,meshphong_frag:o0,meshphysical_vert:l0,meshphysical_frag:c0,meshtoon_vert:h0,meshtoon_frag:u0,points_vert:d0,points_frag:f0,shadow_vert:p0,shadow_frag:m0,sprite_vert:g0,sprite_frag:_0},Kr=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new pr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dn(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:Oi});r.uniforms.tEquirect.value=t;let a=new dt(s,r),o=t.minFilter;return t.minFilter===ki&&(t.minFilter=qt),new Cs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},hl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Cs(1,10,null),this._boxMesh=new dt(new dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ti||e.mapping===mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=td(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ed(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ul(i,e,t){return new Kr(i,{minFilter:ki,generateMipmaps:e,type:In,colorSpace:ir,depthBuffer:t})}function Fs(i,e,t){return new fn({name:i,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:Bt,blending:Oi,depthTest:!1,depthWrite:!1})}function ed(i){return Fs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function td(i){return Fs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var x0=256,nd=256,v0=512,Vc=class{constructor(e){this._cubeMapGenerator=new hl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(qr(6/r),16),x0),o=Math.min(2*a,nd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ul(a,!1,!1),n.texture.minFilter=qt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=y0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ti||e.mapping===mi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(qr(s),nd),v0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ul(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function y0(){return Fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Xn={basic:{uniforms:Wt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Wt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Wt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Wt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Wt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new ke(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Wt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Wt([Te.points,Te.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Wt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Wt([Te.common,Te.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Wt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Wt([Te.sprite,Te.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:Wt([Te.common,Te.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:Wt([Te.lights,Te.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Xn.physical={uniforms:Wt([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var ll={r:0,b:0,g:0},M0=new ot,Sd=new Ye;Sd.set(-1,0,0,0,1,0,0,0,1);function S0(i,e,t,n,s,r){let a=new ke(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,_=null;function x(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let g=S.mapping;(g===ti||g===mi||g===Br||g===zr)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(A):S=e.get(S)}return S}function p(A){let S=A.background,g=f.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(A,g));let E=A.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==E){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;_===null&&(_=new Vc(i)),g.renderTarget=_.fromTexture(S,E,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=E}return g.renderTarget.texture}function m(A){let S=!1,g=x(A);g===null?T(a,o):g&&g.isColor&&(T(g,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,S){let g=x(S);g&&g.isCubeTexture?(c===void 0&&(c=new dt(new dn(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Gi(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(M0.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sd),c.material.toneMapped=it.getTransfer(g.colorSpace)!==ut,(h!==g||u!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new dt(new Rn(2,2),new fn({name:"BackgroundMaterial",uniforms:Gi(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=it.getTransfer(g.colorSpace)!==ut,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,S){A.getRGB(ll,Uc(i)),t.buffers.color.setClear(ll.r,ll.g,ll.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:m,addToRenderList:v,dispose:M}}function b0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,O,P,B,D){let k=!1,z=u(L,B,P,O);r!==z&&(r=z,c(r.object)),k=f(L,B,P,D),k&&_(L,B,P,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(L,O,P,B),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,O,P,B){let D=B.wireframe===!0,k=n[O.id];k===void 0&&(k={},n[O.id]=k);let z=L.isInstancedMesh===!0?L.id:0,J=k[z];J===void 0&&(J={},k[z]=J);let X=J[P.id];X===void 0&&(X={},J[P.id]=X);let Z=X[D];return Z===void 0&&(Z=d(l()),X[D]=Z),Z}function d(L){let O=[],P=[],B=[];for(let D=0;D<t;D++)O[D]=0,P[D]=0,B[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:P,attributeDivisors:B,object:L,attributes:{},index:null}}function f(L,O,P,B){let D=r.attributes,k=O.attributes,z=0,J=P.getAttributes();for(let X in J)if(J[X].location>=0){let ee=D[X],K=k[X];if(K===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),ee===void 0||ee.attribute!==K||K&&ee.data!==K.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function _(L,O,P,B){let D={},k=O.attributes,z=0,J=P.getAttributes();for(let X in J)if(J[X].location>=0){let ee=k[X];ee===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor));let K={};K.attribute=ee,ee&&ee.data&&(K.data=ee.data),D[X]=K,z++}r.attributes=D,r.attributesNum=z,r.index=B}function x(){let L=r.newAttributes;for(let O=0,P=L.length;O<P;O++)L[O]=0}function p(L){m(L,0)}function m(L,O){let P=r.newAttributes,B=r.enabledAttributes,D=r.attributeDivisors;P[L]=1,B[L]===0&&(i.enableVertexAttribArray(L),B[L]=1),D[L]!==O&&(i.vertexAttribDivisor(L,O),D[L]=O)}function v(){let L=r.newAttributes,O=r.enabledAttributes;for(let P=0,B=O.length;P<B;P++)O[P]!==L[P]&&(i.disableVertexAttribArray(P),O[P]=0)}function T(L,O,P,B,D,k,z){z===!0?i.vertexAttribIPointer(L,O,P,D,k):i.vertexAttribPointer(L,O,P,B,D,k)}function M(L,O,P,B){x();let D=B.attributes,k=P.getAttributes(),z=O.defaultAttributeValues;for(let J in k){let X=k[J];if(X.location>=0){let Z=D[J];if(Z===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let ee=Z.normalized,K=Z.itemSize,_e=e.get(Z);if(_e===void 0)continue;let V=_e.buffer,re=_e.type,de=_e.bytesPerElement,De=re===i.INT||re===i.UNSIGNED_INT||Z.gpuType===Eo;if(Z.isInterleavedBufferAttribute){let fe=Z.data,Pe=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,ht=Z.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Ue=0;Ue<X.locationSize;Ue++)m(X.location+Ue,fe.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ue=0;Ue<X.locationSize;Ue++)p(X.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Ue=0;Ue<X.locationSize;Ue++)T(X.location+Ue,K/X.locationSize,re,ee,Pe*de,(ht+K/X.locationSize*Ue)*de,De)}else{if(Z.isInstancedBufferAttribute){for(let fe=0;fe<X.locationSize;fe++)m(X.location+fe,Z.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let fe=0;fe<X.locationSize;fe++)p(X.location+fe);i.bindBuffer(i.ARRAY_BUFFER,V);for(let fe=0;fe<X.locationSize;fe++)T(X.location+fe,K/X.locationSize,re,ee,K*de,K/X.locationSize*fe*de,De)}}else if(z!==void 0){let ee=z[J];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(X.location,ee);break;case 3:i.vertexAttrib3fv(X.location,ee);break;case 4:i.vertexAttrib4fv(X.location,ee);break;default:i.vertexAttrib1fv(X.location,ee)}}}}v()}function A(){C();for(let L in n){let O=n[L];for(let P in O){let B=O[P];for(let D in B){let k=B[D];for(let z in k)h(k[z].object),delete k[z];delete B[D]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let P in O){let B=O[P];for(let D in B){let k=B[D];for(let z in k)h(k[z].object),delete k[z];delete B[D]}}delete n[L.id]}function g(L){for(let O in n){let P=n[O];for(let B in P){let D=P[B];if(D[L.id]===void 0)continue;let k=D[L.id];for(let z in k)h(k[z].object),delete k[z];delete D[L.id]}}}function E(L){for(let O in n){let P=n[O],B=L.isInstancedMesh===!0?L.id:0,D=P[B];if(D!==void 0){for(let k in D){let z=D[k];for(let J in z)h(z[J].object),delete z[J];delete D[k]}delete P[B],Object.keys(P).length===0&&delete n[O]}}}function C(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function E0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function T0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Pn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let E=g===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==en&&g!==Jt&&!E&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ve("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:M,maxSamples:A,samples:S}}function A0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Tn,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let _=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,T=v*4,M=m.clippingState||null;l.value=M,M=h(_,d,T,f);for(let A=0;A!==T;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,_){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,_!==!0||p===null){let m=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,M=f;T!==x;++T,M+=4)a.copy(u[T]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var id=256,w0=3,R0=20,bd=256,Ed=16,C0=3,I0=new N,P0=new ke,Us=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=I0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(P0));let p=new Cs(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=_,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(id,qr(e))}_fromTexture(e,t){e.mapping===ti||e.mapping===mi?this._setSize(e.image.length===0?id:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ul(e,!1,!1),n=Math.log2(e)-w0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ul(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=L0(),this._integrationMaterial=N0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ed);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-C0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(bd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=D0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function L0(){return Fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bd}u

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
	`)}function N0(){return Fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ed}},`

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
	`)}function D0(){return Fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R0}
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
	`)}function U0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Br||f===zr)if(e.has(d)){let _=e.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let x=new Kr(_.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,_=f===Br||f===zr,x=f===ti||f===mi;if(_||x){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Us(i)),p=_?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return _&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Us(i)),p=_?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Br?d.mapping=ti:f===zr&&(d.mapping=mi),d}function l(d){let f=0,_=6;for(let x=0;x<_;x++)d[x]!==void 0&&f++;return f===_}function c(d){let f=d.target;f.removeEventListener("dispose",c);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function F0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&cn("WebGLRenderer: "+n+" extension not supported."),s}}}function O0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let x=r.get(_);x&&(e.remove(x),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(_){let x=_.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function u(_){let x=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,T=p.count>=65535?_s:gs,M=new T(Math.ceil(v/3)*6,1),A=M.array;if(x!==null){let g=x.array;m=x.version;for(let E=0,C=0;E<v;E+=3){let w=g[E+0],L=g[E+1],O=g[E+2];A[C++]=w,A[C++]=L,A[C++]=L,A[C++]=O,A[C++]=O,A[C++]=w}}else{m=p.version;for(let g=0,E=0;g<v;g+=3){let C=g+0,w=g+1,L=g+2;A[E++]=C,A[E++]=w,A[E++]=w,A[E++]=L,A[E++]=L,A[E++]=C}}M.version=m;let S=r.get(_);S&&e.remove(S),r.set(_,M)}function d(_){let x=r.get(_);if(x){let p=_.index;p!==null&&x.version<p.version&&u(_)}else u(_);return r.get(_)}function f(){for(let _ in s){let x=s[_].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function B0(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function z0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function k0(i,e,t){let n=new WeakMap,s=new mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let C=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;f===!0&&(T=1),_===!0&&(T=2),x===!0&&(T=3);let M=o.attributes.position.count*T,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*A*4*u),g=new or(S,M,A,u);g.type=Jt,g.needsUpdate=!0;let E=T*4;for(let w=0;w<u;w++){let L=p[w],O=m[w],P=v[w],B=M*A*4*w;for(let D=0;D<L.count;D++){let k=D*E;f===!0&&(s.fromBufferAttribute(L,D),S[B+k+0]=s.x,S[B+k+1]=s.y,S[B+k+2]=s.z,S[B+k+3]=0),_===!0&&(s.fromBufferAttribute(O,D),S[B+k+4]=s.x,S[B+k+5]=s.y,S[B+k+6]=s.z,S[B+k+7]=0),x===!0&&(s.fromBufferAttribute(P,D),S[B+k+8]=s.x,S[B+k+9]=s.y,S[B+k+10]=s.z,S[B+k+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new ce(M,A)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function V0(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var G0={[dc]:"LINEAR_TONE_MAPPING",[fc]:"REINHARD_TONE_MAPPING",[pc]:"CINEON_TONE_MAPPING",[mc]:"ACES_FILMIC_TONE_MAPPING",[_c]:"AGX_TONE_MAPPING",[Or]:"NEUTRAL_TONE_MAPPING",[gc]:"CUSTOM_TONE_MAPPING"};function H0(i,e,t,n,s,r){let a=new sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Tt;h.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new lt([0,2,0,0,2,0],2));let u=new oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new dt(h,u),f=new Ur(-1,1,1,-1,0,1),_=null,x=null,p=!1,m,v=null,T=[],M=!1,A=performance.now();this.setSize=function(S,g){a.setSize(S,g),o!==null&&o.setSize(S,g),l!==null&&l.setSize(S,g);for(let E=0;E<T.length;E++){let C=T[E];C.setSize&&C.setSize(S,g)}},this.setEffects=function(S){T=S,M=T.length>0&&T[0].isRenderPass===!0;let g=a.width,E=a.height;T.length>0&&o===null&&(o=new sn(g,E,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new sn(g,E,{type:In,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&T.some(w=>w.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new ei(g,E),r===!0&&(c.format=Hn,c.type=Vi)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let w=0;w<T.length;w++){let L=T[w];L.setSize&&L.setSize(g,E),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(S,g){if(p||S.toneMapping===Gn&&T.length===0)return!1;if(v=g,g!==null){let E=g.width,C=g.height;(a.width!==E||a.height!==C)&&this.setSize(E,C)}return M===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Gn,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=m,p=!0;let g=performance.now(),E=(g-A)/1e3;A=g;let C=a,w=o;for(let L=0;L<T.length;L++){let O=T[L];O.enabled!==!1&&(O.render(S,w,C,E),O.needsSwap!==!1&&(C=w,w=w===o?l:o))}if(_!==S.outputColorSpace||x!==S.toneMapping){_=S.outputColorSpace,x=S.toneMapping,u.defines={},it.getTransfer(_)===ut&&(u.defines.SRGB_TRANSFER="");let L=G0[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(v),S.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Td=new Zt,Ad=new ei(1,1),wd=new mr(1),Rd=new or,Cd=new Qa,Id=new pr,sd=[],rd=[],ad=new Float32Array(16),od=new Float32Array(9),ld=new Float32Array(4);function Os(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=sd[s];if(r===void 0&&(r=new Float32Array(s),sd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fl(i,e){let t=rd[e];t===void 0&&(t=new Int32Array(e),rd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function W0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function X0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function Z0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Lt(t,n))return;ld.set(n),i.uniformMatrix2fv(this.addr,!1,ld),Nt(t,n)}}function J0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Lt(t,n))return;od.set(n),i.uniformMatrix3fv(this.addr,!1,od),Nt(t,n)}}function K0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Lt(t,n))return;ad.set(n),i.uniformMatrix4fv(this.addr,!1,ad),Nt(t,n)}}function $0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function Q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function t_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function i_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function pl(i){return i.version===0&&(i.compareFunction=Rc,i.needsUpdate=!0),i}function r_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=pl(Ad):r=Td,t.setTexture2D(e||r,s)}function a_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Cd,s)}function o_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=pl(wd):r=Id,t.setTextureCube(e||r,s)}function l_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Rd,s)}function c_(i){switch(i){case 5126:return W0;case 35664:return X0;case 35665:return Y0;case 35666:return q0;case 35674:return Z0;case 35675:return J0;case 35676:return K0;case 5124:case 35670:return $0;case 35667:case 35671:return j0;case 35668:case 35672:return Q0;case 35669:case 35673:return e_;case 5125:return t_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return l_}}function h_(i,e){i.uniform1fv(this.addr,e)}function u_(i,e){let t=Os(e,this.size,2);i.uniform2fv(this.addr,t)}function d_(i,e){let t=Os(e,this.size,3);i.uniform3fv(this.addr,t)}function f_(i,e){let t=Os(e,this.size,4);i.uniform4fv(this.addr,t)}function p_(i,e){let t=Os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function m_(i,e){let t=Os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function g_(i,e){let t=Os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function __(i,e){i.uniform1iv(this.addr,e)}function x_(i,e){i.uniform2iv(this.addr,e)}function v_(i,e){i.uniform3iv(this.addr,e)}function y_(i,e){i.uniform4iv(this.addr,e)}function M_(i,e){i.uniform1uiv(this.addr,e)}function S_(i,e){i.uniform2uiv(this.addr,e)}function b_(i,e){i.uniform3uiv(this.addr,e)}function E_(i,e){i.uniform4uiv(this.addr,e)}function T_(i,e,t){let n=this.cache,s=e.length,r=fl(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=pl(Ad):a=Td;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function A_(i,e,t){let n=this.cache,s=e.length,r=fl(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Cd,r[a])}function w_(i,e,t){let n=this.cache,s=e.length,r=fl(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=pl(wd):a=Id;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function R_(i,e,t){let n=this.cache,s=e.length,r=fl(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Rd,r[a])}function C_(i){switch(i){case 5126:return h_;case 35664:return u_;case 35665:return d_;case 35666:return f_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return __;case 35667:case 35671:return x_;case 35668:case 35672:return v_;case 35669:case 35673:return y_;case 5125:return M_;case 36294:return S_;case 36295:return b_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return R_}}var Gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=c_(t.type)}},Hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C_(t.type)}},Wc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},zc=/(\w+)(\])?(\[|\.)?/g;function cd(i,e){i.seq.push(e),i.map[e.id]=e}function I_(i,e,t){let n=i.name,s=n.length;for(zc.lastIndex=0;;){let r=zc.exec(n),a=zc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){cd(t,c===void 0?new Gc(o,i,e):new Hc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Wc(o),cd(t,u)),t=u}}}var Ds=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);I_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function hd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var P_=37297,L_=0;function N_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ud=new Ye;function D_(i){it._getMatrix(ud,it.workingColorSpace,i);let e=`mat3( ${ud.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case sr:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+N_(i.getShaderSource(e),o)}else return r}function U_(i,e){let t=D_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var F_={[dc]:"Linear",[fc]:"Reinhard",[pc]:"Cineon",[mc]:"ACESFilmic",[_c]:"AgX",[Or]:"Neutral",[gc]:"Custom"};function O_(i,e){let t=F_[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cl=new N;function B_(){it.getLuminanceCoefficients(cl);let i=cl.x.toFixed(4),e=cl.y.toFixed(4),t=cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function k_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function V_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Jr(i){return i!==""}function fd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(i){return i.replace(G_,H_)}function H_(i,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xc(t)}var W_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(i){return i.replace(W_,X_)}function X_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Y_={[Fi]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function q_(i){return Y_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Z_={[mi]:"ENVMAP_MODE_REFRACTION"};function J_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Z_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K_={[So]:"ENVMAP_BLENDING_MULTIPLY",[Iu]:"ENVMAP_BLENDING_MIX",[Pu]:"ENVMAP_BLENDING_ADD"};function $_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":K_[i.combine]||"ENVMAP_BLENDING_NONE"}function j_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=q_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=J_(t),u=$_(t),d=z_(t),f=k_(r),_=s.createProgram(),x,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Jr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Jr).join(`
`),p.length>0&&(p+=`
`)):(x=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),p=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?et.tonemapping_pars_fragment:"",t.toneMapping!==Gn?O_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,U_("linearToOutputTexel",t.outputColorSpace),B_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jr).join(`
`)),a=Xc(a),a=fd(a,t),a=pd(a,t),o=Xc(o),o=fd(o,t),o=pd(o,t),a=md(a),o=md(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+x+a,T=m+p+o,M=hd(s,s.VERTEX_SHADER,v),A=hd(s,s.FRAGMENT_SHADER,T);s.attachShader(_,M),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(w){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(A)||"",B=L.trim(),D=O.trim(),k=P.trim(),z=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,A);else{let X=dd(s,M,"vertex"),Z=dd(s,A,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+B+`
`+X+`
`+Z)}else B!==""?Ve("WebGLProgram: Program Info Log:",B):(D===""||k==="")&&(J=!1);J&&(w.diagnostics={runnable:z,programLog:B,vertexShader:{log:D,prefix:x},fragmentShader:{log:k,prefix:p}})}s.deleteShader(M),s.deleteShader(A),g=new Ds(s,_),E=V_(s,_)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(_,P_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=A,this}var Q_=0,Yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qc(e),t.set(e,n)),n}},qc=class{constructor(e){this.id=Q_++,this.code=e,this.usedTimes=0}};function ex(i){return i===gi||i===Wr||i===Xr}function tx(i,e,t,n,s,r){let a=new lr,o=new Yc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,E,C,w,L,O){let P=w.fog,B=L.geometry,D=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=e.get(g.envMap||D,k),J=d[g.type],X=n.precision;g.precision!==null&&(X=n.getMaxPrecision(g.precision),X!==g.precision&&Ve("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let Z=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ee=Z!==void 0?Z.length:0,K=0;B.morphAttributes.position!==void 0&&(K=1),B.morphAttributes.normal!==void 0&&(K=2),B.morphAttributes.color!==void 0&&(K=3);let _e,V,re,de;if(J){let Ee=Xn[J];_e=Ee.vertexShader,V=Ee.fragmentShader}else{_e=g.vertexShader,V=g.fragmentShader;let Ee=o.getVertexShaderStage(g),Qe=o.getFragmentShaderStage(g);o.update(g,Ee,Qe),re=Ee.id,de=Qe.id}let De=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Pe=L.isInstancedMesh===!0,ht=L.isBatchedMesh===!0,Ue=!!g.map,Xe=!!g.matcap,je=!!z,ne=je&&z.isPMREMTexture===!0,he=!!g.aoMap,Y=!!g.lightMap,ie=!!g.bumpMap&&g.wireframe===!1,se=!!g.normalMap,Se=!!g.displacementMap,we=!!g.emissiveMap,Oe=!!g.metalnessMap,Je=!!g.roughnessMap,st=g.anisotropy>0,U=g.clearcoat>0,Mt=g.diffuseRoughness>0,qe=g.dispersion>0,ft=g.retroreflectivity>0,pe=g.iridescence>0,At=g.sheen>0,Be=g.transmission>0,We=st&&!!g.anisotropyMap,R=U&&!!g.clearcoatMap,y=U&&!!g.clearcoatNormalMap,G=U&&!!g.clearcoatRoughnessMap,ae=Mt&&!!g.diffuseRoughnessMap,te=pe&&!!g.iridescenceMap,me=pe&&!!g.iridescenceThicknessMap,xe=At&&!!g.sheenColorMap,j=At&&!!g.sheenRoughnessMap,Q=!!g.specularMap,ge=!!g.specularColorMap,Re=!!g.specularIntensityMap,I=Be&&!!g.transmissionMap,$=Be&&!!g.thicknessMap,oe=!!g.gradientMap,ue=!!g.alphaMap,Me=g.alphaTest>0,be=!!g.alphaHash,Ge=!!g.extensions,le=Gn;g.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(le=i.toneMapping);let Ke=ne?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ne={shaderID:J,shaderType:g.type,shaderName:g.name,vertexShader:_e,fragmentShader:V,defines:g.defines,customVertexShaderID:re,customFragmentShaderID:de,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:ht,batchingColor:ht&&L._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&L.instanceColor!==null,instancingMorph:Pe&&L.morphTexture!==null,outputColorSpace:De===null?i.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ue,matcap:Xe,envMap:je,envMapMode:je&&z.mapping,envMapPMREM:ne,envMapMaxLod:ne?Ke.length-1:null,envMapSize:ne?Ke[0].width:null,aoMap:he,lightMap:Y,bumpMap:ie,normalMap:se,displacementMap:Se,emissiveMap:we,normalMapObjectSpace:se&&g.normalMapType===Du,normalMapTangentSpace:se&&g.normalMapType===Yr,packedNormalMap:se&&g.normalMapType===Yr&&ex(g.normalMap.format),metalnessMap:Oe,roughnessMap:Je,anisotropy:st,anisotropyMap:We,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:Mt,diffuseRoughnessMap:ae,dispersion:qe,retroreflection:ft,iridescence:pe,iridescenceMap:te,iridescenceThicknessMap:me,sheen:At,sheenColorMap:xe,sheenRoughnessMap:j,specularMap:Q,specularColorMap:ge,specularIntensityMap:Re,transmission:Be,transmissionMap:I,thicknessMap:$,gradientMap:oe,opaque:g.transparent===!1&&g.blending===Ps&&g.alphaToCoverage===!1,alphaMap:ue,alphaTest:Me,alphaHash:be,combine:g.combine,mapUv:Ue&&f(g.map.channel),aoMapUv:he&&f(g.aoMap.channel),lightMapUv:Y&&f(g.lightMap.channel),bumpMapUv:ie&&f(g.bumpMap.channel),normalMapUv:se&&f(g.normalMap.channel),displacementMapUv:Se&&f(g.displacementMap.channel),emissiveMapUv:we&&f(g.emissiveMap.channel),metalnessMapUv:Oe&&f(g.metalnessMap.channel),roughnessMapUv:Je&&f(g.roughnessMap.channel),anisotropyMapUv:We&&f(g.anisotropyMap.channel),clearcoatMapUv:R&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:me&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(g.sheenRoughnessMap.channel),specularMapUv:Q&&f(g.specularMap.channel),specularColorMapUv:ge&&f(g.specularColorMap.channel),specularIntensityMapUv:Re&&f(g.specularIntensityMap.channel),transmissionMapUv:I&&f(g.transmissionMap.channel),thicknessMapUv:$&&f(g.thicknessMap.channel),alphaMapUv:ue&&f(g.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(se||st),vertexNormals:!!B.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(Ue||ue),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||B.attributes.normal===void 0&&se===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:K,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Ue&&g.map.isVideoTexture===!0&&it.getTransfer(g.map.colorSpace)===ut,decodeVideoTextureEmissive:we&&g.emissiveMap.isVideoTexture===!0&&it.getTransfer(g.emissiveMap.colorSpace)===ut,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Qt,flipSided:g.side===Bt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ge&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&g.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function x(g){let E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)E.push(C),E.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(p(E,g),m(E,g)),E.push(g.customProgramCacheKey),E.join()}function p(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function m(g,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let E=d[g.type],C;if(E){let w=Xn[E];C=$u.clone(w.uniforms)}else C=g.uniforms;return C}function T(g,E){let C=h.get(E);return C!==void 0?++C.usedTimes:(C=new j_(i,E,g,s),c.push(C),h.set(E,C)),C}function M(g){if(--g.usedTimes===0){let E=c.indexOf(g);c[E]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function S(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:v,acquireProgram:T,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:S}}function nx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ix(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function _d(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,_,x,p,m){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:_,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:m},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=_,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=p,v.group=m),e++,v}function l(d,f,_,x,p,m,v){v.reversedDepth===!0&&(p=-p);let T=o(d,f,_,x,p,m);_.transmission>0?n.push(T):_.transparent===!0?s.push(T):t.push(T)}function c(d,f,_,x,p,m){let v=o(d,f,_,x,p,m);_.transmission>0?n.unshift(v):_.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||ix),n.length>1&&n.sort(f||_d),s.length>1&&s.sort(f||_d)}function u(){for(let d=e,f=i.length;d<f;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function sx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new xd,i.set(n,[a])):s>=r.length?(a=new xd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function rx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new ke};break;case"SpotLight":t={position:new N,direction:new N,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function ax(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ox=0;function lx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function cx(i){let e=new rx,t=ax(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new ot,a=new ot;function o(c){let h=0,u=0,d=0,f=0,_=0,x=0,p=0,m=0,v=0,T=0,M=0,A=0,S=0,g=0,E=0,C=0;c.sort(lx);for(let L=0,O=c.length;L<O;L++){let P=c[L],B=P.color,D=P.intensity,k=P.distance,z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===gi?z=P.shadow.map.texture:z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*D,u+=B.g*D,d+=B.b*D;else if(P.isSunLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,Z=t.get(P);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[_]=Z,n.sunShadowMap[_]=z;let ee=X.getViewportCount();for(let K=0;K<ee;K++)n.sunShadowMatrix[x+K]=X.getMatrix(K),n.sunShadowCascade[x+K]=X._cascadeData[K];x+=ee,_++}n.sun[f]=J,f++}else if(P.isDirectionalLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,Z=t.get(P);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=P.shadow.matrix,A++}n.directional[p]=J,p++}else if(P.isSpotLight){let J=e.get(P);J.position.setFromMatrixPosition(P.matrixWorld),J.color.copy(B).multiplyScalar(D),J.distance=k,J.coneCos=Math.cos(P.angle),J.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),J.decay=P.decay,n.spot[v]=J;let X=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,X.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=X.matrix,P.castShadow){let Z=t.get(P);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,n.spotShadow[v]=Z,n.spotShadowMap[v]=z,g++}v++}else if(P.isRectAreaLight){let J=e.get(P);J.color.copy(B).multiplyScalar(D),J.halfWidth.set(P.width*.5,0,0),J.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=J,T++}else if(P.isPointLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),J.distance=P.distance,J.decay=P.decay,P.castShadow){let X=P.shadow,Z=t.get(P);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,Z.shadowCameraNear=X.camera.near,Z.shadowCameraFar=X.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=P.shadow.matrix,S++}n.point[m]=J,m++}else if(P.isHemisphereLight){let J=e.get(P);J.skyColor.copy(P.color).multiplyScalar(D),J.groundColor.copy(P.groundColor).multiplyScalar(D),n.hemi[M]=J,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let w=n.hash;(w.sunLength!==f||w.directionalLength!==p||w.pointLength!==m||w.spotLength!==v||w.rectAreaLength!==T||w.hemiLength!==M||w.numSunShadows!==_||w.numDirectionalShadows!==A||w.numPointShadows!==S||w.numSpotShadows!==g||w.numSpotMaps!==E)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=T,n.point.length=m,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,w.sunLength=f,w.directionalLength=p,w.pointLength=m,w.spotLength=v,w.rectAreaLength=T,w.hemiLength=M,w.numSunShadows=_,w.numDirectionalShadows=A,w.numPointShadows=S,w.numSpotShadows=g,w.numSpotMaps=E,n.version=ox++)}function l(c,h){let u=0,d=0,f=0,_=0,x=0,p=0,m=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let M=c[v];if(M.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(M.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),_++}else if(M.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function vd(i){let e=new cx(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function hx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new vd(i),e.set(s,[o])):r>=a.length?(o=new vd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dx=`uniform sampler2D shadow_pass;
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
}`,fx=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],px=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],yd=new ot,Zr=new N,kc=new N;function mx(i,e,t){let n=new ci,s=new ce,r=new ce,a=new mt,o=new lo,l=new co,c={},h=t.maxTextureSize,u={[pi]:Bt,[Bt]:pi,[Qt]:Qt},d=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:ux,fragmentShader:dx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new Tt;_.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new dt(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fi;let m=this.type;this.render=function(S,g,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===uu&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fi);let C=i.getRenderTarget(),w=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Oi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=m!==this.type;P&&g.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(D=>D.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,D=S.length;B<D;B++){let k=S[B],z=k.shadow;if(z===void 0){Ve("WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let J=z.getFrameExtents();s.multiply(J),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,z.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||P===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Is){if(k.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new sn(s.x,s.y,{format:gi,type:In,minFilter:qt,magFilter:qt,generateMipmaps:!1}),z.map.texture.name=k.name+".shadowMap",z.map.depthTexture=new ei(s.x,s.y,Jt),z.map.depthTexture.name=k.name+".shadowMapDepth",z.map.depthTexture.format=Fn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=bt,z.map.depthTexture.magFilter=bt}else k.isPointLight?(z.map=new Kr(s.x),z.map.depthTexture=new mr(s.x,Cn)):(z.map=new sn(s.x,s.y),z.map.depthTexture=new ei(s.x,s.y,Cn)),z.map.depthTexture.name=k.name+".shadowMap",z.map.depthTexture.format=Fn,this.type===Fi?(z.map.depthTexture.compareFunction=X?wc:Ac,z.map.depthTexture.minFilter=qt,z.map.depthTexture.magFilter=qt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=bt,z.map.depthTexture.magFilter=bt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Z=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();k.isPointLight!==!0&&z.updateMatrices(k,E);let ee=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:E.layers;for(let K=0;K<Z;K++){let _e=z.getCamera(K);if(k.isPointLight){let V=z.camera,re=z.matrix,de=k.distance||V.far;de!==V.far&&(V.far=de,V.updateProjectionMatrix()),Zr.setFromMatrixPosition(k.matrixWorld),V.position.copy(Zr),kc.copy(V.position),kc.add(fx[K]),V.up.copy(px[K]),V.lookAt(kc),V.updateMatrixWorld(),re.makeTranslation(-Zr.x,-Zr.y,-Zr.z),yd.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),z._frustum.setFromProjectionMatrix(yd,V.coordinateSystem,V.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,K),i.clear();else{K===0&&(i.setRenderTarget(z.map),i.clear());let V=z.getViewport(K);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),O.viewport(a)}n=z.getFrustum(K),M(g,E,_e,k,ee,this.type)}z.isPointLightShadow!==!0&&this.type===Is&&v(z,E),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(C,w,L)};function v(S,g){let E=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new sn(s.x,s.y,{format:gi,type:In}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,E,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,E,f,x,null)}function T(S,g,E,C){let w=null,L=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)w=L;else if(w=E.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let O=w.uuid,P=g.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let D=B[P];D===void 0&&(D=w.clone(),B[P]=D,g.addEventListener("dispose",A)),w=D}if(w.visible=g.visible,w.wireframe=g.wireframe,C===Is?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:u[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let O=i.properties.get(w);O.light=E}return w}function M(S,g,E,C,w,L){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===Is)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let B=e.update(S),D=S.material;if(Array.isArray(D)){let k=B.groups;for(let z=0,J=k.length;z<J;z++){let X=k[z],Z=D[X.materialIndex];if(Z&&Z.visible){let ee=T(S,Z,C,L);S.onBeforeShadow(i,S,g,E,B,ee,X),i.renderBufferDirect(E,null,B,ee,S,X),S.onAfterShadow(i,S,g,E,B,ee,X)}}}else if(D.visible){let k=T(S,D,C,L);S.onBeforeShadow(i,S,g,E,B,k,null),i.renderBufferDirect(E,null,B,k,S,null),S.onAfterShadow(i,S,g,E,B,k,null)}}let P=S.children;for(let B=0,D=P.length;B<D;B++)M(P[B],g,E,C,w,L)}function A(S){S.target.removeEventListener("dispose",A);for(let E in c){let C=c[E],w=S.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function gx(i,e){function t(){let I=!1,$=new mt,oe=null,ue=new mt(0,0,0,0);return{setMask:function(Me){oe!==Me&&!I&&(i.colorMask(Me,Me,Me,Me),oe=Me)},setLocked:function(Me){I=Me},setClear:function(Me,be,Ge,le,Ke){Ke===!0&&(Me*=le,be*=le,Ge*=le),$.set(Me,be,Ge,le),ue.equals($)===!1&&(i.clearColor(Me,be,Ge,le),ue.copy($))},reset:function(){I=!1,oe=null,ue.set(-1,0,0,0)}}}function n(){let I=!1,$=!1,oe=null,ue=null,Me=null;return{setReversed:function(be){if($!==be){let Ge=e.get("EXT_clip_control");be?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),$=be;let le=Me;Me=null,this.setClear(le)}},getReversed:function(){return $},setTest:function(be){be?fe(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(be){oe!==be&&!I&&(i.depthMask(be),oe=be)},setFunc:function(be){if($&&(be=Wu[be]),ue!==be){switch(be){case Ga:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case cs:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=be}},setLocked:function(be){I=be},setClear:function(be){Me!==be&&(Me=be,$&&(be=1-be),i.clearDepth(be))},reset:function(){I=!1,oe=null,ue=null,Me=null,$=!1}}}function s(){let I=!1,$=null,oe=null,ue=null,Me=null,be=null,Ge=null,le=null,Ke=null;return{setTest:function(Ne){I||(Ne?fe(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(Ne){$!==Ne&&!I&&(i.stencilMask(Ne),$=Ne)},setFunc:function(Ne,Ee,Qe){(oe!==Ne||ue!==Ee||Me!==Qe)&&(i.stencilFunc(Ne,Ee,Qe),oe=Ne,ue=Ee,Me=Qe)},setOp:function(Ne,Ee,Qe){(be!==Ne||Ge!==Ee||le!==Qe)&&(i.stencilOp(Ne,Ee,Qe),be=Ne,Ge=Ee,le=Qe)},setLocked:function(Ne){I=Ne},setClear:function(Ne){Ke!==Ne&&(i.clearStencil(Ne),Ke=Ne)},reset:function(){I=!1,$=null,oe=null,ue=null,Me=null,be=null,Ge=null,le=null,Ke=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,_=[],x=null,p=!1,m=null,v=null,T=null,M=null,A=null,S=null,g=null,E=new ke(0,0,0),C=0,w=!1,L=null,O=null,P=null,B=null,D=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=J>=2);let Z=null,ee={},K=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),V=new mt().fromArray(K),re=new mt().fromArray(_e);function de(I,$,oe,ue){let Me=new Uint8Array(4),be=i.createTexture();i.bindTexture(I,be),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<oe;Ge++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D($+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return be}let De={};De[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),De[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),De[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),a.setFunc(cs),se(!1),Se(oc),fe(i.CULL_FACE),Y(Oi);function fe(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Pe(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function ht(I,$){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[I]===$?!1:(i.bindFramebuffer(I,$),d[I]=$,!0)}function Ue(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function Xe(I,$){let oe=_,ue=!1;if(I){oe=f.get($),oe===void 0&&(oe=[],f.set($,oe));let Me=I.textures;if(oe.length!==Me.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Ge=Me.length;be<Ge;be++)oe[be]=i.COLOR_ATTACHMENT0+be;oe.length=Me.length,ue=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,ue=!0);ue&&i.drawBuffers(oe)}function je(I){return x!==I?(i.useProgram(I),x=I,!0):!1}let ne={[zi]:i.FUNC_ADD,[fu]:i.FUNC_SUBTRACT,[pu]:i.FUNC_REVERSE_SUBTRACT};ne[mu]=i.MIN,ne[gu]=i.MAX;let he={[_u]:i.ZERO,[xu]:i.ONE,[vu]:i.SRC_COLOR,[hc]:i.SRC_ALPHA,[Tu]:i.SRC_ALPHA_SATURATE,[bu]:i.DST_COLOR,[Mu]:i.DST_ALPHA,[yu]:i.ONE_MINUS_SRC_COLOR,[uc]:i.ONE_MINUS_SRC_ALPHA,[Eu]:i.ONE_MINUS_DST_COLOR,[Su]:i.ONE_MINUS_DST_ALPHA,[Au]:i.CONSTANT_COLOR,[wu]:i.ONE_MINUS_CONSTANT_COLOR,[Ru]:i.CONSTANT_ALPHA,[Cu]:i.ONE_MINUS_CONSTANT_ALPHA};function Y(I,$,oe,ue,Me,be,Ge,le,Ke,Ne){if(I===Oi){p===!0&&(Pe(i.BLEND),p=!1);return}if(p===!1&&(fe(i.BLEND),p=!0),I!==du){if(I!==m||Ne!==w){if((v!==zi||A!==zi)&&(i.blendEquation(i.FUNC_ADD),v=zi,A=zi),Ne)switch(I){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bi:i.blendFunc(i.ONE,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",I);break}else switch(I){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lc:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cc:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",I);break}T=null,M=null,S=null,g=null,E.set(0,0,0),C=0,m=I,w=Ne}return}Me=Me||$,be=be||oe,Ge=Ge||ue,($!==v||Me!==A)&&(i.blendEquationSeparate(ne[$],ne[Me]),v=$,A=Me),(oe!==T||ue!==M||be!==S||Ge!==g)&&(i.blendFuncSeparate(he[oe],he[ue],he[be],he[Ge]),T=oe,M=ue,S=be,g=Ge),(le.equals(E)===!1||Ke!==C)&&(i.blendColor(le.r,le.g,le.b,Ke),E.copy(le),C=Ke),m=I,w=!1}function ie(I,$){I.side===Qt?Pe(i.CULL_FACE):fe(i.CULL_FACE);let oe=I.side===Bt;$&&(oe=!oe),se(oe),I.blending===Ps&&I.transparent===!1?Y(Oi):Y(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ue=I.stencilWrite;o.setTest(ue),ue&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Oe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function Se(I){I!==cu?(fe(i.CULL_FACE),I!==O&&(I===oc?i.cullFace(i.BACK):I===hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),O=I}function we(I){I!==P&&(z&&i.lineWidth(I),P=I)}function Oe(I,$,oe){I?(fe(i.POLYGON_OFFSET_FILL),(B!==$||D!==oe)&&(B=$,D=oe,a.getReversed()&&($=-$,oe=-oe),i.polygonOffset($,oe))):Pe(i.POLYGON_OFFSET_FILL)}function Je(I){I?fe(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function st(I){I===void 0&&(I=i.TEXTURE0+k-1),Z!==I&&(i.activeTexture(I),Z=I)}function U(I,$,oe){oe===void 0&&(Z===null?oe=i.TEXTURE0+k-1:oe=Z);let ue=ee[oe];ue===void 0&&(ue={type:void 0,texture:void 0},ee[oe]=ue),(ue.type!==I||ue.texture!==$)&&(Z!==oe&&(i.activeTexture(oe),Z=oe),i.bindTexture(I,$||De[I]),ue.type=I,ue.texture=$)}function Mt(){let I=ee[Z];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function qe(){try{i.compressedTexImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function pe(){try{i.texSubImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function At(){try{i.texSubImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function R(){try{i.texStorage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function y(){try{i.texStorage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function G(){try{i.texImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function ae(){try{i.texImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function te(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function me(I,$){u[I]!==$&&(i.pixelStorei(I,$),u[I]=$)}function xe(I){V.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),V.copy(I))}function j(I){re.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),re.copy(I))}function Q(I,$){let oe=c.get($);oe===void 0&&(oe=new WeakMap,c.set($,oe));let ue=oe.get(I);ue===void 0&&(ue=i.getUniformBlockIndex($,I.name),i.uniformBlockBinding($,ue,ue),oe.set(I,ue))}function ge(I,$,oe){let Me=c.get($).get(I);l[Me]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,oe),l[Me]=oe)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,ee={},d={},l={},f=new WeakMap,_=[],x=null,p=!1,m=null,v=null,T=null,M=null,A=null,S=null,g=null,E=new ke(0,0,0),C=0,w=!1,L=null,O=null,P=null,B=null,D=null,V.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Pe,bindFramebuffer:ht,getBoundFramebuffer:Ue,drawBuffers:Xe,useProgram:je,setBlending:Y,setMaterial:ie,setFlipSided:se,setCullFace:Se,setLineWidth:we,setPolygonOffset:Oe,setScissorTest:Je,activeTexture:st,bindTexture:U,unbindTexture:Mt,compressedTexImage2D:qe,compressedTexImage3D:ft,texImage2D:G,texImage3D:ae,pixelStorei:me,getParameter:te,updateUBOMapping:Q,uniformBlockBinding:ge,texStorage2D:R,texStorage3D:y,texSubImage2D:pe,texSubImage3D:At,compressedTexSubImage2D:Be,compressedTexSubImage3D:We,scissor:xe,viewport:j,reset:Re}}function _x(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u=new Set,d,f=new WeakMap,_=new Set,x=new FinalizationRegistry(R=>_.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,y){return p?new OffscreenCanvas(R,y):rr("canvas")}function v(R,y,G){let ae=1,te=We(R);if((te.width>G||te.height>G)&&(ae=G/Math.max(te.width,te.height)),ae<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let me=Math.floor(ae*te.width),xe=Math.floor(ae*te.height);d===void 0&&(d=m(me,xe));let j=y?m(me,xe):d;return j.width=me,j.height=xe,j.getContext("2d").drawImage(R,0,0,me,xe),Ve("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+me+"x"+xe+")."),j}else return"data"in R&&Ve("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function T(R){return R.type===Jt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,y,G,ae,te,me=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xe;ae&&(xe=e.get("EXT_texture_norm16"),xe||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=y;if(y===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8),G===i.UNSIGNED_SHORT&&xe&&(j=xe.R16_EXT),G===i.SHORT&&xe&&(j=xe.R16_SNORM_EXT)),y===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),y===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8),G===i.UNSIGNED_SHORT&&xe&&(j=xe.RG16_EXT),G===i.SHORT&&xe&&(j=xe.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),y===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),y===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),y===i.RGB&&(G===i.UNSIGNED_SHORT&&xe&&(j=xe.RGB16_EXT),G===i.SHORT&&xe&&(j=xe.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),y===i.RGBA){let Q=me?sr:it.getTransfer(te);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=Q===ut?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&xe&&(j=xe.RGBA16_EXT),G===i.SHORT&&xe&&(j=xe.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function g(R,y){let G;return R?y===null||y===Cn||y===Vi?G=i.DEPTH24_STENCIL8:y===Jt?G=i.DEPTH32F_STENCIL8:y===Ls&&(G=i.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Cn||y===Vi?G=i.DEPTH_COMPONENT24:y===Jt?G=i.DEPTH_COMPONENT32F:y===Ls&&(G=i.DEPTH_COMPONENT16),G}function E(R,y){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==bt&&R.minFilter!==qt?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function C(R){let y=new WeakRef(R);n.get(R).__ref=y,_.add(y),x.register(R,y,y)}function w(R){let y=n.get(R).__ref;y!==void 0&&(_.delete(y),x.unregister(y))}function L(R){P(R.target)}function O(R){B(R.target)}function P(R){R.removeEventListener("dispose",L),w(R),k(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function B(R){R.removeEventListener("dispose",O),w(R),J(R)}function D(){for(let R of _){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?B(y):P(y))}_.clear(),u.clear()}function k(R){let y=n.get(R);if(y.__webglInit===void 0)return;let G=R.source,ae=f.get(G);if(ae){let te=ae[y.__cacheKey];te.usedTimes--,te.usedTimes===0&&z(R),Object.keys(ae).length===0&&f.delete(G)}n.remove(R)}function z(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let G=R.source,ae=f.get(G);delete ae[y.__cacheKey],a.memory.textures--}function J(R){let y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&P(G),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(y.__webglFramebuffer[te]))for(let me=0;me<y.__webglFramebuffer[te].length;me++)i.deleteFramebuffer(y.__webglFramebuffer[te][me]);else i.deleteFramebuffer(y.__webglFramebuffer[te]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[te])}else{if(Array.isArray(y.__webglFramebuffer))for(let te=0;te<y.__webglFramebuffer.length;te++)i.deleteFramebuffer(y.__webglFramebuffer[te]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let te=0;te<y.__webglColorRenderbuffer.length;te++)y.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[te]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ae=R.textures;for(let te=0,me=ae.length;te<me;te++){let xe=n.get(ae[te]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(ae[te])}n.remove(R)}let X=0;function Z(){X=0}function ee(){return X}function K(R){X=R}function _e(){let R=X;return R>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function V(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function re(R,y){let G=n.get(R);if(R.isVideoTexture&&At(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let ae=R.image;if(ae===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,R,y);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+y)}function de(R,y){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Y(G,R,y);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+y)}function De(R,y){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Y(G,R,y);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+y)}function fe(R,y){let G=n.get(R);if(R.version>0&&G.__version!==R.version){ie(G,R,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+y)}let Pe={[Ii]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},ht={[bt]:i.NEAREST,[bo]:i.NEAREST_MIPMAP_NEAREST,[vc]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[Lu]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},Ue={[Fu]:i.NEVER,[Rc]:i.ALWAYS,[Ou]:i.LESS,[Ac]:i.LEQUAL,[Bu]:i.EQUAL,[wc]:i.GEQUAL,[zu]:i.GREATER,[ku]:i.NOTEQUAL};function Xe(R,y){let G=y.magFilter,ae=y.minFilter;if(y.type===Jt&&y.format!==Fn&&y.format!==Hn&&e.has("OES_texture_float_linear")===!1&&((G!==bt||ae!==bt&&ae!==bo)&&cn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=bt,ae=ae!==bt&&ae!==qt&&y.mipmaps.length>0?bo:bt),i.texParameteri(R,i.TEXTURE_WRAP_S,Pe[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Pe[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Pe[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ht[G]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ht[ae]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ue[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===bt||y.minFilter!==vc&&y.minFilter!==ki||y.type===Jt&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function je(R,y){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",L),C(y));let ae=y.source,te=f.get(ae);te===void 0&&(te={},f.set(ae,te));let me=V(y);if(me!==R.__cacheKey){te[me]===void 0&&(te[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),te[me].usedTimes++;let xe=te[R.__cacheKey];xe!==void 0&&(te[R.__cacheKey].usedTimes--,xe.usedTimes===0&&z(y)),R.__cacheKey=me,R.__webglTexture=te[me].texture}return G}function ne(R,y,G){return Math.floor(Math.floor(R/G)/y)}function he(R,y,G,ae){let me=R.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,G,ae,y.data);else{me.sort((Re,I)=>Re.start-I.start);let xe=0;for(let Re=1;Re<me.length;Re++){let I=me[xe],$=me[Re],oe=I.start+I.count,ue=ne($.start,y.width,4),Me=ne(I.start,y.width,4);$.start<=oe+1&&ue===Me&&ne($.start+$.count-1,y.width,4)===ue?I.count=Math.max(I.count,$.start+$.count-I.start):(++xe,me[xe]=$)}me.length=xe+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Re=0,I=me.length;Re<I;Re++){let $=me[Re],oe=Math.floor($.start/4),ue=Math.ceil($.count/4),Me=oe%y.width,be=Math.floor(oe/y.width),Ge=ue,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,be),t.texSubImage2D(i.TEXTURE_2D,0,Me,be,Ge,le,G,ae,y.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function Y(R,y,G){let ae=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ae=i.TEXTURE_3D);let te=je(R,y),me=y.source;t.bindTexture(ae,R.__webglTexture,i.TEXTURE0+G);let xe=n.get(me);if(me.version!==xe.__version||te===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let le=it.getPrimaries(it.workingColorSpace),Ke=y.colorSpace===ni?null:it.getPrimaries(y.colorSpace),Ne=y.colorSpace===ni||le===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=v(y.image,!1,s.maxTextureSize);Q=Be(y,Q);let ge=r.convert(y.format,y.colorSpace),Re=r.convert(y.type),I=S(y.internalFormat,ge,Re,y.normalized,y.colorSpace,y.isVideoTexture);Xe(ae,y);let $,oe=y.mipmaps,ue=y.isVideoTexture!==!0,Me=xe.__version===void 0||te===!0,be=me.dataReady,Ge=E(y,Q);if(y.isDepthTexture)I=g(y.format===Hn,y.type),Me&&(ue?t.texStorage2D(i.TEXTURE_2D,1,I,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,I,Q.width,Q.height,0,ge,Re,null));else if(y.isDataTexture)if(oe.length>0){ue&&Me&&t.texStorage2D(i.TEXTURE_2D,Ge,I,oe[0].width,oe[0].height);for(let le=0,Ke=oe.length;le<Ke;le++)$=oe[le],ue?be&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,$.width,$.height,ge,Re,$.data):t.texImage2D(i.TEXTURE_2D,le,I,$.width,$.height,0,ge,Re,$.data);y.generateMipmaps=!1}else ue?(Me&&t.texStorage2D(i.TEXTURE_2D,Ge,I,Q.width,Q.height),be&&he(y,Q,ge,Re)):t.texImage2D(i.TEXTURE_2D,0,I,Q.width,Q.height,0,ge,Re,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ue&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,I,oe[0].width,oe[0].height,Q.depth);for(let le=0,Ke=oe.length;le<Ke;le++)if($=oe[le],y.format!==Pn)if(ge!==null)if(ue){if(be)if(y.layerUpdates.size>0){let Ne=Bc($.width,$.height,y.format,y.type);for(let Ee of y.layerUpdates){let Qe=$.data.subarray(Ee*Ne/$.data.BYTES_PER_ELEMENT,(Ee+1)*Ne/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Ee,$.width,$.height,1,ge,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,$.width,$.height,Q.depth,ge,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,I,$.width,$.height,Q.depth,0,$.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,$.width,$.height,Q.depth,ge,Re,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,I,$.width,$.height,Q.depth,0,ge,Re,$.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ue&&Me&&t.texStorage2D(i.TEXTURE_2D,Ge,I,oe[0].width,oe[0].height);for(let le=0,Ke=oe.length;le<Ke;le++)$=oe[le],y.format!==Pn?ge!==null?ue?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,$.width,$.height,ge,$.data):t.compressedTexImage2D(i.TEXTURE_2D,le,I,$.width,$.height,0,$.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?be&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,$.width,$.height,ge,Re,$.data):t.texImage2D(i.TEXTURE_2D,le,I,$.width,$.height,0,ge,Re,$.data)}else if(y.isDataArrayTexture)if(ue){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,I,Q.width,Q.height,Q.depth),be)if(y.layerUpdates.size>0){let le=Bc(Q.width,Q.height,y.format,y.type);for(let Ke of y.layerUpdates){let Ne=Q.data.subarray(Ke*le/Q.data.BYTES_PER_ELEMENT,(Ke+1)*le/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,Q.width,Q.height,1,ge,Re,Ne)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ge,Re,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,Q.width,Q.height,Q.depth,0,ge,Re,Q.data);else if(y.isData3DTexture)ue?(Me&&t.texStorage3D(i.TEXTURE_3D,Ge,I,Q.width,Q.height,Q.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ge,Re,Q.data)):t.texImage3D(i.TEXTURE_3D,0,I,Q.width,Q.height,Q.depth,0,ge,Re,Q.data);else if(y.isFramebufferTexture){if(Me)if(ue)t.texStorage2D(i.TEXTURE_2D,Ge,I,Q.width,Q.height);else{let le=Q.width,Ke=Q.height;for(let Ne=0;Ne<Ge;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,I,le,Ke,0,ge,Re,null),le>>=1,Ke>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==le){le.appendChild(Q),u.add(y),le.onpaint=Qe=>{let Ct=Qe.changedElements;for(let vn of u)Ct.includes(vn.image)&&(vn.needsUpdate=!0)},le.requestPaint();return}let Ke;try{Ke=le.getElementImageDefaultSize(Q)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;le.requestPaint();return}let Ne=Math.ceil(Ke.width),Ee=Math.ceil(Ke.height);if(Ne===0||Ee===0)return;(Me||R.__width!==Ne||R.__height!==Ee)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ne,Ee,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ne,R.__height=Ee),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Ne,height:Ee}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(ue&&Me){let le=We(oe[0]);t.texStorage2D(i.TEXTURE_2D,Ge,I,le.width,le.height)}for(let le=0,Ke=oe.length;le<Ke;le++)$=oe[le],ue?be&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,ge,Re,$):t.texImage2D(i.TEXTURE_2D,le,I,ge,Re,$);y.generateMipmaps=!1}else if(ue){if(Me){let le=We(Q);t.texStorage2D(i.TEXTURE_2D,Ge,I,le.width,le.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Re,Q)}else t.texImage2D(i.TEXTURE_2D,0,I,ge,Re,Q);T(y)&&y.mipmapsAutoUpdate===!0&&M(ae),xe.__version=me.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ie(R,y,G){if(y.image.length!==6)return;let ae=je(R,y),te=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let me=n.get(te);if(te.version!==me.__version||ae===!0){t.activeTexture(i.TEXTURE0+G);let xe=it.getPrimaries(it.workingColorSpace),j=y.colorSpace===ni?null:it.getPrimaries(y.colorSpace),Q=y.colorSpace===ni||xe===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ge=y.isCompressedTexture||y.image[0].isCompressedTexture,Re=y.image[0]&&y.image[0].isDataTexture,I=[];for(let Ee=0;Ee<6;Ee++)!ge&&!Re?I[Ee]=v(y.image[Ee],!0,s.maxCubemapSize):I[Ee]=Re?y.image[Ee].image:y.image[Ee],I[Ee]=Be(y,I[Ee]);let $=I[0],oe=r.convert(y.format,y.colorSpace),ue=r.convert(y.type),Me=S(y.internalFormat,oe,ue,y.normalized,y.colorSpace),be=y.isVideoTexture!==!0,Ge=me.__version===void 0||ae===!0,le=te.dataReady,Ke=E(y,$);Xe(i.TEXTURE_CUBE_MAP,y);let Ne;if(y.isDepthTexture){if(Me=g(y.format===Hn,y.type),Ge)if(be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,$.width,$.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Me,$.width,$.height,0,oe,ue,null)}else if(ge){be&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Me,$.width,$.height);for(let Ee=0;Ee<6;Ee++){Ne=I[Ee].mipmaps;for(let Qe=0;Qe<Ne.length;Qe++){let Ct=Ne[Qe];y.format!==Pn?oe!==null?be?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,0,0,Ct.width,Ct.height,oe,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,Me,Ct.width,Ct.height,0,Ct.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,0,0,Ct.width,Ct.height,oe,ue,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,Me,Ct.width,Ct.height,0,oe,ue,Ct.data)}}}else{if(Ne=y.mipmaps,be&&Ge){Ne.length>0&&Ke++;let Ee=We(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Me,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Re){be?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,I[Ee].width,I[Ee].height,oe,ue,I[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Me,I[Ee].width,I[Ee].height,0,oe,ue,I[Ee].data);for(let Qe=0;Qe<Ne.length;Qe++){let vn=Ne[Qe].image[Ee].image;be?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,0,0,vn.width,vn.height,oe,ue,vn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,Me,vn.width,vn.height,0,oe,ue,vn.data)}}else{be?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,oe,ue,I[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Me,oe,ue,I[Ee]);for(let Qe=0;Qe<Ne.length;Qe++){let Ct=Ne[Qe];be?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,0,0,oe,ue,Ct.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,Me,oe,ue,Ct.image[Ee])}}}T(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),me.__version=te.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function se(R,y,G,ae,te,me){let xe=r.convert(G.format,G.colorSpace),j=r.convert(G.type),Q=S(G.internalFormat,xe,j,G.normalized,G.colorSpace),ge=n.get(y),Re=n.get(G);if(Re.__renderTarget=y,!ge.__hasExternalTextures){let I=Math.max(1,y.width>>me),$=Math.max(1,y.height>>me);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,me,Q,I,$,y.depth,0,xe,j,null):t.texImage2D(te,me,Q,I,$,0,xe,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),pe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,te,Re.__webglTexture,0,ft(y)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,te,Re.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(R,y,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let ae=y.depthTexture,te=ae&&ae.isDepthTexture?ae.type:null,me=g(y.stencilBuffer,te),xe=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(y),me,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(y),me,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,me,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,R)}else{let ae=y.textures;for(let te=0;te<ae.length;te++){let me=ae[te],xe=r.convert(me.format,me.colorSpace),j=r.convert(me.type),Q=S(me.internalFormat,xe,j,me.normalized,me.colorSpace);pe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(y),Q,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(y),Q,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Q,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(R,y,G){let ae=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(y.depthTexture);te.__renderTarget=y;let me=ae?y.depthTexture.image[0]:y.depthTexture.image;(!te.__webglTexture||me.width!==y.width||me.height!==y.height)&&(me.width=y.width,me.height=y.height,y.depthTexture.needsUpdate=!0),ae?fe(y.depthTexture,0):re(y.depthTexture,0);let xe=te.__webglTexture,j=ft(y),Q=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ge=y.depthTexture.format===Hn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Fn)pe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,Q,xe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ge,Q,xe,0);else if(y.depthTexture.format===Hn)pe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,Q,xe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ge,Q,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Oe(R){let y=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let ae=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ae){let te=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ae.removeEventListener("dispose",te)};ae.addEventListener("dispose",te),y.__depthDisposeCallback=te}y.__boundDepthTexture=ae}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let ae=0;ae<6;ae++)we(y.__webglFramebuffer[ae],R,ae);else R.texture.mipmaps.length>0?we(y.__webglFramebuffer[0],R,0):we(y.__webglFramebuffer,R,0);else if(G){y.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ae]),y.__webglDepthbuffer[ae]===void 0)y.__webglDepthbuffer[ae]=i.createRenderbuffer(),Se(y.__webglDepthbuffer[ae],R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=y.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,me)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Se(y.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(R,y,G){let ae=n.get(R);y!==void 0&&se(ae.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Oe(R)}function st(R){let y=R.texture,G=n.get(R),ae=n.get(y);R.addEventListener("dispose",O),C(R);let te=R.textures,me=R.isWebGLCubeRenderTarget===!0,xe=te.length>1;if(xe||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=y.version,a.memory.textures++),me){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(y.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let Q=0;Q<y.mipmaps.length;Q++)G.__webglFramebuffer[j][Q]=i.createFramebuffer()}else G.__webglFramebuffer[j]=i.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<y.mipmaps.length;j++)G.__webglFramebuffer[j]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(xe)for(let j=0,Q=te.length;j<Q;j++){let ge=n.get(te[j]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&pe(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<te.length;j++){let Q=te[j];G.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let ge=r.convert(Q.format,Q.colorSpace),Re=r.convert(Q.type),I=S(Q.internalFormat,ge,Re,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),$=ft(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,I,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,G.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,y);for(let j=0;j<6;j++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)se(G.__webglFramebuffer[j][Q],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else se(G.__webglFramebuffer[j],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);T(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let j=0,Q=te.length;j<Q;j++){let ge=te[j],Re=n.get(ge),I=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Re.__webglTexture),Xe(I,ge),se(G.__webglFramebuffer,R,ge,i.COLOR_ATTACHMENT0+j,I,0),T(ge)&&M(I)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ae.__webglTexture),Xe(j,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)se(G.__webglFramebuffer[Q],R,y,i.COLOR_ATTACHMENT0,j,Q);else se(G.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,j,0);T(y)?M(j):y.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Oe(R)}function U(R){let y=R.textures;for(let G=0,ae=y.length;G<ae;G++){let te=y[G];if(T(te)&&te.mipmapsAutoUpdate===!0){let me=A(R),xe=n.get(te).__webglTexture;t.bindTexture(me,xe),M(me),t.unbindTexture()}}}let Mt=[];function qe(R){if(R.samples>0){if(pe(R)===!1){let y=R.textures,G=R.width,ae=R.height,te=i.COLOR_BUFFER_BIT,me=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(R),j=y.length>1;if(j)for(let ge=0;ge<y.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ge=0;ge<y.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[ge]);let Re=n.get(y[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,G,ae,0,0,G,ae,te,i.NEAREST),l===!0&&(Mt.length=0,Mt.push(i.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Mt.push(me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ge=0;ge<y.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,xe.__webglColorRenderbuffer[ge]);let Re=n.get(y[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ft(R){return Math.min(s.maxSamples,R.samples)}function pe(R){let y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function At(R){let y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Be(R,y){let G=R.colorSpace,ae=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==ir&&G!==ni&&(it.getTransfer(G)===ut?(ae!==Pn||te!==en)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",G)),y}function We(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=_e,this.resetTextureUnits=Z,this.getTextureUnits=ee,this.setTextureUnits=K,this.setTexture2D=re,this.setTexture2DArray=de,this.setTexture3D=De,this.setTextureCube=fe,this.rebindTextures=Je,this.setupRenderTarget=st,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=se,this.useMultisampledRTT=pe,this.dispose=D}function xx(i,e){function t(n,s=ni){let r,a=it.getTransfer(s);if(n===en)return i.UNSIGNED_BYTE;if(n===To)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ao)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yc)return i.BYTE;if(n===Mc)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===Eo)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===Jt)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===Tc)return i.RGB;if(n===Pn)return i.RGBA;if(n===Fn)return i.DEPTH_COMPONENT;if(n===Hn)return i.DEPTH_STENCIL;if(n===wo)return i.RED;if(n===Ro)return i.RED_INTEGER;if(n===gi)return i.RG;if(n===Co)return i.RG_INTEGER;if(n===Io)return i.RGBA_INTEGER;if(n===kr||n===Vr||n===Gr||n===Hr)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Po||n===Lo||n===No||n===Do)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===Wr||n===ko)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uo||n===Fo)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bo)return r.COMPRESSED_R11_EAC;if(n===zo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wr)return r.COMPRESSED_RG11_EAC;if(n===ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vo||n===Go||n===Ho||n===Wo||n===Xo||n===Yo||n===qo||n===Zo||n===Jo||n===Ko||n===$o||n===jo||n===Qo||n===el)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Go)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ho)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ko)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$o)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===el)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tl||n===nl||n===il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tl)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===Xr||n===al)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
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

}`,Zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new gr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fn({vertexShader:vx,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends On{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,_=null,x=typeof XRWebGLBinding<"u",p=new Zc,m={},v=t.getContextAttributes(),T=null,M=null,A=[],S=[],g=new ce,E=null,C=null,w=new Ht;w.viewport=new mt;let L=new Ht;L.viewport=new mt;let O=[w,L],P=new Mo,B=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let re=A[V];return re===void 0&&(re=new fs,A[V]=re),re.getTargetRaySpace()},this.getControllerGrip=function(V){let re=A[V];return re===void 0&&(re=new fs,A[V]=re),re.getGripSpace()},this.getHand=function(V){let re=A[V];return re===void 0&&(re=new fs,A[V]=re),re.getHandSpace()};function k(V){let re=S.indexOf(V.inputSource);if(re===-1)return;let de=A[re];de!==void 0&&(de.update(V.inputSource,V.frame,c||a),de.dispatchEvent({type:V.type,data:V.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let V=0;V<A.length;V++){let re=S[V];re!==null&&(S[V]=null,A[V].disconnect(re))}B=null,D=null,p.reset();for(let V in m)delete m[V];if(e.setRenderTarget(T),f=null,d=null,u=null,s=null,M=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(g.width,g.height,!1),C!==null){let V=C.camera;V.fov=C.fov,V.zoom=C.zoom,V.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,De=null,fe=null;v.depth&&(fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=v.stencil?Hn:Fn,De=v.stencil?Vi:Cn);let Pe={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Pe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new sn(d.textureWidth,d.textureHeight,{format:Pn,type:en,depthTexture:new ei(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let de={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new sn(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:en,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(V){for(let re=0;re<V.removed.length;re++){let de=V.removed[re],De=S.indexOf(de);De>=0&&(S[De]=null,A[De].disconnect(de))}for(let re=0;re<V.added.length;re++){let de=V.added[re],De=S.indexOf(de);if(De===-1){for(let Pe=0;Pe<A.length;Pe++)if(Pe>=S.length){S.push(de),De=Pe;break}else if(S[Pe]===null){S[Pe]=de,De=Pe;break}if(De===-1)break}let fe=A[De];fe&&fe.connect(de)}}function X(V,re){re===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(re.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let re=V.near,de=V.far;p.texture!==null&&(p.depthNear>0&&(re=p.depthNear),p.depthFar>0&&(de=p.depthFar)),P.near=L.near=w.near=re,P.far=L.far=w.far=de,(B!==P.near||D!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,D=P.far),P.layers.mask=V.layers.mask|6,w.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let De=V.parent,fe=P.cameras;X(P,De);for(let Pe=0;Pe<fe.length;Pe++)X(fe[Pe],De);P.projectionMatrix.copy(w.projectionMatrix),P.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&V.isPerspectiveCamera&&(C={camera:V,fov:V.fov,zoom:V.zoom}),Z(V,P,De)};function Z(V,re,de){de===null?V.matrix.copy(re.matrixWorld):(V.matrix.copy(de.matrixWorld),V.matrix.invert(),V.matrix.multiply(re.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(re.projectionMatrix),V.projectionMatrixInverse.copy(re.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Pi*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(V){return m[V]};let ee=null;function K(V,re){if(h=re.getViewerPose(c||a),_=re,h!==null){let de=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let De=!1;de.length!==P.cameras.length&&(P.cameras.length=0,De=!0);for(let Ue=0;Ue<de.length;Ue++){let Xe=de[Ue],je=null;if(f!==null)je=f.getViewport(Xe);else{let he=u.getViewSubImage(d,Xe);je=he.viewport,Ue===0&&(e.setRenderTargetTextures(M,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(M))}let ne=O[Ue];ne===void 0&&(ne=new Ht,ne.layers.enable(Ue),ne.viewport=new mt,O[Ue]=ne),ne.matrix.fromArray(Xe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Xe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(je.x,je.y,je.width,je.height),Ue===0&&(P.matrix.copy(ne.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),De===!0&&P.cameras.push(ne)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ue=u.getDepthInformation(de[0]);Ue&&Ue.isValid&&Ue.texture&&p.init(Ue,s.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Ue=0;Ue<de.length;Ue++){let Xe=de[Ue].camera;if(Xe){let je=m[Xe];je||(je=new gr,m[Xe]=je);let ne=u.getCameraImage(Xe);je.sourceTexture=ne}}}}for(let de=0;de<A.length;de++){let De=S[de],fe=A[de];De!==null&&fe!==void 0&&fe.update(De,re,c||a)}ee&&ee(V,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),_=null}let _e=new Md;_e.setAnimationLoop(K),this.setAnimationLoop=function(V){ee=V},this.dispose=function(){}}},Mx=new ot,Pd=new Ye;Pd.set(-1,0,0,0,1,0,0,0,1);function Sx(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Uc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,T,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Bt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Bt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),T=v.envMap,M=v.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Pd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Bt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bx(i,e,t,n){let s={},r={};function a(v,T){let M=T.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,T){let M=s[v.id];M===void 0&&(_(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",p));let A=T.program;n.updateUBOMapping(v,A);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let T=i.createBuffer(),M=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],M=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,g=M.length;S<g;S++){let E=M[S];if(Array.isArray(E))for(let C=0,w=E.length;C<w;C++)h(E[C],S,C,A);else h(E,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,T,M,A){if(d(v,T,M,A)===!0){let S=v.__offset,g=v.value;if(Array.isArray(g)){let E=0;for(let C=0;C<g.length;C++){let w=g[C],L=x(w,!0);u(w,v.__data,E),E+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,T,M){typeof v=="number"||typeof v=="boolean"?T[M]=v:v.isMatrix3?(T[M]=v.elements[0],T[M+1]=v.elements[1],T[M+2]=v.elements[2],T[M+3]=0,T[M+4]=v.elements[3],T[M+5]=v.elements[4],T[M+6]=v.elements[5],T[M+7]=0,T[M+8]=v.elements[6],T[M+9]=v.elements[7],T[M+10]=v.elements[8],T[M+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-M),M):v.toArray(T,M)}function d(v,T,M,A){let S=v.value,g=T+"_"+M;if(Array.isArray(S)){A[g]===void 0&&(A[g]=[]);let E=A[g],C=!1;for(let w=0;w<S.length;w++)f(S[w],E,w)===!0&&(C=!0);return C}return f(S,A,g)}function f(v,T,M){if(T[M]===void 0)return typeof v=="number"||typeof v=="boolean"?T[M]=v:ArrayBuffer.isView(v)?T[M]=v.slice():T[M]=v.clone(),!0;{let A=T[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return T[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function _(v){let T=v.uniforms,M=0,A=16;for(let g=0,E=T.length;g<E;g++){let C=Array.isArray(T[g])?T[g]:[T[g]];for(let w=0,L=C.length;w<L;w++){let O=C[w],P=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(T[g])||Array.isArray(O.value),D=M;for(let z=0,J=P.length;z<J;z++){let X=P[z],Z=x(X,B),ee=M%A,K=ee%Z.boundary,_e=ee+K;M+=K,_e!==0&&A-_e<Z.storage&&(M+=A-_e),z===0&&(D=M),M+=Z.storage}let k=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new k((M-D)/Float32Array.BYTES_PER_ELEMENT),O.__offset=D}}let S=M%A;return S>0&&(M+=A-S),v.__size=M,v.__cache={},this}function x(v,T){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let T=v.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var Ex=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wn=null;function Tx(){return Wn===null&&(Wn=new dr(Ex,16,16,gi,In),Wn.name="DFG_LUT",Wn.minFilter=qt,Wn.magFilter=qt,Wn.wrapS=Un,Wn.wrapT=Un,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}var dl=class{constructor(e={}){let{canvas:t=Vu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=en}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let x=f,p=new Set([Io,Co,Ro]),m=new Set([en,Cn,Ls,Vi,To,Ao]),v=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,g=[],E=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,L=!1,O=null,P=null,B=null,D=null;this._outputColorSpace=Ft;let k=0,z=0,J=null,X=-1,Z=null,ee=new mt,K=new mt,_e=null,V=new ke(0),re=0,de=t.width,De=t.height,fe=1,Pe=null,ht=null,Ue=new mt(0,0,de,De),Xe=new mt(0,0,de,De),je=!1,ne=new ci,he=new eo,Y=!1,ie=!1,se=new ot,Se=new N,we=new mt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function st(){return J===null?fe:1}let U=n;function Mt(b,F){return t.getContext(b,F)}let qe,ft,pe,At,Be,We,R,y,G,ae,te,me,xe,j,Q,ge,Re,I,$,oe,ue,Me,be;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),U===null){let F="webgl2";if(U=Mt(F,b),U===null)throw Mt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(b){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),ze("WebGLRenderer: "+b.message),b}function Ge(){qe=new F0(U),qe.init(),ue=new xx(U,qe),ft=new T0(U,qe,e,ue),pe=new gx(U,qe),ft.reversedDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),P=U.createFramebuffer(),B=U.createFramebuffer(),D=U.createFramebuffer(),At=new z0(U),Be=new nx,We=new _x(U,qe,pe,Be,ft,ue,At),R=new U0(w),y=new Bp(U),Me=new b0(U,y),G=new O0(U,y,At,Me),ae=new V0(U,G,y,Me,At),I=new k0(U,ft,We),Q=new A0(Be),te=new tx(w,R,qe,ft,Me,Q),me=new Sx(w,Be),xe=new sx,j=new hx(qe),Re=new S0(w,R,pe,ae,_,l),ge=new mx(w,ae,ft),be=new bx(U,At,ft,pe),$=new E0(U,qe,At),oe=new B0(U,qe,At),At.programs=te.programs,w.capabilities=ft,w.extensions=qe,w.properties=Be,w.renderLists=xe,w.shadowMap=ge,w.state=pe,w.info=At}x!==en&&(C=new H0(x,t.width,t.height,o,s,r));let le=new Jc(w,U);this.xr=le,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=qe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=qe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(b){b===void 0||b===fe||(fe=b,this.setSize(de,De,!1))},this.getSize=function(b){return b.set(de,De)},this.setSize=function(b,F,q=!0){if(le.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}de=b,De=F,t.width=Math.floor(b*fe),t.height=Math.floor(F*fe),q===!0&&(t.style.width=b+"px",t.style.height=F+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(de*fe,De*fe).floor()},this.setDrawingBufferSize=function(b,F,q){de=b,De=F,fe=q,t.width=Math.floor(b*q),t.height=Math.floor(F*q),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(x===en){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ee)},this.getViewport=function(b){return b.copy(Ue)},this.setViewport=function(b,F,q,H){b.isVector4?Ue.set(b.x,b.y,b.z,b.w):Ue.set(b,F,q,H),pe.viewport(ee.copy(Ue).multiplyScalar(st()).round())},this.getScissor=function(b){return b.copy(Xe)},this.setScissor=function(b,F,q,H){b.isVector4?Xe.set(b.x,b.y,b.z,b.w):Xe.set(b,F,q,H),pe.scissor(K.copy(Xe).multiplyScalar(st()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(b){pe.setScissorTest(je=b)},this.setOpaqueSort=function(b){Pe=b},this.setTransparentSort=function(b){ht=b},this.getClearColor=function(b){return b.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,q=!0){let H=0;if(b){let W=!1;if(J!==null){let ve=J.texture.format;W=p.has(ve)}if(W){let ve=J.texture.type,Ce=m.has(ve),ye=Re.getClearColor(),Ae=Re.getClearAlpha(),Fe=ye.r,He=ye.g,nt=ye.b;Ce?(v[0]=Fe,v[1]=He,v[2]=nt,v[3]=Ae,U.clearBufferuiv(U.COLOR,0,v)):(T[0]=Fe,T[1]=He,T[2]=nt,T[3]=Ae,U.clearBufferiv(U.COLOR,0,T))}else H|=U.COLOR_BUFFER_BIT}F&&(H|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),C!==null&&C.dispose(),Re.dispose(),xe.dispose(),j.dispose(),We.dispose(),Be.dispose(),R.dispose(),ae.dispose(),G.dispose(),Me.dispose(),be.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",fh),le.removeEventListener("sessionend",ph),Mi.stop()};function Ke(b){b.preventDefault(),ar("WebGLRenderer: Context Lost."),L=!0}function Ne(){ar("WebGLRenderer: Context Restored."),L=!1;let b=At.autoReset,F=ge.enabled,q=ge.autoUpdate,H=ge.needsUpdate,W=ge.type;Ge(),At.autoReset=b,ge.enabled=F,ge.autoUpdate=q,ge.needsUpdate=H,ge.type=W}function Ee(b){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Qe(b){let F=b.target;F.removeEventListener("dispose",Qe),Ct(F)}function Ct(b){vn(b),Be.remove(b)}function vn(b){let F=Be.get(b).programs;F!==void 0&&(F.forEach(function(q){te.releaseProgram(q)}),(b.isShaderMaterial||b.isNodeMaterial)&&te.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,q,H,W,ve){F===null&&(F=Oe);let Ce=W.isMesh&&W.matrixWorld.determinantAffine()<0,ye=of(b,F,q,H,W);pe.setMaterial(H,Ce);let Ae=q.index,Fe=1;if(H.wireframe===!0){if(Ae=G.getWireframeAttribute(q),Ae===void 0)return;Fe=2}let He=q.drawRange,nt=q.attributes.position,Le=He.start*Fe,tt=(He.start+He.count)*Fe;ve!==null&&(Le=Math.max(Le,ve.start*Fe),tt=Math.min(tt,(ve.start+ve.count)*Fe)),Ae!==null?(Le=Math.max(Le,0),tt=Math.min(tt,Ae.count)):nt!=null&&(Le=Math.max(Le,0),tt=Math.min(tt,nt.count));let wt=tt-Le;if(wt<0||wt===1/0)return;Me.setup(W,H,ye,q,Ae);let gt,pt=$;if(Ae!==null&&(gt=y.get(Ae),pt=oe,pt.setIndex(gt)),W.isMesh)H.wireframe===!0?(pe.setLineWidth(H.wireframeLinewidth*st()),pt.setMode(U.LINES)):pt.setMode(U.TRIANGLES);else if(W.isLine){let zt=H.linewidth;zt===void 0&&(zt=1),pe.setLineWidth(zt*st()),W.isLineSegments?pt.setMode(U.LINES):W.isLineLoop?pt.setMode(U.LINE_LOOP):pt.setMode(U.LINE_STRIP)}else W.isPoints?pt.setMode(U.POINTS):W.isSprite&&pt.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(qe.get("WEBGL_multi_draw"))pt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let zt=W._multiDrawStarts,Ie=W._multiDrawCounts,Xt=W._multiDrawCount,ct=Ae?y.get(Ae).bytesPerElement:1,Si=Be.get(H).currentProgram.getUniforms();for(let kt=0;kt<Xt;kt++)Si.setValue(U,"_gl_DrawID",kt),pt.render(zt[kt]/ct,Ie[kt])}else if(W.isInstancedMesh)pt.renderInstances(Le,wt,W.count);else if(q.isInstancedBufferGeometry){let zt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ie=Math.min(q.instanceCount,zt);pt.renderInstances(Le,wt,Ie)}else pt.render(Le,wt)};function dh(b,F,q,H){O!==null&&b.isNodeMaterial&&O.setObject(H,b),Y===!0&&Q.setState(b,q,!1),b.transparent===!0&&b.side===Qt&&b.forceSinglePass===!1?(b.side=Bt,b.needsUpdate=!0,Vs(b,F,H),b.side=pi,b.needsUpdate=!0,Vs(b,F,H),b.side=Qt):Vs(b,F,H)}this.compile=function(b,F,q=null){q===null&&(q=b),O!==null&&O.renderStart(b,F,q),S=j.get(q),S.init(F),E.push(S),q.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),b!==q&&b.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),ie=this.localClippingEnabled,Y=Q.init(this.clippingPlanes,ie),Y===!0&&Q.setGlobalState(this.clippingPlanes,F),O!==null&&ge.render(S.state.shadowsArray,q,F);let H=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ve=W.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){let ye=ve[Ce];dh(ye,q,F,W),H.add(ye)}else dh(ve,q,F,W),H.add(ve)}),S=E.pop(),O!==null&&O.renderEnd(),H},this.compileAsync=function(b,F,q=null){let H=this.compile(b,F,q);return new Promise(W=>{function ve(){if(H.forEach(function(Ce){let Ae=Be.get(Ce).currentProgram;(Ae===void 0||Ae.isReady())&&H.delete(Ce)}),H.size===0){W(b);return}setTimeout(ve,10)}qe.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Ml=null;function rf(b){Ml&&Ml(b)}function fh(){Mi.stop()}function ph(){Mi.start()}let Mi=new Md;Mi.setAnimationLoop(rf),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(b){Ml=b,le.setAnimationLoop(b),b===null?Mi.stop():Mi.start()},le.addEventListener("sessionstart",fh),le.addEventListener("sessionend",ph),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(b,F);let q=le.enabled===!0&&le.isPresenting===!0,H=C!==null&&(J===null||q)&&C.begin(w,J);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(F),F=le.getCamera()),b.isScene===!0&&b.onBeforeRender(w,b,F,J),S=j.get(b,E.length),S.init(F),S.state.textureUnits=We.getTextureUnits(),E.push(S),se.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?he.setFromArrayCamera(F):ne.setFromProjectionMatrix(se,ln,F.reversedDepth),ie=this.localClippingEnabled,Y=Q.init(this.clippingPlanes,ie),A=xe.get(b,g.length),A.init(),g.push(A),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Ce=w.xr.getDepthSensingMesh();Ce!==null&&Sl(Ce,F,-1/0,w.sortObjects)}Sl(b,F,0,w.sortObjects),A.finish(),O!==null&&O.updateLights(S.state.lightsArray),w.sortObjects===!0&&A.sort(Pe,ht),Je=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Je&&Re.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),Y===!0&&Q.beginShadows();let W=S.state.shadowsArray;if(ge.render(W,b,F),Y===!0&&Q.endShadows(),(H&&C.hasRenderPass())===!1){let Ce=A.opaque,ye=A.transmissive;if(S.setupLights(),F.isArrayCamera){let Ae=F.cameras;if(ye.length>0)for(let Fe=0,He=Ae.length;Fe<He;Fe++){let nt=Ae[Fe];gh(Ce,ye,b,nt)}Je&&Re.render(b);for(let Fe=0,He=Ae.length;Fe<He;Fe++){let nt=Ae[Fe];mh(A,b,nt,nt.viewport)}}else ye.length>0&&gh(Ce,ye,b,F),Je&&Re.render(b),mh(A,b,F)}J!==null&&z===0&&(We.updateMultisampleRenderTarget(J),We.updateRenderTargetMipmap(J)),H&&C.end(w),b.isScene===!0&&b.onAfterRender(w,b,F),Me.resetDefaultState(),X=-1,Z=null,E.pop(),E.length>0?(S=E[E.length-1],We.setTextureUnits(S.state.textureUnits),Y===!0&&Q.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,O!==null&&O.renderEnd()};function Sl(b,F,q,H){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){let Ce=F.isArrayCamera?he:ne;if(!b.frustumCulled||b.intersectsFrustum(Ce)){H&&we.setFromMatrixPosition(b.matrixWorld).applyMatrix4(se);let ye=ae.update(b),Ae=b.material;Ae.visible&&A.push(b,ye,Ae,q,we.z,null,F)}}else if(b.isMesh||b.isLine||b.isPoints){let Ce=F.isArrayCamera?he:ne;if(!b.frustumCulled||b.intersectsFrustum(Ce)){let ye=ae.update(b),Ae=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),we.copy(b.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),we.copy(ye.boundingSphere.center)),we.applyMatrix4(b.matrixWorld).applyMatrix4(se)),Array.isArray(Ae)){let Fe=ye.groups;for(let He=0,nt=Fe.length;He<nt;He++){let Le=Fe[He],tt=Ae[Le.materialIndex];tt&&tt.visible&&A.push(b,ye,tt,q,we.z,Le,F)}}else Ae.visible&&A.push(b,ye,Ae,q,we.z,null,F)}}}let ve=b.children;for(let Ce=0,ye=ve.length;Ce<ye;Ce++)Sl(ve[Ce],F,q,H)}function mh(b,F,q,H){let{opaque:W,transmissive:ve,transparent:Ce}=b;S.setupLightsView(q),Y===!0&&Q.setGlobalState(w.clippingPlanes,q),H&&pe.viewport(ee.copy(H)),W.length>0&&ra(W,F,q),ve.length>0&&ra(ve,F,q),Ce.length>0&&ra(Ce,F,q),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function gh(b,F,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Le=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new sn(1,1,{generateMipmaps:!0,type:Le?In:en,minFilter:ki,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let ve=S.state.transmissionRenderTarget[H.id],Ce=H.viewport||ee;ve.setSize(Ce.z*w.transmissionResolutionScale,Ce.w*w.transmissionResolutionScale);let ye=w.getRenderTarget(),Ae=w.getActiveCubeFace(),Fe=w.getActiveMipmapLevel();w.setRenderTarget(ve),w.getClearColor(V),re=w.getClearAlpha(),re<1&&w.setClearColor(16777215,.5),w.clear(),Je&&Re.render(q);let He=w.toneMapping;w.toneMapping=Gn;let nt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),Y===!0&&Q.setGlobalState(w.clippingPlanes,H),ra(b,q,H),We.updateMultisampleRenderTarget(ve),We.updateRenderTargetMipmap(ve),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let tt=0,wt=F.length;tt<wt;tt++){let gt=F[tt],{object:pt,geometry:zt,material:Ie,group:Xt}=gt;if(Ie.side===Qt&&pt.layers.test(H.layers)){let ct=Ie.side;Ie.side=Bt,Ie.needsUpdate=!0,_h(pt,q,H,zt,Ie,Xt),Ie.side=ct,Ie.needsUpdate=!0,Le=!0}}Le===!0&&(We.updateMultisampleRenderTarget(ve),We.updateRenderTargetMipmap(ve))}w.setRenderTarget(ye,Ae,Fe),w.setClearColor(V,re),nt!==void 0&&(H.viewport=nt),w.toneMapping=He}function ra(b,F,q){let H=F.isScene===!0?F.overrideMaterial:null;for(let W=0,ve=b.length;W<ve;W++){let Ce=b[W],{object:ye,geometry:Ae,group:Fe}=Ce,He=Ce.material;He.allowOverride===!0&&H!==null&&(He=H),ye.layers.test(q.layers)&&_h(ye,F,q,Ae,He,Fe)}}function _h(b,F,q,H,W,ve){O!==null&&W.isNodeMaterial&&O.setObject(b,W),b.onBeforeRender(w,F,q,H,W,ve),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(w,F,q,H,b,ve),W.transparent===!0&&W.side===Qt&&W.forceSinglePass===!1?(W.side=Bt,W.needsUpdate=!0,w.renderBufferDirect(q,F,H,W,b,ve),W.side=pi,W.needsUpdate=!0,w.renderBufferDirect(q,F,H,W,b,ve),W.side=Qt):w.renderBufferDirect(q,F,H,W,b,ve),b.onAfterRender(w,F,q,H,W,ve)}function xh(b){let F=0;for(let q of b)q.texture!==null&&F++;return F}function Vs(b,F,q){F.isScene!==!0&&(F=Oe);let H=Be.get(b),W=S.state.lights,ve=S.state.shadowsArray,Ce=W.state.version,ye=te.getParameters(b,W.state,ve,F,q,S.state.lightProbeGridArray),Ae=te.getProgramCacheKey(ye),Fe=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let He=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=R.get(b.envMap||H.environment,He),H.envMapRotation=H.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Fe===void 0&&(b.addEventListener("dispose",Qe),Fe=new Map,H.programs=Fe,H.programVariants=new Map);let nt=Fe.get(Ae);if(nt!==void 0){if(H.currentProgram===nt&&H.lightsStateVersion===Ce)return yh(b,ye),nt}else ye.uniforms=te.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,q,ye),b.onBeforeCompile(ye,w),nt=te.acquireProgram(ye,Ae),Fe.set(Ae,nt),H.uniforms=ye.uniforms;let Le=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Le.clippingPlanes=Q.uniform),yh(b,ye),H.needsLights=cf(b),H.lightsStateVersion=Ce,H.needsLights&&(Le.ambientLightColor.value=W.state.ambient,Le.sunLights.value=W.state.sun,Le.sunLightShadows.value=W.state.sunShadow,Le.directionalLights.value=W.state.directional,Le.directionalLightShadows.value=W.state.directionalShadow,Le.spotLights.value=W.state.spot,Le.spotLightShadows.value=W.state.spotShadow,Le.rectAreaLights.value=W.state.rectArea,Le.ltc_1.value=W.state.rectAreaLTC1,Le.ltc_2.value=W.state.rectAreaLTC2,Le.pointLights.value=W.state.point,Le.pointLightShadows.value=W.state.pointShadow,Le.hemisphereLights.value=W.state.hemi,Le.sunShadowMatrix.value=W.state.sunShadowMatrix,Le.sunShadowCascade.value=W.state.sunShadowCascade,Le.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Le.spotLightMatrix.value=W.state.spotLightMatrix,Le.spotLightMap.value=W.state.spotLightMap,Le.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=xh(S.state.lightProbeGridArray),H.currentProgram=nt,H.uniformsList=null,nt}function af(b,F,q,H,W){let ve=Be.get(b),Ce=ve.currentProgram.id+","+H+","+W,ye=ve.programVariants.get(Ce);return ye===void 0?(ye=Vs(b,F,q),ve.programVariants.set(Ce,ye)):(ve.currentProgram=ye,ve.uniformsList=null,ve.outputColorSpace=H,ve.toneMapping=W),ye}function vh(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=Ds.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function yh(b,F){let q=Be.get(b);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function of(b,F,q,H,W){F.isScene!==!0&&(F=Oe),We.resetTextureUnits();let ve=F.fog,Ce=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,ye=J===null?w.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:it.workingColorSpace,Ae=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Fe=R.get(H.envMap||Ce,Ae),He=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,nt=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Le=!!q.morphAttributes.position,tt=!!q.morphAttributes.normal,wt=!!q.morphAttributes.color,gt=Gn;H.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(gt=w.toneMapping);let pt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,zt=pt!==void 0?pt.length:0,Ie=Be.get(H),Xt=S.state.lights;if(Y===!0&&(ie===!0||b!==Z)){let vt=b===Z&&H.id===X;Q.setState(H,b,vt)}let ct=!1,Si=!1;H.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==Xt.state.version||W.isBatchedMesh&&Ie.batching===!1||!W.isBatchedMesh&&Ie.batching===!0||W.isBatchedMesh&&Ie.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ie.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ie.instancing===!1||!W.isInstancedMesh&&Ie.instancing===!0||W.isSkinnedMesh&&Ie.skinning===!1||!W.isSkinnedMesh&&Ie.skinning===!0||W.isInstancedMesh&&Ie.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ie.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ie.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ie.instancingMorph===!1&&W.morphTexture!==null||Ie.envMap!==Fe||H.fog===!0&&Ie.fog!==ve||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==Q.numPlanes||Ie.numIntersection!==Q.numIntersection)||Ie.vertexAlphas!==He||Ie.vertexTangents!==nt||Ie.morphTargets!==Le||Ie.morphNormals!==tt||Ie.morphColors!==wt||Ie.morphTargetsCount!==zt||Ie.numLightProbeGrids!==xh(S.state.lightProbeGridArray)?ct=!0:(Ie.outputColorSpace!==ye||Ie.toneMapping!==gt)&&(Si=!0):(ct=!0,Ie.__version=H.version);let kt=Ie.currentProgram;(ct===!0||Si===!0)&&(kt=Si===!0?af(H,F,W,ye,gt):Vs(H,F,W),O&&H.isNodeMaterial&&O.onUpdateProgram(H,kt,Ie));let aa=!1,si=!1,bi=!1,at=kt.getUniforms(),Ut=Ie.uniforms;if(pe.useProgram(kt.program)&&(aa=!0,si=!0,bi=!0),H.id!==X&&(X=H.id,si=!0),aa||Z!==b){pe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),at.setValue(U,"projectionMatrix",b.projectionMatrix),at.setValue(U,"viewMatrix",b.matrixWorldInverse);let Pt=at.map.cameraPosition;Pt!==void 0&&Pt.setValue(U,Se.setFromMatrixPosition(b.matrixWorld)),ft.logarithmicDepthBuffer&&at.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&at.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),Z!==b&&(Z=b,si=!0,bi=!0)}if(Ie.needsLights&&(Xt.state.sunShadowMap.length>0&&at.setValue(U,"sunShadowMap",Xt.state.sunShadowMap,We),Xt.state.directionalShadowMap.length>0&&at.setValue(U,"directionalShadowMap",Xt.state.directionalShadowMap,We),Xt.state.spotShadowMap.length>0&&at.setValue(U,"spotShadowMap",Xt.state.spotShadowMap,We),Xt.state.pointShadowMap.length>0&&at.setValue(U,"pointShadowMap",Xt.state.pointShadowMap,We)),W.isSkinnedMesh){at.setOptional(U,W,"bindMatrix"),at.setOptional(U,W,"bindMatrixInverse");let vt=W.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),at.setValue(U,"boneTexture",vt.boneTexture,We))}W.isBatchedMesh&&(at.setOptional(U,W,"batchingTexture"),at.setValue(U,"batchingTexture",W._matricesTexture,We),at.setOptional(U,W,"batchingIdTexture"),at.setValue(U,"batchingIdTexture",W._indirectTexture,We),at.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&at.setValue(U,"batchingColorTexture",W._colorsTexture,We));let yn=q.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&I.update(W,q,kt),(si||Ie.receiveShadow!==W.receiveShadow)&&(Ie.receiveShadow=W.receiveShadow,at.setValue(U,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(Ut.envMapIntensity.value=F.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=Tx()),si){if(at.setValue(U,"toneMappingExposure",w.toneMappingExposure),Ie.needsLights&&lf(Ut,bi),ve&&H.fog===!0&&me.refreshFogUniforms(Ut,ve),me.refreshMaterialUniforms(Ut,H,fe,De,S.state.transmissionRenderTarget[b.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let vt=M,Pt=0;for(let Ln of S.state.lightProbeGridArray)Ln.texture!==null&&(vt.textures[Pt]=Ln.texture,vt.min[Pt]=Ln.boundingBox.min,vt.max[Pt]=Ln.boundingBox.max,vt.resolution[Pt]=Ln.resolution,vt.intensity[Pt]=Ln.intensity,Pt++);for(let Ln in vt)vt[Ln].length=Pt;Ut.probesSH.value=vt.textures,Ut.probesMin.value=vt.min,Ut.probesMax.value=vt.max,Ut.probesResolution.value=vt.resolution,Ut.probesIntensity.value=vt.intensity}Ds.upload(U,vh(Ie),Ut,We)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ds.upload(U,vh(Ie),Ut,We),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&at.setValue(U,"center",W.center),at.setValue(U,"modelViewMatrix",W.modelViewMatrix),at.setValue(U,"normalMatrix",W.normalMatrix),at.setValue(U,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let vt=H.uniformsGroups;for(let Pt=0,Ln=vt.length;Pt<Ln;Pt++){let Sh=vt[Pt];be.update(Sh,kt),be.bind(Sh,kt)}}return kt}function lf(b,F){b.ambientLightColor.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function cf(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(b,F,q){let H=Be.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Be.get(b.texture).__webglTexture=F,Be.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let q=Be.get(b);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,q=0){J=b,k=F,z=q;let H=null,W=!1,ve=!1;if(b){let ye=Be.get(b);if(ye.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(U.FRAMEBUFFER,ye.__webglFramebuffer),ee.copy(b.viewport),K.copy(b.scissor),_e=b.scissorTest,pe.viewport(ee),pe.scissor(K),pe.setScissorTest(_e),X=-1;return}else if(ye.__webglFramebuffer===void 0)We.setupRenderTarget(b);else if(ye.__hasExternalTextures)We.rebindTextures(b,Be.get(b.texture).__webglTexture,Be.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let He=b.depthTexture;if(ye.__boundDepthTexture!==He){if(He!==null&&Be.has(He)&&(b.width!==He.image.width||b.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(b)}}let Ae=b.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ve=!0);let Fe=Be.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Fe[F])?H=Fe[F][q]:H=Fe[F],W=!0):b.samples>0&&We.useMultisampledRTT(b)===!1?H=Be.get(b).__webglMultisampledFramebuffer:Array.isArray(Fe)?H=Fe[q]:H=Fe,ee.copy(b.viewport),K.copy(b.scissor),_e=b.scissorTest}else ee.copy(Ue).multiplyScalar(fe).round(),K.copy(Xe).multiplyScalar(fe).round(),_e=je;if(q!==0&&(H=P),pe.bindFramebuffer(U.FRAMEBUFFER,H)&&pe.drawBuffers(b,H),pe.viewport(ee),pe.scissor(K),pe.setScissorTest(_e),W){let ye=Be.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,ye.__webglTexture,q)}else if(ve){let ye=F;for(let Ae=0;Ae<b.textures.length;Ae++){let Fe=Be.get(b.textures[Ae]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ae,Fe.__webglTexture,q,ye)}}else if(b!==null&&q!==0){let ye=Be.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ye.__webglTexture,q)}X=-1};function Mh(b){let F=Be.get(b);return(F.__readFormat!==b.format||F.__readType!==b.type)&&(F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=ft.textureFormatReadable(b.format),F.__typeReadable=ft.textureTypeReadable(b.type)),F}this.readRenderTargetPixels=function(b,F,q,H,W,ve,Ce,ye=0){if(!(b&&b.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ae=Ae[Ce]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Fe=pe.getBoundFramebuffer(U.READ_FRAMEBUFFER);pe.bindFramebuffer(U.READ_FRAMEBUFFER,Ae);try{let He=b.textures[ye],nt=He.format,Le=He.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ye);let tt=Mh(He);if(tt.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-H&&q>=0&&q<=b.height-W&&U.readPixels(F,q,H,W,ue.convert(nt),ue.convert(Le),ve)}finally{pe.bindFramebuffer(U.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(b,F,q,H,W,ve,Ce,ye=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ae=Ae[Ce]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(F>=0&&F<=b.width-H&&q>=0&&q<=b.height-W){let Fe=pe.getBoundFramebuffer(U.READ_FRAMEBUFFER);pe.bindFramebuffer(U.READ_FRAMEBUFFER,Ae);let He=b.textures[ye],nt=He.format,Le=He.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ye);let tt=Mh(He);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,wt),U.bufferData(U.PIXEL_PACK_BUFFER,ve.byteLength,U.STREAM_READ),U.readPixels(F,q,H,W,ue.convert(nt),ue.convert(Le),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(U.READ_FRAMEBUFFER,Fe);let gt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Hu(U,gt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,wt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ve),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(wt),U.deleteSync(gt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,q=0){let H=Math.pow(2,-q),W=Math.floor(b.image.width*H),ve=Math.floor(b.image.height*H),Ce=F!==null?F.x:0,ye=F!==null?F.y:0;We.setTexture2D(b,0),pe.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Ce,ye,W,ve),pe.unbindTexture()},this.copyTextureToTexture=function(b,F,q=null,H=null,W=0,ve=0){let Ce,ye,Ae,Fe,He,nt,Le,tt,wt,gt=b.isCompressedTexture?b.mipmaps[ve]:b.image;if(q!==null)Ce=q.max.x-q.min.x,ye=q.max.y-q.min.y,Ae=q.isBox3?q.max.z-q.min.z:1,Fe=q.min.x,He=q.min.y,nt=q.isBox3?q.min.z:0;else{let at=Math.pow(2,-W);Ce=Math.floor(b.width*at),ye=Math.floor(b.height*at),b.isDataArrayTexture?Ae=gt.depth:b.isData3DTexture?Ae=Math.floor(gt.depth*at):Ae=1,Fe=0,He=0,nt=0}H!==null?(Le=H.x,tt=H.y,wt=H.z):(Le=0,tt=0,wt=0);let pt=ue.convert(F.format),zt=ue.convert(F.type),Ie;F.isData3DTexture?(We.setTexture3D(F,0),Ie=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(We.setTexture2DArray(F,0),Ie=U.TEXTURE_2D_ARRAY):(We.setTexture2D(F,0),Ie=U.TEXTURE_2D),pe.activeTexture(U.TEXTURE0),pe.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),pe.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),pe.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let Xt=pe.getParameter(U.UNPACK_ROW_LENGTH),ct=pe.getParameter(U.UNPACK_IMAGE_HEIGHT),Si=pe.getParameter(U.UNPACK_SKIP_PIXELS),kt=pe.getParameter(U.UNPACK_SKIP_ROWS),aa=pe.getParameter(U.UNPACK_SKIP_IMAGES);pe.pixelStorei(U.UNPACK_ROW_LENGTH,gt.width),pe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,gt.height),pe.pixelStorei(U.UNPACK_SKIP_PIXELS,Fe),pe.pixelStorei(U.UNPACK_SKIP_ROWS,He),pe.pixelStorei(U.UNPACK_SKIP_IMAGES,nt);let si=b.isDataArrayTexture||b.isData3DTexture,bi=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let at=Be.get(b),Ut=Be.get(F),yn=Be.get(at.__renderTarget),vt=Be.get(Ut.__renderTarget);pe.bindFramebuffer(U.READ_FRAMEBUFFER,yn.__webglFramebuffer),pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Pt=0;Pt<Ae;Pt++)si&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.get(b).__webglTexture,W,nt+Pt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.get(F).__webglTexture,ve,wt+Pt)),U.blitFramebuffer(Fe,He,Fe+Ce,He+ye,Le,tt,Le+Ce,tt+ye,U.DEPTH_BUFFER_BIT,U.NEAREST);pe.bindFramebuffer(U.READ_FRAMEBUFFER,null),pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||Be.has(b)){let at=Be.get(b),Ut=Be.get(F);pe.bindFramebuffer(U.READ_FRAMEBUFFER,B),pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,D);for(let yn=0;yn<Ae;yn++)si?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,at.__webglTexture,W,nt+yn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,at.__webglTexture,W),bi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.__webglTexture,ve,wt+yn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ut.__webglTexture,ve),W!==0?U.blitFramebuffer(Fe,He,Fe+Ce,He+ye,Le,tt,Le+Ce,tt+ye,U.COLOR_BUFFER_BIT,U.NEAREST):bi?U.copyTexSubImage3D(Ie,ve,Le,tt,wt+yn,Fe,He,Ce,ye):U.copyTexSubImage2D(Ie,ve,Le,tt,Fe,He,Ce,ye);pe.bindFramebuffer(U.READ_FRAMEBUFFER,null),pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else bi?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Ie,ve,Le,tt,wt,Ce,ye,Ae,pt,zt,gt.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Ie,ve,Le,tt,wt,gt.width,gt.height,Ae,pt,gt.data):U.texSubImage3D(Ie,ve,Le,tt,wt,Ce,ye,Ae,pt,zt,gt):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ve,Le,tt,Ce,ye,pt,zt,gt.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ve,Le,tt,gt.width,gt.height,pt,gt.data):U.texSubImage2D(U.TEXTURE_2D,ve,Le,tt,Ce,ye,pt,zt,gt);pe.pixelStorei(U.UNPACK_ROW_LENGTH,Xt),pe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ct),pe.pixelStorei(U.UNPACK_SKIP_PIXELS,Si),pe.pixelStorei(U.UNPACK_SKIP_ROWS,kt),pe.pixelStorei(U.UNPACK_SKIP_IMAGES,aa),ve===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(Ie),pe.unbindTexture()},this.initRenderTarget=function(b){Be.get(b).__webglFramebuffer===void 0&&We.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?We.setTextureCube(b,0):b.isData3DTexture?We.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?We.setTexture2DArray(b,0):We.setTexture2D(b,0),pe.unbindTexture()},this.resetState=function(){k=0,z=0,J=null,pe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};function $r(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Tt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in u.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(u.attributes[_]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in u.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(u.morphAttributes[_]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(t)_=u.index.count;else if(u.attributes.position!==void 0)_=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,h),c+=_}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let _=0;_<f.count;++_)u.push(f.getX(_)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ld(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let _=Ld(f);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}}return l}function Ld(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Jt:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Rt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let _=0;_<t;_++){let x=h.getComponent(d,_);o.setComponent(d+u,_,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Ax=new Float64Array(1),YM=new Int32Array(Ax.buffer);function Nd(i,e=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let A=0;A<r;A++)a[3*A+0]=s.getX(A),a[3*A+1]=s.getY(A),a[3*A+2]=s.getZ(A)}let o=Math.cos(e),l=(1+1e-10)/t,c=r/3,h=new Float64Array(c*3);for(let A=0;A<c;A++){let S=9*A,g=a[S+0],E=a[S+1],C=a[S+2],w=a[S+3],L=a[S+4],O=a[S+5],P=a[S+6],B=a[S+7],D=a[S+8],k=P-w,z=B-L,J=D-O,X=g-w,Z=E-L,ee=C-O,K=z*ee-J*Z,_e=J*X-k*ee,V=k*Z-z*X,re=1/(Math.sqrt(K*K+_e*_e+V*V)||1);h[3*A+0]=K*re,h[3*A+1]=_e*re,h[3*A+2]=V*re}let u=new Int32Array(r),d=new Float64Array(r*3),f=1;for(;f<r*2;)f<<=1;let _=f-1,x=new Int32Array(f),p=0;for(let A=0;A<r;A++){let S=3*A,g=Math.trunc(a[S+0]*l),E=Math.trunc(a[S+1]*l),C=Math.trunc(a[S+2]*l),w=(Math.imul(g,73856093)^Math.imul(E,19349663)^Math.imul(C,83492791))&_;for(;;){let L=x[w];if(L===0){let P=3*p;d[P+0]=g,d[P+1]=E,d[P+2]=C,x[w]=p+1,u[A]=p++;break}let O=3*(L-1);if(d[O+0]===g&&d[O+1]===E&&d[O+2]===C){u[A]=L-1;break}w=w+1&_}}let m=new Int32Array(p+1);for(let A=0;A<r;A++)m[u[A]+1]++;for(let A=0;A<p;A++)m[A+1]+=m[A];let v=new Int32Array(r),T=m.slice(0,p);for(let A=0;A<c;A++){let S=3*A;v[T[u[S+0]]++]=A,v[T[u[S+1]]++]=A,v[T[u[S+2]]++]=A}let M=new Float32Array(r*3);for(let A=0;A<c;A++){let S=3*A,g=h[S+0],E=h[S+1],C=h[S+2];for(let w=0;w<3;w++){let L=S+w,O=u[L],P=0,B=0,D=0;for(let z=m[O],J=m[O+1];z<J;z++){let X=3*v[z],Z=h[X+0],ee=h[X+1],K=h[X+2];g*Z+E*ee+C*K>o&&(P+=Z,B+=ee,D+=K)}let k=1/(Math.sqrt(P*P+B*B+D*D)||1);M[3*L+0]=P*k,M[3*L+1]=B*k,M[3*L+2]=D*k}}return n.setAttribute("normal",new Rt(M,3,!1)),n}var Dd="data:image/png;base64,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";var Ud="data:image/png;base64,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";var Hi="#e3140c",mn="#ffd800",_i="#0d0b0c",Fd="#c3c7c9",jr=-7.1,Bs=14.2,$c=.2,ml=4,Od=[4.15,-2.7,-4.15],Bd=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=i}),jc=7,Yn=()=>(jc=jc*16807%2147483647)/2147483647;function zs(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function Cx(i,e,t){let n=zs(t,Math.round(t*ml/Bs)),s=n.getContext("2d"),r=t/Bs,a=x=>(e?jr+Bs-x:x-jr)*r,o=x=>($c+ml-x)*r,l=(x,p)=>{s.fillStyle=p,s.beginPath(),x.forEach(([m,v],T)=>T?s.lineTo(a(m),o(v)):s.moveTo(a(m),o(v))),s.closePath(),s.fill()},c=(x,p,m)=>{s.strokeStyle=p,s.lineWidth=m*r,s.beginPath(),x.forEach(([v,T],M)=>M?s.lineTo(a(v),o(T)):s.moveTo(a(v),o(T))),s.stroke()};jc=11,s.fillStyle=Hi,s.fillRect(0,0,n.width,n.height),l([[3.75,2.5],[1.35,.2],[-3.9,.2],[-1.35,2.5]],mn);let h=2.4/2.3,u=(x,p,m,v,T)=>l([[x,p],[x+v,p],[x+v-m*h,p-m],[x-m*h+v*.3,p-m*.96]],T);for(let x=0;x<26;x++){let p=.5+Yn()*1.9,m=1.35+(p-.2)*h;u(m+Yn()*.5-.1,p,.15+Yn()*.6,.05+Yn()*.1,Yn()>.35?mn:Hi)}for(let x=0;x<34;x++){let p=.6+Yn()*1.8,m=-3.9+(p-.2)*1.108;u(m-Yn()*.9+.2,p,.2+Yn()*.9,.04+Yn()*.12,Yn()>.4?mn:Hi)}[[-2.4,.07],[-3.1,.16],[-3.75,.06],[-4.6,.3],[-5.1,.08]].forEach(([x,p])=>l([[x,2.5],[x+p,2.5],[x+p-3,.2],[x-3,.2]],mn)),l([[4.9,4.3],[4.5,3.3],[-2.6,3.3],[-1.9,4.3]],mn),[[5.3,.16],[5.75,.08],[-2.8,.22],[-3.3,.1],[-3.7,.3]].forEach(([x,p])=>l([[x+.7,4.3],[x+.7+p,4.3],[x+p,3.3],[x,3.3]],mn)),[[4.1,.1],[-1.2,.14]].forEach(([x,p])=>l([[x+.7,4.3],[x+.7+p,4.3],[x+p,3.3],[x,3.3]],Hi));let d=[[3.05,1.5],[1.05,.62],[.72,1.28],[-.42,.5],[-.62,1.78],[-2.05,1.42],[-3.1,1.2],[-4.1,1.28]];s.lineJoin="round",s.lineCap="butt",c(d.map(([x,p])=>[x+.13,p-.12]),_i,.36),l([[-3.95,1.36],[-4.95,1.42],[-6.2,1.95],[-5.1,1.25],[-4,1.02]],_i),c(d,Fd,.36),l([[-4,1.45],[-5,1.5],[-6.3,2],[-5,1.34],[-4,1.09]],Fd),s.fillStyle=_i,s.beginPath(),s.moveTo(a(7.2),o(3.62)),s.lineTo(a(5.4),o(3.5)),s.lineTo(a(-6.1),o(3.42)),s.quadraticCurveTo(a(-6.45),o(3.38),a(-6.25),o(3)),s.lineTo(a(-5.2),o(2.42)),s.quadraticCurveTo(a(-4.9),o(2.28),a(-4.4),o(2.28)),s.lineTo(a(3.4),o(2.28)),s.quadraticCurveTo(a(5.5),o(2.2),a(5.95),o(1.3)),s.lineTo(a(6.1),o(1.02)),s.lineTo(a(7.2),o(1.02)),s.closePath(),s.fill(),[[5,3.3],[3.2,1.5],[1.4,-.3],[-.4,-2.1],[-2.2,-3.9],[-4,-5]].forEach(([x,p])=>{let m=s.createLinearGradient(0,o(3.36),0,o(2.34));m.addColorStop(0,"#2b3036"),m.addColorStop(.5,"#15171a"),m.addColorStop(1,"#22262b"),s.fillStyle=m;let v=Math.min(a(x),a(p));s.fillRect(v,o(3.36),(x-p)*r,1*r)}),s.strokeStyle="#d5d9db",s.lineWidth=.06*r,s.beginPath(),s.moveTo(a(1.9),o(2.24)),s.lineTo(a(3.4),o(2.27)),s.quadraticCurveTo(a(5.45),o(2.2),a(5.95),o(1.3)),s.stroke(),s.strokeStyle="rgba(20,8,6,.42)",s.lineWidth=.016*r;let _=(x,p,m,v)=>{s.beginPath(),s.moveTo(a(x),o(p)),s.lineTo(a(m),o(v)),s.stroke()};_(5.7,1.34,-6.9,1.34),[3.1,2.1,1,-.1,-1.2,-1.95,-4.95,-5.95].forEach(x=>_(x,1.34,x,.3)),e||(_(5.05,2.2,5.05,.35),_(6.15,2.6,6.15,.35),_(5.05,.42,6.15,.42)),[2.6,1.55,.45,-.65,-5.45].forEach(x=>{s.fillStyle="#d9dcdd",s.fillRect(a(x)-.03*r,o(.95),.06*r,.13*r)}),s.fillStyle=_i;for(let x=0;x<11;x++)s.fillRect(a(-5.05-x*.085)-.02*r,o(1.26),.045*r,.78*r);s.fillStyle="#ff9d1c",[2.6,.2,-1.6,-5.7].forEach(x=>s.fillRect(a(x)-.05*r,o(.5),.1*r,.05*r)),s.drawImage(i.mot,a(2.25)-1*r,o(2.2),2*r,.76*r),s.drawImage(i.trait,a(.78)-.37*r,o(2.18),.74*r,.74*r),s.textAlign="center",s.fillStyle="#17100f";try{s.fontStretch="normal"}catch{}s.font=`800 ${.2*r}px Archivo, Arial`,s.fillText("PRESTIGE",a(2.55),o(1.42));try{s.fontStretch="expanded"}catch{}return s.fillStyle="#fff",s.font=`italic 900 ${.82*r}px Archivo, Arial Black, Arial`,s.fillText("G8",a(-3.5),o(2.55)),n}function Ix(i){let e=zs(1024,288),t=e.getContext("2d"),n=1024/Bs;return t.fillStyle="#000",t.fillRect(0,0,1024,288),[[5,3.3],[3.2,1.5],[1.4,-.3],[-.4,-2.1],[-2.2,-3.9],[-4,-5]].forEach(([s,r])=>{let a=i?jr+Bs-s:r-jr,o=t.createLinearGradient(0,(4.2-3.36)*n,0,(4.2-2.34)*n);o.addColorStop(0,"#ffcf87"),o.addColorStop(1,"#5a2c10"),t.fillStyle=o,t.fillRect((a+.06)*n,.84*n,(s-r-.12)*n,n),t.fillStyle="rgba(20,8,6,.75)";for(let l=0;l<2;l++)t.beginPath(),t.roundRect((a+.22+l*.8)*n,1.28*n,.5*n,.8*n,8),t.fill()}),e}function zd(i,e,t){let n=e.getContext("2d"),s=e.width,r=e.height,a=s/2.7,o=u=>(4.2-u)*a,l=s/2;n.fillStyle=Hi,n.fillRect(0,0,s,r),n.fillStyle=mn,n.fillRect(0,0,s,o(3.62)),n.fillStyle=Hi,[[-.95,.2],[.7,.3],[-.5,.06]].forEach(([u,d])=>{n.beginPath(),n.moveTo(l+u*a,o(4.2)),n.lineTo(l+(u+d)*a,o(4.2)),n.lineTo(l+(u+d-.3)*a,o(3.6)),n.lineTo(l+(u-.3)*a,o(3.6)),n.fill()}),n.fillStyle=_i,n.beginPath(),n.moveTo(0,o(3.62)),n.lineTo(s,o(3.62)),n.lineTo(s,o(1.42)),n.quadraticCurveTo(l,o(.98),0,o(1.42)),n.fill();let c=n.createLinearGradient(0,o(3.45),0,o(1.4));c.addColorStop(0,"#1a2026"),c.addColorStop(.45,"#3c4a53"),c.addColorStop(1,"#14181b"),n.fillStyle=c,n.beginPath(),n.moveTo(.16*a,o(3.42)),n.lineTo(s-.16*a,o(3.42)),n.lineTo(s-.1*a,o(1.66)),n.quadraticCurveTo(l,o(1.28),.1*a,o(1.66)),n.fill(),n.fillStyle=_i,n.fillRect(l-.02*a,o(3.42),.04*a,1.9*a),n.strokeStyle="#08090a",n.lineWidth=.035*a,[[-.75,-.05],[.3,.98]].forEach(([u,d])=>{n.beginPath(),n.moveTo(l+u*a,o(1.36)),n.lineTo(l+d*a,o(2.35)),n.stroke()}),n.fillStyle="#050505",n.fillRect(l-.98*a,o(3.4),1.96*a,.34*a),n.fillStyle="#ffc02e",n.textAlign="center",n.textBaseline="middle";try{n.fontStretch="normal"}catch{}let h=.23;do n.font=`800 ${h*a}px Archivo, Arial`,h-=.01;while(n.measureText(t).width>1.86*a);n.fillText(t,l,o(3.22)),n.fillStyle="#d3d7d9",n.beginPath(),n.moveTo(.42*a,o(1.02)),n.quadraticCurveTo(l,o(.72),s-.42*a,o(1.02)),n.lineTo(s-.5*a,o(.88)),n.quadraticCurveTo(l,o(.56),.5*a,o(.88)),n.fill(),n.fillStyle="#1a1a1c",n.beginPath(),n.arc(l,o(.79),.1*a,0,7),n.fill(),n.strokeStyle="#e9ecee",n.lineWidth=.025*a,n.stroke(),n.textBaseline="alphabetic",n.fillStyle="#e9ecee",n.font=`700 ${.11*a}px Archivo, Arial`,n.fillText("Marcopolo",l,o(1.27)),[0,1].forEach(u=>{n.save(),u&&(n.translate(s,0),n.scale(-1,1)),n.fillStyle="#17181a",n.beginPath(),n.moveTo(.02*a,o(1.2)),n.lineTo(.62*a,o(1)),n.lineTo(.5*a,o(.84)),n.lineTo(.02*a,o(.98)),n.fill(),n.fillStyle="#fbfdff",[[.2,1.05],[.36,.985]].forEach(([d,f])=>{n.beginPath(),n.arc(d*a,o(f),.06*a,0,7),n.fill()}),n.fillStyle="#1b1c1e",n.beginPath(),n.roundRect(.2*a,o(.62),.34*a,.14*a,10),n.fill(),n.restore()}),n.fillStyle="#23235c",n.fillRect(l-.26*a,o(.48),.52*a,.13*a),n.fillStyle="#fff",n.font=`700 ${.1*a}px Archivo, Arial`,n.fillText("RAHIMO",l,o(.385)),n.drawImage(i.trait,l-.17*a,o(3.98),.34*a,.34*a)}function Px(i){let e=zs(1024,1517),t=e.getContext("2d"),n=1024,s=n/2.7,r=l=>(4.2-l)*s,a=n/2;t.fillStyle=Hi,t.fillRect(0,0,n,1517),t.fillStyle=mn,((l,c)=>{t.beginPath(),t.moveTo(0,r(2.35-l)),t.lineTo(a,r(1.05-l)),t.lineTo(n,r(2.35-l)),t.lineTo(n,r(2.35-l-c)),t.lineTo(a,r(1.05-l-c)),t.lineTo(0,r(2.35-l-c)),t.fill()})(0,.55),t.strokeStyle=mn,t.lineWidth=.05*s,[[0,3.1,1.6,1.4],[2.7,3.1,1.1,1.4],[.1,1.1,1,1.9],[2.6,1.1,1.7,1.9]].forEach(([l,c,h,u])=>{t.beginPath(),t.moveTo(l*s,r(c)),t.lineTo(h*s,r(u)),t.stroke()}),t.fillStyle=_i,t.beginPath(),t.moveTo(.3*s,r(2.32)),t.lineTo(2.4*s,r(2.32)),t.lineTo(2.25*s,r(1.98)),t.lineTo(.45*s,r(1.98)),t.fill(),t.strokeStyle="#6d7276",t.lineWidth=.03*s,[2.22,2.1].forEach(l=>{t.beginPath(),t.moveTo(.42*s,r(l)),t.lineTo(2.28*s,r(l)),t.stroke()}),t.fillStyle=_i,t.fillRect(0,0,n,.32*s),t.fillStyle="#ff3b22",t.fillRect(a-.35*s,r(3.98),.7*s,.05*s),t.save(),t.filter="none",t.drawImage(i.embJ,a-.33*s,r(3.7),.66*s,.66*s),t.restore(),t.textAlign="center",t.fillStyle=mn,t.font=`800 ${.17*s}px Archivo, Arial`,t.fillText("PRESTIGE",a,r(2.84)),t.font=`600 ${.085*s}px Archivo, Arial`,t.fillText("+226 25 37 37 01  \xB7  +226 64 86 37 56",a,r(2.62)),t.fillText("www.rahimotransport.com",a,r(2.48));try{t.fontStretch="expanded"}catch{}return t.fillStyle="#fff",t.font=`italic 900 ${.3*s}px Archivo, Arial`,t.fillText("G8",2.05*s,r(1.62)),[0,1].forEach(l=>{t.save(),l&&(t.translate(n,0),t.scale(-1,1)),t.fillStyle="#2a0506",t.beginPath(),t.moveTo(0,r(1.95)),t.lineTo(.2*s,r(1.8)),t.lineTo(.42*s,r(.95)),t.lineTo(0,r(1)),t.fill(),t.strokeStyle="#ff2a1c",t.lineWidth=.05*s,t.beginPath(),t.moveTo(.1*s,r(1.8)),t.lineTo(.12*s,r(1.12)),t.lineTo(.33*s,r(1.02)),t.stroke(),t.restore()}),e}async function kd({leger:i,aniso:e}){let[t,n]=await Promise.all([Bd(Dd),Bd(Ud)]),s=zs(384,384),r=s.getContext("2d");r.drawImage(n,0,0),r.globalCompositeOperation="source-in",r.fillStyle=mn,r.fillRect(0,0,384,384);let a={mot:t,trait:n,embJ:s},o=i?2048:4096,l=Y=>{let ie=new kn(Y);return ie.colorSpace=Ft,ie.anisotropy=e,ie},c=zs(1024,1517);zd(a,c,"RAHIMO PRESTIGE");let h=l(c),u=new hi;u.moveTo(-6.85,.45),[...Od].reverse().forEach(Y=>{u.lineTo(Y-.66,.42),u.absarc(Y,.56,.67,Math.PI+.2,-.2,!0)}),u.lineTo(6.6,.38),u.splineThru([[6.9,.5],[7.02,.9],[7,1.3],[6.82,1.95],[6.5,2.65],[6.12,3.3],[5.75,3.68],[5.2,3.88],[4.4,3.96]].map(Y=>new ce(...Y))),u.lineTo(-5.9,3.98),u.splineThru([[-6.6,3.86],[-6.95,3.5],[-7,2.6],[-7.04,1.5],[-6.98,.8],[-6.85,.45]].map(Y=>new ce(...Y)));let d=.2,f=new Di(u,{depth:2.6-2*d,steps:10,curveSegments:14,bevelEnabled:!0,bevelThickness:d,bevelSize:d,bevelOffset:-d,bevelSegments:5});f.translate(0,0,-(1.3-d));let _=f.attributes.position;for(let Y=0;Y<_.count;Y++){let ie=_.getX(Y),se=_.getY(Y),Se=_.getZ(Y),we=Math.abs(Se)/1.3,Oe=Ns.smoothstep(ie,4.6,6.8),Je=Ns.smoothstep(-ie,6,7);ie+=-.62*we**3*Oe+.16*we**4*Je,Se*=1-.075*Ns.smoothstep(se,1.8,4),_.setXYZ(Y,ie,se,Se)}f.index&&(f=f.toNonIndexed()),f.deleteAttribute("uv"),f=Nd(f,.62);let x=f.attributes.position,p=f.attributes.normal,m=[[],[],[],[],[]],v=new N,T=new N,M=new N,A=new N;for(let Y=0;Y<x.count;Y+=3){v.fromBufferAttribute(x,Y),T.fromBufferAttribute(x,Y+1),M.fromBufferAttribute(x,Y+2),A.copy(T).sub(v).cross(M.clone().sub(v)).normalize();let ie=(v.x+T.x+M.x)/3,se=(v.y+T.y+M.y)/3,Se=4;ie>5.5&&A.x>.3&&Math.abs(A.z)<.9&&se>.4?Se=2:Math.abs(A.z)>.5?Se=A.z>0?0:1:A.x>.22&&ie>4.6?Se=2:A.x<-.3&&ie<-5.9?Se=3:A.y>.2&&se>2&&(Se=0),m[Se].push([Y,A.y>.2&&Math.abs(A.z)<=.5])}let S=new Float32Array(x.count*3),g=new Float32Array(x.count*3),E=new Float32Array(x.count*2),C=new Tt,w=0;m.forEach((Y,ie)=>{let se=w;Y.forEach(([Se,we])=>{for(let Oe=0;Oe<3;Oe++,w++){let Je=x.getX(Se+Oe),st=x.getY(Se+Oe),U=x.getZ(Se+Oe);S.set([Je,st,U],w*3),g.set([p.getX(Se+Oe),p.getY(Se+Oe),p.getZ(Se+Oe)],w*3);let Mt=(Je-jr)/Bs,qe=(st-$c)/ml;E.set(ie===0?we?[Mt+U*.03,(3.86-$c)/ml]:[Mt,qe]:ie===1?[1-Mt,qe]:ie===2?[.5-U/2.7,qe]:ie===3?[.5+U/2.7,qe]:[0,0],w*2)}}),w>se&&C.addGroup(se,w-se,ie)}),C.setAttribute("position",new Rt(S,3)),C.setAttribute("normal",new Rt(g,3)),C.setAttribute("uv",new Rt(E,2));let L=Y=>new Cr({roughness:.5,metalness:0,clearcoat:.85,clearcoatRoughness:.08,...Y}),O=[!1,!0].map(Y=>L({map:l(Cx(a,Y,o)),emissive:16777215,emissiveMap:l(Ix(Y)),emissiveIntensity:0})),P=[...O,L({map:h}),L({map:l(Px(a))}),new pn({color:1381140,roughness:.9})],B=new Ot,D=new Ot;B.add(D);let k=new dt(C,P);k.castShadow=!0,D.add(k);let z=new ws([[.3,-.15],[.47,-.16],[.52,-.11],[.53,0],[.52,.11],[.47,.16],[.3,.15]].map(Y=>new ce(...Y)),40),J=new ws([[0,.1],[.09,.1],[.1,.05],[.2,.02],[.24,.11],[.31,.15],[.33,.13]].map(Y=>new ce(...Y)),40),X=$r(Array.from({length:10},(Y,ie)=>new wn(.018,.018,.04,8).translate(Math.cos(ie*Math.PI/5)*.15,.06,Math.sin(ie*Math.PI/5)*.15))),Z=$r(Array.from({length:10},(Y,ie)=>new wn(.026,.026,.02,10).translate(Math.cos((ie+.5)*Math.PI/5)*.225,.078,Math.sin((ie+.5)*Math.PI/5)*.225))),ee=new pn({color:1644570,roughness:.92}),K=new pn({color:14277854,roughness:.28,metalness:.85,side:Qt}),_e=new pn({color:1118481}),V=[];Od.forEach(Y=>[1,-1].forEach(ie=>{let se=new Ot,Se=new Ot;[[z,ee],[J,K],[X,K],[Z,_e]].forEach(([we,Oe])=>Se.add(new dt(we,Oe))),Se.children[0].castShadow=!0,se.add(Se),se.rotation.x=ie*Math.PI/2,se.position.set(Y,.53,ie*1.09),B.add(se),V.push([Se,ie])}));let re=new dt(new dn(11,.5,1.7),_e);re.position.set(0,.75,0),D.add(re);let de=L({color:15330284}),De=L({color:1052689});[1,-1].forEach(Y=>{let ie=new Ts([[5.75,3.3,Y*1.12],[6.4,3.42,Y*1.3],[6.95,3.28,Y*1.38],[7.08,3,Y*1.39]].map(we=>new N(...we))),se=new dt(new Rr(ie,24,.05,10),(Y>0,de));se.castShadow=!0,D.add(se);let Se=new dt(new bs(.1,.3,6,14),de);Se.scale.set(.7,1,1.1),Se.position.set(7.09,2.82,Y*1.39),D.add(Se)});let fe=new dt(new bs(.78,1.5,6,20),L({color:mn}));fe.rotation.z=Math.PI/2,fe.scale.set(.16,1,1),fe.position.set(-.4,3.98,0),D.add(fe);let Pe=new zn({color:16774876,transparent:!0,opacity:0,depthWrite:!1,blending:Bi}),ht=zs(128,128),Ue=ht.getContext("2d"),Xe=Ue.createRadialGradient(64,64,2,64,64,64);Xe.addColorStop(0,"#fff"),Xe.addColorStop(.18,"rgba(255,240,205,.75)"),Xe.addColorStop(1,"rgba(255,220,160,0)"),Ue.fillStyle=Xe,Ue.fillRect(0,0,128,128);let je=new kn(ht),ne=[];[1,-1].forEach(Y=>{let ie=new vs(new Li({map:je,transparent:!0,opacity:0,depthWrite:!1,blending:Bi}));ie.position.set(6.95,1.02,Y*.9),ie.scale.setScalar(1.25),D.add(ie),ne.push(ie);let se=new dt(new Vn(1.7,10,24,1,!0).translate(0,-5,0),Pe);se.rotation.z=Math.PI/2-.05,se.position.set(6.95,1,Y*.95),D.add(se);let Se=new vs(new Li({map:je,color:16720401,transparent:!0,opacity:0,depthWrite:!1,blending:Bi}));Se.position.set(-7.05,1.4,Y*1.1),Se.scale.setScalar(1.3),D.add(Se),ne.push(Se)});let he=new Dr(16771517,0,45,.42,.7,1.2);return he.position.set(7,1.3,0),he.target.position.set(22,0,0),B.add(he,he.target),{objet:B,rouler(Y,ie){V.forEach(([se,Se])=>{se.rotation.y=-Se*ie/.53}),D.position.y=Math.sin(Y*5.1)*.008+Math.sin(Y*2.3)*.01,D.rotation.x=Math.sin(Y*1.7)*.0035},nuit(Y){O.forEach(ie=>ie.emissiveIntensity=Y*.85),ne.forEach(ie=>ie.material.opacity=Y),Pe.opacity=Y*.07,he.intensity=Y*260,P[2].emissive.set(16777215),P[2].emissiveMap=h,P[2].emissiveIntensity=.06+Y*.22},ligne(Y){zd(a,c,Y),h.needsUpdate=!0}}}var Qc=99,_t=(i=0,e=1)=>(Qc=Qc*16807%2147483647,i+Qc/2147483647*(e-i)),rt=(i=0,e=0,t=0,n=1,s=n,r=n,a=0,o=0)=>new ot().compose(new N(i,e,t),new hn().setFromEuler(new un(0,a,o)),new N(n,s,r)),$t=class{constructor(){this.g=[]}plus(e,t,n){let s=e.index?e.toNonIndexed():e.clone();n&&s.applyMatrix4(n),s.deleteAttribute("uv"),s.computeVertexNormals();let r=s.attributes.position.count,a=new ke(t),o=new Float32Array(r*3);for(let l=0;l<r;l++)o.set([a.r,a.g,a.b],l*3);return s.setAttribute("color",new Rt(o,3)),this.g.push(s),this}fin(){return $r(this.g)}},Kt=(i,e,t,n=7)=>new wn(i,e,t,n).translate(0,t/2,0),Qr=i=>new Ar(1,i),xi=(i,e,t)=>new dn(i,e,t).translate(0,e/2,0),gl=new Ui({vertexColors:!0});function Lx(){let i=new $t;return i.plus(Kt(.12,.22,2.6),"#5b3d2a",rt(0,0,0,1,1,1,0,.12)),i.plus(Kt(.07,.12,2),"#5b3d2a",rt(-.3,2.3,0,1,1,1,0,.75)),i.plus(Kt(.07,.12,1.9),"#5b3d2a",rt(-.3,2.3,0,1,1,1,0,-.6)),[[-1.7,3.9,0,1.7],[.9,4.1,.4,1.9],[-.2,4.5,-.6,2.1],[-.4,4,1,1.5]].forEach(([e,t,n,s],r)=>i.plus(Qr(1),r%2?"#6f8a35":"#5c7a2f",rt(e,t,n,s,s*.28,s*.9,r))),i.fin()}function Nx(){let i=new $t;return i.plus(Kt(.2,.32,2),"#4e3525"),[[0,3.2,0,1.7],[1,2.8,.4,1.2],[-1,2.9,-.3,1.25],[.1,4.1,.2,1.2]].forEach(([e,t,n,s],r)=>i.plus(Qr(1),r%2?"#4a7a35":"#3f6b30",rt(e,t,n,s,s*.85,s,r))),i.fin()}function Dx(){let i=new $t;i.plus(Kt(.85,1.35,4.2,10),"#8a6a55");for(let e=0;e<7;e++){let t=e*.9;i.plus(Kt(.1,.34,2.6),"#8a6a55",new ot().makeRotationY(t).multiply(rt(.3,3.9,0,1,1,1,0,-.75))),i.plus(Qr(1),"#6d8a3b",rt(Math.cos(t)*2.2,6,-Math.sin(t)*2.2,.95,.5,.95))}return i.fin()}function Ux(){let i=new $t;for(let e=0;e<6;e++)i.plus(new Vn(.05,.8,3).translate(0,.4,0),e%2?"#d8b25a":"#b99542",rt(_t(-.2,.2),0,_t(-.2,.2),1,_t(.7,1.3),1,_t(0,6),_t(-.4,.4)));return i.fin()}function Fx(){let i=new $t;return i.plus(new Vn(.6,2,7).translate(0,1,0),"#a8502b"),i.plus(new Vn(.4,1.3,6).translate(0,.6,0),"#9a4726",rt(.5,0,.2)),i.fin()}function Ox(){let i=new $t;for(let e=0;e<6;e++)i.plus(Kt(.13,.16,1.15),"#8a6d50",rt(Math.sin(e*.16)*e*.18,e*1.1,0,1,1,1,0,-e*.045));for(let e=0;e<9;e++){let t=new Rn(3,.55,6,1).rotateX(-Math.PI/2).translate(1.5,0,0),n=t.attributes.position;for(let r=0;r<n.count;r++)n.setY(r,.5*Math.sin(n.getX(r)*.9)-n.getX(r)**2*.16);i.plus(t,e%2?"#3f8a46":"#58a052",rt(.85,6.7,0,1,1,1,e*.7));let s=t.clone();s.index.array.reverse(),i.plus(s,"#2f6e38",rt(.85,6.69,0,1,1,1,e*.7))}return i.fin()}var Gd=[-4,0,1,-3,1,-1,0,-4],Vd={ouaga(){let i=new $t,e="#e9d3a8",t="#d79c55";for(let n=0;n<4;n++){let s=new hi;s.moveTo(11,0),s.quadraticCurveTo(4.6,3,3.2,13),s.lineTo(1.4,13),s.quadraticCurveTo(2.4,3.5,7.6,0),s.closePath(),i.plus(new Di(s,{depth:2.4,bevelEnabled:!1,curveSegments:10}).translate(0,0,-1.2),n%2?e:"#f3e2bd",rt(0,0,0,1,1,1,n*Math.PI/2+Math.PI/4))}return i.plus(Kt(6.4,5.4,1.6,24),t,rt(0,6.6,0)),i.plus(Kt(5.2,5.2,.5,24),"#fff1cf",rt(0,8.2,0)),i.plus(Kt(2.2,2.8,13,12),e,rt(0,5,0)),i.plus(Kt(5,2.4,1.9,24),e,rt(0,15.5,0)),i.plus(Kt(3.1,3.1,1.6,18),"#8b5a3a",rt(0,17.4,0)),i.plus(Qr(3),"#d9b777",rt(0,19.4,0,2.2)),i.plus(Kt(.05,.25,5),"#c9a45e",rt(0,21.3,0)),i.fin()},bobo(){let i=new $t,e="#e2cba0",t="#5a3d28",n=(s,r,a,o)=>{i.plus(new wn(o*.12,o,a,10).translate(0,a/2,0),e,rt(s,0,r));for(let l=1.6;l<a-1;l+=1.35)for(let c=0;c<6;c++){let h=c*1.047+l,u=o*(1-l/a*.88);i.plus(new wn(.07,.07,1,4).rotateZ(Math.PI/2),t,rt(s+Math.cos(h)*(u+.3),l,r-Math.sin(h)*(u+.3),1,1,1,h))}};i.plus(xi(26,4.6,10),"#d9bf92");for(let s=0;s<10;s++)n(-12.4+s*2.75,5.2,s%3?6.6:8.2,1.05);return n(4,0,17,3),n(-9,0,11.5,2.3),n(12,-1,9.5,1.9),i.fin()},banfora(){let i=new $t,e=(t,n,s,r)=>{let a=Math.round(s/.7);for(let o=0;o<a;o++){let l=o/a,c=r*Math.sqrt(1-l*l*.93)*(o%2?1:.94);i.plus(Kt(c*.97,c,s/a,14),o%2?"#8f8272":"#6f6458",rt(t,o*s/a,n))}};[[-15,2,8,5],[-7,-5,12,6],[16,-3,10,6],[22,3,6.5,4.4],[9,-9,14,6.5]].forEach(t=>e(...t));for(let t=0;t<5;t++)i.plus(xi(13-t*1.6,1.8,7),t%2?"#7d5f49":"#6a4f3d",rt(1.5,t*1.8,-4-t*.4));for(let t=0;t<5;t++)i.plus(xi(4.4-t*.5,1.9,.3),t%2?"#eafaff":"#c5ebf5",rt(1.5,t*1.8,-.3-t*.4));return i.plus(Kt(7,7.4,.12,24),"#5fc0d3",rt(1.5,.1,4)),i.fin()},abidjan(){let i=new $t;[[-22,13,5],[-16,21,5.4],[-10,16,5],[2,27,6],[9,19,5],[15,24,5.5],[21,15,5],[27,11,5]].forEach(([e,t,n],s)=>{i.plus(xi(n,t,n),["#394a63","#4a5f7d","#2f3e55"][s%3],rt(e,0,Gd[s]))}),i.plus(new Vn(6.4,13,4).translate(0,6.5,0),"#5b6d84",rt(-4,0,5,1,1,1,.78)),i.plus(xi(90,.5,2.4),"#cfd3d6",rt(0,2.5,13));for(let e=-7;e<8;e++)i.plus(xi(.8,2.6,1.6),"#aab0b5",rt(e*6,0,13));return i.fin()},lome(){let i=new $t;return[[-10,9,6],[-3,15,6],[12,7,9]].forEach(([e,t,n],s)=>i.plus(xi(n,t,5),["#f2ead9","#e7d6bb","#fff6e6"][s],rt(e,0,-4))),i.fin()}};function Bx(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d");e.fillStyle="#d8d8d8",e.fillRect(0,0,512,512);for(let n=0;n<5200;n++){let s=_t(150,255)|0;e.fillStyle=`rgba(${s},${s},${s},${_t(.05,.3)})`;let r=_t(1,9),a=_t(0,512),o=_t(0,512);e.beginPath(),e.ellipse(a,o,r*1.8,r,0,0,7),e.fill()}let t=new kn(i);return t.wrapS=t.wrapT=Ii,t.colorSpace=Ft,t}function zx(){let i=document.createElement("canvas");i.width=1024,i.height=512;let e=i.getContext("2d");e.fillStyle="#4b484a",e.fillRect(0,0,1024,512);for(let n=0;n<9e3;n++){let s=_t(40,130)|0;e.fillStyle=`rgba(${s},${s},${s},.35)`,e.fillRect(_t(0,1024),_t(0,512),2,2)}e.fillStyle="rgba(20,18,20,.25)",[90,178,330,420].forEach(n=>e.fillRect(0,n,1024,34)),e.fillStyle="#f1ede2",e.fillRect(0,22,1024,9),e.fillRect(0,481,1024,9),e.fillRect(120,251,400,10);let t=new kn(i);return t.wrapS=Ii,t.colorSpace=Ft,t}var Ze=i=>new ke(i),vi=(i,e,t)=>new N(i,e,t),_l={matin:{haut:Ze("#4db4ea"),bas:Ze("#fff0cb"),soleil:Ze("#ffe3b0"),ps:vi(14,15,16),is:3,hc:Ze("#cfe8ff"),hs:Ze("#c9784a"),ih:1.35,sol:Ze("#d9713a"),env:.5,nuit:0},jour:{haut:Ze("#2f8fcf"),bas:Ze("#e4f3fa"),soleil:Ze("#fff3da"),ps:vi(6,20,13),is:3.2,hc:Ze("#dff0ff"),hs:Ze("#c58255"),ih:1.6,sol:Ze("#d17a47"),env:.55,nuit:0},bobo:{haut:Ze("#e8743a"),bas:Ze("#ffd58a"),soleil:Ze("#ffc477"),ps:vi(-10,9,15),is:3,hc:Ze("#ffd9ae"),hs:Ze("#a4512c"),ih:1.3,sol:Ze("#c9602f"),env:.45,nuit:.1},banfora:{haut:Ze("#3aa6c9"),bas:Ze("#e6f7dd"),soleil:Ze("#fff6d8"),ps:vi(8,18,12),is:3,hc:Ze("#e2f7ff"),hs:Ze("#7b9a4a"),ih:1.7,sol:Ze("#8fae52"),env:.55,nuit:0},abidjan:{haut:Ze("#1d1b4b"),bas:Ze("#f0806a"),soleil:Ze("#ffb08a"),ps:vi(-12,8,14),is:1.5,hc:Ze("#8f8fd0"),hs:Ze("#5a3b46"),ih:1.25,sol:Ze("#6b5a55"),env:.5,nuit:.85},lome:{haut:Ze("#1c93c4"),bas:Ze("#d6f6f1"),soleil:Ze("#fffbe6"),ps:vi(9,19,12),is:3.2,hc:Ze("#dcfbff"),hs:Ze("#cbb27c"),ih:1.7,sol:Ze("#ecd29a"),env:.55,nuit:0},nuit:{haut:Ze("#0b1030"),bas:Ze("#57405f"),soleil:Ze("#9db4ff"),ps:vi(8,14,14),is:1.1,hc:Ze("#5a6bb0"),hs:Ze("#4a3a48"),ih:1.35,sol:Ze("#8a6a62"),env:.34,nuit:1}};function Hd(i,e){let t={};for(let D in _l.matin){let k=_l.matin[D];t[D]=k.clone?k.clone():k}let n=new dt(new wr(400,32,16),new fn({side:Bt,depthWrite:!1,fog:!1,uniforms:{haut:{value:t.haut},bas:{value:t.bas},sol:{value:t.soleil},dir:{value:vi(0,1,0)},nuit:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 haut,bas,sol,dir;uniform float nuit;
      float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
      void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 c=mix(bas,haut,pow(smoothstep(0.,.62,y),.62));float s=max(dot(n,normalize(dir)),0.);c+=sol*(pow(s,420.)*1.4+pow(s,9.)*.2)*(1.-nuit*.75);
      vec2 g=vec2(atan(n.z,n.x)*95.,asin(n.y)*95.);vec2 id=floor(g);float a1=h(vec3(id,1.)),a2=h(vec3(id,2.));float e=step(.965,h(vec3(id,3.)))*smoothstep(.13*a1+.05,0.,length(fract(g)-.2-.6*vec2(a1,a2)));c+=e*nuit*smoothstep(.12,.4,y)*vec3(.9);gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`}));i.add(n),i.fog=new cr(t.bas,45,190);let s=new Fr(16777215,3);s.castShadow=!0,s.shadow.mapSize.setScalar(e?1024:2048),Object.assign(s.shadow.camera,{left:-11,right:11,top:9,bottom:-7,near:1,far:60}),s.shadow.bias=-4e-4,s.shadow.normalBias=.03,s.shadow.radius=5,i.add(s,s.target);let r=new Pr(16777215,16777215,1.4);i.add(r);let a=Bx();a.repeat.set(50,50);let o=new dt(new Rn(600,600),new Ui({map:a,color:t.sol}));o.rotation.x=-Math.PI/2,o.position.y=-.03,o.receiveShadow=!0,i.add(o);let l=zx();l.repeat.set(50,1),l.anisotropy=8;let c=new dt(new Rn(600,9),new pn({map:l,roughness:.95}));c.rotation.x=-Math.PI/2,c.position.set(0,0,-1.9),c.receiveShadow=!0,i.add(c);let h=150,u=[new Ot,new Ot,new Ot],d=new Ot;i.add(d);let f=new Et,_=(D,k,z,J,X,Z,ee)=>{let K=[];for(let _e=0;_e<k;_e++){let V=_t()>.3?-1:1,re=V*_t(z,J)+(V<0?-2:2);V>0&&Z>.95&&re<30&&(re=-Math.abs(re)-4),f.position.set(_t(0,h),0,re),f.rotation.y=_t(0,6),f.scale.setScalar(_t(X,Z)),f.updateMatrix(),K.push(f.matrix.clone())}u.forEach(_e=>{let V=new Ms(D,gl,k);K.forEach((re,de)=>V.setMatrixAt(de,re)),V.frustumCulled=!1,V.userData.palme=ee,_e.add(V)})},x=e?.55:1;_(Lx(),22*x|0,12,95,.8,1.7,!1),_(Nx(),16*x|0,14,95,.7,1.4,!1),_(Dx(),5,22,80,.9,1.4,!1),_(Ux(),260*x|0,4.5,34,.5,.95),_(Fx(),12*x|0,8,45,.5,.9,!1),_(Ox(),16,13,60,.8,1.3,!0),u.forEach(D=>d.add(D));let p=new $t;for(let D=0;D<15;D++)p.plus(xi(.14,.75,.14),D%5?"#f3efe6":"#e3140c",rt(D*10,0,-7.2));let m=p.fin();u.forEach(D=>D.add(new dt(m,gl)));let v=new $t;for(let D=0;D<18;D++){let k=D/18*6.28;v.plus(Qr(2),"#8c6a62",rt(Math.cos(k)*175,-3,Math.sin(k)*175,_t(30,55),_t(8,19),_t(20,30),k))}i.add(new dt(v.fin(),gl));let T=new dt(new Rn(500,130),new pn({color:2073528,roughness:.18,metalness:.1,transparent:!0,opacity:0}));T.rotation.x=-Math.PI/2,T.position.set(0,.02,-91),T.visible=!1,i.add(T);let M=new Ui({vertexColors:!0,emissive:0}),A={};for(let D in Vd){let k=new dt(Vd[D](),D==="abidjan"?M:gl);k.position.set(47,-40,-42),k.visible=!1,k.rotation.y=-.42,k.userData.h=0,i.add(k),A[D]=k}{let D=[],k=A.abidjan;[[-22,13],[-16,21],[-10,16],[2,27],[9,19],[15,24],[21,15],[27,11]].forEach(([J,X],Z)=>{for(let ee=1.4;ee<X-1;ee+=1.5)for(let K=-2;K<3;K++)_t()>.35&&D.push(rt(J+K*.92,ee,Gd[Z]+[5,5.4,5,6,5,5.5,5,5][Z]/2+.06))});let z=new Ms(new Rn(.5,.8),new zn({color:16766346}),D.length);D.forEach((J,X)=>z.setMatrixAt(X,J)),k.add(z)}let S=e?60:130,g=new Float32Array(S*3),E=Array.from({length:S},()=>[_t(),_t(-1.4,1.4),_t(.3,1.4),_t(.5,1)]),C=new Tt;C.setAttribute("position",new Rt(g,3));let w=document.createElement("canvas");w.width=w.height=64;{let D=w.getContext("2d"),k=D.createRadialGradient(32,32,0,32,32,32);k.addColorStop(0,"rgba(255,255,255,.5)"),k.addColorStop(1,"rgba(255,255,255,0)"),D.fillStyle=k,D.fillRect(0,0,64,64)}let L=new fr(C,new Ss({map:new kn(w),size:1.7,transparent:!0,opacity:.3,depthWrite:!1,color:14721130}));L.frustumCulled=!1,i.add(L);let O=_l.matin,P=null,B=!1;return{etat:t,ambiance(D,k){O=_l[D]||O,P=k||null,B=k==="lome"||k==="abidjan"},maj(D,k,z){let J=1-Math.exp(-k*2.6);for(let ee in t)t[ee].isColor||t[ee].isVector3?t[ee].lerp(O[ee],J):t[ee]+=(O[ee]-t[ee])*J;i.fog.color.copy(t.bas),s.color.copy(t.soleil),s.intensity=t.is,s.position.copy(t.ps),r.color.copy(t.hc),r.groundColor.copy(t.hs),r.intensity=t.ih,i.environmentIntensity=t.env,n.material.uniforms.dir.value.copy(t.ps),n.material.uniforms.nuit.value=t.nuit,o.material.color.copy(t.sol),L.material.color.copy(t.sol).lerp(t.bas,.35),a.offset.x=D/12%1,l.offset.x=D/12%1;let X=D%h;u.forEach((ee,K)=>ee.position.x=(K-1)*h-X+h*0),u.forEach(ee=>ee.children.forEach(K=>{K.userData.palme===!0?K.visible=B:K.userData.palme===!1&&(K.visible=!B)}));for(let ee in A){let K=A[ee],_e=ee===P?1:0;K.userData.h+=(_e-K.userData.h)*(1-Math.exp(-k*(_e?2.4:6))),K.visible=K.userData.h>.01,K.position.y=-34*(1-K.userData.h)}let Z=B?.95:0;T.material.opacity+=(Z-T.material.opacity)*J,T.visible=T.material.opacity>.01,T.material.color.set(P==="abidjan"?3489902:2073528);for(let ee=0;ee<S;ee++){let[K,_e,V,re]=E[ee],de=(K+D*.055*re)%1;g[ee*3]=-4.5-de*11,g[ee*3+1]=.15+de*V,g[ee*3+2]=_e*(1+de*.8)}C.attributes.position.needsUpdate=!0,L.material.opacity=.26*z}}}var eh={accueil:{p:[18.2,1.9,14.6],c:[.4,1.95,0],f:30,s:[.165,-.13],z:1.62,m:-.2,a:"matin",v:1},face:{p:[18.6,1.6,8.2],c:[1.2,1.9,0],f:30,s:[.2,0],z:1.5,m:.2,a:"jour",v:.9},profil:{p:[.5,2.2,24],c:[0,1.95,0],f:36,s:[.18,0],z:1.75,m:.22,a:"jour",v:1},arriere:{p:[-16.8,3.9,-12.4],c:[-.6,1.8,0],f:32,s:[.17,0],z:1.45,m:.2,a:"bobo",v:1},haut:{p:[10,10,12.5],c:[0,1.2,0],f:34,s:[.18,0],z:1.5,m:.2,a:"jour",v:1},voyage:{p:[-16,3.6,13.5],c:[8,3.4,-9],f:42,s:[.14,0],z:1.18,m:.17,a:"matin",v:1.1},nuit:{p:[14.5,1.15,8.5],c:[.9,1.9,0],f:30,s:[.17,-.02],z:1.6,m:.18,a:"nuit",v:1}};async function Wd(i,{sobre:e}){let t=matchMedia("(max-width: 820px)").matches||(navigator.hardwareConcurrency||8)<=4,n=new dl({canvas:i,antialias:!0,powerPreference:"high-performance"});n.toneMapping=Or,n.toneMappingExposure=1,n.shadowMap.enabled=!0,n.shadowMap.type=Fi;let s=Math.min(devicePixelRatio||1,t?1.5:1.75),r=new ps,a=new Ht(30,1,.3,700);{let K=new ps,_e=(re,de,De,fe,Pe,ht,Ue,Xe)=>{let je=new dt(new dn(re,de,De),new zn({color:new ke(Ue).multiplyScalar(Xe),side:Qt}));je.position.set(fe,Pe,ht),K.add(je)};K.background=new ke("#a9c8dc"),_e(80,.1,80,0,-3,0,"#8f5538",.7),_e(80,1.4,.1,0,4,30,"#ffffff",3.5),_e(80,1.4,.1,0,4,-30,"#ffffff",3),_e(.1,2,40,30,7,0,"#fff3dc",3),_e(30,.1,5,0,22,4,"#ffffff",5),_e(80,3,.1,0,-1,31,"#4d3a30",1),_e(80,3,.1,0,-1,-31,"#4d3a30",1);let V=new Us(n);r.environment=V.fromScene(K,.02).texture,V.dispose()}let o=Hd(r,t),l=await kd({leger:t,aniso:Math.min(8,n.capabilities.getMaxAnisotropy())});r.add(l.objet);let c="accueil",h=0,u=0,d=0,f=0,_=0,x=!1,p=e?0:1,m=1,v=1,T=!0,M=0,A="",S=new N(24,3.2,9),g=new N(0,1.9,0),E=30,C=.1,w=0,L=!0,O=new N,P=new N;function B(){m=i.clientWidth||innerWidth,v=i.clientHeight||innerHeight,n.setPixelRatio(Math.min(s,Math.max(.7,Math.sqrt(32e5/(m*v))))),n.setSize(m,v,!1),a.aspect=m/v}B();let D;addEventListener("resize",()=>{clearTimeout(D),D=setTimeout(()=>{B(),e&&k(0,!0)},90)});function k(K,_e){let V=eh[c],re=m/v<1.05,de=_e?1:1-Math.exp(-K*(L?1.25:2.5));O.set(...V.p),P.set(...V.c);let De=re?V.z*Math.max(1,.62/(m/v))**.55:Math.max(1,(1.62/(m/v))**.8);O.sub(P).multiplyScalar(De).add(P),!e&&c!=="voyage"&&O.applyAxisAngle(Et.DEFAULT_UP,(h-.5)*.34),f+=(_-f)*(_e?1:1-Math.exp(-K*6)),O.applyAxisAngle(Et.DEFAULT_UP,f),O.y=Math.max(O.y,.7),S.lerp(O,de),g.lerp(P,de),E+=(V.f-E)*de,C+=((re?0:V.s[0])-C)*de,w+=((re?V.m:V.s[1])-w)*de,a.position.copy(S);let fe=Math.hypot(a.position.x*.72,a.position.z);if(fe<9){let Pe=9/Math.max(fe,.01);a.position.x*=Pe,a.position.z*=Pe}e||(a.position.y+=Math.sin(d*.7)*.04),a.fov=E,a.lookAt(g),a.setViewOffset(m,v,-C*m,w*v,m,v),a.updateProjectionMatrix(),p+=((e?0:V.v)-p)*de,u+=p*K*15,o.maj(u,_e?10:K,p),l.rouler(e?0:d,u),l.nuit(Math.max(o.etat.nuit,x?1:0)),n.render(r,a)}let z=0,J=0;function X(K){if(requestAnimationFrame(X),!T||document.hidden){M=0;return}let _e=M?(K-M)/1e3:.016;M=K;let V=Math.min(_e,.05);d+=V,d>4.2&&(L=!1),k(V),++J>60&&_e<.5&&(z=_e>(s>1?.022:.03)?z+1:Math.max(0,z-1),z>40&&s>.8&&(s=s>1?Math.max(1,s*.8):.8,z=0,B()))}k(0,e),e||requestAnimationFrame(X);let Z=()=>{e&&k(1e-4,!0)};return{plan(K,_e,V,re){let de=eh[K];de&&(c!==K?(c=K,_=0,o.ambiance(V||de.a,re),Z()):V&&o.ambiance(V,re),h=_e)},ville(K,_e){o.ambiance(K,_e),Z()},tourner(K){_+=K,Z()},orienter(K){_=K,Z()},phares(K){x=K,o.ambiance(K?"nuit":eh[c].a),Z()},girouette(K){K!==A&&(A=K,l.ligne(K),Z())},actif(K){T=K},infos:()=>({dpr:s,appels:n.info.render.calls,tri:n.info.render.triangles,plan:c})}}var xt=i=>document.querySelector(i),ia=i=>[...document.querySelectorAll(i)],ih=document.documentElement;ih.classList.add("js");var lh=matchMedia("(prefers-reduced-motion: reduce)").matches,Dt=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!=null&&(n.textContent=t),n},kx="22677052088",qd=i=>`https://wa.me/${kx}?text=${encodeURIComponent(i)}`,sh=i=>String(i).replace(/\B(?=(\d{3})+$)/g,"\u202F"),gn=[0,1,2,3,4,5,6],ch=[{de:"Ouagadougou",vers:"Bobo-Dioulasso",h:["07h30","10h00","10h30","14h00","14h30","18h30","23h30"],j:gn,p:[7500,9e3]},{de:"Ouagadougou",vers:"Bobo-Dioulasso",h:["12h30"],j:gn,p:[7500],n:"Convoi Classic, gare de Tanghin ou escale de Pissy"},{de:"Ouagadougou",vers:"Bobo-Dioulasso",h:["10h00"],j:[5,0],p:[15e3],g8:1},{de:"Bobo-Dioulasso",vers:"Ouagadougou",h:["07h30","10h00","10h30","14h00","14h30","18h30","23h55"],j:gn,p:[7500,9e3]},{de:"Bobo-Dioulasso",vers:"Ouagadougou",h:["12h30"],j:gn,p:[7500],n:"Convoi Classic, gare du Boulevard"},{de:"Bobo-Dioulasso",vers:"Ouagadougou",h:["23h00"],j:[5,0],p:[15e3],g8:1},{de:"Ouagadougou",vers:"Banfora",h:["07h30","10h00","10h30","14h00","14h30","23h30"],j:gn,p:[9500,11e3]},{de:"Bobo-Dioulasso",vers:"Banfora",h:["06h00","08h30","12h30","15h30","18h00","20h30"],j:gn,p:[2e3]},{de:"Ouagadougou",vers:"Abidjan",h:["09h00"],j:gn,p:[29500,32500,37500],n:"Via Bouak\xE9 et Yamoussoukro"},{de:"Ouagadougou",vers:"Abidjan",h:["07h00"],j:[2,4,0],p:[8e4],g8:1},{de:"Abidjan",vers:"Ouagadougou",h:["08h00"],j:[2,4,6],p:[],g8:1},{de:"Bobo-Dioulasso",vers:"Abidjan",h:["15h00"],j:gn,p:[22e3,25e3,3e4],n:"Via Bouak\xE9 et Yamoussoukro"},{de:"Ouagadougou",vers:"Bouak\xE9",h:["09h00"],j:gn,p:[]},{de:"Ouagadougou",vers:"Yamoussoukro",h:["09h00"],j:gn,p:[]},{de:"Bobo-Dioulasso",vers:"Bouak\xE9",h:["15h00"],j:gn,p:[]},{de:"Bobo-Dioulasso",vers:"Yamoussoukro",h:["15h00"],j:gn,p:[]},{de:"Ouagadougou",vers:"Lom\xE9",h:["04h00"],j:[1,2,3,4,5,0],p:[2e4]},{de:"Bobo-Dioulasso",vers:"Lom\xE9",h:["18h30"],j:[1,3,6,0],p:[27500]}],Vx=["Ouagadougou","Bobo-Dioulasso","Banfora","Bouak\xE9","Yamoussoukro","Abidjan","Lom\xE9"],hh=[{v:"Ouagadougou",a:"matin",r:"ouaga",t:"Le si\xE8ge, avenue des Arts, \xE0 Kalgondin. D\xE9parts aussi des gares de Tanghin et Wayalgin, et de l'escale de Pissy.",s:"OUAGADOUGOU",vers:"Bobo-Dioulasso",b:"Voir les d\xE9parts de Ouagadougou",depuis:1},{v:"Bobo-Dioulasso",a:"bobo",r:"bobo",t:"La ville de la grande mosqu\xE9e en banco. Huit d\xE9parts classiques par jour depuis Ouagadougou, et le G8 VVIP le vendredi et le dimanche.",s:"OUAGA - BOBO",arr:["Ouagadougou","Boromo","Bobo"]},{v:"Banfora",a:"banfora",r:"banfora",t:"Les cascades de Karfigu\xE9la et les d\xF4mes de Fab\xE9dougou. Six d\xE9parts par jour depuis Ouagadougou, six depuis Bobo.",s:"OUAGA - BANFORA",arr:["Ouagadougou","Bobo","Banfora"]},{v:"Abidjan",a:"abidjan",r:"abidjan",t:"Le Plateau et la lagune \xC9bri\xE9 au bout de la route. Un d\xE9part chaque jour, et le G8 VVIP le mardi, le jeudi et le dimanche.",s:"OUAGA - ABIDJAN",arr:["Ouagadougou","Bouak\xE9","Yamoussoukro","Abidjan"]},{v:"Lom\xE9",a:"lome",r:"lome",t:"L'oc\xE9an, sans prendre l'avion. Rahimo propose aussi des chambres climatis\xE9es ou ventil\xE9es sur place.",s:"OUAGA - LOM\xC9",arr:["Ouagadougou","Lom\xE9"]}],jt=null,Zd=0,uh=()=>{let i=new Date;return{iso:i.toISOString().slice(0,10),j:i.getUTCDay(),m:i.getUTCHours()*60+i.getUTCMinutes()}},rh=i=>+i.slice(0,2)*60+ +i.slice(3);function Jd(){let i=uh(),e=ch.filter(s=>s.de==="Ouagadougou"&&s.vers==="Bobo-Dioulasso"&&!s.g8).flatMap(s=>s.h).sort(),t=e.find(s=>rh(s)>i.m)||e[0],n=rh(t)-i.m;n<=0&&(n+=1440),xt("#p-heure").textContent=t,xt("#p-attente").textContent=n<60?`Dans ${n} min`:`Dans ${Math.floor(n/60)} h ${String(n%60).padStart(2,"0")}`}Jd();setInterval(Jd,3e4);var _n=xt("#de"),xn=xt("#vers"),na=xt("#jour"),ah=xt("#places"),xl=xt("#tableau");Vx.forEach(i=>{_n.add(new Option(i)),xn.add(new Option(i))});_n.value="Ouagadougou";xn.value="Bobo-Dioulasso";na.value=na.min=uh().iso;var Xd=i=>new Date(i+"T12:00:00Z").toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"});function yl(){xl.replaceChildren();let i=uh(),e=/^\d{4}-\d\d-\d\d$/.test(na.value)?na.value:i.iso,t=new Date(e+"T12:00:00Z").getUTCDay(),n=_n.value===xn.value,s=ch.filter(l=>l.de===_n.value&&l.vers===xn.value),r=s.filter(l=>l.j.includes(t)).flatMap(l=>l.h.map(c=>({...l,h:c}))).sort((l,c)=>l.h.localeCompare(c.h)||(c.g8||0)-(l.g8||0)),a=l=>`Bonjour Rahimo, je souhaite r\xE9server un voyage ${_n.value} \u2013 ${xn.value}, le ${Xd(e)}${l||""}, pour ${ah.value} voyageur${ah.value==="1"?"":"s"}. Merci de me confirmer la place et le tarif.`,o=(l,c,h)=>{let u=Dt("a","btn",l);return u.href=qd(c),u.target="_blank",u.rel="noopener noreferrer",h&&u.setAttribute("aria-label",h),u};if(n){xl.append(Dt("p","vide","Choisissez une ville d'arriv\xE9e diff\xE9rente du d\xE9part."));return}if(!r.length){let l=Dt("p","vide",s.length?`Pas de d\xE9part ${_n.value} \u2013 ${xn.value} le ${Xd(e)}. Essayez un autre jour, ou demandez \xE0 l'agence.`:`L'horaire ${_n.value} \u2013 ${xn.value} n'est pas publi\xE9. L'agence vous r\xE9pond sur WhatsApp.`),c=Dt("p","vide");c.append(o("Demander l'horaire",a())),xl.append(l,c);return}r.forEach((l,c)=>{let h=Dt("div","dep"+(l.g8?" vvip":"")),u=e===i.iso&&rh(l.h)<=i.m;h.style.animationDelay=Math.min(c*45,400)+"ms",u&&h.classList.add("passe");let d=Dt("div","quoi");d.append(Dt("b","",l.g8?"G8 VVIP":"Autocar climatis\xE9"),Dt("span","",u?"Parti aujourd'hui":l.n||(l.g8?"Fauteuil allongeable, \xE9cran individuel":`${_n.value} \u2013 ${xn.value}`)));let f=l.p.length>1?`d\xE8s ${sh(l.p[0])} F`:l.p.length?`${sh(l.p[0])} F`:"Tarif en agence";h.append(Dt("time","",l.h),d,Dt("div","cout",f)),u||h.append(o("R\xE9server",a(` \xE0 ${l.h}${l.g8?" en G8 VVIP":""}`),`R\xE9server le d\xE9part de ${l.h}`)),xl.append(h)})}[_n,xn,na,ah].forEach(i=>i.addEventListener("change",yl));xt("#trajet").addEventListener("submit",i=>i.preventDefault());xt("#inverse").addEventListener("click",i=>{[_n.value,xn.value]=[xn.value,_n.value],i.currentTarget.classList.toggle("tourne"),yl()});yl();var Kd=xt("#villes"),Gx=xt("#ville");function $d(i){Zd=i;let e=hh[i];[...Kd.children].forEach((a,o)=>a.setAttribute("aria-pressed",o===i));let t=Dt("h3","",e.v),n=Dt("p","",e.t),s=[t,n];if(e.arr){let a=Dt("ul","arrets");e.arr.forEach(l=>a.append(Dt("li","",l))),s.push(a);let o=Math.min(...ch.filter(l=>l.de==="Ouagadougou"&&l.vers===e.v).flatMap(l=>l.p));s.push(Dt("p","prix",`Depuis Ouagadougou, d\xE8s ${sh(o)} F`))}else s.push(Dt("p","prix"));let r=Dt("a","btn plein",e.b||`Voir les d\xE9parts pour ${e.v}`);r.href="#horaires",r.addEventListener("click",()=>{_n.value="Ouagadougou",xn.value=e.depuis?e.vers:e.v,yl()}),s.push(r),Gx.replaceChildren(...s),jt&&oh==="voyage"&&(jt.ville(e.a,e.r),jt.girouette(e.s))}hh.forEach((i,e)=>{let t=Dt("button","",i.v);t.type="button",t.addEventListener("click",()=>$d(e)),Kd.append(t)});var jd=ia("[data-plan]"),Yd=xt("#bande"),Hx=xt("#tete"),oh="accueil",th=scrollY;function Qd(){let i=innerHeight,e=scrollY,t=null,n=0,s=.5;for(let r of jd){let a=r.getBoundingClientRect(),o=Math.min(a.bottom,i)-Math.max(a.top,0);o>n&&(n=o,t=r,s=Math.min(1,Math.max(0,(i-a.top)/(i+a.height))))}if(jt&&(jt.actif(!!t),t)){let r=t.dataset.plan;if(r!==oh&&(oh=r,nf(0,!0)),r==="voyage"){let a=hh[Zd];jt.plan(r,s,a.a,a.r),jt.girouette(a.s)}else jt.plan(r,s),jt.girouette("RAHIMO PRESTIGE")}if(!lh){let r=Yd.getBoundingClientRect();r.top<i&&r.bottom>0&&(Yd.style.transform=`translateX(${-(i-r.top)*.75}px)`)}Math.abs(e-th)>6&&(Hx.classList.toggle("cache",e>th&&e>240&&!xt("#menu").classList.contains("ouvert")),th=e)}var nh=!1,ef=()=>{nh||(nh=!0,requestAnimationFrame(()=>{nh=!1,Qd()}))};addEventListener("scroll",ef,{passive:!0});addEventListener("resize",ef);var tf=ia("[data-angle]"),ea=xt("#phares");function nf(i,e){tf.forEach(t=>t.setAttribute("aria-pressed",+t.dataset.angle===i)),ea.getAttribute("aria-pressed")==="true"&&e&&(ea.setAttribute("aria-pressed","false"),jt?.phares(!1)),e||jt?.orienter(i)}tf.forEach(i=>i.addEventListener("click",()=>nf(+i.dataset.angle)));ea.addEventListener("click",()=>{let i=ea.getAttribute("aria-pressed")!=="true";ea.setAttribute("aria-pressed",i),jt?.phares(i)});var ta=null;jd.forEach(i=>{i.addEventListener("pointerdown",e=>{e.button||e.target.closest("a,button,.carte,.accueil-texte")||(ta=e.clientX)})});addEventListener("pointermove",i=>{ta!=null&&(jt?.tourner((ta-i.clientX)*.0055),ta=i.clientX)});["pointerup","pointercancel","blur"].forEach(i=>addEventListener(i,()=>ta=null));var yi=xt("#menu"),vl=xt("#ouvrir"),sa=i=>{yi.classList.toggle("ouvert",i),vl.setAttribute("aria-expanded",i),document.body.style.overflow=i?"hidden":"",i?setTimeout(()=>xt("#fermer").focus(),60):yi.contains(document.activeElement)&&vl.focus()};vl.addEventListener("click",()=>sa(!0));xt("#fermer").addEventListener("click",()=>sa(!1));yi.addEventListener("click",i=>{i.target.closest("a")&&sa(!1)});addEventListener("keydown",i=>{if(yi.classList.contains("ouvert")&&(i.key==="Escape"&&(sa(!1),vl.focus()),i.key==="Tab")){let e=[...yi.querySelectorAll("a,button")],t=e[0],n=e.at(-1);i.shiftKey&&document.activeElement===t?(i.preventDefault(),n.focus()):!i.shiftKey&&document.activeElement===n&&(i.preventDefault(),t.focus())}});document.addEventListener("pointerdown",i=>{yi.classList.contains("ouvert")&&!yi.contains(i.target)&&sa(!1)});var Wx=i=>{for(;i&&!i.id;)i=i.previousElementSibling;return i?.id},Xx=[...yi.querySelectorAll("a")],Yx=new IntersectionObserver(i=>i.forEach(e=>{e.isIntersecting&&Xx.forEach(t=>t.hash==="#"+Wx(e.target)?t.setAttribute("aria-current","location"):t.removeAttribute("aria-current"))}),{rootMargin:"-45% 0px -50%"});ia("main > *").forEach(i=>Yx.observe(i));if(!lh){let i=new IntersectionObserver(e=>e.forEach(t=>{t.isIntersecting&&(t.target.firstElementChild.classList.add("vu"),i.unobserve(t.target))}),{rootMargin:"0px 0px -8%"});ia(".cabine figure, .equipe figure, .palmares figure").forEach(e=>{let t=Dt("div","devoile"),n=e.querySelector("img");n.before(t),t.append(n),i.observe(e)})}var ks=xt("#texte"),sf=xt("#err-texte");ia("[data-sujet]").forEach(i=>i.addEventListener("click",()=>{xt("#sujet").value=i.dataset.sujet}));ks.addEventListener("input",()=>{ks.value.trim()&&(ks.removeAttribute("aria-invalid"),sf.textContent="")});xt("#message").addEventListener("submit",i=>{i.preventDefault();let e=ks.value.trim();if(!e){ks.setAttribute("aria-invalid","true"),sf.textContent="\xC9crivez votre message avant de continuer.",ks.focus();return}let t=xt("#nom").value.trim();window.open(qd(`Bonjour Rahimo,
Sujet : ${xt("#sujet").value}
${t?"Nom : "+t+`
`:""}
${e}`),"_blank","noopener")});$d(0);(async()=>{try{await Promise.all(["800 20px Archivo","italic 900 20px Archivo"].map(i=>document.fonts.load(i))),jt=await Wd(xt("#monde"),{sobre:lh}),ih.classList.add("pret"),Qd(),location.hostname==="localhost"&&(window.__monde=jt)}catch(i){ih.classList.add("sans3d"),console.warn("3D indisponible",i)}})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
