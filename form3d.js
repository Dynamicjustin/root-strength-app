(()=>{var bi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ti={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qu=0,xc=1,Yu=2;var Wr=1,Eo=2,Ws=3,Gn=0,Vt=1,_n=2,Ji=0,Xs=1,Xr=2,yc=3,vc=4,Ku=5;var $i=100,Zu=101,Ju=102,$u=103,ju=104,Qu=200,ed=201,td=202,nd=203,Mc=204,Sc=205,id=206,sd=207,rd=208,ad=209,od=210,ld=211,cd=212,hd=213,ud=214,Za=0,Ja=1,$a=2,Ms=3,ja=4,Qa=5,eo=6,to=7,Ao=0,dd=1,fd=2,Vn=0,bc=1,Tc=2,Ec=3,qr=4,Ac=5,wc=6,Rc=7,rc="attached",pd="detached",Cc=300,ui=301,Ei=302,Yr=303,Kr=304,Un=1e3,fn=1001,Ss=1002,dt=1003,qs=1004;var Zr=1005;var Pt=1006,wo=1007;var Wn=1008;var sn=1009,Pc=1010,Ic=1011,Ys=1012,Ro=1013,Rn=1014,en=1015,Cn=1016,Co=1017,Po=1018,ji=1020,Lc=35902,Dc=35899,Nc=1021,Uc=1022,xn=1023,On=1026,Xn=1027,Io=1028,Lo=1029,Ai=1030,Do=1031;var No=1033,Jr=33776,$r=33777,jr=33778,Qr=33779,Uo=35840,Oo=35841,Fo=35842,Bo=35843,zo=36196,ko=37492,Ho=37496,Go=37488,Vo=37489,ea=37490,Wo=37491,Xo=37808,qo=37809,Yo=37810,Ko=37811,Zo=37812,Jo=37813,$o=37814,jo=37815,Qo=37816,el=37817,tl=37818,nl=37819,il=37820,sl=37821,rl=36492,al=36494,ol=36495,ll=36283,cl=36284,ta=36285,hl=36286;var Oi=2300,Fi=2301,Ya=2302,ac=2303,oc=2400,lc=2401,cc=2402,md=2500;var Oc=0,na=1,Ks=2,gd=3200;var ia=0,_d=1,di="",St="srgb",Qt="srgb-linear",vr="linear",rt="srgb";var Ka=7680;var xd=519,yd=512,vd=513,Md=514,Fc=515,Sd=516,bd=517,Bc=518,zc=519,kc=35044;var Hc="300 es",pn=2e3,bs=2001;function If(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Lf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Lf.Float16Array=Float16Array);function Df(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ts(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Td(){let s=Ts("canvas");return s.style.display="block",s}var jh={},Es=null;function Mr(...s){let e="THREE."+s.shift();Es?Es("log",e,...s):console.log(e,...s)}function Ed(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ae(...s){s=Ed(s);let e="THREE."+s.shift();if(Es)Es("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ne(...s){s=Ed(s);let e="THREE."+s.shift();if(Es)Es("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function mn(...s){let e=s.join(" ");e in jh||(jh[e]=!0,Ae(...s))}function Ad(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wd={[Za]:Za,[$a]:eo,[ja]:ja,[Ms]:Qa,[Ja]:Ja,[eo]:$a,[to]:to,[Qa]:Ms},An=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qh=1234567,gr=Math.PI/180,Bi=180/Math.PI;function qn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[s&255]+Yt[s>>8&255]+Yt[s>>16&255]+Yt[s>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function He(s,e,t){return Math.max(e,Math.min(t,s))}function Gc(s,e){return(s%e+e)%e}function Nf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Uf(s,e,t){return s!==e?(t-s)/(e-s):0}function _r(s,e,t){return(1-t)*s+t*e}function Of(s,e,t,n){return _r(s,e,1-Math.exp(-t*n))}function Ff(s,e=1){return e-Math.abs(Gc(s,e*2)-e)}function Bf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function zf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function kf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Hf(s,e){return s+Math.random()*(e-s)}function Gf(s){return s*(.5-Math.random())}function Vf(s){s!==void 0&&(Qh=s);let e=Qh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wf(s){return s*gr}function Xf(s){return s*Bi}function qf(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Yf(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function sa(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Kf(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*h,o*c);break;default:Ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ul(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vc(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=ul(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Wc(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=ul(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Zs={DEG2RAD:gr,RAD2DEG:Bi,generateUUID:qn,clamp:He,euclideanModulo:Gc,mapLinear:Nf,inverseLerp:Uf,lerp:_r,damp:Of,pingpong:Ff,smoothstep:Bf,smootherstep:zf,randInt:kf,randFloat:Hf,randFloatSpread:Gf,seededRandom:Vf,degToRad:Wf,radToDeg:Xf,isPowerOfTwo:qf,ceilPowerOfTwo:Yf,floorPowerOfTwo:sa,setQuaternionFromProperEuler:Kf,normalize:Wc,denormalize:Vc},ie=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*x;p<0&&(d=-d,f=-f,g=-g,x=-x,p=-p);let _=1-o;if(p<.9995){let S=Math.acos(p),A=Math.sin(S);_=Math.sin(_*S)/A,o=Math.sin(o*S)/A,l=l*_+d*o,c=c*_+f*o,h=h*_+g*o,u=u*_+x*o}else{l=l*_+d*o,c=c*_+f*o,h=h*_+g*o,u=u*_+x*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cl.copy(this).projectOnVector(e),this.sub(Cl)}reflect(e){return this.sub(Cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cl=new P,eu=new bt,ze=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],p=i[3],_=i[6],S=i[1],A=i[4],T=i[7],w=i[2],b=i[5],m=i[8];return r[0]=a*x+o*S+l*w,r[3]=a*p+o*A+l*b,r[6]=a*_+o*T+l*m,r[1]=c*x+h*S+u*w,r[4]=c*p+h*A+u*b,r[7]=c*_+h*T+u*m,r[2]=d*x+f*S+g*w,r[5]=d*p+f*A+g*b,r[8]=d*_+f*T+g*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new ze,tu=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zf(){let s={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===rt&&(i.r=ni(i.r),i.g=ni(i.g),i.b=ni(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(i.r=vs(i.r),i.g=vs(i.g),i.b=vs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===di?vr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Qt]:{primaries:e,whitePoint:n,transfer:vr,toXYZ:tu,fromXYZ:nu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:tu,fromXYZ:nu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:St}}}),s}var Ye=Zf();function ni(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function vs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ns,no=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=Ts("canvas")),ns.width=e.width,ns.height=e.height;let i=ns.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ts("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jf=0,As=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Il(i[a].image)):r.push(Il(i[a]))}else r=Il(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Il(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?no.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ae("Texture: Unable to serialize Texture."),{})}var $f=0,Ll=new P,It=class s extends An{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=fn,i=fn,r=Pt,a=Wn,o=xn,l=sn,c=s.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=qn(),this.name="",this.source=new As(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ll).x}get height(){return this.source.getSize(Ll).y}get depth(){return this.source.getSize(Ll).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ae(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ae(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Un:e.x=e.x-Math.floor(e.x);break;case fn:e.x=e.x<0?0:1;break;case Ss:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Un:e.y=e.y-Math.floor(e.y);break;case fn:e.y=e.y<0?0:1;break;case Ss:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=Cc;It.DEFAULT_ANISOTROPY=1;var tt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=He(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],p=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,T=(f+1)/2,w=(_+1)/2,b=(h+d)/4,m=(u+x)/4,M=(g+p)/4;return A>T&&A>w?A<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(A),i=b/n,r=m/n):T>w?T<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(T),n=b/i,r=M/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=m/r,i=M/r),this.set(n,i,r,t),this}let S=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},io=class extends An{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new It({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new As(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends io{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sr=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=dt,this.minFilter=dt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var so=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=dt,this.minFilter=dt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Be=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,g,x,p)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,g,x,p){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=d,_[3]=f,_[7]=g,_[11]=x,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/is.setFromMatrixColumn(e,0).length(),r=1/is.setFromMatrixColumn(e,1).length(),a=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jf,e,Qf)}lookAt(e,t,n){let i=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),pi.crossVectors(n,an),pi.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),pi.crossVectors(n,an)),pi.normalize(),pa.crossVectors(an,pi),i[0]=pi.x,i[4]=pa.x,i[8]=an.x,i[1]=pi.y,i[5]=pa.y,i[9]=an.y,i[2]=pi.z,i[6]=pa.z,i[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],_=n[14],S=n[3],A=n[7],T=n[11],w=n[15],b=i[0],m=i[4],M=i[8],L=i[12],C=i[1],O=i[5],F=i[9],D=i[13],z=i[2],V=i[6],Z=i[10],H=i[14],$=i[3],W=i[7],j=i[11],fe=i[15];return r[0]=a*b+o*C+l*z+c*$,r[4]=a*m+o*O+l*V+c*W,r[8]=a*M+o*F+l*Z+c*j,r[12]=a*L+o*D+l*H+c*fe,r[1]=h*b+u*C+d*z+f*$,r[5]=h*m+u*O+d*V+f*W,r[9]=h*M+u*F+d*Z+f*j,r[13]=h*L+u*D+d*H+f*fe,r[2]=g*b+x*C+p*z+_*$,r[6]=g*m+x*O+p*V+_*W,r[10]=g*M+x*F+p*Z+_*j,r[14]=g*L+x*D+p*H+_*fe,r[3]=S*b+A*C+T*z+w*$,r[7]=S*m+A*O+T*V+w*W,r[11]=S*M+A*F+T*Z+w*j,r[15]=S*L+A*D+T*H+w*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],p=e[11],_=e[15],S=l*f-c*d,A=o*f-c*u,T=o*d-l*u,w=a*f-c*h,b=a*d-l*h,m=a*u-o*h;return t*(x*S-p*A+_*T)-n*(g*S-p*w+_*b)+i*(g*A-x*w+_*m)-r*(g*T-x*b+p*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],p=e[14],_=e[15],S=t*o-n*a,A=t*l-i*a,T=t*c-r*a,w=n*l-i*o,b=n*c-r*o,m=i*c-r*l,M=h*x-u*g,L=h*p-d*g,C=h*_-f*g,O=u*p-d*x,F=u*_-f*x,D=d*_-f*p,z=S*D-A*F+T*O+w*C-b*L+m*M;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/z;return e[0]=(o*D-l*F+c*O)*V,e[1]=(i*F-n*D-r*O)*V,e[2]=(x*m-p*b+_*w)*V,e[3]=(d*b-u*m-f*w)*V,e[4]=(l*C-a*D-c*L)*V,e[5]=(t*D-i*C+r*L)*V,e[6]=(p*T-g*m-_*A)*V,e[7]=(h*m-d*T+f*A)*V,e[8]=(a*F-o*C+c*M)*V,e[9]=(n*C-t*F-r*M)*V,e[10]=(g*b-x*T+_*S)*V,e[11]=(u*T-h*b-f*S)*V,e[12]=(o*L-a*O-l*M)*V,e[13]=(t*O-n*L+i*M)*V,e[14]=(x*A-g*w-p*S)*V,e[15]=(h*w-u*A+d*S)*V,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,p=a*u,_=o*u,S=l*c,A=l*h,T=l*u,w=n.x,b=n.y,m=n.z;return i[0]=(1-(x+_))*w,i[1]=(f+T)*w,i[2]=(g-A)*w,i[3]=0,i[4]=(f-T)*b,i[5]=(1-(d+_))*b,i[6]=(p+S)*b,i[7]=0,i[8]=(g+A)*m,i[9]=(p-S)*m,i[10]=(1-(d+x))*m,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=is.set(i[0],i[1],i[2]).length(),o=is.set(i[4],i[5],i[6]).length(),l=is.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Sn.copy(this);let c=1/a,h=1/o,u=1/l;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,t.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=pn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===pn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===bs)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=pn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===pn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===bs)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},is=new P,Sn=new Be,jf=new P(0,0,0),Qf=new P(1,1,1),pi=new P,pa=new P,an=new P,iu=new Be,su=new bt,Fn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return iu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(iu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return su.setFromEuler(this),this.setFromQuaternion(su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ep=0,ru=new P,ss=new bt,Jn=new Be,ma=new P,ir=new P,tp=new P,np=new bt,au=new P(1,0,0),ou=new P(0,1,0),lu=new P(0,0,1),cu={type:"added"},ip={type:"removed"},rs={type:"childadded",child:null},Dl={type:"childremoved",child:null},Nl=!0,Ul=!0,xt=class s extends An{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new Fn,n=new bt,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Be},normalMatrix:{value:new ze}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=Nl,this.matrixWorldAutoUpdate=Ul,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(au,e)}rotateY(e){return this.rotateOnAxis(ou,e)}rotateZ(e){return this.rotateOnAxis(lu,e)}translateOnAxis(e,t){return ru.copy(e).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(au,e)}translateY(e){return this.translateOnAxis(ou,e)}translateZ(e){return this.translateOnAxis(lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ma.copy(e):ma.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(ir,ma,this.up):Jn.lookAt(ma,ir,this.up),this.quaternion.setFromRotationMatrix(Jn),i&&(Jn.extractRotation(i.matrixWorld),ss.setFromRotationMatrix(Jn),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cu),rs.child=e,this.dispatchEvent(rs),rs.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ip),Dl.child=e,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cu),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ul}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ul=e}};xt.DEFAULT_UP=new P(0,1,0);var yt=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},sp={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),_=this._getHandJoint(c,x);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},Ii={h:0,s:0,l:0};function Ol(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ye.workingColorSpace){if(e=Gc(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ol(a,r,e+1/3),this.g=Ol(a,r,e),this.b=Ol(a,r,e-1/3)}return Ye.colorSpaceToWorking(this,i),this}setStyle(e,t=St){function n(r){r!==void 0&&parseFloat(r)<1&&Ae("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ae("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ae("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){let n=Rd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ae("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return Ye.workingToColorSpace(Kt.copy(this),e),Math.round(He(Kt.r*255,0,255))*65536+Math.round(He(Kt.g*255,0,255))*256+Math.round(He(Kt.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(Kt.copy(this),t);let n=Kt.r,i=Kt.g,r=Kt.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=St){Ye.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,i=Kt.b;return e!==St?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(bn),this.setHSL(bn.h+e,bn.s+t,bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bn),e.getHSL(Ii),bn.s===0&&(bn.h=Ii.h),Ii.s===0&&(Ii.h=bn.h);let n=_r(bn.h,Ii.h,t),i=_r(bn.s,Ii.s,t),r=_r(bn.l,Ii.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Ce;Ce.NAMES=Rd;var zi=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Tn=new P,$n=new P,Fl=new P,jn=new P,as=new P,os=new P,hu=new P,Bl=new P,zl=new P,kl=new P,Hl=new tt,Gl=new tt,Vl=new tt,Rs=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Tn.subVectors(e,t),i.cross(Tn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Tn.subVectors(i,t),$n.subVectors(n,t),Fl.subVectors(e,t);let a=Tn.dot(Tn),o=Tn.dot($n),l=Tn.dot(Fl),c=$n.dot($n),h=$n.dot(Fl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Hl.setScalar(0),Gl.setScalar(0),Vl.setScalar(0),Hl.fromBufferAttribute(e,t),Gl.fromBufferAttribute(e,n),Vl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Hl,r.x),a.addScaledVector(Gl,r.y),a.addScaledVector(Vl,r.z),a}static isFrontFacing(e,t,n,i){return Tn.subVectors(n,t),$n.subVectors(e,t),Tn.cross($n).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Tn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;as.subVectors(i,n),os.subVectors(r,n),Bl.subVectors(e,n);let l=as.dot(Bl),c=os.dot(Bl);if(l<=0&&c<=0)return t.copy(n);zl.subVectors(e,i);let h=as.dot(zl),u=os.dot(zl);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(as,a);kl.subVectors(e,r);let f=as.dot(kl),g=os.dot(kl);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(os,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return hu.subVectors(r,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(hu,o);let _=1/(p+x+d);return a=x*_,o=d*_,t.copy(n).addScaledVector(as,a).addScaledVector(os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(sr),_a.subVectors(this.max,sr),ls.subVectors(e.a,sr),cs.subVectors(e.b,sr),hs.subVectors(e.c,sr),!Wl(rp,ls,cs,hs,_a)))return!1;mi.subVectors(cs,ls),gi.subVectors(hs,cs),Li.subVectors(ls,hs);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Li.z,Li.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Li.z,0,-Li.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Li.y,Li.x,0];return Wl(t,ls,cs,hs,_a)?(xa.crossVectors(mi,gi),t=[xa.x,xa.y,xa.z],Wl(t,ls,cs,hs,_a)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qn=[new P,new P,new P,new P,new P,new P,new P,new P],En=new P,ga=new hn,ls=new P,cs=new P,hs=new P,mi=new P,gi=new P,Li=new P,sr=new P,_a=new P,xa=new P,Di=new P,rp=[1,0,0,0,1,0,0,0,1];function Wl(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Di.fromArray(s,r);let o=i.x*Math.abs(Di.x)+i.y*Math.abs(Di.y)+i.z*Math.abs(Di.z),l=e.dot(Di),c=t.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var At=new P,ya=new ie,ap=0,kt=class extends An{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ap++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kc,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=e!==void 0?ul(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wc(e,this.array)}};var Cs=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ps=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},op=new hn,rr=new P,Xl=new P,tn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):op.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);let t=rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(rr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(Xl)),this.expandByPoint(rr.copy(e.center).sub(Xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lp=0,dn=new Be,ql=new xt,us=new P,on=new hn,ar=new hn,Ln=new P,va=new P,Ma=new P,Ft=class s extends An{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(If(e)?Ps:Cs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return ql.lookAt(e),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(va.addVectors(this.boundingBox.min,on.min),Ma.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(va),this.boundingBox.expandByPoint(Ma)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ar.setFromBufferAttribute(o),this.morphTargetsRelative?(va.addVectors(on.min,ar.min),Ma.addVectors(on.max,ar.max),on.expandByPoint(va),on.expandByPoint(Ma)):(on.expandByPoint(ar.min),on.expandByPoint(ar.max))}on.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Ln.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ln));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ln.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(e,c),Ln.add(us)),i=Math.max(i,n.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new P,l[L]=new P;let h=new P,u=new P,d=new P,f=new ie,g=new ie,x=new ie,p=new P,_=new P;function S(L,C,O){c[L]=c[C]=c[O]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,O),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,C),x.fromBufferAttribute(r,O),u.sub(h),d.sub(h),g.sub(f),x.sub(f);let F=1/(g.x*x.y-x.x*g.y);isFinite(F)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(F),_.copy(d).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(F),o[L].add(p),o[C].add(p),o[O].add(p),l[L].add(_),l[C].add(_),l[O].add(_))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let L=0,C=A.length;L<C;++L){let O=A[L],F=O.start,D=O.count;for(let z=F,V=Math.min(e.count,F+D);z<V;z+=3)S(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let T=new P,w=new P,b=new P,m=new P;function M(L){b.fromBufferAttribute(i,L),m.copy(b);let C=o[L];T.copy(C),T.sub(b.multiplyScalar(b.dot(C))).normalize(),T.lengthSq()===0&&(Math.abs(m.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(m,T).normalize()),w.crossVectors(m,C);let F=w.dot(l[L])<0?-1:1;a.setXYZW(L,T.x,T.y,T.z,F)}for(let L=0,C=n.count;L<C;++L)c[L]&&M(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ln.fromBufferAttribute(e,t),Ln.normalize(),e.setXYZ(t,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let _=0;_<h;_++)d[g++]=c[f++]}return new kt(d,h,u)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ki=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kc,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=uu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=uu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function uu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=qn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var jt=new P,yi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?ul(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Mr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Mr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wc(e,this.data.array)}},Yl=new P,cp=new P,hp=new ze,ln=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Yl.subVectors(n,t).cross(cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Yl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hp.getNormalMatrix(e),i=this.coplanarPoint(Yl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},up=0,Ht=class extends An{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=Xs,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=Sc,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ka,this.stencilZFail=Ka,this.stencilZPass=Ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ae(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ae(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ln().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Is=class extends Ht{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ds,or=new P,fs=new P,ps=new P,ms=new ie,lr=new ie,Cd=new Be,Sa=new P,cr=new P,ba=new P,du=new ie,Kl=new ie,fu=new ie,Tr=class extends xt{constructor(e=new Is){if(super(),this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new Ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ki(t,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new yi(n,3,0,!1)),ds.setAttribute("uv",new yi(n,2,3,!1))}this.geometry=ds,this.material=e,this.center=new ie(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fs.setFromMatrixScale(this.matrixWorld),Cd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fs.multiplyScalar(-ps.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Ta(Sa.set(-.5,-.5,0),ps,a,fs,i,r),Ta(cr.set(.5,-.5,0),ps,a,fs,i,r),Ta(ba.set(.5,.5,0),ps,a,fs,i,r),du.set(0,0),Kl.set(1,0),fu.set(1,1);let o=e.ray.intersectTriangle(Sa,cr,ba,!1,or);if(o===null&&(Ta(cr.set(-.5,.5,0),ps,a,fs,i,r),Kl.set(0,1),o=e.ray.intersectTriangle(Sa,ba,cr,!1,or),o===null))return;let l=e.ray.origin.distanceTo(or);l<e.near||l>e.far||t.push({distance:l,point:or.clone(),uv:Rs.getInterpolation(or,Sa,cr,ba,du,Kl,fu,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ta(s,e,t,n,i,r){ms.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(lr.x=r*ms.x-i*ms.y,lr.y=i*ms.x+r*ms.y):lr.copy(ms),s.copy(e),s.x+=lr.x,s.y+=lr.y,s.applyMatrix4(Cd)}var ei=new P,Zl=new P,Ea=new P,Aa=new P,ii=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Zl.copy(e).add(t).multiplyScalar(.5),Ea.copy(t).sub(e).normalize(),Aa.copy(this.origin).sub(Zl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ea),o=Aa.dot(this.direction),l=-Aa.dot(Ea),c=Aa.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Zl).addScaledVector(Ea,d),f}intersectSphere(e,t){if(e.radius<0)return null;ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),i=ei.dot(ei)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,x=t.y-a.y,p=t.z-a.z,_=n.x-a.x,S=n.y-a.y,A=n.z-a.z,T=Math.abs(l),w=Math.abs(c),b=Math.abs(h),m,M,L,C,O,F,D,z,V,Z,H,$;if(T>=w&&T>=b?(L=l,F=u,V=g,$=_,l>=0?(m=c,M=h,C=d,O=f,D=x,z=p,Z=S,H=A):(m=h,M=c,C=f,O=d,D=p,z=x,Z=A,H=S)):w>=b?(L=c,F=d,V=x,$=S,c>=0?(m=h,M=l,C=f,O=u,D=p,z=g,Z=A,H=_):(m=l,M=h,C=u,O=f,D=g,z=p,Z=_,H=A)):(L=h,F=f,V=p,$=A,h>=0?(m=l,M=c,C=u,O=d,D=g,z=x,Z=_,H=S):(m=c,M=l,C=d,O=u,D=x,z=g,Z=S,H=_)),L===0)return null;let W=m/L,j=M/L,fe=1/L,xe=C-W*F,Ge=O-j*F,K=D-W*V,ue=z-j*V,ye=Z-W*$,Re=H-j*$,de=ye*ue-Re*K,Fe=xe*Re-Ge*ye,ft=K*Ge-ue*xe;if(i){if(de<0||Fe<0||ft<0)return null}else if((de<0||Fe<0||ft<0)&&(de>0||Fe>0||ft>0))return null;let De=de+Fe+ft;if(De===0)return null;let Qe=fe*(de*F+Fe*V+ft*$);return(De>0?Qe<0:Qe>0)?null:this.at(Qe/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gn=class extends Ht{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pu=new Be,Ni=new ii,wa=new tn,mu=new P,Ra=new P,Ca=new P,Pa=new P,gu=new P,_u=new P,xu=new P,Ia=new ie,La=new ie,Da=new ie,Jl=new tt,Na=new tt,yu=new P,Ua=new P,je=class extends xt{constructor(e=new Ft,t=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Na.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Jl.fromBufferAttribute(a[c],t),o?Na.addScaledVector(Jl,u):Na.addScaledVector(Jl.sub(n),u))}n.add(Na)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(wa.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(wa,mu)===null||Ni.origin.distanceToSquared(mu)>(e.far-e.near)**2))&&(pu.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(pu),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],_=a[p.materialIndex],S=Math.max(p.start,f.start),A=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let T=S,w=A;T<w;T+=3){let b=o.getX(T),m=o.getX(T+1),M=o.getX(T+2);i=Oa(this,_,e,n,c,h,u,b,m,M),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=g,_=x;p<_;p+=3){let S=o.getX(p),A=o.getX(p+1),T=o.getX(p+2);i=Oa(this,a,e,n,c,h,u,S,A,T),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],_=a[p.materialIndex],S=Math.max(p.start,f.start),A=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let T=S,w=A;T<w;T+=3){let b=T,m=T+1,M=T+2;i=Oa(this,_,e,n,c,h,u,b,m,M),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,_=x;p<_;p+=3){let S=p,A=p+1,T=p+2;i=Oa(this,a,e,n,c,h,u,S,A,T),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function dp(s,e,t,n,i,r,a,o){let l;if(e.side===Vt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Gn,o),l===null)return null;Ua.copy(o),Ua.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ua);return c<t.near||c>t.far?null:{distance:c,point:Ua.clone(),object:s}}function Oa(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Ra),s.getVertexAttribute("position",l,Ca),s.getVertexAttribute("position",c,Pa);let h=dp(s,e,t,n,Ra,Ca,Pa,yu);if(h){let u=new P;Rs.getBarycoord(yu,Ra,Ca,Pa,u),i&&(s.getVertexAttribute("uv",o,Ia),s.getVertexAttribute("uv",l,La),s.getVertexAttribute("uv",c,Da),h.uv=new ie().addScaledVector(Ia,u.x).addScaledVector(La,u.y).addScaledVector(Da,u.z)),r&&(s.getVertexAttribute("uv1",o,Ia),s.getVertexAttribute("uv1",l,La),s.getVertexAttribute("uv1",c,Da),h.uv1=new ie().addScaledVector(Ia,u.x).addScaledVector(La,u.y).addScaledVector(Da,u.z)),a&&(s.getVertexAttribute("normal",o,gu),s.getVertexAttribute("normal",l,_u),s.getVertexAttribute("normal",c,xu),h.normal=new P().addScaledVector(gu,u.x).addScaledVector(_u,u.y).addScaledVector(xu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Rs.getNormal(Ra,Ca,Pa,d.normal),h.face=d,h.barycoord=u}return h}var hr=new tt,vu=new tt,Mu=new tt,Su=new tt,ur=new tt,Fa=new P,$l=new tn,bu=new Be,jl=new ii,Er=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rc,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingBox.expandByPoint(Fa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingSphere.expandByPoint(Fa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$l.copy(this.boundingSphere),$l.applyMatrix4(i),e.ray.intersectsSphere($l)!==!1&&(bu.copy(i).invert(),jl.copy(e.ray).applyMatrix4(bu),!(this.boundingBox!==null&&jl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jl)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ur.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ur),n.x=ur.x,n.y=ur.y,n.z=ur.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===rc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ae("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;vu.fromBufferAttribute(i.attributes.skinIndex,e),Mu.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(hr.copy(t),t.set(0,0,0,0)):(hr.set(t.x,t.y,t.z,1),t.set(0,0,0)),hr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Mu.getComponent(r);if(a!==0){let o=vu.getComponent(r);Su.copy(hr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Su,a)}}return t.isVector4&&(t.w=hr.w),t.applyMatrix4(this.bindMatrixInverse)}},Ls=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ds=class extends It{constructor(e=null,t=1,n=1,i,r,a,o,l,c=dt,h=dt,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tu=new Be,fp=new Be,Hi=class s{constructor(e=[],t=[]){this.uuid=qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ae("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:fp;Tu.multiplyMatrices(o,t[r]),Tu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ds(t,e,e,xn,en);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ae("Skeleton: No bone found with UUID:",r),a=new Ls),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},si=class extends kt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gs=new Be,Eu=new Be,Ba=[],Au=new hn,pp=new Be,dr=new je,fr=new tn,Gi=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,pp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),Au.copy(e.boundingBox).applyMatrix4(gs),this.boundingBox.union(Au)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),fr.copy(e.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),e.ray.intersectsSphere(fr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,gs),Eu.multiplyMatrices(n,gs),dr.matrixWorld=Eu,dr.raycast(e,Ba);for(let a=0,o=Ba.length;a<o;a++){let l=Ba[a];l.instanceId=r,l.object=this,t.push(l)}Ba.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ds(new Float32Array(i*this.count),i,this.count,Io,en));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ui=new tn,mp=new ie(.5,.5),za=new P,vi=class{constructor(e=new ln,t=new ln,n=new ln,i=new ln,r=new ln,a=new ln){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],p=r[10],_=r[11],S=r[12],A=r[13],T=r[14],w=r[15];if(i[0].setComponents(c-a,f-h,_-g,w-S).normalize(),i[1].setComponents(c+a,f+h,_+g,w+S).normalize(),i[2].setComponents(c+o,f+u,_+x,w+A).normalize(),i[3].setComponents(c-o,f-u,_-x,w-A).normalize(),n)i[4].setComponents(l,d,p,T).normalize(),i[5].setComponents(c-l,f-d,_-p,w-T).normalize();else if(i[4].setComponents(c-l,f-d,_-p,w-T).normalize(),t===pn)i[5].setComponents(c+l,f+d,_+p,w+T).normalize();else if(t===bs)i[5].setComponents(l,d,p,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){Ui.center.set(0,0,0);let t=mp.distanceTo(e.center);return Ui.radius=.7071067811865476+t,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(za.x=i.normal.x>0?e.max.x:e.min.x,za.y=i.normal.y>0?e.max.y:e.min.y,za.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wu=new Be,ro=class s{constructor(){this.coordinateSystem=pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];wu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new vi),n[i].setFromProjectionMatrix(wu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new vi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Ns=class extends Ht{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ao=new P,oo=new P,Ru=new Be,pr=new ii,ka=new tn,Ql=new P,Cu=new P,Vi=class extends xt{constructor(e=new Ft,t=new Ns){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ao.fromBufferAttribute(t,i-1),oo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ao.distanceTo(oo);e.setAttribute("lineDistance",new _t(n,1))}else Ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(i),ka.radius+=r,e.ray.intersectsSphere(ka)===!1)return;Ru.copy(i).invert(),pr.copy(e.ray).applyMatrix4(Ru);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,p=g-1;x<p;x+=c){let _=h.getX(x),S=h.getX(x+1),A=Ha(this,e,pr,l,_,S,x);A&&t.push(A)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(f),_=Ha(this,e,pr,l,x,p,g-1);_&&t.push(_)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,p=g-1;x<p;x+=c){let _=Ha(this,e,pr,l,x,x+1,x);_&&t.push(_)}if(this.isLineLoop){let x=Ha(this,e,pr,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ha(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(ao.fromBufferAttribute(o,i),oo.fromBufferAttribute(o,r),t.distanceSqToSegment(ao,oo,Ql,Cu)>n)return;Ql.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ql);if(!(c<e.near||c>e.far))return{distance:c,point:Cu.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Pu=new P,Iu=new P,Ar=class extends Vi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Pu.fromBufferAttribute(t,i),Iu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Pu.distanceTo(Iu);e.setAttribute("lineDistance",new _t(n,1))}else Ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wr=class extends Vi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Us=class extends Ht{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lu=new Be,hc=new ii,Ga=new tn,Va=new P,Rr=class extends xt{constructor(e=new Ft,t=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(i),Ga.radius+=r,e.ray.intersectsSphere(Ga)===!1)return;Lu.copy(i).invert(),hc.copy(e.ray).applyMatrix4(Lu);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let p=c.getX(g);Va.fromBufferAttribute(u,p),Du(Va,p,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,x=f;g<x;g++)Va.fromBufferAttribute(u,g),Du(Va,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Du(s,e,t,n,i,r,a){let o=hc.distanceSqToPoint(s);if(o<t){let l=new P;hc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Cr=class extends It{constructor(e=[],t=ui,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wi=class extends It{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ri=class extends It{constructor(e,t,n=Rn,i,r,a,o=dt,l=dt,c,h=On,u=1){if(h!==On&&h!==Xn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new As(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pr=class extends ri{constructor(e,t=Rn,n=ui,i,r,a=dt,o=dt,l,c=On){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ir=class extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mi=class s extends Ft{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2));function g(x,p,_,S,A,T,w,b,m,M,L){let C=T/m,O=w/M,F=T/2,D=w/2,z=b/2,V=m+1,Z=M+1,H=0,$=0,W=new P;for(let j=0;j<Z;j++){let fe=j*O-D;for(let xe=0;xe<V;xe++){let Ge=xe*C-F;W[x]=Ge*S,W[p]=fe*A,W[_]=z,c.push(W.x,W.y,W.z),W[x]=0,W[p]=0,W[_]=b>0?1:-1,h.push(W.x,W.y,W.z),u.push(xe/m),u.push(1-j/M),H+=1}}for(let j=0;j<M;j++)for(let fe=0;fe<m;fe++){let xe=d+fe+V*j,Ge=d+fe+V*(j+1),K=d+(fe+1)+V*(j+1),ue=d+(fe+1)+V*j;l.push(xe,Ge,ue),l.push(Ge,K,ue),$+=6}o.addGroup(f,$,L),f+=$,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var wn=class s extends Ft{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],p=n/2,_=0;S(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(f,2));function S(){let T=new P,w=new P,b=0,m=(t-e)/n;for(let M=0;M<=r;M++){let L=[],C=M/r,O=C*(t-e)+e;for(let F=0;F<=i;F++){let D=F/i,z=D*l+o,V=Math.sin(z),Z=Math.cos(z);w.x=O*V,w.y=-C*n+p,w.z=O*Z,u.push(w.x,w.y,w.z),T.set(V,m,Z).normalize(),d.push(T.x,T.y,T.z),f.push(D,1-C),L.push(g++)}x.push(L)}for(let M=0;M<i;M++)for(let L=0;L<r;L++){let C=x[L][M],O=x[L+1][M],F=x[L+1][M+1],D=x[L][M+1];(e>0||L!==0)&&(h.push(C,O,D),b+=3),(t>0||L!==r-1)&&(h.push(O,F,D),b+=3)}c.addGroup(_,b,0),_+=b}function A(T){let w=g,b=new ie,m=new P,M=0,L=T===!0?e:t,C=T===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,p*C,0),d.push(0,C,0),f.push(.5,.5),g++;let O=g;for(let F=0;F<=i;F++){let z=F/i*l+o,V=Math.cos(z),Z=Math.sin(z);m.x=L*Z,m.y=p*C,m.z=L*V,u.push(m.x,m.y,m.z),d.push(0,C,0),b.x=V*.5+.5,b.y=Z*.5*C+.5,f.push(b.x,b.y),g++}for(let F=0;F<i;F++){let D=w+F,z=O+F;T===!0?h.push(z,z+1,D):h.push(z+1,z,D),M+=3}c.addGroup(_,M,T===!0?1:2),_+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ae("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new ie:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],r=[],a=[],o=new P,l=new Be;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(He(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(He(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Lr=class extends un{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ie){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},lo=class extends Lr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xc(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Nu=new P,Uu=new P,ec=new Xc,tc=new Xc,nc=new Xc,Os=class extends un{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Uu.subVectors(i[0],i[1]).add(i[0]),c=Uu);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Nu.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Nu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),ec.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,p),tc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,p),nc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),tc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),nc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ec.calc(l),tc.calc(l),nc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ou(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function gp(s,e){let t=1-s;return t*t*e}function _p(s,e){return 2*(1-s)*s*e}function xp(s,e){return s*s*e}function xr(s,e,t,n){return gp(s,e)+_p(s,t)+xp(s,n)}function yp(s,e){let t=1-s;return t*t*t*e}function vp(s,e){let t=1-s;return 3*t*t*s*e}function Mp(s,e){return 3*(1-s)*s*s*e}function Sp(s,e){return s*s*s*e}function yr(s,e,t,n,i){return yp(s,e)+vp(s,t)+Mp(s,n)+Sp(s,i)}var co=class extends un{constructor(e=new ie,t=new ie,n=new ie,i=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ie){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(e,i.x,r.x,a.x,o.x),yr(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ho=class extends un{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(e,i.x,r.x,a.x,o.x),yr(e,i.y,r.y,a.y,o.y),yr(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uo=class extends un{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fs=class extends un{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends un{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(xr(e,i.x,r.x,a.x),xr(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xi=class extends un{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(xr(e,i.x,r.x,a.x),xr(e,i.y,r.y,a.y),xr(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bs=class extends un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Ou(o,l.x,c.x,h.x,u.x),Ou(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ie().fromArray(i))}return this}},uc=Object.freeze({__proto__:null,ArcCurve:lo,CatmullRomCurve3:Os,CubicBezierCurve:co,CubicBezierCurve3:ho,EllipseCurve:Lr,LineCurve:uo,LineCurve3:Fs,QuadraticBezierCurve:fo,QuadraticBezierCurve3:Xi,SplineCurve:Bs}),Dr=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new uc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}};var qi=class s extends Ft{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=He(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new P,d=new ie,f=new P,g=new P,x=new P,p=0,_=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:p=e[S+1].x-e[S].x,_=e[S+1].y-e[S].y,f.x=_*1,f.y=-p,f.z=_*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=e[S+1].x-e[S].x,_=e[S+1].y-e[S].y,f.x=_*1,f.y=-p,f.z=_*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let S=0;S<=t;S++){let A=n+S*h*i,T=Math.sin(A),w=Math.cos(A);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*T,u.y=e[b].y,u.z=e[b].x*w,a.push(u.x,u.y,u.z),d.x=S/t,d.y=b/(e.length-1),o.push(d.x,d.y);let m=l[3*b+0]*T,M=l[3*b+1],L=l[3*b+0]*w;c.push(m,M,L)}}for(let S=0;S<t;S++)for(let A=0;A<e.length-1;A++){let T=A+S*e.length,w=T,b=T+e.length,m=T+e.length+1,M=T+1;r.push(w,b,M),r.push(m,M,b)}this.setIndex(r),this.setAttribute("position",new _t(a,3)),this.setAttribute("uv",new _t(o,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Yi=class s extends Ft{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],x=[],p=[];for(let _=0;_<h;_++){let S=_*d-a;for(let A=0;A<c;A++){let T=A*u-r;g.push(T,-S,0),x.push(0,0,1),p.push(A/o),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let S=0;S<o;S++){let A=S+c*_,T=S+c*(_+1),w=S+1+c*(_+1),b=S+1+c*_;f.push(A,T,b),f.push(T,w,b)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Nr=class s extends Ft{constructor(e=new Xi(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new ie,h=new P,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(f,2));function x(){for(let A=0;A<t;A++)p(A);p(r===!1?t:0),S(),_()}function p(A){h=e.getPointAt(A/t,h);let T=a.normals[A],w=a.binormals[A];for(let b=0;b<=i;b++){let m=b/i*Math.PI*2,M=Math.sin(m),L=-Math.cos(m);l.x=L*T.x+M*w.x,l.y=L*T.y+M*w.y,l.z=L*T.z+M*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function _(){for(let A=1;A<=t;A++)for(let T=1;T<=i;T++){let w=(i+1)*(A-1)+(T-1),b=(i+1)*A+(T-1),m=(i+1)*A+T,M=(i+1)*(A-1)+T;g.push(w,b,M),g.push(b,m,M)}}function S(){for(let A=0;A<=t;A++)for(let T=0;T<=i;T++)c.x=A/t,c.y=T/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new uc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ur=class extends Ht{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ce(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Qi(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Fu(i))i.isRenderTargetTexture?(Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Fu(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Zt(s){let e={};for(let t=0;t<s.length;t++){let n=Qi(s[t]);for(let i in n)e[i]=n[i]}return e}function Fu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function bp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function qc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var Pd={clone:Qi,merge:Zt},Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends Ht{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=bp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(i.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new tt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ze().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},po=class extends Bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wt=class extends Ht{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gt=class extends wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return mn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Or=class extends Ht{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Ao,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mo=class extends Ht{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},go=class extends Ht{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function mr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Ap(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Bu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function wp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var zn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_o=class extends zn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oc,endingEnd:oc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case lc:r=e,o=2*t-n;break;case cc:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lc:a=e,l=2*n-t;break;case cc:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),x=g*g,p=x*g,_=-d*p+2*d*x-d*g,S=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,A=(-1-f)*p+(1.5+f)*x+.5*g,T=f*p-f*x;for(let w=0;w!==o;++w)r[w]=_*a[h+w]+S*a[c+w]+A*a[l+w]+T*a[u+w];return r}},xo=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},yo=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},vo=class extends zn{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(i-t),x=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let x=a[c+g],p=a[l+g],_=f*d+g*2,S=u[_],A=u[_+1],T=e*d+g*2,w=h[T],b=h[T+1],m=Cp(n,t,S,w,i);r[g]=Id(m,x,A,b,p)}return r}};function Id(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Rp(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Cp(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Id(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Rp(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var nn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xi(t,this.TimeBufferType),this.values=xi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xi(e.times,Array),values:xi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),mr(e.settings)&&(n.settings={inTangents:xi(e.settings.inTangents,Array),outTangents:xi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Oi:t=this.InterpolantFactoryMethodDiscrete;break;case Fi:t=this.InterpolantFactoryMethodLinear;break;case Ya:t=this.InterpolantFactoryMethodSmooth;break;case ac:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ae("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oi;case this.InterpolantFactoryMethodLinear:return Fi;case this.InterpolantFactoryMethodSmooth:return Ya;case this.InterpolantFactoryMethodBezier:return ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;mr(this.settings)&&(zu(this.settings.inTangents,e),zu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;mr(this.settings)&&(ku(this.settings.inTangents,e),ku(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ne("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ne("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Df(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Ne("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ya,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,mr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function zu(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function ku(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=Fi;var ai=class extends nn{constructor(e,t,n){super(e,t,n)}};ai.prototype.ValueTypeName="bool";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Oi;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Fr=class extends nn{constructor(e,t,n,i){super(e,t,n,i)}};Fr.prototype.ValueTypeName="color";var oi=class extends nn{constructor(e,t,n,i){super(e,t,n,i)}};oi.prototype.ValueTypeName="number";var Mo=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)bt.slerpFlat(r,0,a,c-o,a,c,l);return r}},li=class extends nn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}};li.prototype.ValueTypeName="quaternion";li.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends nn{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Oi;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends nn{constructor(e,t,n,i){super(e,t,n,i)}};Si.prototype.ValueTypeName="vector";var Br=class{constructor(e="",t=-1,n=[],i=md){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Ip(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(nn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Ap(l);l=Bu(l,1,h),c=Bu(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new oi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Pp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return oi;case"vector":case"vector2":case"vector3":case"vector4":return Si;case"color":return Fr;case"quaternion":return li;case"bool":case"boolean":return ai;case"string":return ci}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Ip(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Pp(s.type);if(s.times===void 0){let n=[],i=[];wp(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),mr(s.settings)&&(t.settings={inTangents:xi(s.settings.inTangents,Float32Array),outTangents:xi(s.settings.outTangents,Float32Array)}),t}var Nn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Hu(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Hu(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Hu(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var So=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ld=new So,kn=class{constructor(e){this.manager=e!==void 0?e:Ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};kn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ti={},dc=class extends Error{constructor(e,t){super(e),this.response=t}},zs=class extends kn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Nn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ti[e]!==void 0){ti[e].push({onLoad:t,onProgress:n,onError:i});return}ti[e]=[],ti[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ae("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ti[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,p=new ReadableStream({start(_){S();function S(){u.read().then(({done:A,value:T})=>{if(A)_.close();else{x+=T.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let b=0,m=h.length;b<m;b++){let M=h[b];M.onProgress&&M.onProgress(w)}_.enqueue(T),S()}},A=>{_.error(A)})}}});return new Response(p)}else throw new dc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Nn.add(`file:${e}`,c);let h=ti[e];delete ti[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ti[e];if(h===void 0)throw this.manager.itemError(e),c;delete ti[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _s=new WeakMap,bo=class extends kn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Nn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=_s.get(a);u===void 0&&(u=[],_s.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Ts("img");function l(){h(),t&&t(this);let u=_s.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}_s.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),Nn.remove(`image:${e}`);let d=_s.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}_s.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Nn.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var zr=class extends kn{constructor(e){super(e)}load(e,t,n,i){let r=new It,a=new bo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ks=class extends xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var ic=new Be,Gu=new P,Vu=new P,Hs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vi,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gu),Vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ic,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===bs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wa=new P,Xa=new bt,Dn=new P,kr=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wa,Xa,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Wa,Xa,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,Dn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},_i=new P,Wu=new ie,Xu=new ie,Ct=class extends kr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bi*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,Wu,Xu),t.subVectors(Xu,Wu)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fc=class extends Hs{constructor(){super(new Ct(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Bi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Hr=class extends ks{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new fc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},pc=class extends Hs{constructor(){super(new Ct(90,1,.5,500)),this.isPointLightShadow=!0}},Hn=class extends ks{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new pc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ki=class extends kr{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mc=class extends Hs{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zi=class extends ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new mc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var hi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var sc=new WeakMap,Gr=class extends kn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ae("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ae("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Nn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{sc.has(a)===!0?(i&&i(sc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Nn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),sc.set(l,c),Nn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Nn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xs=-90,ys=1,Gs=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ct(xs,ys,e,t);i.layers=this.layers,this.add(i);let r=new Ct(xs,ys,e,t);r.layers=this.layers,this.add(r);let a=new Ct(xs,ys,e,t);a.layers=this.layers,this.add(a);let o=new Ct(xs,ys,e,t);o.layers=this.layers,this.add(o);let l=new Ct(xs,ys,e,t);l.layers=this.layers,this.add(l);let c=new Ct(xs,ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},To=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Yc="\\[\\]\\.:\\/",Lp=new RegExp("["+Yc+"]","g"),Kc="[^"+Yc+"]",Dp="[^"+Yc.replace("\\.","")+"]",Np=/((?:WC+[\/:])*)/.source.replace("WC",Kc),Up=/(WCOD+)?/.source.replace("WCOD",Dp),Op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kc),Fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kc),Bp=new RegExp("^"+Np+Up+Op+Fp+"$"),zp=["material","materials","bones","map"],qa=["__proto__","constructor","prototype"],gc=class{constructor(e,t,n){let i=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lp,"")}static parseTrackName(e){let t=Bp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);zp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(qa.includes(n)||qa.includes(t.objectIndex)||qa.includes(i)||qa.includes(r)){Ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=gc;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ly=new Float32Array(1);var Vs=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=He(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(He(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var _c=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};var Vr=class extends An{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Zc(s,e,t,n){let i=kp(n);switch(t){case Nc:return s*e;case Io:return s*e/i.components*i.byteLength;case Lo:return s*e/i.components*i.byteLength;case Ai:return s*e*2/i.components*i.byteLength;case Do:return s*e*2/i.components*i.byteLength;case Uc:return s*e*3/i.components*i.byteLength;case xn:return s*e*4/i.components*i.byteLength;case No:return s*e*4/i.components*i.byteLength;case Jr:case $r:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case jr:case Qr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Oo:case Bo:return Math.max(s,16)*Math.max(e,8)/4;case Uo:case Fo:return Math.max(s,8)*Math.max(e,8)/2;case zo:case ko:case Go:case Vo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ho:case ea:case Wo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case qo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case $o:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case jo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case el:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case tl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case nl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case il:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case sl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case rl:case al:case ol:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ll:case cl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ta:case hl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kp(s){switch(s){case sn:case Pc:return{byteLength:1,components:1};case Ys:case Ic:case Cn:return{byteLength:2,components:1};case Co:case Po:return{byteLength:2,components:4};case Rn:case Ro:case en:return{byteLength:4,components:1};case Lc:case Dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ef(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Gp(s){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let g=1;g<d.length;g++){let x=d[f],p=d[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,d[f]=p)}d.length=f+1;for(let g=0,x=d.length;g<x;g++){let p=d[g];s.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wp=`#ifdef USE_ALPHAHASH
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
#endif`,Xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zp=`#ifdef USE_AOMAP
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
#endif`,Jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$p=`#ifdef USE_BATCHING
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
#endif`,jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nm=`#ifdef USE_IRIDESCENCE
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
#endif`,im=`#ifdef USE_BUMPMAP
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dm=`#define PI 3.141592653589793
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
} // validated`,fm=`vec3 transformedNormal = objectNormal;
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
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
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
}`,Pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nm=`#ifdef USE_ANISOTROPY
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
#endif`,Um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zm=`PhysicalMaterial material;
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
#endif`,km=`uniform sampler2D dfgLUT;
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
}`,Hm=`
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jm=`#if defined( USE_POINTS_UV )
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
#endif`,Qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ng=`#if defined( USE_MORPHCOLORS )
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
#endif`,ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`#ifdef USE_MORPHTARGETS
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
#endif`,rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ug=`#ifdef USE_NORMALMAP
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
#endif`,dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wg=`float getShadowMask() {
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
}`,Rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Og=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vg=`uniform sampler2D t2D;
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform float backgroundBlurriness;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`#include <common>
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
}`,Zg=`#if DEPTH_PACKING == 3200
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
}`,Jg=`#define DISTANCE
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
}`,$g=`#define DISTANCE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`uniform float scale;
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
}`,t0=`uniform vec3 diffuse;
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
}`,n0=`#include <common>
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#define LAMBERT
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
}`,r0=`#define LAMBERT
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
}`,a0=`#define MATCAP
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
}`,o0=`#define MATCAP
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
}`,l0=`#define NORMAL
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
}`,c0=`#define NORMAL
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
}`,h0=`#define PHONG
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
}`,u0=`#define PHONG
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
}`,d0=`#define STANDARD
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
}`,f0=`#define STANDARD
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
}`,p0=`#define TOON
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
}`,m0=`#define TOON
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
}`,g0=`uniform float size;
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
}`,_0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,y0=`uniform vec3 color;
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
}`,v0=`uniform float rotation;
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
}`,M0=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Vp,alphahash_pars_fragment:Wp,alphamap_fragment:Xp,alphamap_pars_fragment:qp,alphatest_fragment:Yp,alphatest_pars_fragment:Kp,aomap_fragment:Zp,aomap_pars_fragment:Jp,batching_pars_vertex:$p,batching_vertex:jp,begin_vertex:Qp,beginnormal_vertex:em,bsdfs:tm,iridescence_fragment:nm,bumpmap_pars_fragment:im,clipping_planes_fragment:sm,clipping_planes_pars_fragment:rm,clipping_planes_pars_vertex:am,clipping_planes_vertex:om,color_fragment:lm,color_pars_fragment:cm,color_pars_vertex:hm,color_vertex:um,common:dm,defaultnormal_vertex:fm,displacementmap_pars_vertex:pm,displacementmap_vertex:mm,emissivemap_fragment:gm,emissivemap_pars_fragment:_m,colorspace_fragment:xm,colorspace_pars_fragment:ym,envmap_fragment:vm,envmap_common_pars_fragment:Mm,envmap_pars_fragment:Sm,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Nm,envmap_vertex:Tm,fog_vertex:Em,fog_pars_vertex:Am,fog_fragment:wm,fog_pars_fragment:Rm,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Pm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Lm,lights_pars_begin:Dm,lights_toon_fragment:Um,lights_toon_pars_fragment:Om,lights_phong_fragment:Fm,lights_phong_pars_fragment:Bm,lights_physical_fragment:zm,lights_physical_pars_fragment:km,lights_fragment_begin:Hm,lights_fragment_maps:Gm,lights_fragment_end:Vm,lightprobes_pars_fragment:Wm,logdepthbuf_fragment:Xm,logdepthbuf_pars_fragment:qm,logdepthbuf_pars_vertex:Ym,logdepthbuf_vertex:Km,map_fragment:Zm,map_pars_fragment:Jm,map_particle_fragment:$m,map_particle_pars_fragment:jm,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:eg,morphinstance_vertex:tg,morphcolor_vertex:ng,morphnormal_vertex:ig,morphtarget_pars_vertex:sg,morphtarget_vertex:rg,normal_fragment_begin:ag,normal_fragment_maps:og,normal_pars_fragment:lg,normal_pars_vertex:cg,normal_vertex:hg,normalmap_pars_fragment:ug,clearcoat_normal_fragment_begin:dg,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:pg,iridescence_pars_fragment:mg,opaque_fragment:gg,packing:_g,premultiplied_alpha_fragment:xg,project_vertex:yg,dithering_fragment:vg,dithering_pars_fragment:Mg,roughnessmap_fragment:Sg,roughnessmap_pars_fragment:bg,shadowmap_pars_fragment:Tg,shadowmap_pars_vertex:Eg,shadowmap_vertex:Ag,shadowmask_pars_fragment:wg,skinbase_vertex:Rg,skinning_pars_vertex:Cg,skinning_vertex:Pg,skinnormal_vertex:Ig,specularmap_fragment:Lg,specularmap_pars_fragment:Dg,tonemapping_fragment:Ng,tonemapping_pars_fragment:Ug,transmission_fragment:Og,transmission_pars_fragment:Fg,uv_pars_fragment:Bg,uv_pars_vertex:zg,uv_vertex:kg,worldpos_vertex:Hg,background_vert:Gg,background_frag:Vg,backgroundCube_vert:Wg,backgroundCube_frag:Xg,cube_vert:qg,cube_frag:Yg,depth_vert:Kg,depth_frag:Zg,distance_vert:Jg,distance_frag:$g,equirect_vert:jg,equirect_frag:Qg,linedashed_vert:e0,linedashed_frag:t0,meshbasic_vert:n0,meshbasic_frag:i0,meshlambert_vert:s0,meshlambert_frag:r0,meshmatcap_vert:a0,meshmatcap_frag:o0,meshnormal_vert:l0,meshnormal_frag:c0,meshphong_vert:h0,meshphong_frag:u0,meshphysical_vert:d0,meshphysical_frag:f0,meshtoon_vert:p0,meshtoon_frag:m0,points_vert:g0,points_frag:_0,shadow_vert:x0,shadow_frag:y0,sprite_vert:v0,sprite_frag:M0},oa=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Cr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Mi(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:Ji});r.uniforms.tEquirect.value=t;let a=new je(i,r),o=t.minFilter;return t.minFilter===Wn&&(t.minFilter=Pt),new Gs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},pl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Gs(1,10,null),this._boxMesh=new je(new Mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ui||e.mapping===Ei?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ml(s,e,t){return new oa(s,{minFilter:Wn,generateMipmaps:e,type:Cn,colorSpace:Qt,depthBuffer:t})}function js(s,e,t){return new Bn({name:s,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:Vt,blending:Ji,depthTest:!1,depthWrite:!1})}function Dd(s){return js(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nd(s){return js(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var S0=256,Ud=256,b0=512,jc=class{constructor(e){this._cubeMapGenerator=new pl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(sa(6/r),16),S0),o=Math.min(2*a,Ud),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ml(a,!1,!1),n.texture.minFilter=Pt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=T0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ui||e.mapping===Ei?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sa(i),Ud),b0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ml(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function T0(){return js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ge={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Kn={basic:{uniforms:Zt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Zt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Zt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Zt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Zt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ce(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Zt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Zt([ge.points,ge.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Zt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Zt([ge.common,ge.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Zt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Zt([ge.sprite,ge.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Zt([ge.common,ge.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Zt([ge.lights,ge.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Kn.physical={uniforms:Zt([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var dl={r:0,b:0,g:0},E0=new Be,tf=new ze;tf.set(-1,0,0,0,1,0,0,0,1);function A0(s,e,t,n,i,r){let a=new Ce(0),o=i===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let m=b.mapping;(m===ui||m===Ei||m===Yr||m===Kr)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=e.get(b)}return b}function p(w){let b=w.background,m=f.get(w);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(w,m));let M=w.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==M){let L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new jc(s)),m.renderTarget=g.fromTexture(b,M,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function _(w){let b=!1,m=x(w);m===null?A(a,o):m&&m.isColor&&(A(m,1),b=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(w,b){let m=x(b);m&&m.isCubeTexture?(c===void 0&&(c=new je(new Mi(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Qi(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E0.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tf),c.material.toneMapped=Ye.getTransfer(m.colorSpace)!==rt,(h!==m||u!==m.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,d=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new je(new Yi(2,2),new Bn({name:"BackgroundMaterial",uniforms:Qi(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(m.colorSpace)!==rt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function A(w,b){w.getRGB(dl,qc(s)),t.buffers.color.setClear(dl.r,dl.g,dl.b,b,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,A(a,o)},render:_,addToRenderList:S,dispose:T}}function w0(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(O,F,D,z,V){let Z=!1,H=u(O,z,D,F);r!==H&&(r=H,c(r.object)),Z=f(O,z,D,V),Z&&g(O,z,D,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,T(O,F,D,z),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return s.createVertexArray()}function c(O){return s.bindVertexArray(O)}function h(O){return s.deleteVertexArray(O)}function u(O,F,D,z){let V=z.wireframe===!0,Z=n[F.id];Z===void 0&&(Z={},n[F.id]=Z);let H=O.isInstancedMesh===!0?O.id:0,$=Z[H];$===void 0&&($={},Z[H]=$);let W=$[D.id];W===void 0&&(W={},$[D.id]=W);let j=W[V];return j===void 0&&(j=d(l()),W[V]=j),j}function d(O){let F=[],D=[],z=[];for(let V=0;V<t;V++)F[V]=0,D[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:z,object:O,attributes:{},index:null}}function f(O,F,D,z){let V=r.attributes,Z=F.attributes,H=0,$=D.getAttributes();for(let W in $)if($[W].location>=0){let fe=V[W],xe=Z[W];if(xe===void 0&&(W==="instanceMatrix"&&O.instanceMatrix&&(xe=O.instanceMatrix),W==="instanceColor"&&O.instanceColor&&(xe=O.instanceColor)),fe===void 0||fe.attribute!==xe||xe&&fe.data!==xe.data)return!0;H++}return r.attributesNum!==H||r.index!==z}function g(O,F,D,z){let V={},Z=F.attributes,H=0,$=D.getAttributes();for(let W in $)if($[W].location>=0){let fe=Z[W];fe===void 0&&(W==="instanceMatrix"&&O.instanceMatrix&&(fe=O.instanceMatrix),W==="instanceColor"&&O.instanceColor&&(fe=O.instanceColor));let xe={};xe.attribute=fe,fe&&fe.data&&(xe.data=fe.data),V[W]=xe,H++}r.attributes=V,r.attributesNum=H,r.index=z}function x(){let O=r.newAttributes;for(let F=0,D=O.length;F<D;F++)O[F]=0}function p(O){_(O,0)}function _(O,F){let D=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;D[O]=1,z[O]===0&&(s.enableVertexAttribArray(O),z[O]=1),V[O]!==F&&(s.vertexAttribDivisor(O,F),V[O]=F)}function S(){let O=r.newAttributes,F=r.enabledAttributes;for(let D=0,z=F.length;D<z;D++)F[D]!==O[D]&&(s.disableVertexAttribArray(D),F[D]=0)}function A(O,F,D,z,V,Z,H){H===!0?s.vertexAttribIPointer(O,F,D,V,Z):s.vertexAttribPointer(O,F,D,z,V,Z)}function T(O,F,D,z){x();let V=z.attributes,Z=D.getAttributes(),H=F.defaultAttributeValues;for(let $ in Z){let W=Z[$];if(W.location>=0){let j=V[$];if(j===void 0&&($==="instanceMatrix"&&O.instanceMatrix&&(j=O.instanceMatrix),$==="instanceColor"&&O.instanceColor&&(j=O.instanceColor)),j!==void 0){let fe=j.normalized,xe=j.itemSize,Ge=e.get(j);if(Ge===void 0)continue;let K=Ge.buffer,ue=Ge.type,ye=Ge.bytesPerElement,Re=ue===s.INT||ue===s.UNSIGNED_INT||j.gpuType===Ro;if(j.isInterleavedBufferAttribute){let de=j.data,Fe=de.isInterleavedBuffer===!0?de.stride:de.itemSize,ft=j.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let De=0;De<W.locationSize;De++)_(W.location+De,de.meshPerAttribute);O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let De=0;De<W.locationSize;De++)p(W.location+De);s.bindBuffer(s.ARRAY_BUFFER,K);for(let De=0;De<W.locationSize;De++)A(W.location+De,xe/W.locationSize,ue,fe,Fe*ye,(ft+xe/W.locationSize*De)*ye,Re)}else{if(j.isInstancedBufferAttribute){for(let de=0;de<W.locationSize;de++)_(W.location+de,j.meshPerAttribute);O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let de=0;de<W.locationSize;de++)p(W.location+de);s.bindBuffer(s.ARRAY_BUFFER,K);for(let de=0;de<W.locationSize;de++)A(W.location+de,xe/W.locationSize,ue,fe,xe*ye,xe/W.locationSize*de*ye,Re)}}else if(H!==void 0){let fe=H[$];if(fe!==void 0)switch(fe.length){case 2:s.vertexAttrib2fv(W.location,fe);break;case 3:s.vertexAttrib3fv(W.location,fe);break;case 4:s.vertexAttrib4fv(W.location,fe);break;default:s.vertexAttrib1fv(W.location,fe)}}}}S()}function w(){L();for(let O in n){let F=n[O];for(let D in F){let z=F[D];for(let V in z){let Z=z[V];for(let H in Z)h(Z[H].object),delete Z[H];delete z[V]}}delete n[O]}}function b(O){if(n[O.id]===void 0)return;let F=n[O.id];for(let D in F){let z=F[D];for(let V in z){let Z=z[V];for(let H in Z)h(Z[H].object),delete Z[H];delete z[V]}}delete n[O.id]}function m(O){for(let F in n){let D=n[F];for(let z in D){let V=D[z];if(V[O.id]===void 0)continue;let Z=V[O.id];for(let H in Z)h(Z[H].object),delete Z[H];delete V[O.id]}}}function M(O){for(let F in n){let D=n[F],z=O.isInstancedMesh===!0?O.id:0,V=D[z];if(V!==void 0){for(let Z in V){let H=V[Z];for(let $ in H)h(H[$].object),delete H[$];delete V[Z]}delete D[z],Object.keys(D).length===0&&delete n[F]}}}function L(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:p,disableUnusedAttributes:S}}function R0(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function C0(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(m){return!(m!==xn&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let M=m===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==sn&&m!==en&&!M&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ae("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:T,maxSamples:w,samples:b}}function P0(s){let e=this,t=null,n=0,i=!1,r=!1,a=new ln,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,_=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,A=S*4,T=_.clippingState||null;l.value=T,T=h(g,d,A,f);for(let w=0;w!==A;++w)T[w]=t[w];_.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let _=f+x*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<_)&&(p=new Float32Array(_));for(let A=0,T=f;A!==x;++A,T+=4)a.copy(u[A]).applyMatrix4(S,o),a.normal.toArray(p,T),p[T+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var Od=256,I0=3,L0=20,nf=256,sf=16,D0=3,N0=new P,U0=new Ce,$s=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=N0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(U0));let p=new Gs(n,i,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Od,sa(e))}_fromTexture(e,t){e.mapping===ui||e.mapping===Ei?this._setSize(e.image.length===0?Od:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ml(e,!1,!1),n=Math.log2(e)-I0;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ml(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=O0(),this._integrationMaterial=F0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sf);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-D0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(nf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=B0());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function O0(){return js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nf}u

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
	`)}function F0(){return js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sf}},`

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
	`)}function B0(){return js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${L0}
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
	`)}function z0(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Yr||f===Kr)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new oa(g.height);return x.fromEquirectangularTexture(s,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Yr||f===Kr,x=f===ui||f===Ei;if(g||x){let p=t.get(d),_=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new $s(s)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let S=d.image;return g&&S&&S.height>0||x&&S&&l(S)?(n===null&&(n=new $s(s)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Yr?d.mapping=ui:f===Kr&&(d.mapping=Ei),d}function l(d){let f=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function k0(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&mn("WebGLRenderer: "+n+" extension not supported."),i}}}function H0(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)e.update(x[p],s.ARRAY_BUFFER)}function u(g){let x=g.index,p=g.attributes.position,_=0;if(p===void 0)return;let S=x!==null?x.count:p.count-1,A=p.count>=65535?Ps:Cs,T=new A(Math.ceil(S/3)*6,1),w=T.array;if(x!==null){let m=x.array;_=x.version;for(let M=0,L=0;M<S;M+=3){let C=m[M+0],O=m[M+1],F=m[M+2];w[L++]=C,w[L++]=O,w[L++]=O,w[L++]=F,w[L++]=F,w[L++]=C}}else{_=p.version;for(let m=0,M=0;m<S;m+=3){let L=m+0,C=m+1,O=m+2;w[M++]=L,w[M++]=C,w[M++]=C,w[M++]=O,w[M++]=O,w[M++]=L}}T.version=_;let b=r.get(g);b&&e.remove(b),r.set(g,T)}function d(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in i){let x=i[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function G0(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function V0(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Ne("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function W0(s,e,t){let n=new WeakMap,i=new tt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let L=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),x===!0&&(A=3);let T=o.attributes.position.count*A,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let b=new Float32Array(T*w*4*u),m=new Sr(b,T,w,u);m.type=en,m.needsUpdate=!0;let M=A*4;for(let C=0;C<u;C++){let O=p[C],F=_[C],D=S[C],z=T*w*4*C;for(let V=0;V<O.count;V++){let Z=V*M;f===!0&&(i.fromBufferAttribute(O,V),b[z+Z+0]=i.x,b[z+Z+1]=i.y,b[z+Z+2]=i.z,b[z+Z+3]=0),g===!0&&(i.fromBufferAttribute(F,V),b[z+Z+4]=i.x,b[z+Z+5]=i.y,b[z+Z+6]=i.z,b[z+Z+7]=0),x===!0&&(i.fromBufferAttribute(D,V),b[z+Z+8]=i.x,b[z+Z+9]=i.y,b[z+Z+10]=i.z,b[z+Z+11]=D.itemSize===4?i.w:1)}}d={count:u,texture:m,size:new ie(T,w)},n.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function X0(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var q0={[bc]:"LINEAR_TONE_MAPPING",[Tc]:"REINHARD_TONE_MAPPING",[Ec]:"CINEON_TONE_MAPPING",[qr]:"ACES_FILMIC_TONE_MAPPING",[wc]:"AGX_TONE_MAPPING",[Rc]:"NEUTRAL_TONE_MAPPING",[Ac]:"CUSTOM_TONE_MAPPING"};function Y0(s,e,t,n,i,r){let a=new cn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ft;h.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _t([0,2,0,0,2,0],2));let u=new po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new je(h,u),f=new Ki(-1,1,1,-1,0,1),g=null,x=null,p=!1,_,S=null,A=[],T=!1,w=performance.now();this.setSize=function(b,m){a.setSize(b,m),o!==null&&o.setSize(b,m),l!==null&&l.setSize(b,m);for(let M=0;M<A.length;M++){let L=A[M];L.setSize&&L.setSize(b,m)}},this.setEffects=function(b){A=b,T=A.length>0&&A[0].isRenderPass===!0;let m=a.width,M=a.height;A.length>0&&o===null&&(o=new cn(m,M,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new cn(m,M,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let L=i===!0&&A.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new ri(m,M),r===!0&&(c.format=Xn,c.type=ji)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<A.length;C++){let O=A[C];O.setSize&&O.setSize(m,M),L&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(b,m){if(p||b.toneMapping===Vn&&A.length===0)return!1;if(S=m,m!==null){let M=m.width,L=m.height;(a.width!==M||a.height!==L)&&this.setSize(M,L)}return T===!1&&b.setRenderTarget(a),_=b.toneMapping,b.toneMapping=Vn,!0},this.hasRenderPass=function(){return T},this.end=function(b){b.toneMapping=_,p=!0;let m=performance.now(),M=(m-w)/1e3;w=m;let L=a,C=o;for(let O=0;O<A.length;O++){let F=A[O];F.enabled!==!1&&(F.render(b,C,L,M),F.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(g!==b.outputColorSpace||x!==b.toneMapping){g=b.outputColorSpace,x=b.toneMapping,u.defines={},Ye.getTransfer(g)===rt&&(u.defines.SRGB_TRANSFER="");let O=q0[x];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(S),b.render(d,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var rf=new It,af=new ri(1,1),of=new Pr(1),lf=new Sr,cf=new so,hf=new Cr,Fd=[],Bd=[],zd=new Float32Array(16),kd=new Float32Array(9),Hd=new Float32Array(4);function Qs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Fd[i];if(r===void 0&&(r=new Float32Array(i),Fd[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Lt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Dt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function _l(s,e){let t=Bd[e];t===void 0&&(t=new Int32Array(e),Bd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function K0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Z0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2fv(this.addr,e),Dt(t,e)}}function J0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;s.uniform3fv(this.addr,e),Dt(t,e)}}function $0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4fv(this.addr,e),Dt(t,e)}}function j0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Hd.set(n),s.uniformMatrix2fv(this.addr,!1,Hd),Dt(t,n)}}function Q0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;kd.set(n),s.uniformMatrix3fv(this.addr,!1,kd),Dt(t,n)}}function e_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;zd.set(n),s.uniformMatrix4fv(this.addr,!1,zd),Dt(t,n)}}function t_(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function n_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2iv(this.addr,e),Dt(t,e)}}function i_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;s.uniform3iv(this.addr,e),Dt(t,e)}}function s_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4iv(this.addr,e),Dt(t,e)}}function r_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function a_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2uiv(this.addr,e),Dt(t,e)}}function o_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;s.uniform3uiv(this.addr,e),Dt(t,e)}}function l_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4uiv(this.addr,e),Dt(t,e)}}function xl(s){return s.version===0&&(s.compareFunction=zc,s.needsUpdate=!0),s}function c_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=xl(af):r=rf,t.setTexture2D(e||r,i)}function h_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||cf,i)}function u_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=xl(of):r=hf,t.setTextureCube(e||r,i)}function d_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||lf,i)}function f_(s){switch(s){case 5126:return K0;case 35664:return Z0;case 35665:return J0;case 35666:return $0;case 35674:return j0;case 35675:return Q0;case 35676:return e_;case 5124:case 35670:return t_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return s_;case 5125:return r_;case 36294:return a_;case 36295:return o_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}function p_(s,e){s.uniform1fv(this.addr,e)}function m_(s,e){let t=Qs(e,this.size,2);s.uniform2fv(this.addr,t)}function g_(s,e){let t=Qs(e,this.size,3);s.uniform3fv(this.addr,t)}function __(s,e){let t=Qs(e,this.size,4);s.uniform4fv(this.addr,t)}function x_(s,e){let t=Qs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function y_(s,e){let t=Qs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function v_(s,e){let t=Qs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function M_(s,e){s.uniform1iv(this.addr,e)}function S_(s,e){s.uniform2iv(this.addr,e)}function b_(s,e){s.uniform3iv(this.addr,e)}function T_(s,e){s.uniform4iv(this.addr,e)}function E_(s,e){s.uniform1uiv(this.addr,e)}function A_(s,e){s.uniform2uiv(this.addr,e)}function w_(s,e){s.uniform3uiv(this.addr,e)}function R_(s,e){s.uniform4uiv(this.addr,e)}function C_(s,e,t){let n=this.cache,i=e.length,r=_l(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=xl(af):a=rf;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function P_(s,e,t){let n=this.cache,i=e.length,r=_l(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||cf,r[a])}function I_(s,e,t){let n=this.cache,i=e.length,r=_l(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=xl(of):a=hf;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function L_(s,e,t){let n=this.cache,i=e.length,r=_l(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||lf,r[a])}function D_(s){switch(s){case 5126:return p_;case 35664:return m_;case 35665:return g_;case 35666:return __;case 35674:return x_;case 35675:return y_;case 35676:return v_;case 5124:case 35670:return M_;case 35667:case 35671:return S_;case 35668:case 35672:return b_;case 35669:case 35673:return T_;case 5125:return E_;case 36294:return A_;case 36295:return w_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return P_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return L_}}var Qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=f_(t.type)}},eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D_(t.type)}},th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Jc=/(\w+)(\])?(\[|\.)?/g;function Gd(s,e){s.seq.push(e),s.map[e.id]=e}function N_(s,e,t){let n=s.name,i=n.length;for(Jc.lastIndex=0;;){let r=Jc.exec(n),a=Jc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Gd(t,c===void 0?new Qc(o,s,e):new eh(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new th(o),Gd(t,u)),t=u}}}var Js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);N_(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Vd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var U_=37297,O_=0;function F_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Wd=new ze;function B_(s){Ye._getMatrix(Wd,Ye.workingColorSpace,s);let e=`mat3( ${Wd.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(s)){case vr:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return Ae("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Xd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+F_(s.getShaderSource(e),o)}else return r}function z_(s,e){let t=B_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var k_={[bc]:"Linear",[Tc]:"Reinhard",[Ec]:"Cineon",[qr]:"ACESFilmic",[wc]:"AgX",[Rc]:"Neutral",[Ac]:"Custom"};function H_(s,e){let t=k_[e];return t===void 0?(Ae("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fl=new P;function G_(){Ye.getLuminanceCoefficients(fl);let s=fl.x.toFixed(4),e=fl.y.toFixed(4),t=fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function W_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function X_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function aa(s){return s!==""}function qd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(s){return s.replace(q_,Y_)}function Y_(s,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nh(t)}var K_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kd(s){return s.replace(K_,Z_)}function Z_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Zd(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var J_={[Wr]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function $_(s){return J_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var j_={[Ei]:"ENVMAP_MODE_REFRACTION"};function Q_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":j_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ex={[Ao]:"ENVMAP_BLENDING_MULTIPLY",[dd]:"ENVMAP_BLENDING_MIX",[fd]:"ENVMAP_BLENDING_ADD"};function tx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":ex[s.combine]||"ENVMAP_BLENDING_NONE"}function nx(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=$_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Q_(t),u=tx(t),d=V_(t),f=W_(r),g=i.createProgram(),x,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(aa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(aa).join(`
`),p.length>0&&(p+=`
`)):(x=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),p=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?qe.tonemapping_pars_fragment:"",t.toneMapping!==Vn?H_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,z_("linearToOutputTexel",t.outputColorSpace),G_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),a=nh(a),a=qd(a,t),a=Yd(a,t),o=nh(o),o=qd(o,t),o=Yd(o,t),a=Kd(a),o=Kd(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=_+x+a,A=_+p+o,T=Vd(i,i.VERTEX_SHADER,S),w=Vd(i,i.FRAGMENT_SHADER,A);i.attachShader(g,T),i.attachShader(g,w),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function b(C){if(s.debug.checkShaderErrors){let O=i.getProgramInfoLog(g)||"",F=i.getShaderInfoLog(T)||"",D=i.getShaderInfoLog(w)||"",z=O.trim(),V=F.trim(),Z=D.trim(),H=!0,$=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,T,w);else{let W=Xd(i,T,"vertex"),j=Xd(i,w,"fragment");Ne("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+W+`
`+j)}else z!==""?Ae("WebGLProgram: Program Info Log:",z):(V===""||Z==="")&&($=!1);$&&(C.diagnostics={runnable:H,programLog:z,vertexShader:{log:V,prefix:x},fragmentShader:{log:Z,prefix:p}})}i.deleteShader(T),i.deleteShader(w),m=new Js(i,g),M=X_(i,g)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(g,U_)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=w,this}var ix=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sh(e),t.set(e,n)),n}},sh=class{constructor(e){this.id=ix++,this.code=e,this.usedTimes=0}};function sx(s){return s===Ai||s===ea||s===ta}function rx(s,e,t,n,i,r){let a=new br,o=new ih,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,M,L,C,O,F){let D=C.fog,z=O.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,Z=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,H=e.get(m.envMap||V,Z),$=d[m.type],W=n.precision;m.precision!==null&&(W=n.getMaxPrecision(m.precision),W!==m.precision&&Ae("WebGLProgram.getParameters:",m.precision,"not supported, using",W,"instead."));let j=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,fe=j!==void 0?j.length:0,xe=0;z.morphAttributes.position!==void 0&&(xe=1),z.morphAttributes.normal!==void 0&&(xe=2),z.morphAttributes.color!==void 0&&(xe=3);let Ge,K,ue,ye;if($){let me=Kn[$];Ge=me.vertexShader,K=me.fragmentShader}else{Ge=m.vertexShader,K=m.fragmentShader;let me=o.getVertexShaderStage(m),Xe=o.getFragmentShaderStage(m);o.update(m,me,Xe),ue=me.id,ye=Xe.id}let Re=s.getRenderTarget(),de=s.state.buffers.depth.getReversed(),Fe=O.isInstancedMesh===!0,ft=O.isBatchedMesh===!0,De=!!m.map,Qe=!!m.matcap,ct=!!H,Ze=ct&&H.isPMREMTexture===!0,Tt=!!m.aoMap,pt=!!m.lightMap,Jt=!!m.bumpMap&&m.wireframe===!1,mt=!!m.normalMap,We=!!m.displacementMap,Pe=!!m.emissiveMap,ke=!!m.metalnessMap,Ut=!!m.roughnessMap,Wt=m.anisotropy>0,N=m.clearcoat>0,zt=m.diffuseRoughness>0,nt=m.dispersion>0,at=m.retroreflectivity>0,se=m.iridescence>0,ht=m.sheen>0,Le=m.transmission>0,we=Wt&&!!m.anisotropyMap,E=N&&!!m.clearcoatMap,y=N&&!!m.clearcoatNormalMap,U=N&&!!m.clearcoatRoughnessMap,Q=zt&&!!m.diffuseRoughnessMap,J=se&&!!m.iridescenceMap,re=se&&!!m.iridescenceThicknessMap,oe=ht&&!!m.sheenColorMap,q=ht&&!!m.sheenRoughnessMap,Y=!!m.specularMap,ae=!!m.specularColorMap,Me=!!m.specularIntensityMap,R=Le&&!!m.transmissionMap,X=Le&&!!m.thicknessMap,ee=!!m.gradientMap,ne=!!m.alphaMap,he=m.alphaTest>0,pe=!!m.alphaHash,Ue=!!m.extensions,te=Vn;m.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(te=s.toneMapping);let Ve=Ze?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ee={shaderID:$,shaderType:m.type,shaderName:m.name,vertexShader:Ge,fragmentShader:K,defines:m.defines,customVertexShaderID:ue,customFragmentShaderID:ye,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:W,batching:ft,batchingColor:ft&&O._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&O.instanceColor!==null,instancingMorph:Fe&&O.morphTexture!==null,outputColorSpace:Re===null?s.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:De,matcap:Qe,envMap:ct,envMapMode:ct&&H.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?Ve.length-1:null,envMapSize:Ze?Ve[0].width:null,aoMap:Tt,lightMap:pt,bumpMap:Jt,normalMap:mt,displacementMap:We,emissiveMap:Pe,normalMapObjectSpace:mt&&m.normalMapType===_d,normalMapTangentSpace:mt&&m.normalMapType===ia,packedNormalMap:mt&&m.normalMapType===ia&&sx(m.normalMap.format),metalnessMap:ke,roughnessMap:Ut,anisotropy:Wt,anisotropyMap:we,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:U,diffuseRoughness:zt,diffuseRoughnessMap:Q,dispersion:nt,retroreflection:at,iridescence:se,iridescenceMap:J,iridescenceThicknessMap:re,sheen:ht,sheenColorMap:oe,sheenRoughnessMap:q,specularMap:Y,specularColorMap:ae,specularIntensityMap:Me,transmission:Le,transmissionMap:R,thicknessMap:X,gradientMap:ee,opaque:m.transparent===!1&&m.blending===Xs&&m.alphaToCoverage===!1,alphaMap:ne,alphaTest:he,alphaHash:pe,combine:m.combine,mapUv:De&&f(m.map.channel),aoMapUv:Tt&&f(m.aoMap.channel),lightMapUv:pt&&f(m.lightMap.channel),bumpMapUv:Jt&&f(m.bumpMap.channel),normalMapUv:mt&&f(m.normalMap.channel),displacementMapUv:We&&f(m.displacementMap.channel),emissiveMapUv:Pe&&f(m.emissiveMap.channel),metalnessMapUv:ke&&f(m.metalnessMap.channel),roughnessMapUv:Ut&&f(m.roughnessMap.channel),anisotropyMapUv:we&&f(m.anisotropyMap.channel),clearcoatMapUv:E&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:re&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(m.sheenRoughnessMap.channel),specularMapUv:Y&&f(m.specularMap.channel),specularColorMapUv:ae&&f(m.specularColorMap.channel),specularIntensityMapUv:Me&&f(m.specularIntensityMap.channel),transmissionMapUv:R&&f(m.transmissionMap.channel),thicknessMapUv:X&&f(m.thicknessMap.channel),alphaMapUv:ne&&f(m.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(mt||Wt),vertexNormals:!!z.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(De||ne),fog:!!D,useFog:m.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||z.attributes.normal===void 0&&mt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:xe,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:te,decodeVideoTexture:De&&m.map.isVideoTexture===!0&&Ye.getTransfer(m.map.colorSpace)===rt,decodeVideoTextureEmissive:Pe&&m.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(m.emissiveMap.colorSpace)===rt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===_n,flipSided:m.side===Vt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ue&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&m.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function x(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let L in m.defines)M.push(L),M.push(m.defines[L]);return m.isRawShaderMaterial===!1&&(p(M,m),_(M,m)),M.push(m.customProgramCacheKey),M.join()}function p(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function _(m,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function S(m){let M=d[m.type],L;if(M){let C=Kn[M];L=Pd.clone(C.uniforms)}else L=m.uniforms;return L}function A(m,M){let L=h.get(M);return L!==void 0?++L.usedTimes:(L=new nx(s,M,m,i),c.push(L),h.set(M,L)),L}function T(m){if(--m.usedTimes===0){let M=c.indexOf(m);c[M]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function w(m){o.remove(m)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:S,acquireProgram:A,releaseProgram:T,releaseShaderCache:w,programs:c,dispose:b}}function ax(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function ox(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Jd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function $d(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,x,p,_){let S=s[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:_},s[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=g,S.materialVariant=a(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=p,S.group=_),e++,S}function l(d,f,g,x,p,_,S){S.reversedDepth===!0&&(p=-p);let A=o(d,f,g,x,p,_);g.transmission>0?n.push(A):g.transparent===!0?i.push(A):t.push(A)}function c(d,f,g,x,p,_){let S=o(d,f,g,x,p,_);g.transmission>0?n.unshift(S):g.transparent===!0?i.unshift(S):t.unshift(S)}function h(d,f){t.length>1&&t.sort(d||ox),n.length>1&&n.sort(f||Jd),i.length>1&&i.sort(f||Jd)}function u(){for(let d=e,f=s.length;d<f;d++){let g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function lx(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new $d,s.set(n,[a])):i>=r.length?(a=new $d,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function cx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Ce};break;case"SpotLight":t={position:new P,direction:new P,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function hx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var ux=0;function dx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function fx(s){let e=new cx,t=hx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new P,r=new Be,a=new Be;function o(c){let h=0,u=0,d=0,f=0,g=0,x=0,p=0,_=0,S=0,A=0,T=0,w=0,b=0,m=0,M=0,L=0;c.sort(dx);for(let O=0,F=c.length;O<F;O++){let D=c[O],z=D.color,V=D.intensity,Z=D.distance,H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ai?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=z.r*V,u+=z.g*V,d+=z.b*V;else if(D.isSunLight){let $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,j=t.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[g]=j,n.sunShadowMap[g]=H;let fe=W.getViewportCount();for(let xe=0;xe<fe;xe++)n.sunShadowMatrix[x+xe]=W.getMatrix(xe),n.sunShadowCascade[x+xe]=W._cascadeData[xe];x+=fe,g++}n.sun[f]=$,f++}else if(D.isDirectionalLight){let $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,j=t.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=D.shadow.matrix,w++}n.directional[p]=$,p++}else if(D.isSpotLight){let $=e.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(z).multiplyScalar(V),$.distance=Z,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,n.spot[S]=$;let W=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,W.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[S]=W.matrix,D.castShadow){let j=t.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[S]=j,n.spotShadowMap[S]=H,m++}S++}else if(D.isRectAreaLight){let $=e.get(D);$.color.copy(z).multiplyScalar(V),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),n.rectArea[A]=$,A++}else if(D.isPointLight){let $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){let W=D.shadow,j=t.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[_]=j,n.pointShadowMap[_]=H,n.pointShadowMatrix[_]=D.shadow.matrix,b++}n.point[_]=$,_++}else if(D.isHemisphereLight){let $=e.get(D);$.skyColor.copy(D.color).multiplyScalar(V),$.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[T]=$,T++}}A>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==p||C.pointLength!==_||C.spotLength!==S||C.rectAreaLength!==A||C.hemiLength!==T||C.numSunShadows!==g||C.numDirectionalShadows!==w||C.numPointShadows!==b||C.numSpotShadows!==m||C.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=p,n.spot.length=S,n.rectArea.length=A,n.point.length=_,n.hemi.length=T,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,C.sunLength=f,C.directionalLength=p,C.pointLength=_,C.spotLength=S,C.rectAreaLength=A,C.hemiLength=T,C.numSunShadows=g,C.numDirectionalShadows=w,C.numPointShadows=b,C.numSpotShadows=m,C.numSpotMaps=M,n.version=ux++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,p=0,_=h.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){let T=c[S];if(T.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(_),u++}else if(T.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(_),d++}else if(T.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(_),w.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(_),g++}else if(T.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(_),a.identity(),r.copy(T.matrixWorld),r.premultiply(_),a.extractRotation(r),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(_),f++}else if(T.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(_),p++}}}return{setup:o,setupView:l,state:n}}function jd(s){let e=new fx(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function px(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new jd(s),e.set(i,[o])):r>=a.length?(o=new jd(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gx=`uniform sampler2D shadow_pass;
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
}`,_x=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],xx=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Qd=new Be,ra=new P,$c=new P;function yx(s,e,t){let n=new vi,i=new ie,r=new ie,a=new tt,o=new mo,l=new go,c={},h=t.maxTextureSize,u={[Gn]:Vt,[Vt]:Gn,[_n]:_n},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:mx,fragmentShader:gx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ft;g.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new je(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wr;let _=this.type;this.render=function(b,m,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Eo&&(Ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wr);let L=s.getRenderTarget(),C=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Ji),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=_!==this.type;D&&m.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(V=>V.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,V=b.length;z<V;z++){let Z=b[z],H=Z.shadow;if(H===void 0){Ae("WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let $=H.getFrameExtents();i.multiply($),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/$.x),i.x=r.x*$.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/$.y),i.y=r.y*$.y,H.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ws){if(Z.isPointLight){Ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new cn(i.x,i.y,{format:Ai,type:Cn,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),H.map.texture.name=Z.name+".shadowMap",H.map.depthTexture=new ri(i.x,i.y,en),H.map.depthTexture.name=Z.name+".shadowMapDepth",H.map.depthTexture.format=On,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=dt,H.map.depthTexture.magFilter=dt}else Z.isPointLight?(H.map=new oa(i.x),H.map.depthTexture=new Pr(i.x,Rn)):(H.map=new cn(i.x,i.y),H.map.depthTexture=new ri(i.x,i.y,Rn)),H.map.depthTexture.name=Z.name+".shadowMap",H.map.depthTexture.format=On,this.type===Wr?(H.map.depthTexture.compareFunction=W?Bc:Fc,H.map.depthTexture.minFilter=Pt,H.map.depthTexture.magFilter=Pt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=dt,H.map.depthTexture.magFilter=dt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Z.isPointLight!==!0&&H.updateMatrices(Z,M);let fe=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let xe=0;xe<j;xe++){let Ge=H.getCamera(xe);if(Z.isPointLight){let K=H.camera,ue=H.matrix,ye=Z.distance||K.far;ye!==K.far&&(K.far=ye,K.updateProjectionMatrix()),ra.setFromMatrixPosition(Z.matrixWorld),K.position.copy(ra),$c.copy(K.position),$c.add(_x[xe]),K.up.copy(xx[xe]),K.lookAt($c),K.updateMatrixWorld(),ue.makeTranslation(-ra.x,-ra.y,-ra.z),Qd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Qd,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,xe),s.clear();else{xe===0&&(s.setRenderTarget(H.map),s.clear());let K=H.getViewport(xe);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),F.viewport(a)}n=H.getFrustum(xe),T(m,M,Ge,Z,fe,this.type)}H.isPointLightShadow!==!0&&this.type===Ws&&S(H,M),H.needsUpdate=!1}_=this.type,p.needsUpdate=!1,s.setRenderTarget(L,C,O)};function S(b,m){let M=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new cn(i.x,i.y,{format:Ai,type:Cn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(m,null,M,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(m,null,M,f,x,null)}function A(b,m,M,L){let C=null,O=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(O!==void 0)C=O;else if(C=M.isPointLight===!0?l:o,s.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let F=C.uuid,D=m.uuid,z=c[F];z===void 0&&(z={},c[F]=z);let V=z[D];V===void 0&&(V=C.clone(),z[D]=V,m.addEventListener("dispose",w)),C=V}if(C.visible=m.visible,C.wireframe=m.wireframe,L===Ws?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:u[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=s.properties.get(C);F.light=M}return C}function T(b,m,M,L,C,O){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&O===Ws)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let z=e.update(b),V=b.material;if(Array.isArray(V)){let Z=z.groups;for(let H=0,$=Z.length;H<$;H++){let W=Z[H],j=V[W.materialIndex];if(j&&j.visible){let fe=A(b,j,L,O);b.onBeforeShadow(s,b,m,M,z,fe,W),s.renderBufferDirect(M,null,z,fe,b,W),b.onAfterShadow(s,b,m,M,z,fe,W)}}}else if(V.visible){let Z=A(b,V,L,O);b.onBeforeShadow(s,b,m,M,z,Z,null),s.renderBufferDirect(M,null,z,Z,b,null),b.onAfterShadow(s,b,m,M,z,Z,null)}}let D=b.children;for(let z=0,V=D.length;z<V;z++)T(D[z],m,M,L,C,O)}function w(b){b.target.removeEventListener("dispose",w);for(let M in c){let L=c[M],C=b.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function vx(s,e){function t(){let R=!1,X=new tt,ee=null,ne=new tt(0,0,0,0);return{setMask:function(he){ee!==he&&!R&&(s.colorMask(he,he,he,he),ee=he)},setLocked:function(he){R=he},setClear:function(he,pe,Ue,te,Ve){Ve===!0&&(he*=te,pe*=te,Ue*=te),X.set(he,pe,Ue,te),ne.equals(X)===!1&&(s.clearColor(he,pe,Ue,te),ne.copy(X))},reset:function(){R=!1,ee=null,ne.set(-1,0,0,0)}}}function n(){let R=!1,X=!1,ee=null,ne=null,he=null;return{setReversed:function(pe){if(X!==pe){let Ue=e.get("EXT_clip_control");pe?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),X=pe;let te=he;he=null,this.setClear(te)}},getReversed:function(){return X},setTest:function(pe){pe?de(s.DEPTH_TEST):Fe(s.DEPTH_TEST)},setMask:function(pe){ee!==pe&&!R&&(s.depthMask(pe),ee=pe)},setFunc:function(pe){if(X&&(pe=wd[pe]),ne!==pe){switch(pe){case Za:s.depthFunc(s.NEVER);break;case Ja:s.depthFunc(s.ALWAYS);break;case $a:s.depthFunc(s.LESS);break;case Ms:s.depthFunc(s.LEQUAL);break;case ja:s.depthFunc(s.EQUAL);break;case Qa:s.depthFunc(s.GEQUAL);break;case eo:s.depthFunc(s.GREATER);break;case to:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ne=pe}},setLocked:function(pe){R=pe},setClear:function(pe){he!==pe&&(he=pe,X&&(pe=1-pe),s.clearDepth(pe))},reset:function(){R=!1,ee=null,ne=null,he=null,X=!1}}}function i(){let R=!1,X=null,ee=null,ne=null,he=null,pe=null,Ue=null,te=null,Ve=null;return{setTest:function(Ee){R||(Ee?de(s.STENCIL_TEST):Fe(s.STENCIL_TEST))},setMask:function(Ee){X!==Ee&&!R&&(s.stencilMask(Ee),X=Ee)},setFunc:function(Ee,me,Xe){(ee!==Ee||ne!==me||he!==Xe)&&(s.stencilFunc(Ee,me,Xe),ee=Ee,ne=me,he=Xe)},setOp:function(Ee,me,Xe){(pe!==Ee||Ue!==me||te!==Xe)&&(s.stencilOp(Ee,me,Xe),pe=Ee,Ue=me,te=Xe)},setLocked:function(Ee){R=Ee},setClear:function(Ee){Ve!==Ee&&(s.clearStencil(Ee),Ve=Ee)},reset:function(){R=!1,X=null,ee=null,ne=null,he=null,pe=null,Ue=null,te=null,Ve=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],x=null,p=!1,_=null,S=null,A=null,T=null,w=null,b=null,m=null,M=new Ce(0,0,0),L=0,C=!1,O=null,F=null,D=null,z=null,V=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=$>=2);let j=null,fe={},xe=s.getParameter(s.SCISSOR_BOX),Ge=s.getParameter(s.VIEWPORT),K=new tt().fromArray(xe),ue=new tt().fromArray(Ge);function ye(R,X,ee,ne){let he=new Uint8Array(4),pe=s.createTexture();s.bindTexture(R,pe),s.texParameteri(R,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(R,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ue=0;Ue<ee;Ue++)R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY?s.texImage3D(X,0,s.RGBA,1,1,ne,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(X+Ue,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return pe}let Re={};Re[s.TEXTURE_2D]=ye(s.TEXTURE_2D,s.TEXTURE_2D,1),Re[s.TEXTURE_CUBE_MAP]=ye(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[s.TEXTURE_2D_ARRAY]=ye(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Re[s.TEXTURE_3D]=ye(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(s.DEPTH_TEST),a.setFunc(Ms),mt(!1),We(xc),de(s.CULL_FACE),pt(Ji);function de(R){h[R]!==!0&&(s.enable(R),h[R]=!0)}function Fe(R){h[R]!==!1&&(s.disable(R),h[R]=!1)}function ft(R,X){return R===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===X&&d[s.READ_FRAMEBUFFER]===X?!1:(s.bindFramebuffer(s.FRAMEBUFFER,X),d[s.DRAW_FRAMEBUFFER]=X,d[s.READ_FRAMEBUFFER]=X,!0):d[R]===X?!1:(s.bindFramebuffer(R,X),d[R]=X,!0)}function De(R){return R===s.FRAMEBUFFER&&(R=s.DRAW_FRAMEBUFFER),d[R]||null}function Qe(R,X){let ee=g,ne=!1;if(R){ee=f.get(X),ee===void 0&&(ee=[],f.set(X,ee));let he=R.textures;if(ee.length!==he.length||ee[0]!==s.COLOR_ATTACHMENT0){for(let pe=0,Ue=he.length;pe<Ue;pe++)ee[pe]=s.COLOR_ATTACHMENT0+pe;ee.length=he.length,ne=!0}}else ee[0]!==s.BACK&&(ee[0]=s.BACK,ne=!0);ne&&s.drawBuffers(ee)}function ct(R){return x!==R?(s.useProgram(R),x=R,!0):!1}let Ze={[$i]:s.FUNC_ADD,[Zu]:s.FUNC_SUBTRACT,[Ju]:s.FUNC_REVERSE_SUBTRACT};Ze[$u]=s.MIN,Ze[ju]=s.MAX;let Tt={[Qu]:s.ZERO,[ed]:s.ONE,[td]:s.SRC_COLOR,[Mc]:s.SRC_ALPHA,[od]:s.SRC_ALPHA_SATURATE,[rd]:s.DST_COLOR,[id]:s.DST_ALPHA,[nd]:s.ONE_MINUS_SRC_COLOR,[Sc]:s.ONE_MINUS_SRC_ALPHA,[ad]:s.ONE_MINUS_DST_COLOR,[sd]:s.ONE_MINUS_DST_ALPHA,[ld]:s.CONSTANT_COLOR,[cd]:s.ONE_MINUS_CONSTANT_COLOR,[hd]:s.CONSTANT_ALPHA,[ud]:s.ONE_MINUS_CONSTANT_ALPHA};function pt(R,X,ee,ne,he,pe,Ue,te,Ve,Ee){if(R===Ji){p===!0&&(Fe(s.BLEND),p=!1);return}if(p===!1&&(de(s.BLEND),p=!0),R!==Ku){if(R!==_||Ee!==C){if((S!==$i||w!==$i)&&(s.blendEquation(s.FUNC_ADD),S=$i,w=$i),Ee)switch(R){case Xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xr:s.blendFunc(s.ONE,s.ONE);break;case yc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case vc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ne("WebGLState: Invalid blending: ",R);break}else switch(R){case Xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case yc:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",R);break}A=null,T=null,b=null,m=null,M.set(0,0,0),L=0,_=R,C=Ee}return}he=he||X,pe=pe||ee,Ue=Ue||ne,(X!==S||he!==w)&&(s.blendEquationSeparate(Ze[X],Ze[he]),S=X,w=he),(ee!==A||ne!==T||pe!==b||Ue!==m)&&(s.blendFuncSeparate(Tt[ee],Tt[ne],Tt[pe],Tt[Ue]),A=ee,T=ne,b=pe,m=Ue),(te.equals(M)===!1||Ve!==L)&&(s.blendColor(te.r,te.g,te.b,Ve),M.copy(te),L=Ve),_=R,C=!1}function Jt(R,X){R.side===_n?Fe(s.CULL_FACE):de(s.CULL_FACE);let ee=R.side===Vt;X&&(ee=!ee),mt(ee),R.blending===Xs&&R.transparent===!1?pt(Ji):pt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ne=R.stencilWrite;o.setTest(ne),ne&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ke(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?de(s.SAMPLE_ALPHA_TO_COVERAGE):Fe(s.SAMPLE_ALPHA_TO_COVERAGE)}function mt(R){O!==R&&(R?s.frontFace(s.CW):s.frontFace(s.CCW),O=R)}function We(R){R!==qu?(de(s.CULL_FACE),R!==F&&(R===xc?s.cullFace(s.BACK):R===Yu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Fe(s.CULL_FACE),F=R}function Pe(R){R!==D&&(H&&s.lineWidth(R),D=R)}function ke(R,X,ee){R?(de(s.POLYGON_OFFSET_FILL),(z!==X||V!==ee)&&(z=X,V=ee,a.getReversed()&&(X=-X,ee=-ee),s.polygonOffset(X,ee))):Fe(s.POLYGON_OFFSET_FILL)}function Ut(R){R?de(s.SCISSOR_TEST):Fe(s.SCISSOR_TEST)}function Wt(R){R===void 0&&(R=s.TEXTURE0+Z-1),j!==R&&(s.activeTexture(R),j=R)}function N(R,X,ee){ee===void 0&&(j===null?ee=s.TEXTURE0+Z-1:ee=j);let ne=fe[ee];ne===void 0&&(ne={type:void 0,texture:void 0},fe[ee]=ne),(ne.type!==R||ne.texture!==X)&&(j!==ee&&(s.activeTexture(ee),j=ee),s.bindTexture(R,X||Re[R]),ne.type=R,ne.texture=X)}function zt(){let R=fe[j];R!==void 0&&R.type!==void 0&&(s.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function nt(){try{s.compressedTexImage2D(...arguments)}catch(R){Ne("WebGLState:",R)}}function at(){try{s.compressedTexImage3D(...arguments)}catch(R){Ne("WebGLState:",R)}}function se(){try{s.texSubImage2D(...arguments)}catch(R){Ne("WebGLState:",R)}}function ht(){try{s.texSubImage3D(...arguments)}catch(R){Ne("WebGLState:",R)}}function Le(){try{s.compressedTexSubImage2D(...arguments)}catch(R){Ne("WebGLState:",R)}}function we(){try{s.compressedTexSubImage3D(...arguments)}catch(R){Ne("WebGLState:",R)}}function E(){try{s.texStorage2D(...arguments)}catch(R){Ne("WebGLState:",R)}}function y(){try{s.texStorage3D(...arguments)}catch(R){Ne("WebGLState:",R)}}function U(){try{s.texImage2D(...arguments)}catch(R){Ne("WebGLState:",R)}}function Q(){try{s.texImage3D(...arguments)}catch(R){Ne("WebGLState:",R)}}function J(R){return u[R]!==void 0?u[R]:s.getParameter(R)}function re(R,X){u[R]!==X&&(s.pixelStorei(R,X),u[R]=X)}function oe(R){K.equals(R)===!1&&(s.scissor(R.x,R.y,R.z,R.w),K.copy(R))}function q(R){ue.equals(R)===!1&&(s.viewport(R.x,R.y,R.z,R.w),ue.copy(R))}function Y(R,X){let ee=c.get(X);ee===void 0&&(ee=new WeakMap,c.set(X,ee));let ne=ee.get(R);ne===void 0&&(ne=s.getUniformBlockIndex(X,R.name),s.uniformBlockBinding(X,ne,ne),ee.set(R,ne))}function ae(R,X,ee){let he=c.get(X).get(R);l[he]!==ee&&(s.bindBufferBase(s.UNIFORM_BUFFER,he,ee),l[he]=ee)}function Me(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,fe={},d={},l={},f=new WeakMap,g=[],x=null,p=!1,_=null,S=null,A=null,T=null,w=null,b=null,m=null,M=new Ce(0,0,0),L=0,C=!1,O=null,F=null,D=null,z=null,V=null,K.set(0,0,s.canvas.width,s.canvas.height),ue.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:Fe,bindFramebuffer:ft,getBoundFramebuffer:De,drawBuffers:Qe,useProgram:ct,setBlending:pt,setMaterial:Jt,setFlipSided:mt,setCullFace:We,setLineWidth:Pe,setPolygonOffset:ke,setScissorTest:Ut,activeTexture:Wt,bindTexture:N,unbindTexture:zt,compressedTexImage2D:nt,compressedTexImage3D:at,texImage2D:U,texImage3D:Q,pixelStorei:re,getParameter:J,updateUBOMapping:Y,uniformBlockBinding:ae,texStorage2D:E,texStorage3D:y,texSubImage2D:se,texSubImage3D:ht,compressedTexSubImage2D:Le,compressedTexSubImage3D:we,scissor:oe,viewport:q,reset:Me}}function Mx(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,x=new FinalizationRegistry(E=>g.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(E,y){return p?new OffscreenCanvas(E,y):Ts("canvas")}function S(E,y,U){let Q=1,J=we(E);if((J.width>U||J.height>U)&&(Q=U/Math.max(J.width,J.height)),Q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let re=Math.floor(Q*J.width),oe=Math.floor(Q*J.height);d===void 0&&(d=_(re,oe));let q=y?_(re,oe):d;return q.width=re,q.height=oe,q.getContext("2d").drawImage(E,0,0,re,oe),Ae("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+re+"x"+oe+")."),q}else return"data"in E&&Ae("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function A(E){return E.type===en&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function T(E){s.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(E,y,U,Q,J,re=!1){if(E!==null){if(s[E]!==void 0)return s[E];Ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let oe;Q&&(oe=e.get("EXT_texture_norm16"),oe||Ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=y;if(y===s.RED&&(U===s.FLOAT&&(q=s.R32F),U===s.HALF_FLOAT&&(q=s.R16F),U===s.UNSIGNED_BYTE&&(q=s.R8),U===s.UNSIGNED_SHORT&&oe&&(q=oe.R16_EXT),U===s.SHORT&&oe&&(q=oe.R16_SNORM_EXT)),y===s.RED_INTEGER&&(U===s.UNSIGNED_BYTE&&(q=s.R8UI),U===s.UNSIGNED_SHORT&&(q=s.R16UI),U===s.UNSIGNED_INT&&(q=s.R32UI),U===s.BYTE&&(q=s.R8I),U===s.SHORT&&(q=s.R16I),U===s.INT&&(q=s.R32I)),y===s.RG&&(U===s.FLOAT&&(q=s.RG32F),U===s.HALF_FLOAT&&(q=s.RG16F),U===s.UNSIGNED_BYTE&&(q=s.RG8),U===s.UNSIGNED_SHORT&&oe&&(q=oe.RG16_EXT),U===s.SHORT&&oe&&(q=oe.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(U===s.UNSIGNED_BYTE&&(q=s.RG8UI),U===s.UNSIGNED_SHORT&&(q=s.RG16UI),U===s.UNSIGNED_INT&&(q=s.RG32UI),U===s.BYTE&&(q=s.RG8I),U===s.SHORT&&(q=s.RG16I),U===s.INT&&(q=s.RG32I)),y===s.RGB_INTEGER&&(U===s.UNSIGNED_BYTE&&(q=s.RGB8UI),U===s.UNSIGNED_SHORT&&(q=s.RGB16UI),U===s.UNSIGNED_INT&&(q=s.RGB32UI),U===s.BYTE&&(q=s.RGB8I),U===s.SHORT&&(q=s.RGB16I),U===s.INT&&(q=s.RGB32I)),y===s.RGBA_INTEGER&&(U===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),U===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),U===s.UNSIGNED_INT&&(q=s.RGBA32UI),U===s.BYTE&&(q=s.RGBA8I),U===s.SHORT&&(q=s.RGBA16I),U===s.INT&&(q=s.RGBA32I)),y===s.RGB&&(U===s.UNSIGNED_SHORT&&oe&&(q=oe.RGB16_EXT),U===s.SHORT&&oe&&(q=oe.RGB16_SNORM_EXT),U===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),U===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),y===s.RGBA){let Y=re?vr:Ye.getTransfer(J);U===s.FLOAT&&(q=s.RGBA32F),U===s.HALF_FLOAT&&(q=s.RGBA16F),U===s.UNSIGNED_BYTE&&(q=Y===rt?s.SRGB8_ALPHA8:s.RGBA8),U===s.UNSIGNED_SHORT&&oe&&(q=oe.RGBA16_EXT),U===s.SHORT&&oe&&(q=oe.RGBA16_SNORM_EXT),U===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),U===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function m(E,y){let U;return E?y===null||y===Rn||y===ji?U=s.DEPTH24_STENCIL8:y===en?U=s.DEPTH32F_STENCIL8:y===Ys&&(U=s.DEPTH24_STENCIL8,Ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Rn||y===ji?U=s.DEPTH_COMPONENT24:y===en?U=s.DEPTH_COMPONENT32F:y===Ys&&(U=s.DEPTH_COMPONENT16),U}function M(E,y){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==dt&&E.minFilter!==Pt?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function L(E){let y=new WeakRef(E);n.get(E).__ref=y,g.add(y),x.register(E,y,y)}function C(E){let y=n.get(E).__ref;y!==void 0&&(g.delete(y),x.unregister(y))}function O(E){D(E.target)}function F(E){z(E.target)}function D(E){E.removeEventListener("dispose",O),C(E),Z(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function z(E){E.removeEventListener("dispose",F),C(E),$(E)}function V(){for(let E of g){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?z(y):D(y))}g.clear(),u.clear()}function Z(E){let y=n.get(E);if(y.__webglInit===void 0)return;let U=E.source,Q=f.get(U);if(Q){let J=Q[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&H(E),Object.keys(Q).length===0&&f.delete(U)}n.remove(E)}function H(E){let y=n.get(E);s.deleteTexture(y.__webglTexture);let U=E.source,Q=f.get(U);delete Q[y.__cacheKey],a.memory.textures--}function $(E){let y=n.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let U=E.depthTexture;if(U&&U.renderTarget===E&&D(U),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let re=0;re<y.__webglFramebuffer[J].length;re++)s.deleteFramebuffer(y.__webglFramebuffer[J][re]);else s.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)s.deleteFramebuffer(y.__webglFramebuffer[J]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Q=E.textures;for(let J=0,re=Q.length;J<re;J++){let oe=n.get(Q[J]);oe.__webglTexture&&(s.deleteTexture(oe.__webglTexture),a.memory.textures--),n.remove(Q[J])}n.remove(E)}let W=0;function j(){W=0}function fe(){return W}function xe(E){W=E}function Ge(){let E=W;return E>=i.maxTextures&&Ae("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+i.maxTextures),W+=1,E}function K(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function ue(E,y){let U=n.get(E);if(E.isVideoTexture&&ht(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&U.__version!==E.version){let Q=E.image;if(Q===null)Ae("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Ae("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(U,E,y);return}}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,U.__webglTexture,s.TEXTURE0+y)}function ye(E,y){let U=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){pt(U,E,y);return}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,U.__webglTexture,s.TEXTURE0+y)}function Re(E,y){let U=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){pt(U,E,y);return}t.bindTexture(s.TEXTURE_3D,U.__webglTexture,s.TEXTURE0+y)}function de(E,y){let U=n.get(E);if(E.version>0&&U.__version!==E.version){Jt(U,E,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+y)}let Fe={[Un]:s.REPEAT,[fn]:s.CLAMP_TO_EDGE,[Ss]:s.MIRRORED_REPEAT},ft={[dt]:s.NEAREST,[qs]:s.NEAREST_MIPMAP_NEAREST,[Zr]:s.NEAREST_MIPMAP_LINEAR,[Pt]:s.LINEAR,[wo]:s.LINEAR_MIPMAP_NEAREST,[Wn]:s.LINEAR_MIPMAP_LINEAR},De={[yd]:s.NEVER,[zc]:s.ALWAYS,[vd]:s.LESS,[Fc]:s.LEQUAL,[Md]:s.EQUAL,[Bc]:s.GEQUAL,[Sd]:s.GREATER,[bd]:s.NOTEQUAL};function Qe(E,y){let U=y.magFilter,Q=y.minFilter;if(y.type===en&&y.format!==On&&y.format!==Xn&&e.has("OES_texture_float_linear")===!1&&((U!==dt||Q!==dt&&Q!==qs)&&mn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=dt,Q=Q!==dt&&Q!==Pt&&y.mipmaps.length>0?qs:dt),s.texParameteri(E,s.TEXTURE_WRAP_S,Fe[y.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,Fe[y.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,Fe[y.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,ft[U]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,ft[Q]),y.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,De[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===dt||y.minFilter!==Zr&&y.minFilter!==Wn||y.type===en&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ct(E,y){let U=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",O),L(y));let Q=y.source,J=f.get(Q);J===void 0&&(J={},f.set(Q,J));let re=K(y);if(re!==E.__cacheKey){J[re]===void 0&&(J[re]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,U=!0),J[re].usedTimes++;let oe=J[E.__cacheKey];oe!==void 0&&(J[E.__cacheKey].usedTimes--,oe.usedTimes===0&&H(y)),E.__cacheKey=re,E.__webglTexture=J[re].texture}return U}function Ze(E,y,U){return Math.floor(Math.floor(E/U)/y)}function Tt(E,y,U,Q){let re=E.updateRanges;if(re.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,U,Q,y.data);else{re.sort((Me,R)=>Me.start-R.start);let oe=0;for(let Me=1;Me<re.length;Me++){let R=re[oe],X=re[Me],ee=R.start+R.count,ne=Ze(X.start,y.width,4),he=Ze(R.start,y.width,4);X.start<=ee+1&&ne===he&&Ze(X.start+X.count-1,y.width,4)===ne?R.count=Math.max(R.count,X.start+X.count-R.start):(++oe,re[oe]=X)}re.length=oe+1;let q=t.getParameter(s.UNPACK_ROW_LENGTH),Y=t.getParameter(s.UNPACK_SKIP_PIXELS),ae=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let Me=0,R=re.length;Me<R;Me++){let X=re[Me],ee=Math.floor(X.start/4),ne=Math.ceil(X.count/4),he=ee%y.width,pe=Math.floor(ee/y.width),Ue=ne,te=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,he),t.pixelStorei(s.UNPACK_SKIP_ROWS,pe),t.texSubImage2D(s.TEXTURE_2D,0,he,pe,Ue,te,U,Q,y.data)}E.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,q),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(s.UNPACK_SKIP_ROWS,ae)}}function pt(E,y,U){let Q=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=s.TEXTURE_3D);let J=ct(E,y),re=y.source;t.bindTexture(Q,E.__webglTexture,s.TEXTURE0+U);let oe=n.get(re);if(re.version!==oe.__version||J===!0){if(t.activeTexture(s.TEXTURE0+U),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let te=Ye.getPrimaries(Ye.workingColorSpace),Ve=y.colorSpace===di?null:Ye.getPrimaries(y.colorSpace),Ee=y.colorSpace===di||te===Ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let Y=S(y.image,!1,i.maxTextureSize);Y=Le(y,Y);let ae=r.convert(y.format,y.colorSpace),Me=r.convert(y.type),R=b(y.internalFormat,ae,Me,y.normalized,y.colorSpace,y.isVideoTexture);Qe(Q,y);let X,ee=y.mipmaps,ne=y.isVideoTexture!==!0,he=oe.__version===void 0||J===!0,pe=re.dataReady,Ue=M(y,Y);if(y.isDepthTexture)R=m(y.format===Xn,y.type),he&&(ne?t.texStorage2D(s.TEXTURE_2D,1,R,Y.width,Y.height):t.texImage2D(s.TEXTURE_2D,0,R,Y.width,Y.height,0,ae,Me,null));else if(y.isDataTexture)if(ee.length>0){ne&&he&&t.texStorage2D(s.TEXTURE_2D,Ue,R,ee[0].width,ee[0].height);for(let te=0,Ve=ee.length;te<Ve;te++)X=ee[te],ne?pe&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,X.width,X.height,ae,Me,X.data):t.texImage2D(s.TEXTURE_2D,te,R,X.width,X.height,0,ae,Me,X.data);y.generateMipmaps=!1}else ne?(he&&t.texStorage2D(s.TEXTURE_2D,Ue,R,Y.width,Y.height),pe&&Tt(y,Y,ae,Me)):t.texImage2D(s.TEXTURE_2D,0,R,Y.width,Y.height,0,ae,Me,Y.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ne&&he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ue,R,ee[0].width,ee[0].height,Y.depth);for(let te=0,Ve=ee.length;te<Ve;te++)if(X=ee[te],y.format!==xn)if(ae!==null)if(ne){if(pe)if(y.layerUpdates.size>0){let Ee=Zc(X.width,X.height,y.format,y.type);for(let me of y.layerUpdates){let Xe=X.data.subarray(me*Ee/X.data.BYTES_PER_ELEMENT,(me+1)*Ee/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,me,X.width,X.height,1,ae,Xe)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,X.width,X.height,Y.depth,ae,X.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,te,R,X.width,X.height,Y.depth,0,X.data,0,0);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?pe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,X.width,X.height,Y.depth,ae,Me,X.data):t.texImage3D(s.TEXTURE_2D_ARRAY,te,R,X.width,X.height,Y.depth,0,ae,Me,X.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ne&&he&&t.texStorage2D(s.TEXTURE_2D,Ue,R,ee[0].width,ee[0].height);for(let te=0,Ve=ee.length;te<Ve;te++)X=ee[te],y.format!==xn?ae!==null?ne?pe&&t.compressedTexSubImage2D(s.TEXTURE_2D,te,0,0,X.width,X.height,ae,X.data):t.compressedTexImage2D(s.TEXTURE_2D,te,R,X.width,X.height,0,X.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?pe&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,X.width,X.height,ae,Me,X.data):t.texImage2D(s.TEXTURE_2D,te,R,X.width,X.height,0,ae,Me,X.data)}else if(y.isDataArrayTexture)if(ne){if(he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ue,R,Y.width,Y.height,Y.depth),pe)if(y.layerUpdates.size>0){let te=Zc(Y.width,Y.height,y.format,y.type);for(let Ve of y.layerUpdates){let Ee=Y.data.subarray(Ve*te/Y.data.BYTES_PER_ELEMENT,(Ve+1)*te/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ve,Y.width,Y.height,1,ae,Me,Ee)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ae,Me,Y.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,R,Y.width,Y.height,Y.depth,0,ae,Me,Y.data);else if(y.isData3DTexture)ne?(he&&t.texStorage3D(s.TEXTURE_3D,Ue,R,Y.width,Y.height,Y.depth),pe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ae,Me,Y.data)):t.texImage3D(s.TEXTURE_3D,0,R,Y.width,Y.height,Y.depth,0,ae,Me,Y.data);else if(y.isFramebufferTexture){if(he)if(ne)t.texStorage2D(s.TEXTURE_2D,Ue,R,Y.width,Y.height);else{let te=Y.width,Ve=Y.height;for(let Ee=0;Ee<Ue;Ee++)t.texImage2D(s.TEXTURE_2D,Ee,R,te,Ve,0,ae,Me,null),te>>=1,Ve>>=1}}else if(y.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let te=s.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==te){te.appendChild(Y),u.add(y),te.onpaint=Xe=>{let Et=Xe.changedElements;for(let vn of u)Et.includes(vn.image)&&(vn.needsUpdate=!0)},te.requestPaint();return}let Ve;try{Ve=te.getElementImageDefaultSize(Y)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;te.requestPaint();return}let Ee=Math.ceil(Ve.width),me=Math.ceil(Ve.height);if(Ee===0||me===0)return;(he||E.__width!==Ee||E.__height!==me)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ee,me,0,s.RGBA,s.UNSIGNED_BYTE,null),E.__width=Ee,E.__height=me),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Y,{width:Ee,height:me}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ne&&he){let te=we(ee[0]);t.texStorage2D(s.TEXTURE_2D,Ue,R,te.width,te.height)}for(let te=0,Ve=ee.length;te<Ve;te++)X=ee[te],ne?pe&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,ae,Me,X):t.texImage2D(s.TEXTURE_2D,te,R,ae,Me,X);y.generateMipmaps=!1}else if(ne){if(he){let te=we(Y);t.texStorage2D(s.TEXTURE_2D,Ue,R,te.width,te.height)}pe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ae,Me,Y)}else t.texImage2D(s.TEXTURE_2D,0,R,ae,Me,Y);A(y)&&y.mipmapsAutoUpdate===!0&&T(Q),oe.__version=re.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Jt(E,y,U){if(y.image.length!==6)return;let Q=ct(E,y),J=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+U);let re=n.get(J);if(J.version!==re.__version||Q===!0){t.activeTexture(s.TEXTURE0+U);let oe=Ye.getPrimaries(Ye.workingColorSpace),q=y.colorSpace===di?null:Ye.getPrimaries(y.colorSpace),Y=y.colorSpace===di||oe===q?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ae=y.isCompressedTexture||y.image[0].isCompressedTexture,Me=y.image[0]&&y.image[0].isDataTexture,R=[];for(let me=0;me<6;me++)!ae&&!Me?R[me]=S(y.image[me],!0,i.maxCubemapSize):R[me]=Me?y.image[me].image:y.image[me],R[me]=Le(y,R[me]);let X=R[0],ee=r.convert(y.format,y.colorSpace),ne=r.convert(y.type),he=b(y.internalFormat,ee,ne,y.normalized,y.colorSpace),pe=y.isVideoTexture!==!0,Ue=re.__version===void 0||Q===!0,te=J.dataReady,Ve=M(y,X);Qe(s.TEXTURE_CUBE_MAP,y);let Ee;if(y.isDepthTexture){if(he=m(y.format===Xn,y.type),Ue)if(pe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,he,X.width,X.height);else for(let me=0;me<6;me++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,he,X.width,X.height,0,ee,ne,null)}else if(ae){pe&&Ue&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ve,he,X.width,X.height);for(let me=0;me<6;me++){Ee=R[me].mipmaps;for(let Xe=0;Xe<Ee.length;Xe++){let Et=Ee[Xe];y.format!==xn?ee!==null?pe?te&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,0,0,Et.width,Et.height,ee,Et.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,he,Et.width,Et.height,0,Et.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,0,0,Et.width,Et.height,ee,ne,Et.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,he,Et.width,Et.height,0,ee,ne,Et.data)}}}else{if(Ee=y.mipmaps,pe&&Ue){Ee.length>0&&Ve++;let me=we(R[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ve,he,me.width,me.height)}for(let me=0;me<6;me++)if(Me){pe?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,R[me].width,R[me].height,ee,ne,R[me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,he,R[me].width,R[me].height,0,ee,ne,R[me].data);for(let Xe=0;Xe<Ee.length;Xe++){let vn=Ee[Xe].image[me].image;pe?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,0,0,vn.width,vn.height,ee,ne,vn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,he,vn.width,vn.height,0,ee,ne,vn.data)}}else{pe?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ee,ne,R[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,he,ee,ne,R[me]);for(let Xe=0;Xe<Ee.length;Xe++){let Et=Ee[Xe];pe?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,0,0,ee,ne,Et.image[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,he,ee,ne,Et.image[me])}}}A(y)&&y.mipmapsAutoUpdate===!0&&T(s.TEXTURE_CUBE_MAP),re.__version=J.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function mt(E,y,U,Q,J,re){let oe=r.convert(U.format,U.colorSpace),q=r.convert(U.type),Y=b(U.internalFormat,oe,q,U.normalized,U.colorSpace),ae=n.get(y),Me=n.get(U);if(Me.__renderTarget=y,!ae.__hasExternalTextures){let R=Math.max(1,y.width>>re),X=Math.max(1,y.height>>re);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?t.texImage3D(J,re,Y,R,X,y.depth,0,oe,q,null):t.texImage2D(J,re,Y,R,X,0,oe,q,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),se(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,J,Me.__webglTexture,0,at(y)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,J,Me.__webglTexture,re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function We(E,y,U){if(s.bindRenderbuffer(s.RENDERBUFFER,E),y.depthBuffer){let Q=y.depthTexture,J=Q&&Q.isDepthTexture?Q.type:null,re=m(y.stencilBuffer,J),oe=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;se(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at(y),re,y.width,y.height):U?s.renderbufferStorageMultisample(s.RENDERBUFFER,at(y),re,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,re,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,E)}else{let Q=y.textures;for(let J=0;J<Q.length;J++){let re=Q[J],oe=r.convert(re.format,re.colorSpace),q=r.convert(re.type),Y=b(re.internalFormat,oe,q,re.normalized,re.colorSpace);se(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at(y),Y,y.width,y.height):U?s.renderbufferStorageMultisample(s.RENDERBUFFER,at(y),Y,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Y,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pe(E,y,U){let Q=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(y.depthTexture);J.__renderTarget=y;let re=Q?y.depthTexture.image[0]:y.depthTexture.image;(!J.__webglTexture||re.width!==y.width||re.height!==y.height)&&(re.width=y.width,re.height=y.height,y.depthTexture.needsUpdate=!0),Q?de(y.depthTexture,0):ue(y.depthTexture,0);let oe=J.__webglTexture,q=at(y),Y=Q?s.TEXTURE_CUBE_MAP_POSITIVE_X+U:s.TEXTURE_2D,ae=y.depthTexture.format===Xn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===On)se(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,Y,oe,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,ae,Y,oe,0);else if(y.depthTexture.format===Xn)se(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,Y,oe,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,ae,Y,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(E){let y=n.get(E),U=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let Q=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){let J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",J)};Q.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=Q}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(U)for(let Q=0;Q<6;Q++)Pe(y.__webglFramebuffer[Q],E,Q);else E.texture.mipmaps.length>0?Pe(y.__webglFramebuffer[0],E,0):Pe(y.__webglFramebuffer,E,0);else if(U){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=s.createRenderbuffer(),We(y.__webglDepthbuffer[Q],E,!1);else{let J=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=y.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,re)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),We(y.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,re)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ut(E,y,U){let Q=n.get(E);y!==void 0&&mt(Q.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),U!==void 0&&ke(E)}function Wt(E){let y=E.texture,U=n.get(E),Q=n.get(y);E.addEventListener("dispose",F),L(E);let J=E.textures,re=E.isWebGLCubeRenderTarget===!0,oe=J.length>1;if(oe||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=y.version,a.memory.textures++),re){U.__webglFramebuffer=[];for(let q=0;q<6;q++)if(y.mipmaps.length>0){U.__webglFramebuffer[q]=[];for(let Y=0;Y<y.mipmaps.length;Y++)U.__webglFramebuffer[q][Y]=s.createFramebuffer()}else U.__webglFramebuffer[q]=s.createFramebuffer()}else{if(y.mipmaps.length>0){U.__webglFramebuffer=[];for(let q=0;q<y.mipmaps.length;q++)U.__webglFramebuffer[q]=s.createFramebuffer()}else U.__webglFramebuffer=s.createFramebuffer();if(oe)for(let q=0,Y=J.length;q<Y;q++){let ae=n.get(J[q]);ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&se(E)===!1){U.__webglMultisampledFramebuffer=s.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let q=0;q<J.length;q++){let Y=J[q];U.__webglColorRenderbuffer[q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,U.__webglColorRenderbuffer[q]);let ae=r.convert(Y.format,Y.colorSpace),Me=r.convert(Y.type),R=b(Y.internalFormat,ae,Me,Y.normalized,Y.colorSpace,E.isXRRenderTarget===!0),X=at(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,X,R,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.RENDERBUFFER,U.__webglColorRenderbuffer[q])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(U.__webglDepthRenderbuffer=s.createRenderbuffer(),We(U.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(re){t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),Qe(s.TEXTURE_CUBE_MAP,y);for(let q=0;q<6;q++)if(y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)mt(U.__webglFramebuffer[q][Y],E,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else mt(U.__webglFramebuffer[q],E,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);A(y)?T(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let q=0,Y=J.length;q<Y;q++){let ae=J[q],Me=n.get(ae),R=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(R=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(R,Me.__webglTexture),Qe(R,ae),mt(U.__webglFramebuffer,E,ae,s.COLOR_ATTACHMENT0+q,R,0),A(ae)&&T(R)}t.unbindTexture()}else{let q=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(q=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(q,Q.__webglTexture),Qe(q,y),y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)mt(U.__webglFramebuffer[Y],E,y,s.COLOR_ATTACHMENT0,q,Y);else mt(U.__webglFramebuffer,E,y,s.COLOR_ATTACHMENT0,q,0);A(y)?T(q):y.mipmaps.length>0&&s.texParameteri(q,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&ke(E)}function N(E){let y=E.textures;for(let U=0,Q=y.length;U<Q;U++){let J=y[U];if(A(J)&&J.mipmapsAutoUpdate===!0){let re=w(E),oe=n.get(J).__webglTexture;t.bindTexture(re,oe),T(re),t.unbindTexture()}}}let zt=[];function nt(E){if(E.samples>0){if(se(E)===!1){let y=E.textures,U=E.width,Q=E.height,J=s.COLOR_BUFFER_BIT,re=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=n.get(E),q=y.length>1;if(q)for(let ae=0;ae<y.length;ae++)t.bindFramebuffer(s.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ae=0;ae<y.length;ae++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,oe.__webglColorRenderbuffer[ae]);let Me=n.get(y[ae]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Me,0)}s.blitFramebuffer(0,0,U,Q,0,0,U,Q,J,s.NEAREST),l===!0&&(zt.length=0,zt.push(s.COLOR_ATTACHMENT0+ae),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&zt.push(re),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),q)for(let ae=0;ae<y.length;ae++){t.bindFramebuffer(s.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,oe.__webglColorRenderbuffer[ae]);let Me=n.get(y[ae]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.TEXTURE_2D,Me,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let y=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function at(E){return Math.min(i.maxSamples,E.samples)}function se(E){let y=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ht(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Le(E,y){let U=E.colorSpace,Q=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||U!==Qt&&U!==di&&(Ye.getTransfer(U)===rt?(Q!==xn||J!==sn)&&Ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",U)),y}function we(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Ge,this.resetTextureUnits=j,this.getTextureUnits=fe,this.setTextureUnits=xe,this.setTexture2D=ue,this.setTexture2DArray=ye,this.setTexture3D=Re,this.setTextureCube=de,this.rebindTextures=Ut,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=se,this.dispose=V}function Sx(s,e){function t(n,i=di){let r,a=Ye.getTransfer(i);if(n===sn)return s.UNSIGNED_BYTE;if(n===Co)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Po)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Lc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Dc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pc)return s.BYTE;if(n===Ic)return s.SHORT;if(n===Ys)return s.UNSIGNED_SHORT;if(n===Ro)return s.INT;if(n===Rn)return s.UNSIGNED_INT;if(n===en)return s.FLOAT;if(n===Cn)return s.HALF_FLOAT;if(n===Nc)return s.ALPHA;if(n===Uc)return s.RGB;if(n===xn)return s.RGBA;if(n===On)return s.DEPTH_COMPONENT;if(n===Xn)return s.DEPTH_STENCIL;if(n===Io)return s.RED;if(n===Lo)return s.RED_INTEGER;if(n===Ai)return s.RG;if(n===Do)return s.RG_INTEGER;if(n===No)return s.RGBA_INTEGER;if(n===Jr||n===$r||n===jr||n===Qr)if(a===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uo||n===Oo||n===Fo||n===Bo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zo||n===ko||n===Ho||n===Go||n===Vo||n===ea||n===Wo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zo||n===ko)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ho)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Go)return r.COMPRESSED_R11_EAC;if(n===Vo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ea)return r.COMPRESSED_RG11_EAC;if(n===Wo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xo||n===qo||n===Yo||n===Ko||n===Zo||n===Jo||n===$o||n===jo||n===Qo||n===el||n===tl||n===nl||n===il||n===sl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$o)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===el)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tl)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nl)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===il)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sl)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rl||n===al||n===ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===rl)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ll||n===cl||n===ta||n===hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var bx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tx=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bn({vertexShader:bx,fragmentShader:Tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends An{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new rh,_={},S=t.getContextAttributes(),A=null,T=null,w=[],b=[],m=new ie,M=null,L=null,C=new Ct;C.viewport=new tt;let O=new Ct;O.viewport=new tt;let F=[C,O],D=new To,z=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ue=w[K];return ue===void 0&&(ue=new ws,w[K]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(K){let ue=w[K];return ue===void 0&&(ue=new ws,w[K]=ue),ue.getGripSpace()},this.getHand=function(K){let ue=w[K];return ue===void 0&&(ue=new ws,w[K]=ue),ue.getHandSpace()};function Z(K){let ue=b.indexOf(K.inputSource);if(ue===-1)return;let ye=w[ue];ye!==void 0&&(ye.update(K.inputSource,K.frame,c||a),ye.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",$);for(let K=0;K<w.length;K++){let ue=b[K];ue!==null&&(b[K]=null,w[K].disconnect(ue))}z=null,V=null,p.reset();for(let K in _)delete _[K];if(e.setRenderTarget(A),f=null,d=null,u=null,i=null,T=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(m.width,m.height,!1),L!==null){let K=L.camera;K.fov=L.fov,K.zoom=L.zoom,K.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(A=e.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",H),i.addEventListener("inputsourceschange",$),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(m),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Re=null,de=null;S.depth&&(de=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=S.stencil?Xn:On,Re=S.stencil?ji:Rn);let Fe={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Fe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new cn(d.textureWidth,d.textureHeight,{format:xn,type:sn,depthTexture:new ri(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ye={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ye),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new cn(f.framebufferWidth,f.framebufferHeight,{format:xn,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ge.setContext(i),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(K){for(let ue=0;ue<K.removed.length;ue++){let ye=K.removed[ue],Re=b.indexOf(ye);Re>=0&&(b[Re]=null,w[Re].disconnect(ye))}for(let ue=0;ue<K.added.length;ue++){let ye=K.added[ue],Re=b.indexOf(ye);if(Re===-1){for(let Fe=0;Fe<w.length;Fe++)if(Fe>=b.length){b.push(ye),Re=Fe;break}else if(b[Fe]===null){b[Fe]=ye,Re=Fe;break}if(Re===-1)break}let de=w[Re];de&&de.connect(ye)}}function W(K,ue){ue===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ue.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ue=K.near,ye=K.far;p.texture!==null&&(p.depthNear>0&&(ue=p.depthNear),p.depthFar>0&&(ye=p.depthFar)),D.near=O.near=C.near=ue,D.far=O.far=C.far=ye,(z!==D.near||V!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,V=D.far),D.layers.mask=K.layers.mask|6,C.layers.mask=D.layers.mask&-5,O.layers.mask=D.layers.mask&-3;let Re=K.parent,de=D.cameras;W(D,Re);for(let Fe=0;Fe<de.length;Fe++)W(de[Fe],Re);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&K.isPerspectiveCamera&&(L={camera:K,fov:K.fov,zoom:K.zoom}),j(K,D,Re)};function j(K,ue,ye){ye===null?K.matrix.copy(ue.matrixWorld):(K.matrix.copy(ye.matrixWorld),K.matrix.invert(),K.matrix.multiply(ue.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ue.projectionMatrix),K.projectionMatrixInverse.copy(ue.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Bi*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(K){return _[K]};let fe=null;function xe(K,ue){if(h=ue.getViewerPose(c||a),g=ue,h!==null){let ye=h.views;f!==null&&(e.setRenderTargetFramebuffer(T,f.framebuffer),e.setRenderTarget(T));let Re=!1;ye.length!==D.cameras.length&&(D.cameras.length=0,Re=!0);for(let De=0;De<ye.length;De++){let Qe=ye[De],ct=null;if(f!==null)ct=f.getViewport(Qe);else{let Tt=u.getViewSubImage(d,Qe);ct=Tt.viewport,De===0&&(e.setRenderTargetTextures(T,Tt.colorTexture,Tt.depthStencilTexture),e.setRenderTarget(T))}let Ze=F[De];Ze===void 0&&(Ze=new Ct,Ze.layers.enable(De),Ze.viewport=new tt,F[De]=Ze),Ze.matrix.fromArray(Qe.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(Qe.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(ct.x,ct.y,ct.width,ct.height),De===0&&(D.matrix.copy(Ze.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Re===!0&&D.cameras.push(Ze)}let de=i.enabledFeatures;if(de&&de.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let De=u.getDepthInformation(ye[0]);De&&De.isValid&&De.texture&&p.init(De,i.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let De=0;De<ye.length;De++){let Qe=ye[De].camera;if(Qe){let ct=_[Qe];ct||(ct=new Ir,_[Qe]=ct);let Ze=u.getCameraImage(Qe);ct.sourceTexture=Ze}}}}for(let ye=0;ye<w.length;ye++){let Re=b[ye],de=w[ye];Re!==null&&de!==void 0&&de.update(Re,ue,c||a)}fe&&fe(K,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),g=null}let Ge=new ef;Ge.setAnimationLoop(xe),this.setAnimationLoop=function(K){fe=K},this.dispose=function(){}}},Ex=new Be,uf=new ze;uf.set(-1,0,0,0,1,0,0,0,1);function Ax(s,e){function t(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function n(p,_){_.color.getRGB(p.fogColor.value,qc(s)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function i(p,_,S,A,T){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(p,_):_.isMeshLambertMaterial?(r(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(p,_),u(p,_)):_.isMeshPhongMaterial?(r(p,_),h(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(p,_),d(p,_),_.isMeshPhysicalMaterial&&f(p,_,T)):_.isMeshMatcapMaterial?(r(p,_),g(p,_)):_.isMeshDepthMaterial?r(p,_):_.isMeshDistanceMaterial?(r(p,_),x(p,_)):_.isMeshNormalMaterial?r(p,_):_.isLineBasicMaterial?(a(p,_),_.isLineDashedMaterial&&o(p,_)):_.isPointsMaterial?l(p,_,S,A):_.isSpriteMaterial?c(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,t(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===Vt&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,t(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===Vt&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,t(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,t(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let S=e.get(_),A=S.envMap,T=S.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(T)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(uf),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,p.aoMapTransform))}function a(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform))}function o(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,S,A){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*S,p.scale.value=A*.5,_.map&&(p.map.value=_.map,t(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function c(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function h(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function u(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function d(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function f(p,_,S){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Vt&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,_){_.matcap&&(p.matcap.value=_.matcap)}function x(p,_){let S=e.get(_).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function wx(s,e,t,n){let i={},r={};function a(S,A){let T=A.program;n.uniformBlockBinding(S,T,i[S.id])}function o(S,A){let T=i[S.id];T===void 0&&(g(S),T=l(S),i[S.id]=T,S.addEventListener("dispose",p));let w=A.program;n.updateUBOMapping(S,w);let b=e.render.frame;r[S.id]!==b&&(c(S),r[S.id]=b)}function l(S){let A=s.createBuffer(),T=S.__size,w=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,A),s.bufferData(s.UNIFORM_BUFFER,T,w),s.bindBuffer(s.UNIFORM_BUFFER,null),A}function c(S){let A=i[S.id],T=S.uniforms,w=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,A);for(let b=0,m=T.length;b<m;b++){let M=T[b];if(Array.isArray(M))for(let L=0,C=M.length;L<C;L++)h(M[L],b,L,w);else h(M,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(S,A,T,w){if(d(S,A,T,w)===!0){let b=S.__offset,m=S.value;if(Array.isArray(m)){let M=0;for(let L=0;L<m.length;L++){let C=m[L],O=x(C,!0);u(C,S.__data,M),M+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,S.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,S.__data)}}function u(S,A,T){typeof S=="number"||typeof S=="boolean"?A[T]=S:S.isMatrix3?(A[T]=S.elements[0],A[T+1]=S.elements[1],A[T+2]=S.elements[2],A[T+3]=0,A[T+4]=S.elements[3],A[T+5]=S.elements[4],A[T+6]=S.elements[5],A[T+7]=0,A[T+8]=S.elements[6],A[T+9]=S.elements[7],A[T+10]=S.elements[8],A[T+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-T),T):S.toArray(A,T)}function d(S,A,T,w){let b=S.value,m=A+"_"+T;if(Array.isArray(b)){w[m]===void 0&&(w[m]=[]);let M=w[m],L=!1;for(let C=0;C<b.length;C++)f(b[C],M,C)===!0&&(L=!0);return L}return f(b,w,m)}function f(S,A,T){if(A[T]===void 0)return typeof S=="number"||typeof S=="boolean"?A[T]=S:ArrayBuffer.isView(S)?A[T]=S.slice():A[T]=S.clone(),!0;{let w=A[T];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return A[T]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function g(S){let A=S.uniforms,T=0,w=16;for(let m=0,M=A.length;m<M;m++){let L=Array.isArray(A[m])?A[m]:[A[m]];for(let C=0,O=L.length;C<O;C++){let F=L[C],D=Array.isArray(F.value)?F.value:[F.value],z=Array.isArray(A[m])||Array.isArray(F.value),V=T;for(let H=0,$=D.length;H<$;H++){let W=D[H],j=x(W,z),fe=T%w,xe=fe%j.boundary,Ge=fe+xe;T+=xe,Ge!==0&&w-Ge<j.storage&&(T+=w-Ge),H===0&&(V=T),T+=j.storage}let Z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Z((T-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let b=T%w;return b>0&&(T+=w-b),S.__size=T,S.__cache={},this}function x(S,A){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=16,T.storage=48):S.isMatrix4?(T.boundary=16,T.storage=64):S.isTexture?Ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(T.boundary=16,T.storage=S.byteLength):Ae("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function p(S){let A=S.target;A.removeEventListener("dispose",p),s.deleteBuffer(i[A.id]),delete i[A.id],delete r[A.id]}function _(){for(let S in i)s.deleteBuffer(i[S]);i={},r={}}return{bind:a,update:o,dispose:_}}var Rx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yn=null;function Cx(){return Yn===null&&(Yn=new Ds(Rx,16,16,Ai,Cn),Yn.name="DFG_LUT",Yn.minFilter=Pt,Yn.magFilter=Pt,Yn.wrapS=fn,Yn.wrapT=fn,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}var gl=class{constructor(e={}){let{canvas:t=Td(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=sn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=f,p=new Set([No,Do,Lo]),_=new Set([sn,Rn,Ys,ji,Co,Po]),S=new Uint32Array(4),A=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,m=[],M=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,F=null,D=null,z=null,V=null;this._outputColorSpace=St;let Z=0,H=0,$=null,W=-1,j=null,fe=new tt,xe=new tt,Ge=null,K=new Ce(0),ue=0,ye=t.width,Re=t.height,de=1,Fe=null,ft=null,De=new tt(0,0,ye,Re),Qe=new tt(0,0,ye,Re),ct=!1,Ze=new vi,Tt=new ro,pt=!1,Jt=!1,mt=new Be,We=new P,Pe=new tt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ut=!1;function Wt(){return $===null?de:1}let N=n;function zt(v,I){return t.getContext(v,I)}let nt,at,se,ht,Le,we,E,y,U,Q,J,re,oe,q,Y,ae,Me,R,X,ee,ne,he,pe;try{let v={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",me,!1),N===null){let I="webgl2";if(N=zt(I,v),N===null)throw zt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(v){throw t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ne("WebGLRenderer: "+v.message),v}function Ue(){nt=new k0(N),nt.init(),ne=new Sx(N,nt),at=new C0(N,nt,e,ne),se=new vx(N,nt),at.reversedDepthBuffer&&d&&se.buffers.depth.setReversed(!0),D=N.createFramebuffer(),z=N.createFramebuffer(),V=N.createFramebuffer(),ht=new V0(N),Le=new ax,we=new Mx(N,nt,se,Le,at,ne,ht),E=new z0(C),y=new Gp(N),he=new w0(N,y),U=new H0(N,y,ht,he),Q=new X0(N,U,y,he,ht),R=new W0(N,at,we),Y=new P0(Le),J=new rx(C,E,nt,at,he,Y),re=new Ax(C,Le),oe=new lx,q=new px(nt),Me=new A0(C,E,se,Q,g,l),ae=new yx(C,Q,at),pe=new wx(N,ht,at,se),X=new R0(N,nt,ht),ee=new G0(N,nt,ht),ht.programs=J.programs,C.capabilities=at,C.extensions=nt,C.properties=Le,C.renderLists=oe,C.shadowMap=ae,C.state=se,C.info=ht}x!==sn&&(L=new Y0(x,t.width,t.height,o,i,r));let te=new ah(C,N);this.xr=te,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let v=nt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=nt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(v){v===void 0||v===de||(de=v,this.setSize(ye,Re,!1))},this.getSize=function(v){return v.set(ye,Re)},this.setSize=function(v,I,G=!0){if(te.isPresenting){Ae("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=v,Re=I,t.width=Math.floor(v*de),t.height=Math.floor(I*de),G===!0&&(t.style.width=v+"px",t.style.height=I+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(ye*de,Re*de).floor()},this.setDrawingBufferSize=function(v,I,G){ye=v,Re=I,de=G,t.width=Math.floor(v*G),t.height=Math.floor(I*G),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(x===sn){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){Ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(fe)},this.getViewport=function(v){return v.copy(De)},this.setViewport=function(v,I,G,B){v.isVector4?De.set(v.x,v.y,v.z,v.w):De.set(v,I,G,B),se.viewport(fe.copy(De).multiplyScalar(Wt()).round())},this.getScissor=function(v){return v.copy(Qe)},this.setScissor=function(v,I,G,B){v.isVector4?Qe.set(v.x,v.y,v.z,v.w):Qe.set(v,I,G,B),se.scissor(xe.copy(Qe).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(v){se.setScissorTest(ct=v)},this.setOpaqueSort=function(v){Fe=v},this.setTransparentSort=function(v){ft=v},this.getClearColor=function(v){return v.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,G=!0){let B=0;if(v){let k=!1;if($!==null){let le=$.texture.format;k=p.has(le)}if(k){let le=$.texture.type,Se=_.has(le),ce=Me.getClearColor(),_e=Me.getClearAlpha(),Ie=ce.r,Oe=ce.g,$e=ce.b;Se?(S[0]=Ie,S[1]=Oe,S[2]=$e,S[3]=_e,N.clearBufferuiv(N.COLOR,0,S)):(A[0]=Ie,A[1]=Oe,A[2]=$e,A[3]=_e,N.clearBufferiv(N.COLOR,0,A))}else B|=N.COLOR_BUFFER_BIT}I&&(B|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),F=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",me,!1),L!==null&&L.dispose(),Me.dispose(),oe.dispose(),q.dispose(),we.dispose(),Le.dispose(),E.dispose(),Q.dispose(),U.dispose(),he.dispose(),pe.dispose(),J.dispose(),te.dispose(),te.removeEventListener("sessionstart",Gh),te.removeEventListener("sessionend",Vh),Ri.stop()};function Ve(v){v.preventDefault(),Mr("WebGLRenderer: Context Lost."),O=!0}function Ee(){Mr("WebGLRenderer: Context Restored."),O=!1;let v=ht.autoReset,I=ae.enabled,G=ae.autoUpdate,B=ae.needsUpdate,k=ae.type;Ue(),ht.autoReset=v,ae.enabled=I,ae.autoUpdate=G,ae.needsUpdate=B,ae.type=k}function me(v){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Xe(v){let I=v.target;I.removeEventListener("dispose",Xe),Et(I)}function Et(v){vn(v),Le.remove(v)}function vn(v){let I=Le.get(v).programs;I!==void 0&&(I.forEach(function(G){J.releaseProgram(G)}),(v.isShaderMaterial||v.isNodeMaterial)&&J.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,G,B,k,le){I===null&&(I=ke);let Se=k.isMesh&&k.matrixWorld.determinantAffine()<0,ce=Rf(v,I,G,B,k);se.setMaterial(B,Se);let _e=G.index,Ie=1;if(B.wireframe===!0){if(_e=U.getWireframeAttribute(G),_e===void 0)return;Ie=2}let Oe=G.drawRange,$e=G.attributes.position,Te=Oe.start*Ie,Je=(Oe.start+Oe.count)*Ie;le!==null&&(Te=Math.max(Te,le.start*Ie),Je=Math.min(Je,(le.start+le.count)*Ie)),_e!==null?(Te=Math.max(Te,0),Je=Math.min(Je,_e.count)):$e!=null&&(Te=Math.max(Te,0),Je=Math.min(Je,$e.count));let Mt=Je-Te;if(Mt<0||Mt===1/0)return;he.setup(k,B,ce,G,_e);let ut,ot=X;if(_e!==null&&(ut=y.get(_e),ot=ee,ot.setIndex(ut)),k.isMesh)B.wireframe===!0?(se.setLineWidth(B.wireframeLinewidth*Wt()),ot.setMode(N.LINES)):ot.setMode(N.TRIANGLES);else if(k.isLine){let Xt=B.linewidth;Xt===void 0&&(Xt=1),se.setLineWidth(Xt*Wt()),k.isLineSegments?ot.setMode(N.LINES):k.isLineLoop?ot.setMode(N.LINE_LOOP):ot.setMode(N.LINE_STRIP)}else k.isPoints?ot.setMode(N.POINTS):k.isSprite&&ot.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))ot.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Xt=k._multiDrawStarts,be=k._multiDrawCounts,$t=k._multiDrawCount,it=_e?y.get(_e).bytesPerElement:1,Ci=Le.get(B).currentProgram.getUniforms();for(let qt=0;qt<$t;qt++)Ci.setValue(N,"_gl_DrawID",qt),ot.render(Xt[qt]/it,be[qt])}else if(k.isInstancedMesh)ot.renderInstances(Te,Mt,k.count);else if(G.isInstancedBufferGeometry){let Xt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,be=Math.min(G.instanceCount,Xt);ot.renderInstances(Te,Mt,be)}else ot.render(Te,Mt)};function Hh(v,I,G,B){F!==null&&v.isNodeMaterial&&F.setObject(B,v),pt===!0&&Y.setState(v,G,!1),v.transparent===!0&&v.side===_n&&v.forceSinglePass===!1?(v.side=Vt,v.needsUpdate=!0,nr(v,I,B),v.side=Gn,v.needsUpdate=!0,nr(v,I,B),v.side=_n):nr(v,I,B)}this.compile=function(v,I,G=null){G===null&&(G=v),F!==null&&F.renderStart(v,I,G),b=q.get(G),b.init(I),M.push(b),G.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),v!==G&&v.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),Jt=this.localClippingEnabled,pt=Y.init(this.clippingPlanes,Jt),pt===!0&&Y.setGlobalState(this.clippingPlanes,I),F!==null&&ae.render(b.state.shadowsArray,G,I);let B=new Set;return v.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let le=k.material;if(le)if(Array.isArray(le))for(let Se=0;Se<le.length;Se++){let ce=le[Se];Hh(ce,G,I,k),B.add(ce)}else Hh(le,G,I,k),B.add(le)}),b=M.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(v,I,G=null){let B=this.compile(v,I,G);return new Promise(k=>{function le(){if(B.forEach(function(Se){let _e=Le.get(Se).currentProgram;(_e===void 0||_e.isReady())&&B.delete(Se)}),B.size===0){k(v);return}setTimeout(le,10)}nt.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let wl=null;function Af(v){wl&&wl(v)}function Gh(){Ri.stop()}function Vh(){Ri.start()}let Ri=new ef;Ri.setAnimationLoop(Af),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(v){wl=v,te.setAnimationLoop(v),v===null?Ri.stop():Ri.start()},te.addEventListener("sessionstart",Gh),te.addEventListener("sessionend",Vh),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;F!==null&&F.renderStart(v,I);let G=te.enabled===!0&&te.isPresenting===!0,B=L!==null&&($===null||G)&&L.begin(C,$);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(I),I=te.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,I,$),b=q.get(v,M.length),b.init(I),b.state.textureUnits=we.getTextureUnits(),M.push(b),mt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Tt.setFromArrayCamera(I):Ze.setFromProjectionMatrix(mt,pn,I.reversedDepth),Jt=this.localClippingEnabled,pt=Y.init(this.clippingPlanes,Jt),w=oe.get(v,m.length),w.init(),m.push(w),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let Se=C.xr.getDepthSensingMesh();Se!==null&&Rl(Se,I,-1/0,C.sortObjects)}Rl(v,I,0,C.sortObjects),w.finish(),F!==null&&F.updateLights(b.state.lightsArray),C.sortObjects===!0&&w.sort(Fe,ft),Ut=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Ut&&Me.addToRenderList(w,v),this.info.autoReset===!0&&this.info.reset(),pt===!0&&Y.beginShadows();let k=b.state.shadowsArray;if(ae.render(k,v,I),pt===!0&&Y.endShadows(),(B&&L.hasRenderPass())===!1){let Se=w.opaque,ce=w.transmissive;if(b.setupLights(),I.isArrayCamera){let _e=I.cameras;if(ce.length>0)for(let Ie=0,Oe=_e.length;Ie<Oe;Ie++){let $e=_e[Ie];Xh(Se,ce,v,$e)}Ut&&Me.render(v);for(let Ie=0,Oe=_e.length;Ie<Oe;Ie++){let $e=_e[Ie];Wh(w,v,$e,$e.viewport)}}else ce.length>0&&Xh(Se,ce,v,I),Ut&&Me.render(v),Wh(w,v,I)}$!==null&&H===0&&(we.updateMultisampleRenderTarget($),we.updateRenderTargetMipmap($)),B&&L.end(C),v.isScene===!0&&v.onAfterRender(C,v,I),he.resetDefaultState(),W=-1,j=null,M.pop(),M.length>0?(b=M[M.length-1],we.setTextureUnits(b.state.textureUnits),pt===!0&&Y.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?w=m[m.length-1]:w=null,F!==null&&F.renderEnd()};function Rl(v,I,G,B){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)b.pushLight(v),v.castShadow&&b.pushShadow(v);else if(v.isSprite){let Se=I.isArrayCamera?Tt:Ze;if(!v.frustumCulled||v.intersectsFrustum(Se)){B&&Pe.setFromMatrixPosition(v.matrixWorld).applyMatrix4(mt);let ce=Q.update(v),_e=v.material;_e.visible&&w.push(v,ce,_e,G,Pe.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let Se=I.isArrayCamera?Tt:Ze;if(!v.frustumCulled||v.intersectsFrustum(Se)){let ce=Q.update(v),_e=v.material;if(B&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Pe.copy(v.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Pe.copy(ce.boundingSphere.center)),Pe.applyMatrix4(v.matrixWorld).applyMatrix4(mt)),Array.isArray(_e)){let Ie=ce.groups;for(let Oe=0,$e=Ie.length;Oe<$e;Oe++){let Te=Ie[Oe],Je=_e[Te.materialIndex];Je&&Je.visible&&w.push(v,ce,Je,G,Pe.z,Te,I)}}else _e.visible&&w.push(v,ce,_e,G,Pe.z,null,I)}}}let le=v.children;for(let Se=0,ce=le.length;Se<ce;Se++)Rl(le[Se],I,G,B)}function Wh(v,I,G,B){let{opaque:k,transmissive:le,transparent:Se}=v;b.setupLightsView(G),pt===!0&&Y.setGlobalState(C.clippingPlanes,G),B&&se.viewport(fe.copy(B)),k.length>0&&da(k,I,G),le.length>0&&da(le,I,G),Se.length>0&&da(Se,I,G),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Xh(v,I,G,B){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[B.id]===void 0){let Te=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[B.id]=new cn(1,1,{generateMipmaps:!0,type:Te?Cn:sn,minFilter:Wn,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}let le=b.state.transmissionRenderTarget[B.id],Se=B.viewport||fe;le.setSize(Se.z*C.transmissionResolutionScale,Se.w*C.transmissionResolutionScale);let ce=C.getRenderTarget(),_e=C.getActiveCubeFace(),Ie=C.getActiveMipmapLevel();C.setRenderTarget(le),C.getClearColor(K),ue=C.getClearAlpha(),ue<1&&C.setClearColor(16777215,.5),C.clear(),Ut&&Me.render(G);let Oe=C.toneMapping;C.toneMapping=Vn;let $e=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),b.setupLightsView(B),pt===!0&&Y.setGlobalState(C.clippingPlanes,B),da(v,G,B),we.updateMultisampleRenderTarget(le),we.updateRenderTargetMipmap(le),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Je=0,Mt=I.length;Je<Mt;Je++){let ut=I[Je],{object:ot,geometry:Xt,material:be,group:$t}=ut;if(be.side===_n&&ot.layers.test(B.layers)){let it=be.side;be.side=Vt,be.needsUpdate=!0,qh(ot,G,B,Xt,be,$t),be.side=it,be.needsUpdate=!0,Te=!0}}Te===!0&&(we.updateMultisampleRenderTarget(le),we.updateRenderTargetMipmap(le))}C.setRenderTarget(ce,_e,Ie),C.setClearColor(K,ue),$e!==void 0&&(B.viewport=$e),C.toneMapping=Oe}function da(v,I,G){let B=I.isScene===!0?I.overrideMaterial:null;for(let k=0,le=v.length;k<le;k++){let Se=v[k],{object:ce,geometry:_e,group:Ie}=Se,Oe=Se.material;Oe.allowOverride===!0&&B!==null&&(Oe=B),ce.layers.test(G.layers)&&qh(ce,I,G,_e,Oe,Ie)}}function qh(v,I,G,B,k,le){F!==null&&k.isNodeMaterial&&F.setObject(v,k),v.onBeforeRender(C,I,G,B,k,le),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),k.onBeforeRender(C,I,G,B,v,le),k.transparent===!0&&k.side===_n&&k.forceSinglePass===!1?(k.side=Vt,k.needsUpdate=!0,C.renderBufferDirect(G,I,B,k,v,le),k.side=Gn,k.needsUpdate=!0,C.renderBufferDirect(G,I,B,k,v,le),k.side=_n):C.renderBufferDirect(G,I,B,k,v,le),v.onAfterRender(C,I,G,B,k,le)}function Yh(v){let I=0;for(let G of v)G.texture!==null&&I++;return I}function nr(v,I,G){I.isScene!==!0&&(I=ke);let B=Le.get(v),k=b.state.lights,le=b.state.shadowsArray,Se=k.state.version,ce=J.getParameters(v,k.state,le,I,G,b.state.lightProbeGridArray),_e=J.getProgramCacheKey(ce),Ie=B.programs;B.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,B.fog=I.fog;let Oe=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;B.envMap=E.get(v.envMap||B.environment,Oe),B.envMapRotation=B.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Ie===void 0&&(v.addEventListener("dispose",Xe),Ie=new Map,B.programs=Ie,B.programVariants=new Map);let $e=Ie.get(_e);if($e!==void 0){if(B.currentProgram===$e&&B.lightsStateVersion===Se)return Zh(v,ce),$e}else ce.uniforms=J.getUniforms(v),F!==null&&v.isNodeMaterial&&F.build(v,G,ce),v.onBeforeCompile(ce,C),$e=J.acquireProgram(ce,_e),Ie.set(_e,$e),B.uniforms=ce.uniforms;let Te=B.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Te.clippingPlanes=Y.uniform),Zh(v,ce),B.needsLights=Pf(v),B.lightsStateVersion=Se,B.needsLights&&(Te.ambientLightColor.value=k.state.ambient,Te.sunLights.value=k.state.sun,Te.sunLightShadows.value=k.state.sunShadow,Te.directionalLights.value=k.state.directional,Te.directionalLightShadows.value=k.state.directionalShadow,Te.spotLights.value=k.state.spot,Te.spotLightShadows.value=k.state.spotShadow,Te.rectAreaLights.value=k.state.rectArea,Te.ltc_1.value=k.state.rectAreaLTC1,Te.ltc_2.value=k.state.rectAreaLTC2,Te.pointLights.value=k.state.point,Te.pointLightShadows.value=k.state.pointShadow,Te.hemisphereLights.value=k.state.hemi,Te.sunShadowMatrix.value=k.state.sunShadowMatrix,Te.sunShadowCascade.value=k.state.sunShadowCascade,Te.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Te.spotLightMatrix.value=k.state.spotLightMatrix,Te.spotLightMap.value=k.state.spotLightMap,Te.pointShadowMatrix.value=k.state.pointShadowMatrix),B.numLightProbeGrids=Yh(b.state.lightProbeGridArray),B.currentProgram=$e,B.uniformsList=null,$e}function wf(v,I,G,B,k){let le=Le.get(v),Se=le.currentProgram.id+","+B+","+k,ce=le.programVariants.get(Se);return ce===void 0?(ce=nr(v,I,G),le.programVariants.set(Se,ce)):(le.currentProgram=ce,le.uniformsList=null,le.outputColorSpace=B,le.toneMapping=k),ce}function Kh(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=Js.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function Zh(v,I){let G=Le.get(v);G.outputColorSpace=I.outputColorSpace,G.batching=I.batching,G.batchingColor=I.batchingColor,G.instancing=I.instancing,G.instancingColor=I.instancingColor,G.instancingMorph=I.instancingMorph,G.skinning=I.skinning,G.morphTargets=I.morphTargets,G.morphNormals=I.morphNormals,G.morphColors=I.morphColors,G.morphTargetsCount=I.morphTargetsCount,G.numClippingPlanes=I.numClippingPlanes,G.numIntersection=I.numClipIntersection,G.vertexAlphas=I.vertexAlphas,G.vertexTangents=I.vertexTangents,G.toneMapping=I.toneMapping}function Rf(v,I,G,B,k){I.isScene!==!0&&(I=ke),we.resetTextureUnits();let le=I.fog,Se=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?I.environment:null,ce=$===null?C.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ye.workingColorSpace,_e=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ie=E.get(B.envMap||Se,_e),Oe=B.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,$e=!!G.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Te=!!G.morphAttributes.position,Je=!!G.morphAttributes.normal,Mt=!!G.morphAttributes.color,ut=Vn;B.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ut=C.toneMapping);let ot=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Xt=ot!==void 0?ot.length:0,be=Le.get(B),$t=b.state.lights;if(pt===!0&&(Jt===!0||v!==j)){let gt=v===j&&B.id===W;Y.setState(B,v,gt)}let it=!1,Ci=!1;B.version===be.__version?be.needsLights&&be.lightsStateVersion!==$t.state.version||k.isBatchedMesh&&be.batching===!1||!k.isBatchedMesh&&be.batching===!0||k.isBatchedMesh&&be.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&be.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&be.instancing===!1||!k.isInstancedMesh&&be.instancing===!0||k.isSkinnedMesh&&be.skinning===!1||!k.isSkinnedMesh&&be.skinning===!0||k.isInstancedMesh&&be.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&be.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&be.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&be.instancingMorph===!1&&k.morphTexture!==null||be.envMap!==Ie||B.fog===!0&&be.fog!==le||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==Y.numPlanes||be.numIntersection!==Y.numIntersection)||be.vertexAlphas!==Oe||be.vertexTangents!==$e||be.morphTargets!==Te||be.morphNormals!==Je||be.morphColors!==Mt||be.morphTargetsCount!==Xt||be.numLightProbeGrids!==Yh(b.state.lightProbeGridArray)?it=!0:(be.outputColorSpace!==ce||be.toneMapping!==ut)&&(Ci=!0):(it=!0,be.__version=B.version);let qt=be.currentProgram;(it===!0||Ci===!0)&&(qt=Ci===!0?wf(B,I,k,ce,ut):nr(B,I,k),F&&B.isNodeMaterial&&F.onUpdateProgram(B,qt,be));let fa=!1,fi=!1,Pi=!1,et=qt.getUniforms(),Ot=be.uniforms;if(se.useProgram(qt.program)&&(fa=!0,fi=!0,Pi=!0),B.id!==W&&(W=B.id,fi=!0),fa||j!==v){se.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),et.setValue(N,"projectionMatrix",v.projectionMatrix),et.setValue(N,"viewMatrix",v.matrixWorldInverse);let Rt=et.map.cameraPosition;Rt!==void 0&&Rt.setValue(N,We.setFromMatrixPosition(v.matrixWorld)),at.logarithmicDepthBuffer&&et.setValue(N,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&et.setValue(N,"isOrthographic",v.isOrthographicCamera===!0),j!==v&&(j=v,fi=!0,Pi=!0)}if(be.needsLights&&($t.state.sunShadowMap.length>0&&et.setValue(N,"sunShadowMap",$t.state.sunShadowMap,we),$t.state.directionalShadowMap.length>0&&et.setValue(N,"directionalShadowMap",$t.state.directionalShadowMap,we),$t.state.spotShadowMap.length>0&&et.setValue(N,"spotShadowMap",$t.state.spotShadowMap,we),$t.state.pointShadowMap.length>0&&et.setValue(N,"pointShadowMap",$t.state.pointShadowMap,we)),k.isSkinnedMesh){et.setOptional(N,k,"bindMatrix"),et.setOptional(N,k,"bindMatrixInverse");let gt=k.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),et.setValue(N,"boneTexture",gt.boneTexture,we))}k.isBatchedMesh&&(et.setOptional(N,k,"batchingTexture"),et.setValue(N,"batchingTexture",k._matricesTexture,we),et.setOptional(N,k,"batchingIdTexture"),et.setValue(N,"batchingIdTexture",k._indirectTexture,we),et.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&et.setValue(N,"batchingColorTexture",k._colorsTexture,we));let Mn=G.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&R.update(k,G,qt),(fi||be.receiveShadow!==k.receiveShadow)&&(be.receiveShadow=k.receiveShadow,et.setValue(N,"receiveShadow",k.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&I.environment!==null&&(Ot.envMapIntensity.value=I.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=Cx()),fi){if(et.setValue(N,"toneMappingExposure",C.toneMappingExposure),be.needsLights&&Cf(Ot,Pi),le&&B.fog===!0&&re.refreshFogUniforms(Ot,le),re.refreshMaterialUniforms(Ot,B,de,Re,b.state.transmissionRenderTarget[v.id]),be.needsLights&&be.numLightProbeGrids>0){let gt=T,Rt=0;for(let In of b.state.lightProbeGridArray)In.texture!==null&&(gt.textures[Rt]=In.texture,gt.min[Rt]=In.boundingBox.min,gt.max[Rt]=In.boundingBox.max,gt.resolution[Rt]=In.resolution,gt.intensity[Rt]=In.intensity,Rt++);for(let In in gt)gt[In].length=Rt;Ot.probesSH.value=gt.textures,Ot.probesMin.value=gt.min,Ot.probesMax.value=gt.max,Ot.probesResolution.value=gt.resolution,Ot.probesIntensity.value=gt.intensity}Js.upload(N,Kh(be),Ot,we)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Js.upload(N,Kh(be),Ot,we),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&et.setValue(N,"center",k.center),et.setValue(N,"modelViewMatrix",k.modelViewMatrix),et.setValue(N,"normalMatrix",k.normalMatrix),et.setValue(N,"modelMatrix",k.matrixWorld),B.uniformsGroups!==void 0){let gt=B.uniformsGroups;for(let Rt=0,In=gt.length;Rt<In;Rt++){let $h=gt[Rt];pe.update($h,qt),pe.bind($h,qt)}}return qt}function Cf(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function Pf(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(v,I,G){let B=Le.get(v);B.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Le.get(v.texture).__webglTexture=I,Le.get(v.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:G,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let G=Le.get(v);G.__webglFramebuffer=I,G.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,G=0){$=v,Z=I,H=G;let B=null,k=!1,le=!1;if(v){let ce=Le.get(v);if(ce.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(N.FRAMEBUFFER,ce.__webglFramebuffer),fe.copy(v.viewport),xe.copy(v.scissor),Ge=v.scissorTest,se.viewport(fe),se.scissor(xe),se.setScissorTest(Ge),W=-1;return}else if(ce.__webglFramebuffer===void 0)we.setupRenderTarget(v);else if(ce.__hasExternalTextures)we.rebindTextures(v,Le.get(v.texture).__webglTexture,Le.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Oe=v.depthTexture;if(ce.__boundDepthTexture!==Oe){if(Oe!==null&&Le.has(Oe)&&(v.width!==Oe.image.width||v.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(v)}}let _e=v.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(le=!0);let Ie=Le.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ie[I])?B=Ie[I][G]:B=Ie[I],k=!0):v.samples>0&&we.useMultisampledRTT(v)===!1?B=Le.get(v).__webglMultisampledFramebuffer:Array.isArray(Ie)?B=Ie[G]:B=Ie,fe.copy(v.viewport),xe.copy(v.scissor),Ge=v.scissorTest}else fe.copy(De).multiplyScalar(de).round(),xe.copy(Qe).multiplyScalar(de).round(),Ge=ct;if(G!==0&&(B=D),se.bindFramebuffer(N.FRAMEBUFFER,B)&&se.drawBuffers(v,B),se.viewport(fe),se.scissor(xe),se.setScissorTest(Ge),k){let ce=Le.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,ce.__webglTexture,G)}else if(le){let ce=I;for(let _e=0;_e<v.textures.length;_e++){let Ie=Le.get(v.textures[_e]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+_e,Ie.__webglTexture,G,ce)}}else if(v!==null&&G!==0){let ce=Le.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ce.__webglTexture,G)}W=-1};function Jh(v){let I=Le.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=at.textureFormatReadable(v.format),I.__typeReadable=at.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,G,B,k,le,Se,ce=0){if(!(v&&v.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Le.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se]),Array.isArray(_e)&&(_e=_e[0]),_e){let Ie=se.getBoundFramebuffer(N.READ_FRAMEBUFFER);se.bindFramebuffer(N.READ_FRAMEBUFFER,_e);try{let Oe=v.textures[ce],$e=Oe.format,Te=Oe.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ce);let Je=Jh(Oe);if(Je.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-B&&G>=0&&G<=v.height-k&&N.readPixels(I,G,B,k,ne.convert($e),ne.convert(Te),le)}finally{se.bindFramebuffer(N.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(v,I,G,B,k,le,Se,ce=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Le.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se]),Array.isArray(_e)&&(_e=_e[0]),_e)if(I>=0&&I<=v.width-B&&G>=0&&G<=v.height-k){let Ie=se.getBoundFramebuffer(N.READ_FRAMEBUFFER);se.bindFramebuffer(N.READ_FRAMEBUFFER,_e);let Oe=v.textures[ce],$e=Oe.format,Te=Oe.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ce);let Je=Jh(Oe);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Mt),N.bufferData(N.PIXEL_PACK_BUFFER,le.byteLength,N.STREAM_READ),N.readPixels(I,G,B,k,ne.convert($e),ne.convert(Te),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),se.bindFramebuffer(N.READ_FRAMEBUFFER,Ie);let ut=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ad(N,ut,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Mt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,le),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Mt),N.deleteSync(ut),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,G=0){let B=Math.pow(2,-G),k=Math.floor(v.image.width*B),le=Math.floor(v.image.height*B),Se=I!==null?I.x:0,ce=I!==null?I.y:0;we.setTexture2D(v,0),se.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,Se,ce,k,le),se.unbindTexture()},this.copyTextureToTexture=function(v,I,G=null,B=null,k=0,le=0){let Se,ce,_e,Ie,Oe,$e,Te,Je,Mt,ut=v.isCompressedTexture?v.mipmaps[le]:v.image;if(G!==null)Se=G.max.x-G.min.x,ce=G.max.y-G.min.y,_e=G.isBox3?G.max.z-G.min.z:1,Ie=G.min.x,Oe=G.min.y,$e=G.isBox3?G.min.z:0;else{let et=Math.pow(2,-k);Se=Math.floor(v.width*et),ce=Math.floor(v.height*et),v.isDataArrayTexture?_e=ut.depth:v.isData3DTexture?_e=Math.floor(ut.depth*et):_e=1,Ie=0,Oe=0,$e=0}B!==null?(Te=B.x,Je=B.y,Mt=B.z):(Te=0,Je=0,Mt=0);let ot=ne.convert(I.format),Xt=ne.convert(I.type),be;I.isData3DTexture?(we.setTexture3D(I,0),be=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(we.setTexture2DArray(I,0),be=N.TEXTURE_2D_ARRAY):(we.setTexture2D(I,0),be=N.TEXTURE_2D),se.activeTexture(N.TEXTURE0),se.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),se.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),se.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);let $t=se.getParameter(N.UNPACK_ROW_LENGTH),it=se.getParameter(N.UNPACK_IMAGE_HEIGHT),Ci=se.getParameter(N.UNPACK_SKIP_PIXELS),qt=se.getParameter(N.UNPACK_SKIP_ROWS),fa=se.getParameter(N.UNPACK_SKIP_IMAGES);se.pixelStorei(N.UNPACK_ROW_LENGTH,ut.width),se.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ut.height),se.pixelStorei(N.UNPACK_SKIP_PIXELS,Ie),se.pixelStorei(N.UNPACK_SKIP_ROWS,Oe),se.pixelStorei(N.UNPACK_SKIP_IMAGES,$e);let fi=v.isDataArrayTexture||v.isData3DTexture,Pi=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let et=Le.get(v),Ot=Le.get(I),Mn=Le.get(et.__renderTarget),gt=Le.get(Ot.__renderTarget);se.bindFramebuffer(N.READ_FRAMEBUFFER,Mn.__webglFramebuffer),se.bindFramebuffer(N.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Rt=0;Rt<_e;Rt++)fi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Le.get(v).__webglTexture,k,$e+Rt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Le.get(I).__webglTexture,le,Mt+Rt)),N.blitFramebuffer(Ie,Oe,Ie+Se,Oe+ce,Te,Je,Te+Se,Je+ce,N.DEPTH_BUFFER_BIT,N.NEAREST);se.bindFramebuffer(N.READ_FRAMEBUFFER,null),se.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(k!==0||v.isRenderTargetTexture||Le.has(v)){let et=Le.get(v),Ot=Le.get(I);se.bindFramebuffer(N.READ_FRAMEBUFFER,z),se.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let Mn=0;Mn<_e;Mn++)fi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,et.__webglTexture,k,$e+Mn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,et.__webglTexture,k),Pi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ot.__webglTexture,le,Mt+Mn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ot.__webglTexture,le),k!==0?N.blitFramebuffer(Ie,Oe,Ie+Se,Oe+ce,Te,Je,Te+Se,Je+ce,N.COLOR_BUFFER_BIT,N.NEAREST):Pi?N.copyTexSubImage3D(be,le,Te,Je,Mt+Mn,Ie,Oe,Se,ce):N.copyTexSubImage2D(be,le,Te,Je,Ie,Oe,Se,ce);se.bindFramebuffer(N.READ_FRAMEBUFFER,null),se.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Pi?v.isDataTexture||v.isData3DTexture?N.texSubImage3D(be,le,Te,Je,Mt,Se,ce,_e,ot,Xt,ut.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(be,le,Te,Je,Mt,ut.width,ut.height,_e,ot,ut.data):N.texSubImage3D(be,le,Te,Je,Mt,Se,ce,_e,ot,Xt,ut):v.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,le,Te,Je,Se,ce,ot,Xt,ut.data):v.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,le,Te,Je,ut.width,ut.height,ot,ut.data):N.texSubImage2D(N.TEXTURE_2D,le,Te,Je,Se,ce,ot,Xt,ut);se.pixelStorei(N.UNPACK_ROW_LENGTH,$t),se.pixelStorei(N.UNPACK_IMAGE_HEIGHT,it),se.pixelStorei(N.UNPACK_SKIP_PIXELS,Ci),se.pixelStorei(N.UNPACK_SKIP_ROWS,qt),se.pixelStorei(N.UNPACK_SKIP_IMAGES,fa),le===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&N.generateMipmap(be),se.unbindTexture()},this.initRenderTarget=function(v){Le.get(v).__webglFramebuffer===void 0&&we.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?we.setTextureCube(v,0):v.isData3DTexture?we.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?we.setTexture2DArray(v,0):we.setTexture2D(v,0),se.unbindTexture()},this.resetState=function(){Z=0,H=0,$=null,se.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};var Ix=new Float64Array(1),ZM=new Int32Array(Ix.buffer);function oh(s,e){if(e===Oc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ks||e===na){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ks)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function df(s){let e=new Map,t=new Map,n=s.clone();return ff(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ff(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)ff(s.children[n],e.children[n],t)}var yl=class extends kn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ph(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new vl(t,Ke.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new vl(t,Ke.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Rh(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=hi.extractUrlBase(e);a=hi.resolveURL(c,this.path)}else a=hi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new zs(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===xf){try{a[Ke.KHR_BINARY_GLTF]=new Ch(e)}catch(u){i&&i(u);return}r=JSON.parse(a[Ke.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Oh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ke.KHR_MATERIALS_UNLIT:a[u]=new dh;break;case Ke.KHR_DRACO_MESH_COMPRESSION:a[u]=new Ph(r,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:a[u]=new Ih;break;case Ke.KHR_MESH_QUANTIZATION:a[u]=new Lh;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Lx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function vt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},uh=class{constructor(e){this.parser=e,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ce(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Qt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Zi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Hn(h),c.distance=u;break;case"spot":c=new Hr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Zn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},dh=class{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return gn}extendParams(e,t,n){let i=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Qt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,St))}return Promise.all(i)}},fh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ph=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return vt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(r,r)}return Promise.all(i)}},mh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return vt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},gh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){return vt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},_h=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return vt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},xh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(e){return vt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Qt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,St)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},yh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return vt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},vh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(e){return vt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(r[0],r[1],r[2],Qt),Promise.all(i)}},Mh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(e){return vt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Sh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){return vt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(r[0],r[1],r[2],Qt),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,St)),Promise.all(i)}},bh=class{constructor(e){this.parser=e,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(e){return vt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Th=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return vt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Eh=class{constructor(e){this.parser=e,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Ah=class{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},wh=class{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},vl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Rh=class{constructor(e){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==yn.TRIANGLES&&c.mode!==yn.TRIANGLE_STRIP&&c.mode!==yn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let x=new Be,p=new P,_=new bt,S=new P(1,1,1),A=new Gi(g.geometry,g.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&_.fromBufferAttribute(l.ROTATION,w),l.SCALE&&S.fromBufferAttribute(l.SCALE,w),A.setMatrixAt(w,x.compose(p,_,S));let T=null;for(let w in l)if(w==="_COLOR_0"){let b=l[w];A.instanceColor=new si(b.array,b.itemSize,b.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(T===null){let m=A.geometry;T=new Ft,T.name=m.name;for(let M in m.attributes)T.setAttribute(M,m.attributes[M]);for(let M in m.morphAttributes)T.morphAttributes[M]=m.morphAttributes[M];m.index!==null&&T.setIndex(m.index),T.morphTargetsRelative=m.morphTargetsRelative;for(let M of m.groups)T.addGroup(M.start,M.count,M.materialIndex);m.boundingBox!==null&&(T.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(T.boundingSphere=m.boundingSphere.clone()),T.drawRange.start=m.drawRange.start,T.drawRange.count=m.drawRange.count,T.userData=Object.assign({},m.userData),A.geometry=T}let b=l[w];T.setAttribute(w,new si(b.array,b.itemSize,b.normalized))}xt.prototype.copy.call(A,g),this.parser.assignFinalMaterial(A),f.push(A)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},xf="glTF",la=12,pf={JSON:1313821514,BIN:5130562},Ch=class{constructor(e){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,la),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==xf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-la,r=new DataView(e,la),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===pf.JSON){let c=new Uint8Array(e,la+a,o);this.content=n.decode(c)}else if(l===pf.BIN){let c=la+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ph=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Nh[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Nh[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=er[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let x=f.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}u(f)},o,c,Qt,d)})})}},Ih=class{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Lh=class{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}},Ml=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,x=g-c,p=-2*f+3*d,_=f-d,S=1-p,A=_-d+u;for(let T=0;T!==o;T++){let w=a[x+T+o],b=a[x+T+l]*h,m=a[g+T+o],M=a[g+T]*h;r[T]=S*w+A*b+p*m+_*M}return r}},Dx=new bt,Dh=class extends Ml{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Dx.fromArray(r).normalize().toArray(r),r}},yn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},er={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},mf={9728:dt,9729:Pt,9984:qs,9985:wo,9986:Zr,9987:Wn},gf={33071:fn,33648:Ss,10497:Un},lh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Nh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},wi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Nx={CUBICSPLINE:void 0,LINEAR:Fi,STEP:Oi},ch={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ux(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new wt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gn})),s.DefaultMaterial}function es(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Zn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ox(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Fx(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Bx(s){let e,t=s.extensions&&s.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hh(t.attributes):e=s.indices+":"+hh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+hh(s.targets[n]);return e}function hh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Uh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function zx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var kx=new Be,Oh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Lx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new zr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Gr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zs(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return es(r,o,i),Zn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(hi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=lh[i.type],o=er[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new kt(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=lh[i.type],c=er[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,p;if(f&&f!==u){let _=Math.floor(d/f),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+_+":"+i.count,A=t.cache.get(S);A||(x=new c(o,_*f,i.count*f/h),A=new ki(x,f/h),t.cache.add(S,A)),p=new yi(A,l,d%f/h,g)}else o===null?x=new c(i.count*l):x=new c(o,d,i.count*l),p=new kt(x,l,g);if(i.sparse!==void 0){let _=lh.SCALAR,S=er[i.sparse.indices.componentType],A=i.sparse.indices.byteOffset||0,T=i.sparse.values.byteOffset||0,w=new S(a[1],A,i.sparse.count*_),b=new c(a[2],T,i.sparse.count*l);o!==null&&(p=new kt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let m=0,M=w.length;m<M;m++){let L=w[m];if(p.setX(L,b[m*l]),l>=2&&p.setY(L,b[m*l+1]),l>=3&&p.setZ(L,b[m*l+2]),l>=4&&p.setW(L,b[m*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=mf[d.magFilter]||Pt,h.minFilter=mf[d.minFilter]||Wn,h.wrapS=gf[d.wrapS]||Un,h.wrapT=gf[d.wrapT]||Un,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==dt&&h.minFilter!==Pt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,g){let x=f;t.isImageBitmapLoader===!0&&(x=function(p){let _=new It(p);_.needsUpdate=!0,f(_)}),t.load(hi.resolveURL(d,r.path),x,void 0,g)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),Zn(d,a),d.userData.mimeType=a.mimeType||zx(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ke.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Us,Ht.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ns,Ht.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return wt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Ke.KHR_MATERIALS_UNLIT]){let u=i[Ke.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ce(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Qt),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,St)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=_n);let h=r.alphaMode||ch.OPAQUE;if(h===ch.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ch.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==gn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ie(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==gn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==gn){let u=r.emissiveFactor;o.emissive=new Ce().setRGB(u[0],u[1],u[2],Qt)}return r.emissiveTexture!==void 0&&a!==gn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,St)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Zn(u,r),t.associations.set(u,{materials:e}),r.extensions&&es(i,u,r),u})}createUniqueName(e){let t=lt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return _f(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=Bx(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=_f(new Ft,c,t),c.mode===yn.TRIANGLE_STRIP?d=d.then(f=>oh(f,na)):c.mode===yn.TRIANGLE_FAN&&(d=d.then(f=>oh(f,Ks))),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Ux(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let x=h[f],p=a[f],_,S=c[f];if(p.mode===yn.TRIANGLES||p.mode===yn.TRIANGLE_STRIP||p.mode===yn.TRIANGLE_FAN||p.mode===void 0){let A=r.isSkinnedMesh===!0,T=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");A&&T===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),_=A&&T?new Er(x,S):new je(x,S),_.isSkinnedMesh===!0&&_.normalizeSkinWeights()}else if(p.mode===yn.LINES)_=new Ar(x,S);else if(p.mode===yn.LINE_STRIP)_=new Vi(x,S);else if(p.mode===yn.LINE_LOOP)_=new wr(x,S);else if(p.mode===yn.POINTS)_=new Rr(x,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(_.geometry.morphAttributes).length>0&&Fx(_,r),_.name=t.createUniqueName(r.name||"mesh_"+e),Zn(_,r),p.extensions&&es(i,_,p),t.assignFinalMaterial(_),u.push(_)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&es(i,u[0],r),u[0];let d=new yt;r.extensions&&es(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ct(Zs.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ki(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Zn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Be;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Hi(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],x=f.target,p=x.node,_=i.parameters!==void 0?i.parameters[g.input]:g.input,S=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",_)),l.push(this.getDependency("accessor",S)),c.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],x=u[3],p=u[4],_=[];for(let A=0,T=d.length;A<T;A++){let w=d[A],b=f[A],m=g[A],M=x[A],L=p[A];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let C=n._createAnimationTracks(w,b,m,M,L);if(C)for(let O=0;O<C.length;O++)_.push(C[O])}let S=new Br(r,void 0,_);return Zn(S,i),S})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,kx)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,g=u[0];h.pivot=new P().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Ls:c.length>1?h=new yt:c.length===1?h=c[0]:h=new xt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Zn(h,r),r.extensions&&es(n,h,r),r.matrix!==void 0){let u=new Be;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new yt;n.name&&(r.name=i.createUniqueName(n.name)),Zn(r,n),n.extensions&&es(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(df(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Ht||d instanceof It)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}wi[r.path]===wi.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(wi[r.path]){case wi.weights:h=oi;break;case wi.rotation:h=li;break;case wi.translation:case wi.scale:h=Si;break;default:n.itemSize===1?h=oi:h=Si;break}let u=i.interpolation!==void 0?Nx[i.interpolation]:Fi,d=this._getArrayFromAccessor(n);for(let f=0,g=l.length;f<g;f++){let x=new h(l[f]+"."+wi[r.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Uh(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof li?Dh:Ml;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Hx(s,e,t){let n=e.attributes,i=new hn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let h=Uh(er[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,l=new P;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=Uh(er[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new tn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function _f(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=Nh[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Ye.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ye.workingColorSpace}" not supported.`),Zn(s,e),Hx(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Ox(s,e.targets,t):s})}var yf={type:"change"},Bh={type:"start"},Mf={type:"end"},Sl=new ii,vf=new ln,Gx=Math.cos(70*Zs.DEG2RAD),Nt=new P,rn=2*Math.PI,st={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fh=1e-6,bl=class extends Vr{constructor(e,t=null){super(e,t),this.state=st.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:bi.ROTATE,MIDDLE:bi.DOLLY,RIGHT:bi.PAN},this.touches={ONE:Ti.ROTATE,TWO:Ti.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new bt,this._lastTargetPosition=new P,this._quat=new bt().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Vs,this._sphericalDelta=new Vs,this._scale=1,this._panOffset=new P,this._rotateStart=new ie,this._rotateEnd=new ie,this._rotateDelta=new ie,this._panStart=new ie,this._panEnd=new ie,this._panDelta=new ie,this._dollyStart=new ie,this._dollyEnd=new ie,this._dollyDelta=new ie,this._dollyDirection=new P,this._mouse=new ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Wx.bind(this),this._onPointerDown=Vx.bind(this),this._onPointerUp=Xx.bind(this),this._onContextMenu=jx.bind(this),this._onMouseWheel=Kx.bind(this),this._onKeyDown=Zx.bind(this),this._onTouchStart=Jx.bind(this),this._onTouchMove=$x.bind(this),this._onMouseDown=qx.bind(this),this._onMouseMove=Yx.bind(this),this._interceptControlDown=Qx.bind(this),this._interceptControlUp=ey.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=st.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(yf),this.update(),this.state=st.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Nt.copy(t).sub(this.target),Nt.applyQuaternion(this._quat),this._spherical.setFromVector3(Nt),this.autoRotate&&this.state===st.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=rn:n>Math.PI&&(n-=rn),i<-Math.PI?i+=rn:i>Math.PI&&(i-=rn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Nt.setFromSpherical(this._spherical),Nt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Nt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Nt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Nt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Sl.origin.copy(this.object.position),Sl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Sl.direction))<Gx?this.object.lookAt(this.target):(vf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Sl.intersectPlane(vf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Fh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fh||this._lastTargetPosition.distanceToSquared(this.target)>Fh?(this.dispatchEvent(yf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?rn/60*this.autoRotateSpeed*e:rn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Nt.setFromMatrixColumn(t,0),Nt.multiplyScalar(-e),this._panOffset.add(Nt)}_panUp(e,t){this.screenSpacePanning===!0?Nt.setFromMatrixColumn(t,1):(Nt.setFromMatrixColumn(t,0),Nt.crossVectors(this.object.up,Nt)),Nt.multiplyScalar(e),this._panOffset.add(Nt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Nt.copy(i).sub(this.target);let r=Nt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/t.clientHeight),this._rotateUp(rn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/t.clientHeight),this._rotateUp(rn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ie,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Vx(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Wx(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Xx(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Mf),this.state=st.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function qx(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case bi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=st.DOLLY;break;case bi.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=st.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=st.ROTATE}break;case bi.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=st.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=st.PAN}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Bh)}function Yx(s){switch(this.state){case st.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case st.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case st.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Kx(s){this.enabled===!1||this.enableZoom===!1||this.state!==st.NONE||(s.preventDefault(),this.dispatchEvent(Bh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Mf))}function Zx(s){this.enabled!==!1&&this._handleKeyDown(s)}function Jx(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Ti.ROTATE:if(this.enableRotate===!1){this.state=st.NONE;break}this._handleTouchStartRotate(s),this.state=st.TOUCH_ROTATE;break;case Ti.PAN:if(this.enablePan===!1){this.state=st.NONE;break}this._handleTouchStartPan(s),this.state=st.TOUCH_PAN;break;default:this.state=st.NONE}break;case 2:switch(this.touches.TWO){case Ti.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=st.TOUCH_DOLLY_PAN;break;case Ti.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=st.TOUCH_DOLLY_ROTATE;break;default:this.state=st.NONE}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Bh)}function $x(s){switch(this._trackPointer(s),this.state){case st.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case st.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case st.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case st.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=st.NONE}}function jx(s){this.enabled!==!1&&s.preventDefault()}function Qx(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ey(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Tl=class extends zi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Mi;e.deleteAttribute("uv");let t=new wt({side:Vt}),n=new wt,i=new Hn(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new je(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Gi(e,n,6),o=new xt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new je(e,tr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new je(e,tr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new je(e,tr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new je(e,tr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new je(e,tr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new je(e,tr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function tr(s){return new Or({color:0,emissive:16777215,emissiveIntensity:s})}var ca=Uint8Array.fromBase64("Z2xURgIAAAA0bwEAXB4AAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6Iktocm9ub3MgZ2xURiBCbGVuZGVyIEkvTyB2My4zLjMyIiwidmVyc2lvbiI6IjIuMCJ9LCJzY2VuZSI6MCwic2NlbmVzIjpbeyJuYW1lIjoiU2NlbmUiLCJub2RlcyI6WzI2XX1dLCJub2RlcyI6W3sibmFtZSI6IndyaXN0Iiwicm90YXRpb24iOlstMC41MDAwMDAwNTk2MDQ2NDQ4LC0wLjQ5OTk5OTk3MDE5NzY3NzYsLTAuNSwwLjVdLCJ0cmFuc2xhdGlvbiI6WzAuMDM5MTI2MDgzMjU0ODE0MTUsMC4wNTU3NzU0NzEwMzE2NjU4LDAuMDA5MTU3MTY2ODE2Mjk0MTkzXX0seyJuYW1lIjoidGh1bWItbWV0YWNhcnBhbCIsInJvdGF0aW9uIjpbLTAuNDY0MzMwMDc3MTcxMzI1NywwLjE1ODI1NzI5MDcyMDkzOTY0LC0wLjIwOTM2NTIxODg3Nzc5MjM2LDAuODQ1ODgzMjUwMjM2NTExMl0sInNjYWxlIjpbMSwwLjk5OTk5OTk0MDM5NTM1NTIsMV0sInRyYW5zbGF0aW9uIjpbMC4wMTk5NjgzNjQzODc3NTA2MjYsMC4wMTk4MTcwNDQ5NTg0NzIyNTIsLTAuMDE4ODcxMzMzNDUwMDc4OTY0XX0seyJuYW1lIjoidGh1bWItcGhhbGFueC1wcm94aW1hbCIsInJvdGF0aW9uIjpbLTAuNDE4MjY3MTMwODUxNzQ1NiwwLjAzNTE5NDQ2MDMwMjU5MTMyNCwtMC4yNTU5NDQ5NjcyNjk4OTc0NiwwLjg3MDgwNzg4NjEyMzY1NzJdLCJ0cmFuc2xhdGlvbiI6WzAuMDA0ODE4NDMzODk1NzA3MTMsLTAuMDAzNDQzMTc5NjUyMDk0ODQxLC0wLjAzNTc5ODU1NzEwMjY4MDIwNl19LHsibmFtZSI6InRodW1iLXBoYWxhbngtZGlzdGFsIiwicm90YXRpb24iOlstMC4zNDQ5NzE4MzU2MTMyNTA3MywwLjEwODc0ODA0MTA5MzM0OTQ2LC0wLjIwODU4MjE5MjY1OTM3ODA1LDAuOTA4NjU5MzM4OTUxMTEwOF0sInNjYWxlIjpbMSwxLjAwMDAwMDExOTIwOTI4OTYsMV0sInRyYW5zbGF0aW9uIjpbLTAuMDA0NTg1NzU1OTg4OTU1NDk4LC0wLjAyNzM0NzgwODcwMzc4MDE3NCwtMC4wNTc3NTUzNjU5Njc3NTA1NV19LHsibmFtZSI6InRodW1iLXRpcCIsInJvdGF0aW9uIjpbLTAuMzQzNDg1ODkxODE5MDAwMjQsMC4xMTQxNjYzMTkzNzAyNjk3OCwtMC4yMTQ4MzE5NDgyODAzMzQ0NywwLjkwNzEwMDIwMDY1MzA3NjJdLCJ0cmFuc2xhdGlvbiI6Wy0wLjAwOTc4NjAwMDQ3NTI4NzQzNywtMC4wMzU5MDI1NTk3NTcyMzI2NjYsLTAuMDY4NzQxNDU1Njc0MTcxNDVdfSx7Im5hbWUiOiJpbmRleC1maW5nZXItbWV0YWNhcnBhbCIsInJvdGF0aW9uIjpbLTAuNDgwMjExNzA0OTY5NDA2MTMsLTAuNDU0ODU5MDc3OTMwNDUwNDQsLTAuNTIxOTQ1NzE0OTUwNTYxNSwwLjUzODU4Mzg3NDcwMjQ1MzZdLCJzY2FsZSI6WzAuOTk5OTk5OTQwMzk1MzU1MiwwLjk5OTk5OTk0MDM5NTM1NTIsMC45OTk5OTk5NDAzOTUzNTUyXSwidHJhbnNsYXRpb24iOlswLjAzMjA2MjI1NDg0NjA5NjA0LDAuMDI2NTYyNzI5ODUwNDExNDE1LC0wLjAwMTAwNTU4MjUxMTQyNTAxODNdfSx7Im5hbWUiOiJpbmRleC1maW5nZXItcGhhbGFueC1wcm94aW1hbCIsInJvdGF0aW9uIjpbLTAuNTQyNTc5NTkxMjc0MjYxNSwtMC40NjM2OTUwNzkwODgyMTEwNiwtMC41MDI5MzA1ODE1Njk2NzE2LDAuNDg3NDk4ODc5NDMyNjc4Ml0sInRyYW5zbGF0aW9uIjpbMC4wMzE4MDk2MjQyODQ1MDU4NDQsLTAuMDMyNzczMjYzNzUyNDYwNDgsLTAuMDE0MzkzNTA5MzY1NjE4MjI5XX0seyJuYW1lIjoiaW5kZXgtZmluZ2VyLXBoYWxhbngtaW50ZXJtZWRpYXRlIiwicm90YXRpb24iOlstMC41MzcyNzIwMzYwNzU1OTIsLTAuNDg2OTU1NTgzMDk1NTUwNTQsLTAuNTA3NjIwMTU1ODExMzA5OCwwLjQ2NTMzMzE5MzU0MDU3MzFdLCJ0cmFuc2xhdGlvbiI6WzAuMDI4NTc1NjEwMzY5NDQzODkzLC0wLjA3Nzk3OTA1MDU3NjY4Njg2LC0wLjAxMjg2NDc1ODI2MDU0ODExNV19LHsibmFtZSI6ImluZGV4LWZpbmdlci1waGFsYW54LWRpc3RhbCIsInJvdGF0aW9uIjpbLTAuNTA3NTk2NTUyMzcxOTc4OCwtMC41NDIyODYwMzgzOTg3NDI3LC0wLjQ2MzEzMDU2MzQ5NzU0MzMzLDAuNDgzNTA5Nzc4OTc2NDQwNDNdLCJzY2FsZSI6WzAuOTk5OTk5OTQwMzk1MzU1MiwxLDAuOTk5OTk5OTQwMzk1MzU1Ml0sInRyYW5zbGF0aW9uIjpbMC4wMjYzNTcwNDUzOTcxNjI0MzcsLTAuMTAyMTQ0NTg0MDU5NzE1MjcsLTAuMDExNTM0NDU3MDk0OTY3MzY1XX0seyJuYW1lIjoiaW5kZXgtZmluZ2VyLXRpcCIsInJvdGF0aW9uIjpbLTAuNTEyNTEyMzg1ODQ1MTg0MywtMC41NDc3MDUzNTIzMDYzNjYsLTAuNDU4MDM1MTQxMjI5NjI5NSwwLjQ3NzAyNTk1NTkxNTQ1MTA1XSwic2NhbGUiOlsxLjAwMDAwMDExOTIwOTI4OTYsMSwxXSwidHJhbnNsYXRpb24iOlswLjAyNjk2NjkyOTQzNTcyOTk4LC0wLjExMzY0MTk5MjIxMTM0MTg2LC0wLjAxMDI2Nzg2MjExODc4MDYxM119LHsibmFtZSI6Im1pZGRsZS1maW5nZXItbWV0YWNhcnBhbCIsInJvdGF0aW9uIjpbLTAuNDYyMjYwMjE2NDc0NTMzMSwtMC41MTM2MzUwMzkzMjk1Mjg4LC0wLjU0MTc3NTU4NDIyMDg4NjIsMC40Nzg1MTIxMDgzMjU5NTgyNV0sInNjYWxlIjpbMSwxLjAwMDAwMDExOTIwOTI4OTYsMC45OTk5OTk5NDAzOTUzNTUyXSwidHJhbnNsYXRpb24iOlswLjAzMzA3MTk3MjQyOTc1MjM1LDAuMDI2NjY5MTIwNDE2MDQ1MTksMC4wMDU3Mjk3MzY3NjAyNTg2NzVdfSx7Im5hbWUiOiJtaWRkbGUtZmluZ2VyLXBoYWxhbngtcHJveGltYWwiLCJyb3RhdGlvbiI6Wy0wLjU0NTIxMjA5MDAxNTQxMTQsLTAuNTAxNDk1OTU3Mzc0NTcyOCwtMC41MDUxNjQ5ODA4ODgzNjY3LDAuNDQyNzc5ODk4NjQzNDkzNjVdLCJzY2FsZSI6WzAuOTk5OTk5OTQwMzk1MzU1MiwxLDAuOTk5OTk5OTQwMzk1MzU1Ml0sInRyYW5zbGF0aW9uIjpbMC4wMzY1ODI5MjQ0MjU2MDE5NiwtMC4wMzU4NzExNDgxMDk0MzYwMzUsMC4wMDc0MzEyNjQwMzU0MDM3Mjg1XX0seyJuYW1lIjoibWlkZGxlLWZpbmdlci1waGFsYW54LWludGVybWVkaWF0ZSIsInJvdGF0aW9uIjpbLTAuNTQ3NzM3NTk4NDE5MTg5NSwtMC41MTg2MTQ4ODgxOTEyMjMxLC0wLjQ5NjAxMzc5MDM2OTAzMzgsMC40MzAxMDc1MDQxMjk0MDk4XSwic2NhbGUiOlsxLDEsMC45OTk5OTk5NDAzOTUzNTUyXSwidHJhbnNsYXRpb24iOlswLjAzMjEwNDY0ODY0OTY5MjUzNSwtMC4wODIzMzk5OTQ2MDkzNTU5MywwLjAxMTc5NzQ2NDQ1MjY4MzkyNl19LHsibmFtZSI6Im1pZGRsZS1maW5nZXItcGhhbGFueC1kaXN0YWwiLCJyb3RhdGlvbiI6Wy0wLjQ4NDE0NTYxMTUyNDU4MTksLTAuNTc4NjUzNDU0NzgwNTc4NiwtMC40NjQwNzM2ODc3OTE4MjQzNCwwLjQ2NDExMDg4MTA5MDE2NDJdLCJzY2FsZSI6WzEuMDAwMDAwMTE5MjA5Mjg5NiwxLDFdLCJ0cmFuc2xhdGlvbiI6WzAuMDI5MzMzMzA4MzM5MTE4OTU4LC0wLjEwOTU4MDE0NDI4NjE1NTcsMC4wMTQ4NDMwOTk3NTA1Nzg0MDNdfSx7Im5hbWUiOiJtaWRkbGUtZmluZ2VyLXRpcCIsInJvdGF0aW9uIjpbLTAuNDgwNDEwODczODg5OTIzMSwtMC41NzY0MzM1OTg5OTUyMDg3LC0wLjQ2ODk3MTc4ODg4MzIwOTIzLDAuNDY1ODI3NDY1MDU3MzczMDVdLCJzY2FsZSI6WzEsMC45OTk5OTk5NDAzOTUzNTUyLDFdLCJ0cmFuc2xhdGlvbiI6WzAuMDMwMzYyNjc0OTY2NDU0NTA2LC0wLjEyMTYzMjIxODM2MDkwMDg4LDAuMDE2NDU5NTQ2OTgzMjQyMDM1XX0seyJuYW1lIjoicmluZy1maW5nZXItbWV0YWNhcnBhbCIsInJvdGF0aW9uIjpbLTAuNDcwNzE2OTUzMjc3NTg3OSwtMC41ODU0NDA2MzU2ODExNTIzLC0wLjUzMDY4Mzk5NDI5MzIxMjksMC4zOTI1MDQwMDY2MjQyMjE4XSwic2NhbGUiOlswLjk5OTk5OTc2MTU4MTQyMDksMC45OTk5OTk4MjExODYwNjU3LDFdLCJ0cmFuc2xhdGlvbiI6WzAuMDMzMDcxOTcyNDI5NzUyMzUsMC4wMjg3ODQ5NDM3NDQ1NDAyMTUsMC4wMTcyNTQ2OTE1NzA5OTcyMzhdfSx7Im5hbWUiOiJyaW5nLWZpbmdlci1waGFsYW54LXByb3hpbWFsIiwicm90YXRpb24iOlstMC41NTQ1MDA2OTkwNDMyNzM5LC0wLjU1Mzc5NDM4NDAwMjY4NTUsLTAuNDg4MDY2MjU2MDQ2Mjk1MTcsMC4zODQyMjk0MjE2MTU2MDA2XSwidHJhbnNsYXRpb24iOlswLjAzMjU5Njc3ODEyNDU3MDg1LC0wLjAyODkxODMxNjU4NzgwNTc0OCwwLjAyNjYyMjQxMDg2MzYzNzkyNF19LHsibmFtZSI6InJpbmctZmluZ2VyLXBoYWxhbngtaW50ZXJtZWRpYXRlIiwicm90YXRpb24iOlstMC41NDU5OTMyNjg0ODk4Mzc2LC0wLjU3ODYzMTIyMjI0ODA3NzQsLTAuNDkxMjgyMjg0MjU5Nzk2MTQsMC4zNTQ1Njg2OTAwNjE1NjkyXSwic2NhbGUiOlswLjk5OTk5OTk0MDM5NTM1NTIsMSwwLjk5OTk5OTg4MDc5MDcxMDRdLCJ0cmFuc2xhdGlvbiI6WzAuMDI4MjQxMjczMDE1NzM3NTM0LC0wLjA3MDUzODk3NTI5ODQwNDcsMC4wMzU5MTgyNjkzMDY0MjEyOF19LHsibmFtZSI6InJpbmctZmluZ2VyLXBoYWxhbngtZGlzdGFsIiwicm90YXRpb24iOlstMC41MTIyMzk0NTYxNzY3NTc4LC0wLjU3NjU3NDIwNjM1MjIzMzksLTAuNTAzMTE4ODcyNjQyNTE3MSwwLjM4OTkyODY2ODczNzQxMTVdLCJzY2FsZSI6WzEsMS4wMDAwMDAxMTkyMDkyODk2LDFdLCJ0cmFuc2xhdGlvbiI6WzAuMDI0OTU3NDcwNTk1ODM2NjQsLTAuMDk2MTEyNDA3NzQzOTMwODIsMC4wNDIzNDkzNjA4ODMyMzU5M119LHsibmFtZSI6InJpbmctZmluZ2VyLXRpcCIsInJvdGF0aW9uIjpbLTAuNTEwNjY5MjMxNDE0Nzk0OSwtMC41NzcyNzA3NDYyMzEwNzkxLC0wLjUwNTc3MTEwMDUyMTA4NzYsMC4zODc1MTg5NDIzNTYxMDk2XSwic2NhbGUiOlswLjk5OTk5OTgyMTE4NjA2NTcsMC45OTk5OTk4ODA3OTA3MTA0LDFdLCJ0cmFuc2xhdGlvbiI6WzAuMDI0MTgzODU0NDYwNzE2MjQ4LC0wLjEwNzc5NjY1NDEwNTE4NjQ2LDAuMDQ0Njc5ODM1NDM4NzI4MzNdfSx7Im5hbWUiOiJwaW5reS1maW5nZXItbWV0YWNhcnBhbCIsInJvdGF0aW9uIjpbLTAuNDU5Mzc0OTM0NDM0ODkwNzUsLTAuNjQyOTY3NzYwNTYyODk2NywtMC41MzQ3NjY2NzQwNDE3NDgsMC4yOTkzMTg4MjAyMzgxMTM0XSwic2NhbGUiOlswLjk5OTk5OTc2MTU4MTQyMDksMC45OTk5OTk4MjExODYwNjU3LDAuOTk5OTk5OTQwMzk1MzU1Ml0sInRyYW5zbGF0aW9uIjpbMC4wMjk3MDYyNTA4NzYxODgyNzgsMC4wMjE3MDE5MTE0NjQzMzM1MzQsMC4wMzIxNTU3NDEwMDYxMzU5NF19LHsibmFtZSI6InBpbmt5LWZpbmdlci1waGFsYW54LXByb3hpbWFsIiwicm90YXRpb24iOlstMC41MTgwMjgxOTk2NzI2OTksLTAuNTgwNzMyNTgzOTk5NjMzOCwtMC41MjQ1MTgwNzI2MDUxMzMxLDAuMzQ1MzY1NDk0NDg5NjY5OF0sInNjYWxlIjpbMC45OTk5OTk4ODA3OTA3MTA0LDAuOTk5OTk5OTQwMzk1MzU1MiwwLjk5OTk5OTk0MDM5NTM1NTJdLCJ0cmFuc2xhdGlvbiI6WzAuMDI1NDM0OTAwMDc1MTk3MjIsLTAuMDE4MTIwMzY3MDc5OTczMjIsMC4wNDQyMTEyNjA5NzQ0MDcxOTZdfSx7Im5hbWUiOiJwaW5reS1maW5nZXItcGhhbGFueC1pbnRlcm1lZGlhdGUiLCJyb3RhdGlvbiI6Wy0wLjUxNTk2MjcxOTkxNzI5NzQsLTAuNjI2NDE4NTMwOTQxMDA5NSwtMC40OTk2MzgwNTA3OTQ2MDE0NCwwLjMwMjg5Mjk4Mjk1OTc0NzNdLCJzY2FsZSI6WzEuMDAwMDAwMTE5MjA5Mjg5NiwxLDAuOTk5OTk5OTQwMzk1MzU1Ml0sInRyYW5zbGF0aW9uIjpbMC4wMjEwMDg4Mzc5NjgxMTEwMzgsLTAuMDUxNjI3NDQyMjQwNzE1MDMsMC4wNTE1MjQ2MzkxMjk2Mzg2N119LHsibmFtZSI6InBpbmt5LWZpbmdlci1waGFsYW54LWRpc3RhbCIsInJvdGF0aW9uIjpbLTAuNDg0MzgxMjI4Njg1Mzc5MDMsLTAuNjIxMjEyOTU5Mjg5NTUwOCwtMC41MDk1OTYzNDc4MDg4Mzc5LDAuMzQ2MDkzNzczODQxODU3OV0sInRyYW5zbGF0aW9uIjpbMC4wMTgxNTQyMDk0Nzk2ODk1OTgsLTAuMDcwNjI3NzQxNTE1NjM2NDQsMC4wNTgxMTIwNjI1MTM4MjgyOF19LHsibmFtZSI6InBpbmt5LWZpbmdlci10aXAiLCJyb3RhdGlvbiI6Wy0wLjQ5ODEwNTI1Nzc0OTU1NzUsLTAuNjMxNTkzMDQ4NTcyNTQwMywtMC40OTYzMjM4ODM1MzM0Nzc4LDAuMzI2NTY0MDEzOTU3OTc3M10sInNjYWxlIjpbMSwwLjk5OTk5OTk0MDM5NTM1NTIsMV0sInRyYW5zbGF0aW9uIjpbMC4wMTczNjQ0MjkzMDk5NjQxOCwtMC4wODIxMzE0ODI2NjA3NzA0MiwwLjA2MTA4ODIxOTI4NTAxMTI5XX0seyJtZXNoIjowLCJuYW1lIjoicl9oYW5kTWVzaE5vZGUiLCJza2luIjowfSx7ImNoaWxkcmVuIjpbMjUsMCwxLDIsMyw0LDUsNiw3LDgsOSwxMCwxMSwxMiwxMywxNCwxNSwxNiwxNywxOCwxOSwyMCwyMSwyMiwyMywyNF0sIm5hbWUiOiJBcm1hdHVyZSJ9XSwibWF0ZXJpYWxzIjpbeyJuYW1lIjoibGFtYmVydDIiLCJwYnJNZXRhbGxpY1JvdWdobmVzcyI6eyJiYXNlQ29sb3JGYWN0b3IiOlswLjUsMC41LDAuNSwxXSwibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC41NTI3ODY0MDk4NTQ4ODg5fX1dLCJtZXNoZXMiOlt7Im5hbWUiOiJNZXNoLjAwMSIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjAsIk5PUk1BTCI6MSwiVEVYQ09PUkRfMCI6MiwiSk9JTlRTXzAiOjMsIldFSUdIVFNfMCI6NH0sImluZGljZXMiOjUsIm1hdGVyaWFsIjowfV19XSwic2tpbnMiOlt7ImludmVyc2VCaW5kTWF0cmljZXMiOjYsImpvaW50cyI6WzAsMSwyLDMsNCw1LDYsNyw4LDksMTAsMTEsMTIsMTMsMTQsMTUsMTYsMTcsMTgsMTksMjAsMjEsMjIsMjMsMjRdLCJuYW1lIjoiQXJtYXR1cmUifV0sImFjY2Vzc29ycyI6W3siYnVmZmVyVmlldyI6MCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjEzNjAsIm1heCI6WzAuMDU4MzgxNDM4MjU1MzEwMDYsMC4wNzgxMzMwNjE1MjgyMDU4NywwLjA2NzQzODY0NzE1MDk5MzM1XSwibWluIjpbLTAuMDE4NjQwNDMyNTA2Nzk5Njk4LC0wLjEzMzkwNzgyNDc1NDcxNDk3LC0wLjA3ODQ2NzMyNDM3NjEwNjI2XSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjEsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoxMzYwLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjEzNjAsInR5cGUiOiJWRUMyIn0seyJidWZmZXJWaWV3IjozLCJjb21wb25lbnRUeXBlIjo1MTIxLCJjb3VudCI6MTM2MCwidHlwZSI6IlZFQzQifSx7ImJ1ZmZlclZpZXciOjQsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoxMzYwLCJ0eXBlIjoiVkVDNCJ9LHsiYnVmZmVyVmlldyI6NSwiY29tcG9uZW50VHlwZSI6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sJsvPjecQj4QPEg+R2Y3PgAWOz4DAAAAAwAAAAMAAAADAAAAAwAAAAMAAAADAAAAAwAAAAMAAAADAAAAAwAAAAMAAAADAAAAAwAAAAMAAAADAgAAAwAAAAMCAAADAAAAAwIAAAMCAAADAgAAAwIAAAIDAAACAwAAAwAAAAMCAAADAAAAAwAAAAMCAAADAAAAAwIAAAMAAAADAAAAAwIAAAMCAAADAAAAAwAAAAMCAAADAAAAAwAAAAMCAAADAAAAAwIAAAMCAAADAAAAAgMBAAIDAAACAwAAAgMBAAIBAwACAwAAAgMAAAIDAQACAQMAAgMAAAIDAAACAQMAAgMAAAIBAwACAQMAAgMAAAIBAwACAwAAAgMBAAIDAAACAwEAAgMAAAMCAAADAgAAAgMAAAIDAAADAgAAAgMAAAIDAAADAgAAAgMAAAIDAAADAgAAAwIAAAIDAAADAgAAAgMAAAECBQABBQIAAQUCAAEFAgABBQIKAQUKAgEFCgABCgUAAAEAAAABCgAAAQAAAAEKDwABCgAAAQAAAAEAAAABAAAAAQAAAQUAAgEABQIBBQACAQAAABEAAAARAAAAEQAAABEAAAARAAAAEQAAABEQAAAREAAAERIAABESAAAREhAAERAAABESEAAREBIAEgAAABIAAAASAAAAEgAAABIAAAASAAAAERIAABESAAASEQAAERIAABIRAAAREgAAERIQABEQAAASAAAAEgAAABIAAAASAAAAEgAAABIAAAAREAAAERAAABEQAAAREAAAERAAABEQAAAREAAAERAAABIAAAASEQAAEgAAABIRAAASAAAAEgAAABIAAAASEQAAEgAAABIRAAASAAAAEhEAABIRAAASAAAAEhEAABIAAAAREAAAERAAABARCwAQEQAAERAAABARAAAREAAAERAAABARAAAQEQAAERAAABARAAAREAAAEBEAABEQAAAQEQsAERAAABARCwAREgAAEhEAABESAAAREgAAERIAABIRAAASEQAAERIAABESAAAREgAAERIAABESAAAREgAAERIAABIRAAASEQAAEhEAABESAAAREgAAERIAABESAAAREgAAFhcVABYXFQAWFRcAFhUXABYXFQAWFRcAFhcVABYXFQAWFwAAFhcAABYXAAAWFxUAFhcAABYXAAAWFxUAFwAAABcAAAAXAAAAFwAAABcAAAAXAAAAFxYAABcWAAAXFgAAFxYAABYXFQAWFRcAFhUXABcWAAAXAAAAFxYAABcAAAAXAAAAFwAAABcAAAAXAAAAFwAAABcAAAAXAAAAFwAAABYXFQAWFRcAFhUXABYVFwAXFgAAFxYAABcWAAAXAAAAFxYAABcAAAAXFgAAFxYAABcAAAAXFgAAFwAAABYVFwAWFRcAFhUXABYVFwAWFRcAFhUXABYVAAAWFRcAFhUXABYVAAAWFQAAFhUAABYVFwAWFRcAFhUAABYVAAAWFQAAFhUAABYVAAAWFxUAFhcAABcWAAAXFgAAFhcVABYXAAAXFgAAFhcAABcWAAAXFgAAFhcAABcWAAAXFgAAFxYAABYXAAAIAAAACAAAAAgAAAAIAAAACAAAAAgAAAAIBwAACAcAAAgHAAAIBwAACAAAAAgAAAAIAAAACAAAAAgAAAAIAAAACAcAAAgHAAAIAAAACAAAAAgHAAAIBwAACAAAAAgAAAAIAAAACAcAAAgHAAAIAAAACAAAAAgHAAAIAAAABwYAAAcGAAAHBggABwYIAAcGCAAHBggABwYIAAcGCAAHBgAABwYIAAYLBQAGBQsABgsFBwYLBwUGCwUABgsFBwYLBQoGCwUABgsAAAYLBQcGBQcABgUHAAYFBwAGAAAABgUAAAYFBwAGBwALBgULAAYHAAAGBwAABwYAAAYHAAAHBgAABgcAAAcGAAAGBwAABwYAAAYHAAAGBwAABgcAAAcGAAAHCAYACAcAAAcIBgAIBwAACAcAAAgHAAAIBwAABwgGAAcIBgAIBwAABwgGAAgHAAAIBwAACAcAAAgHAAAIBwAACAcAAAgHAAAHCAAABwgAAAcIBgAGBwsABgcAAAYHCwAGBwAABgcLAAYHAAAGBwAABgcAAAYHAAAMCw0ADA0LAAwLDQAMCw0ADAsNAAwLDQANAAAADQAAAA0AAAANAAAADQAAAA0AAAAMDQsADAsNAAwNCwAMCw0ADQAAAA0AAAANAAAADQAAAA0AAAANAAAADQwAAA0MAAANDAAADQwAAAwNAAAMDQAADA0AAAwNAAANAAAADQAAAA0MAAANAAAADQwAAA0AAAANAAAADQAAAA0AAAANAAAADQwAAA0MAAANAAAADQwAAAwLDQALDAAADAsAAAsMAAALDBAACwwQAAsMEAALDAAADQwAAA0MAAANDAAADA0AAAwNAAAMDQsADA0LAA0MAAANDAAADQwAAAoLAAAKCxAACgsQAAoLEAAKDwsQCg8LEAoLAAAKCwAACgAAAAoFAAAKAAAACgUAAA8QAAAPEAAADwoQCw8KEAsPFBAVDxQQFQ8QCwAPChALFA8QFRQPFRAUDxAVFA8QFRALDwoQCw8AEAsKDxALDwoGCwUKBgsFCgYLCgUGCwUKFRAUDxUQDxQQFQ8UEBUPFBALDxUQFRQPEAsPFQYFCwoGBQsKBgUAAAYFAAAGBQAABgULAAYFAAAGBQsABgULCgYLBQoGCwoFBgsKBQsGCgULBgoFCgsFBgUGCgsQCw8AEAsPABAPCwAQAAAAEAsRDxAPCgsKEAsPEBUPABAVDwAQABEAEBQRABUPFBAVEA8UFRAPFBUQFA8VDxQQDxUQFAEAAAABAAIAAQAAAAEAAAABAAAAAQAAAAEFAAABAAAAAQAKBQEACgUBAAoAAQAAAAEAAAABAAAAAAEKAAEAAAABAAAAAQAAAAEAAAACAwAAAAEAAAABAAAAAQAAAAEAAAsKEAYLChAGCwoGBQoLBQYKAQUQCgUBCwoFARAKBQELCg8BBQoPFAEKAQ8FCg8BFAoBDwUBCgUAAQoPBRQVEAAUFRAAFBUQABQVEAAUDxUQFBUPEA8UEBUUDxUQDxQQChQPFRAPChAUDwoQFAoPEAsKDxALCgsQDwoLBQYKCwUPDwoUEAoPEAEPChQQCg8QFQ8UChUPFAoVFA8VEBQPFRAUFQAAFA8VEBQVEAAUDxUQFAAAABQVAAAKDwEFCg8LEAoLDxADAAAAAwAAAAMAAAADAAAAAwAAAAMAAAADAgAAAgEDAAIBAwACAwAAAgMAAAMCAAADAgAAAgMAAAMCAAACAwAAAwIAAAMCAAADAgAAAQAKBQEACg8BAAoPAQUCCgEFAgABBQIAAQUCAAIDAAACAwAABgULCgYLBQoLEAoPCxAKDwsKBhALCgYQEBUPFBAPCxUVEBQPFRQQABUUFgAVFBAAFRQAAAUGAQAFBgEABQYKCwUGCwABBQIAAQUAAgUBAgYFAQYCBQECBgUBAgYFAQIGBQECAAUBAgABBQIABQECAAUBAAAFAQIABQECBgUBBgAFBgEABQEGAAUBAgAFAQIABQECAAUBBgAFBgELBQEAAAUBAAADAgAAAwAAAAIDAQADAgAAAwIAAAIDAAADAgAAAQUKAgEKBQABCgAFAQAFCgMAAAADAAAAAwAAAAEKBQAFAQAAAAEAAAABAAABAAAAAAEAAAABAAAFAQAKAAUBCgABAAAFCgABBQAKAQAKAAAVFA8QFRQPEBQAAAAUAAAAFAAAABQAAAAUAAAAFBAVABQAAAAUEAAAFBUAABQVEAAVFBAAFRQQABUUDwAVFBYAFBUQABQVEAAUAAAAFAAAABQVAAAUFQAAFBUAABQVAAAUFQAAFAAAABQAAAAUAAAAAQoPAAEKDwAUAAAAFAAAABQAAAAUAAAAFAAAABQAAAAUAAAAABQAABQAAAAUAA8BDxQKABQPAAEUAA8BABQBDwAKDwEUAAAAFAAAABQAAAAADwAAAAAAAAAPFAEADwEAAA8AAAAUDwAADwAAABQPAAAUAAAAFAAAFAAAAAAUAAAUAAAAABQAAAABAAAAAQAAAAEAAAAUDwEAFA8BFAAAABQAAAAUAA8AABQPABQAAAAUAA8BFAAAAA8UEBUPFBAVDwoQCw8KEAsKBQsGCgULAA8KEAsPChALDxQQFRQPEBUPCgAQDwoAAA8KABAPCgAAFA8AEBQPAAAUDxAAFA8AABAPCxUPEAsAEA8VAA8QFRQKCwYQCgULBgoAAAAKAAsACgAAAAoAAAAPCgAADwAKAA8AFAAPAAAACg8AAAoPAAsPCgAADxQAAA8AEAAPFAAADxQAEBQPAAAUDwAAFA8AABQADwAUDwAACgsQBgoLEA8LChAGCxAKDwoLEAYKDwsQBQoGCwUKAQYFCgEABQoBAAUBCgAFCgABBQoAAAUKCwAPEBUADxAUFRUUFgAVFBAWFRQWABUUAAAVFAAAFRQAABUUDwAVFBAAFRAUDxUQDxQVFBAPEAsPABALDwAQCxEPEAsRDxAVDwAQERUUEBELFRALDwAQCxEPEBUPFBUWEAAVFgAAFRYUABUWFAAVFhAAFRYQABUWEAAVFhAAFRAWDwYHCwAGBwsABgcLAAYHCwAGBwAABgcAAAYHAAAGBwAACwwQBgsGEAoLEA8ACxAAAAsMEAALDBAACxAAAAsQCgwLCgwACwwAAAsMCgYLDAAACwYFDAsMBgALDAYACwYKABAUEQACAQAAAgEUAAIBAAACAQAAAgEAAAIBAAACAQAAAgEAAAIBAAACAQUAAgEAAAIBAAACAQUAAgEAAAsQAAALEAAACxAPBgsGChALBgoACwYFDAsKBhALBgoQCwYKDAsGCgALEAAACxAPDAsQAAALChAGDAsAAAwLAAAMCwAACwwAAAsMAAALDAAADA0LAAwNAAAMDQsADA0AAAwNCwAMDQAADAsAAAwLAAAMCwAADAsAAAsMAAALDAAADAsAAAwLDQALDAAADAsAAAsMAAAMDQAADA0AAAwNAAAMDQsACwwAAAsMAAALDAAACwwAAAsMAAALDAAACwwAAAYHCwAHCAYABwgGAAcIBgAHCAYABwgGAAcIBgAHBggABwgGAAcGCAAHBggABwYIABARFQAQEQsAEBEVABARAAAQERUAEBEAABARCwAQEQsAEBELAAwNCwAMDQsADA0LABEQAAAVFgAAFRYAABUWAAAVFgAAFRYAABUWAAAVFhAAFRYQABUWEAAUDxAAFAAPAAAPFAAUDxUQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAA8AAAAUAAAAFAAAAAAAAAAPAAAAAAAAAQIFAAECAAABAgUAAgEAAAIBBQACAQUAAgEFAAIBBQACAQAAAQIUAAECAAACAQAAAQIAAAIBAAABAgAAAgEAAAECAAACAQAAAgEAAAECAAABAgAAAQIFAAECABQBAAIAAQACAAEAAgABAAIAAQACAAEFAgABAgUAAgEFAAIBBQACAQUAAgEFAAECBQABBQIAAQIFAAIBBQAUFRAAFBUQABQVEAAUFRAAFBUQABQVDxAUFRAPFA8VEA8QFBUUFRAPDxAVFA8QChUQDwsVCg8QCxAPCgsKCxAPCgsQDwsKEA8LChAPFBUQABQPAAEUDwAAFA8BAA8UCgEKDwUBCgUPAQoFCwEKBQsPCgULBgoPCxAFBgEABQYBAAUGAQAREBIAERIQABIRAAAREhAAEhEAABIAAAAREAAAERAAABIAAAASEQAAERAAABARCwASEQAAFhcVABcWAAAXAAAAFhcVABYXFQAWFxUAFhUXABcAAAAXFgAAFhUXABYVAAAXFgAAFxYAAAgHAAAIBwAACAcAAAgAAAAHCAYABwgGAAcGCAAIAAAABgUHAAcGCAAGBwAABwgAAAgHAAAIBwAACAcAAAwNCwAMCw0ADQwAAA0MAAAMDQsADQAAAA0MAAAMCw0ADAsNAAsMBgALDAAADA0AAAwNAAANDAAADQwAAA8UEBUKDwsQCgULABQPEBUQCw8KEAsKDxALDwABAgUAFAAAABQVAAABAgAAAQACABUUEAAGBQoABgUKAQUBBgIFAQIGBQEGAAUBAgAFAQIABQECBgECBQABAAIFABQAAAAUAAAAAAAAABQAAAAAAAAUAAAAFAAAABQPEBUPChALFRAPFBUQFA8VFhQAFRYQAAYHAAALBgoFCwwAAAYHAAAHBggABwgGAAAAAAAAAAAAAAAAAAAAAAABAAAAFBUAABQVEAAFAQIABQECABUUEA8VFBAAEA8LFRAPFRQVEBQPEAsKDwsKBgULChAGCwoQDwsKBgUQCw8KCxAKDxALCg8FBgEABQYLABQVEAAUFQAADwoQCw8KEAsPFBUQFA8VEAoFCwYFCgYLCg8LEAoLEAYPEAsVDxAVFBQVDxAFBgoLBgULCgYFCwoGBQsKBgUKCwYFCgsGCwUKBQEGAgUBCgIFAQIKBQEKAgUGCwoFBgoLBgULCgUGCgsFBgoLBQYKCwYFCwoGBQsKBQEKBgUBCgYFBgECBQYBAAUBBgoFCgEGBQoGAQUGCgEFBgEKBQYBAgUBBgIBBQIKAgMAAAIDAAACAQUAAgEFAAEACgABAgAAAAAAAAAAAAAAFAAAFAAPARQAAAAAAAAAAAAAAAECAAABAgUAEBELABUWEAAFBgoABQYKCwoFAAAPFAAABQYKCwUKBgsFCgYLBQoLBgsGCgULBgoFCwYKBQsFCgYFCgsGBQoGCwUKBgsFCgEGBQoBBgUBCgIBBQoCAQUCCgECBQAFAQIABQYBAAAAAAAPCgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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awCLAHUAcwCMAIwAcwCNAHMAbwCNAI0AbwCOAG8AbgCOAI4AbgCPAIMAkABuAG4AkACPAGoAigBtAG0AigCRAJIAkwCUAJQAkwCVAJMAkgCWAJYAkgCXAJgAmQCaAJoAmQCbAJoAmwCcAJwAmwCdAJ4AnwCgAKAAnwChAJ4AmQCfAJ8AmQCYAKIAowCkAKQAowClAKYApwCjAKMApwClAKgAqQCqAKoAqQCrAKwArQCpAKkArQCrAK4ArwCsAKwArwCtALAAsQCuAK4AsQCvALIAogCzALMAogCkAIcAoQCGAIYAoQCfAJwAiQCaAJoAiQCIAJ8AmACGAIYAmACEAJoAiACYAJgAiACEAHYAkgB3AHcAkgCUAJIAdgCXAJcAdgB6AIEAtACAAIAAtAC1AHEAcgC2ALYAcgB9ALcAuAC5ALkAuAC6AHAAuwCCAIIAuwC8AGkAaAC9AL0AaAC+AGwAvwBoAGgAvwC+AHEAtgBwAHAAtgC7ALQAtwC1ALUAtwC5AMAAwQDCAMIAwQDDAMMAwQDEAMQAwQDFAL4AwQC9AL0AwQDAAMUAwQC/AL8AwQC+ALQAgQC2ALYAgQC7ALYAfQC0ALQAfQC3AH0AfAC3ALcAfAC4ALwAuwB/AH8AuwCBAMYAxQDHAMcAxQC/AMgAyQDAAMAAyQC9AMoAywDMAMwAywDNAM4AygDPAM8AygDMANAA0QDSANIA0QDTAMoA1ADLAMsA1ADVAMoAzgDUANQAzgDWANIA1wDQANAA1wDYANkA2gDbANsA2gDcAN0A2QDeAN4A2QDbAN8A4ADhAOEA4ADiAOMA5ADYANgA5ADlAOYA5wDoAOgA5wDpAOoA6wDsAOwA6wDtAOoA7gDrAOsA7gDvAOcA5gDwAPAA5gDgAOAA3wDwAPAA3wDxAPIA0QDzAPMA0QD0ANEA0AD0APQA0AD1ANgA5QDQANAA5QD1APYA9wDiAOIA9wD4APkA+gD7APsA+gD8APoA+QD9AP0A+QD+AOgA6QD/AP8A6QAAAc0AAQHMAMwAAQECAQMBAQEEAQQBAQHNAPMA9AAFAQUB9AAGAfQA9QAGAQYB9QAHAfUA5QAHAQcB5QAIAeUA5AAIAQgB5AAJAcwAAgHPAM8AAgEKAe0AAAHsAOwAAAHpAO8A7gDxAPEA7gDwAOkA5wDsAOwA5wDqAPAA7gDnAOcA7gDqANkA+QDaANoA+QD7AP4A+QDdAN0A+QDZAAIBAQELAQsBAQEMAQEBAwEMAQwBAwENAQUBBgEOAQ4BBgEPAQ8BBgEQARABBgEHARABBwERAREBBwEIAREBCAESARIBCAEJAQoBAgETARMBAgELAeMA2AAUARQB2ADXANcA0gAVARUB0gD3ABYBFwH6APoAFwH8ABgB0wDyAPIA0wDRANQAGQHVANUAGQEaARsBGQHWANYAGQHUABYBHAEZARkBHAEaARcBFgEbARsBFgEZAR0BHgEfAR8BHgEVAeEA4gAgASAB4gD4APcA9gAVARUB9gAfAdMA+ADSANIA+AD3ABgBIAHTANMAIAH4ABUBHgHXANcAHgEUASEBFwEiASIBFwEbAeAA5gDiAOIA5gD2APoA/QAWARYB/QAcAf8AHQHoAOgAHQEfAeYA6AD2APYA6AAfASMBJAElASUBJAEmASMBJQEnAScBJQEoASkBKgErASsBKgEsAS0BLgEvAS8BLgEwAS0BMQEuAS4BMQEyASsBMwEpASkBMwE0ATUBNgEzATMBNgE3ATgBOQE6AToBOQE7ATkBOAE8ATwBOAE9AT4BNQErASsBNQEzAT4BKwE/AT8BKwEsATcBNgFAAUABNgFBAUIBQwFEAUQBQwFFAUYBRwFIAUgBRwFJAUMBSgFFAUUBSgFLATABQQEvAS8BQQE2ATIBMQE/AT8BMQE+ATYBNQEvAS8BNQEtAT4BMQE1ATUBMQEtASMBOAEkASQBOAE6AT0BOAEnAScBOAEjAUwBTQFOAU4BTQFPAVABTAFRAVEBTAFOAVIBUwFUAVQBUwFVAVYBVwFYAVgBVwFZAVoBVgFbAVsBVgFYAU8BTQFcAVwBTQFdAUIBXgFDAUMBXgFfAWABYQFCAUIBYQFeAWIBYwFkAWQBYwFlAWIBZgFjAWMBZgFnAWYBRwFnAWcBRwFoAUcBRgFoAWgBRgFpAUoBQwFqAWoBQwFfAWsBbAFtAW0BbAFuATQBbAEpASkBbAFvAXABcQFyAXIBcQFzAXQBcAF1AXUBcAFyAXEBcAF2AXYBcAF3AXABdAF3AXcBdAF4AXkBegF7AXsBegFuAW8BfAEpASkBfAEqAXsBbgE0ATQBbgFsAW8BbAF9AX0BbAFrAXwBbwF+AX4BbwF9AW0BbgF/AX8BbgF6AYABgQFeAV4BgQFfAWEBggFeAV4BggGAAYMBhAFjAWMBhAFlAYUBgwFnAWcBgwFjAYYBhQFoAWgBhQFnAYcBhgFpAWkBhgFoAYEBiAFfAV8BiAFqAXYBdwE8ATwBdwE5ATsBOQF4AXgBOQF3AXsBNwF5AXkBNwFAAXsBNAE3ATcBNAEzAYkBigGLAYsBigGMAY0BiQGOAY4BiQGLAY8BkAGRAZEBkAGSAY8BkQGTAZMBkQGUAZUBlgGXAZcBlgGYAZkBmgGbAZsBmgGcAZkBnQGaAZoBnQGeAZ8BoAGhAaEBoAGiAaMBpAGlAaUBpAGmAacBqAGgAaABqAGpAaoBqwGsAawBqwGtAa0BqwGuAa4BqwGvAbABpwGfAZ8BpwGgAbABnwGxAbEBnwGyAagBswGpAakBswG0AbUBtgG3AbcBtgG4AZsBnAGoAagBnAGzAZ4BnQGxAbEBnQGwAagBpwGbAZsBpwGZAbABnQGnAacBnQGZAasBqgGPAY8BqgGQAasBjwGvAa8BjwGTAbkBugG7AbsBugG8Ab0BsgGhAaEBsgGfAb4BvwGtAa0BvwGsAcABwQHCAcIBwQHDAa4BxAGtAa0BxAG+AakBtAHFAcUBtAHGAaABqQGiAaIBqQHFAccByAHJAckByAHKAcgBywHKAcoBywHMAcgBxwHNAc0BxwHOAc8B0AHRAdEB0AHSAdMB1AHVAdUB1AHWAdQB0wHXAdcB0wHYAdkB0wHaAdoB0wHVAdsB3AHdAd0B3AHeAd8B4AHhAeEB4AHiAVAB4wFMAUwB4wHkAeUB5gHjAeMB5gHkAecB6AHpAekB6AHqAeoB6wHsAewB6wHtAe4BTQHkAeQBTQFMAV0BTQHvAe8BTQHuAV0B8AHxAfEB8AHyAfMBVgH0AfQBVgFaAVcBVgH1AfUBVgHzAVIBVwH2AfYBVwH1AVMBUgH3AfcBUgH2AfgB+QH6AfoB+QH7AfsB+QH8AfwB+QH9Ad8B/gHgAeAB/gH/AQACAQL+Af4BAQICAgMC3wEEAgQC3wHhAQUCBgIHAgcCBgIIAgkCCgILAgsCCgIMAg0CCQIOAg4CCQILAg8CZwAQAhACZwBlABECYAASAhICYABiABMCDwIUAhQCDwIQAmYAZwAVAhUCZwAWAmcADwIWAhYCDwIRAg8CEwIRAhECEwJgAFkAWgAXAhcCWgAYAhkCGgIbAhsCGgIcAhoCGQJcAFwAGQIdAh4CHAIfAh8CHAIaAhQCIAITAhMCIAIhAmEAYAAhAiECYAATAlwAWwAaAhoCWwAfAjcAIgI4ADgAIgJGABgANAAzADQAGAAXAD0AUgA/AD8AUgBQADQAFwA3ADcAFwAiAk0AMAAvADAATQBMABUAIgIUABQAIgIXAEUARwBEAEQARwBGACICFQBGAEYAFQBEACMCJAIlAiUCJAImAiUCJgJjAGMAJgJiACcCKAIpAikCKAIqAisCLAItAi0CLAIuAi8CMAIxAjECMAIyAisCMwI0AjQCMwI1AjYCNwI4AjgCNwI5AjgCOgI2AjYCOgI7AjwCPQI+Aj4CPQI/Aj4CQAI8AjwCQAJBAkACQgJBAkECQgJDAioCRAJFAkUCRAJGAkcCSAJJAkkCSAJKAksCRwJMAkwCRwJJAkwCTQJLAksCTQJOAk8CUAJRAlECUAJSAlMCTwJUAlQCTwJRAi0CVQIrAisCVQIzAlYCRgJXAlcCRgJEAlgCWQIEAAQAWQICAFoCAABZAlkCAAACAFsCXAJdAl0CXAJeAl8CYAJhAmECYAJiAgAAWgJbAlsCWgJcAmMCJABkAmQCJAAmAGUCZgJnAmcCZgJoAl0CXgJpAmkCXgJqAh0CawJsAmwCawJtAm4CbwJwAnACbwJxAnICYQJzAnMCYQJiAnQC7gF1AnUC7gHkAXYCdwJ4AngCdwJ5AnoCewLqAeoBewLrAXwCegLoAegBegLqAX0CfgJ/An8CfgKAAoEC8gGCAoIC8gHwAfUB8wGDAoMC8wGEAoUCZACGAoYCZABmAIcCiAKJAokCiAKKAosChwKMAowChwKJAo0CiwKOAo4CiwKMAo8CkAKRApECkAKSApMCkAKUApQCkAKVApACjwKVApUCjwKWApcClgKYApgClgKPApkCmgKVApUCmgKUApsCmQKWApYCmQKVApwCmwKXApcCmwKWAiMAIQCdAp0CIQCeAkIAQwCfAp8CQwBJAKACIgChAqECIgAjAEEAogJDAEMAogJKAGoCcgJpAmkCcgJzAqMCSAChAqECSABKAKECIwCjAqMCIwCdAlgApAKlAqUCWgBYAKUCpgJaAFoApgIYAhcCpwJZAFkApwJWAKECSgCgAqACSgCiAqgCqQIhACEAqQKeAiAAqgIhACEAqgKoAqsCNAKkAqQCNAKlAjQCNQKlAqUCNQKmAhUCrAJmAGYArAKGAhICYgCtAq0CYgAmAq0CJgKuAq4CJgIkAhICrwIRAhECrwIWAq0CsAISAhICsAKvArACrQKxArECrQKuAhUCFgKyArICFgKvArACswKvAq8CswKyArMCsAK0ArQCsAKxArUCsgK2ArYCsgKzArYCswK3ArcCswK0ArgCuQINAg0CuQIJAroCuwK8ArwCuwK9Ar4CvwLAAsACvwLBAsICwwK+Ar4CwwK/AsQCxQLGAsYCxQLHAsgCyQLCAsICyQLDArsCygK9Ar0CygLLAswCvgLNAs0CvgLAAr4CzALCAsICzALOAs8COQLQAtACOQI3ArsCugLRAtECugLSAsoCuwLTAtMCuwLRAjECMgLUAtQCMgLVAtYC1wLYAtgC1wLZAtcC2gLZAtkC2gLbAtEC0gLcAtwC0gLdAtMC0QLeAt4C0QLcAt8C1QLgAuAC1QIyAuAC4QLfAt8C4QLiAuMC5AJeAF4AbALjAtgC2QLlAuUC2QLmAucC5gLbAtsC5gLZAugC6QLqAuoC6QLrAuwC7QLuAu4C7QLvAvAC8QLvAu8C8QLuAvIC8wL0AvQC8wL1Al8A9gL3AvcC9gL4AvkC5AL6AvoC5ALjAuoC6wL5AvkC6wLkAvIC+wLcAtwC+wLeAvAC7wL8AvwC7wL9Av4C/QLtAu0C/QLvAv0C/gL/Av8C/gIAA/wC/QIBAwED/QL/AgIDAwPeAd4BAwPdAQQDBQPWAdYBBQPVAckBBgPHAccBBgMHA9YBCAMEAwQDCAMJAwoDAgMLAwsDAgPeAQwDDQMOAw4DDQMPAxADEQMSAxIDEQMTAxQDFQMWAxYDFQMXAxUDFAMDAgMCFAPfARgDGQPJAckBGQMGA9EBGgPPAc8BGgMbAxwDHQPRAdEBHQMaAx4DHwMgAyADHwMhAxoDIgMbAxsDIgMjAx0DJAMaAxoDJAMiAw8DHgMlAyUDHgMgAw4DDwMmAyYDDwMlAycDKAMlAyUDKAMmAxEDKQMTAxMDKQMqAxMDKgMrAysDKgMsAxIDEwMtAy0DEwMrAy4DLwMwAzADLwMxA/sB/AEwAzAD/AEuAzIDGAPKAcoBGAPJAcoBzAEyAzIDzAEzAzQDmgI1AzUDmgKZAjYDNQObApsCNQOZAjcDNgOcApwCNgObArICOAMVAhUCOAOsArICtQI4AzgDtQI5AzcDOgM2AzYDOgM7AzwD1AE9Az0D1AHXAdQBPAPWAdYBPAMIA34CfQI+Az4DfQI/A0ADfgJBA0EDfgI+A8YCxwJCA0IDxwJDA0QDuQJCA0IDuQLGAkUDCQJEA0QDCQK5AgkCRQMKAgoCRQNGA0cDfQJIA0gDfQJ/AkkDSgNLA0sDSgNMA00D6QHsAewB6QHqAewB7QFOA04D7QFPA+0BSQNPA08DSQNLA+sBUAPtAe0BUANJAwACFAMFAgUCFAMWA/4BAgL/Af8BAgJRA/4B3wEAAgAC3wEUAwUCBwIAAgACBwIBAgYCBQJSA1IDBQIWA1MDVAM/Az8DVAM+A1UDVgNDA0MDVgNCA0IDVgNEA0QDVgNXA0QDVwNFA0UDVwNYA0UDWANGA0YDWANZA1oDUwNbA1sDUwM/A08BXANOAU4BXANdA14DXwNVAVUBXwNUAV8DYANUAVQBYANZAWADYQNZAVkBYQNYAWEDYgNYAVgBYgNbAVwDTwFjA2MDTwFcAWQDuQFlA2UDuQFmA7kBuwFmA2YDuwFnA2gDaQNqA2oDaQNrA2sDaQNsA2wDaQNtA2wDbQNuA24DbQNvA24DbwNwA3ADbwNxA3IDZANzA3MDZANlA+wBTgNNA00DTgN0AzEAdQN2A3UDMQAuADUAdwN4A3cDNQAyADIAeQN3A3kDMgA2ADYAegN5A3oDNgA5AHoDOQB7A3sDOQA7AHwDPAB9A30DPAA+AEIAfgNAAEAAfgN/A30DPgCAA4ADPgBgAn4DQgCBA4EDQgCfAoADYAKCA4IDYAJfAoMDhAOFA4UDhAN2AoYDhwNzA3MDhwOIA4kDZQOFA4UDZQNmA3gCiQN2AnYCiQOFA3gCigOJA4kDigOGA4kDhgNlA2UDhgNzA4sDbgOMA4wDbgNwA/sBiwP6AfoBiwOMA40DjgOPA48DjgMxA2oDawONA40DawOOA2wDkANrA2sDkAOOA5ADMAOOA44DMAMxA5ADbAOLA4sDbANuAzADkAP7AfsBkAOLA5EDkgOMAYwBkgOLAZIDkwOLAYsBkwOOAZIDkQOUA5QDkQOVA5MDkgOWA5YDkgOUA5cDmAOZA5kDmAOaA5cDmwOYA5gDmwOcA50DngOfA58DngOgA50DnwO3AbcBnwOYAZ4DnQOhA6EDnQOiA7cBuAGdA50DuAGiA7cBmAG1AbUBmAGWAZ4DowOgA6ADowOkA6UDlQOmA6YDlQORA6MDngOnA6cDngOhA8ABwgGkAaQBwgGmAaMBpQGoA6gDpQGpA6oDnAOrA6sDnAObA6wDugFkA2QDugG5AWgDrQNpA2kDrQOuA64DrwNpA2kDrwNtA20DrwNvA28DrwOwA28DsANxA3EDsAOxA7IDrANyA3IDrANkA10DgAGzA7MDgAGCAbQDtQNrAWsBtQN9AbUDtgN9AX0BtgN+AXIBcwG3A7cDcwG4A3UBcgG5A7kDcgG3A7oDtANtAW0BtANrAX8BuwNtAW0BuwO6A7UDtAO8A7wDtAO9A7wDvgO1A7UDvgO2A0QBRQG4A7gDRQG3A0UBSwG3A7cDSwG5A70DtANJAUkBtAO6A7oDuwNJAUkBuwNIAb0DSQFmAWYBSQFHAb4DvANkAWQBvANiAbwDvQNiAWIBvQNmAb8DwAOlAKUAwAOkAKcAwQOlAKUAwQO/A8IDwwOrAKsAwwOqAK0AxAOrAKsAxAPCA68AxQOtAK0AxQPEA8UDrwDGA8YDrwCxAMADxwOkAKQAxwOzAKUBpgHIA8gDpgHJA8gDygOlAaUBygOpA4kBlwOKAYoBlwOZA4kBjQGXA5cDjQGbA8kDpgGXAZcBpgHCAckDlwGfA58DlwGYAaADpAPIA8gDpAPKA8gDyQOgA6ADyQOfA8IBwwGXAZcBwwGVAYoAiwCiAKIAiwCjAIsAywOjAKMAywOmAIwAjQCoAKgAjQCpAI0AjgCpAKkAjgCsAKwAjgCuAK4AjgCPAK4AjwCwALAAjwCQAJEAigCyALIAigCiAJkAtQCbAJsAtQC5AMIAwwCWAJYAwwCTAJMAwwCVAJUAwwDEAJsAuQCdAJ0AuQC6AKAAfgCeAJ4AfgCAAJ4AgACZAJkAgAC1AMwDzQMMAQwBzQMLAc4DzAMNAQ0BzAMMAc8D0AMPAQ8B0AMOAdEDzwMQARABzwMPAdID0QMRAREB0QMQAdMD0gMSARIB0gMRAc0D1AMLAQsB1AMTAdsBvwLcAdwBvwLDAr8C2wHBAsEC2wHVAysDugItAy0DugK8AiwD0gIrAysD0gK6At0C0gLWA9YD0gIsAyoD1wMsAywD1wPWA9wB2APeAd4B2AMLA9kD2gPbA9sD2gPcA9oD3QPcA9wD3QPeA90D3wPeA94D3wPgA98D4QPgA+AD4QPiA+MD5APlA+UD5APmA+cD6APjA+MD6APkA+kD6APqA+oD6APnA+sD7APtA+0D7APuA+8D8APxA/ED8APyA/MD9AP1A/UD9AP2A/cD+APcA9wD+APbA/kD9wPeA94D9wPcA/oD+QPgA+AD+QPeA/sD+gPiA+ID+gPgA+UD/APjA+MD/AP9A/0D/gPjA+MD/gPnA/4D/wPnA+cD/wPqA+ID6gP7A/sD6gP/A+0D7gMABAAE7gMBBPEDAgTvA+8DAgQDBPUDBATzA/MDBAQFBPMDBQQGBAYEBQQHBAgECQQKBAoECQQLBAwEDQQjAiMCDQQkAvgD9wMMBAwE9wMNBA0EDgQkAiQCDgSuAvcD+QMNBA0E+QMOBPkD+gMOBA4E+gMPBA4EDwSuAq4CDwSxAvoD+wMPBA8E+wMQBA8EEASxArECEAS0Ah8DEQQhAyEDEQQSBBEE/QMSBBIE/QP8AxMEEQQUBBQEEQQfA/4D/QMTBBME/QMRBBUEEwS3ArcCEwQUBP8D/gMVBBUE/gMTBLcCtAIVBBUEtAIQBPsD/wMQBBAE/wMVBPgC9gIWBBYE9gIXBAAEAQQXBBcEAQQWBOgCGATpAukCGAQZBBgEAwQZBBkEAwQCBO4CGgTsAuwCGgQbBBoEBQQbBBsEBQQEBPECHATuAu4CHAQaBAUEGgQHBAcEGgQcBPMCHQT1AvUCHQQeBAoEHwQIBAgEHwQgBB8E1gMgBCAE1gPXAyEEIgQjBCMEIgQkBCUEdgN1A3YDJQQmBH4DJAR/A38DJAQiBCQEfgMnBCcEfgOBAygEKQQqBCoEKQQrBCkELAQrBCsELAQtBCwELgQtBC0ELgQvBC4EMAQvBC8EMAQxBDIEMwQ0BDQEMwQ1BCwEdwN5A3cDLAQpBC4EeQN6A3kDLgQsBDAEegN7A3oDMAQuBDMEfAN9A3wDMwQyBCkEeAN3A3gDKQQoBCoEKwQ2BDYEKwQ3BCsELQQ3BDcELQQ4BC0ELwQ4BDgELwQ5BC8EMQQ5BDkEMQQ6BDQENQQ7BDsENQQ8BD0EIQRVAFUAIQQjBCMEJAQ+BD4EJAQnBD8EQARBBEEEQARCBEMEKgREBEQEKgQ2BCUERQQmBCYERQRGBMICzgLIAsgCzgJHBEgESQRKBEoESQRLBEkETARLBEsETARNBE4ETwRQBFAETwRRBE8EUgRRBFEEUgRTBFIEVARTBFMEVARVBFYEVwRYBFgEVwRZBDcCNgJIBEgENgJJBEwESQQ7AjsCSQQ2Aj0CPAJOBE4EPAJPBFIETwRBAkECTwQ8AlQEUgRDAkMCUgRBAlcEKAJZBFkEKAInAlcCRAJWBFYERAJXBEgEWgQ3AjcCWgTQAtgCWwTWAtYCWwRcBCoCKAJEAkQCKAJXBOEC4AJdBF0E4AJeBEgCRwIvAi8CRwIwAlACTwJcBFwETwLWAk8CUwLWAtYCUwLXAlUCLQJfBF8ELQJgBC0CLgJgBGAELgJhBDACXgQyAjICXgTgAl0EXgROAk4CXgRLAmAEYQRiBGIEYQRjBGQEYgRWAlYCYgRGAl8EYARkBGQEYARiBEkCSgJAAkACSgJCAkwCSQI+Aj4CSQJAAk0CTAI/Aj8CTAI+AlECUgI4AjgCUgI6AjgCOQJRAlECOQJUAkUCRgJjBGMERgJiBIECggJlBGUEggJmBM0CwALLAssCwAK9AvQBZwTzAfMBZwSEAj4EUwAjBCMEUwBVAGgEawBpBGkEawBpAMgAwABqBGoEwADCAL8AbADHAMcAbABrBJYAlwBsBGwElwBtBGwAbQBrBGsEbQBuBMsDiwBoBGgEiwBrAG0AkQBuBG4EkQBvBHAElABxBHEElACVAJcAegBtBG0EegB7AHIEsgBzBHMEsgCzAHkAdwBwBHAEdwCUAGkEaQDJAMkAaQC9AMQAxQB0BHQExQDGAAQBzQB1BHUEzQDLAP0A/gB2BHYE/gB3BMsA1QB1BHUE1QB4BHkE1gB6BHoE1gDOAHoEzgB7BHsEzgDPAHwE+wB9BH0E+wD8AP4A3QB3BHcE3QDeAM8ACgF7BHsECgF+BNwA2gB8BHwE2gD7AH4ECgF/BH8ECgETAdUAGgF4BHgEGgGABPwAFwF9BH0EFwEhAYAEGgGBBIEEGgEcASIBGwF5BHkEGwHWABwB/QCBBIEE/QB2BIIEOwGDBIMEOwF4ATwBPQGEBIQEPQGFBHUBuQOGBIYEuQOHBEQBiARCAUIBiARgAYkEOgGCBIIEOgE7AT0BJwGFBIUEJwEoASYBJAGJBIkEJAE6AVwBXQGKBIoEXQHxAYsESgGMBIwESgFqAY0EcwGOBI4EcwFxAYMEeAGPBI8EeAF0AY4EcQGQBJAEcQF2AY8EdAGGBIYEdAF1AXYBPAGQBJAEPAGEBIoBkQSMAYwBkQSSBK4BrwGTBJMErwGUBKsDmwOVBJUEmwONAZYEqgGXBJcEqgGsAa8BkwGUBJQEkwGUAZgEjgGZBJkEjgGTA5IBkAGWBJYEkAGqAXIDmgSyA7IDmgSbBJwEmQOdBJ0EmQOaA78BngSsAawBngSXBMQBrgGfBJ8ErgGTBCgDoAQmAyYDoATZARsDIwPNAc0BIwOhBM8BGwPOAc4BGwPNAcsByAGhBKEEyAHNAdABzwGiBKIEzwHOAccBBwPOAc4BBwOiBCYD2QEOAw4D2QHaAdMB2QHYAdgB2QGgBKMEEgPVA9UDEgMtA9UD2wGjBKME2wHdAYQDpAR2AnYCpASlBEoDSQOmBKYESQNQA0YEjgJBBEEEjgKnBFMCqATXAtcCqATaAqgEUwKpBKkEUwJUAjUEqgQ8BDwEqgSrBKwEgAJAA0ADgAJ+AvABrQSCAoICrQSuBK8EsASxBJMCkgKQAkUEjQJGBEYEjQKOApECkgKyBLMEsAS0BJgChQKXApcChQKGAqwCnAKGAoYCnAKXArUEtgSqBKoEtgSrBPQC9QK3BLcE9QK4BLkEugS7BLsEugQeBPQCtwS8BL0E8AL8Ar4EEAOjBKMEEAMSAwMDvgTdAd0BvgSjBL8EDAPaAdoBDAMOAwUDvwTVAdUBvwTaAZwCrAI3AzcDrAI4AzgDOQM3AzcDOQM6A0cDwARbA1sDwATBBFQDwgQ+Az4DwgRBA8EEwwRbA1sDwwRaA10DswNOAU4BswNRAYoExARcAVwBxARjA5oEcgOIA4gDcgNzA4UDZgODA4MDZgNnA4oDxQSGA4YDxQSHA6YDkQOSBJIEkQOMAZkEkwPGBMYEkwOWA2MDxASIAYgBxATHBIcEuQPIBMgEuQNLAckEuAONBI0EuANzAYgERAHJBMkERAG4A8gESwGLBIsESwFKAZEEigGcBJwEigGZA5UEjQGYBJgEjQGOAW8EkQByBHIEkQCyAMQAdASVAJUAdARxBMIAlgBqBGoElgBsBMEC1QO8ArwC1QMtA8oEywTMBMwEywTNBMwEuQTKBMoEuQS7BPUCHgS4BLgEHgS6BDYENwRkAGQANwRlADcEOARlAGUAOAQQAjgEOQQQAhACOQQUAjkEOgQUAhQCOgQgAjsEPAQeAh4CPAQcArYEzgSrBKsEzgQbAqcCPQRWAFYAPQRVAHECpwSMAowCpwSOAkQENgSFAoUCNgRkAM8EWgRKBM8ESgTQBKkEVALPAs8CVAI5AsACwQK9Ar0CwQK8AtEEkQLSBNIEkQKyBEQE0QRDBEME0QTSBNEERASYApgCRASFApEC0QSPAo8C0QSYAtME1ARNBE0E1ARLBEoESwTQBNAESwTUBNUE1gRTBFME1gRRBFAEUQTXBNcEUQTWBNgE1QRVBFUE1QRTBNkE2gQpAikC2gQnAtoE2wQnAicC2wRZBNoE2QR5AnkC2QTcBNUE2AR7AnsC2ATdBNYE1QR6AnoC1QR7AtcE1gR8AnwC1gR6AlgEWQTeBN4EWQTbBNsE2gR3AncC2gR5AtAE1ASAAoAC1AR/AtQE0wR/An8C0wRIA94E2wTfBN8E2wR3AmcE4ASEAoQC4AThBOIE4wTEAsQC4wTFAs8E0ASsBKwE0ASAAskCyALiBOIEyALjBAQC5AQDAgMC5ATlBOQECQPlBOUECQMIAw4C5gQNAg0C5gTnBOYECgPnBOcECgMLA/wB/QHoBOgE/QHpBDMD6gQyAzID6gTrBOsE6gQuAy4D6gQvA+gE6wT8AfwB6wQuAxgDMgPoBOgEMgPrBOwEPAPtBO0EPAM9AzwD7AQIAwgD7ATlBAMC5QQVAxUD5QTsBO4EuALnBOcEuAINAuEE7wSEAoQC7wSDAugE6QQYAxgD6QQZAxUD7AQXAxcD7ATtBJoCNAPhBOEENAPvBNgD7gQLAwsD7gTnBOAElALhBOEElAKaAkcE4wTIAkoEWgRIBJQC4ASTArEEZQRmBO8B7gHwBPAE7gF0AvAEdALxBPEEdALyBPEE8wTwBPAE8wT0BPIEdAL1BPUEdAJ1AvYE9wT4BPgE9wT5BPoE+wT8BPwE+wT9BPsE/gT9BP0E/gT/BPIE9QQABQAF9QQBBQIFAwX2BPYEAwX3BK8EZgQEBWYErwSxBGYEggIFBQUFggKuBCwCKwKrAqsCKwI0AgYFBwUCBQIFBwUDBQEF+gQABQAF+gT8BAgFCQX+BP4ECQX/BIgC9gSKAooC9gT4BAoFBgULBQYFCgUJBfwE/QTxBPEE/QTzBPEE8gT8BPwE8gQABQYFiAILBQsFiAIMBfkEDQX4BPgEDQWKAg4FZQIPBQ8FZQJnAiUAWAInACcAWAIEAGYCYwJoAmgCYwJkAkAEEAVCBEIEEAURBc4EEgUbAhsCEgUZAhIFawIZAhkCawIdAg8FZwIxADEAZwIvACYAJwArACsAJwAqABwAWwIdAB0AWwJdAicABAAqACoABAAFAGICYAI/AD8AYAI+AAEAAAAcABwAAABbAjwEqwQcAhwCqwQbAmcCaAIvAC8AaAJNAFAATwBzAnMCTwBpAoADEwV9A30DEwUzBE8AHQBpAmkCHQBdAiYAKwBkAmQCKwBLAFwAHQJeAF4AHQJsAiYERgRCBEIERgRBBHACcQKJAokCcQKMAj8AUABiAmICUABzAk0AaAJLAEsAaAJkAtQC1QJtAm0C1QJsAtUC3wJsAmwC3wLjAvMC8gLdAt0C8gLcAhQFHQQVBRUFHQQWBfoC4wLiAuIC4wLfAvsC8gK8BLwE8gL0Av8CAAPlAuUCAAMXBeUC5gL/Av8C5gIBA+YC5wIBAwED5wIYBQ8FEQUOBQ4FEQUQBQ8FdgMRBXYDDwUxABUFGQUUBRQFGQUaBcoEuwQaBRoFuwQUBd0CFgXzAvMCFgUdBLsEHgQUBRQFHgQdBCYEEQV2AxEFJgRCBDMEEwU1BDUEEwWqBIIDGwWAA4ADGwUTBRsFtQQTBRMFtQSqBBwFPwSnBKcEPwRBBPwCAQO9BL0EAQMYBW8CHAVxAnECHAWnBA0FcAKKAooCcAKJAlsE2AIXBRcF2ALlAlwDgQFdA10DgQGAAYQBgwFeA14DgwFfA4MBhQFfA18DhQFgA4UBhgFgA2ADhgFhA4YBhwFhA2EDhwFiA2MDiAFcA1wDiAGBAboBrAOVA5UDrAOUA6UDvAGVA5UDvAG6Aa4DrQOhA6EDrQOnA68DrgOiA6IDrgOhA7gBsAOiA6IDsAOvA7EDsAO2AbYBsAO4AbIDmwSWA5YDmwTGBJQDrAOWA5YDrAOyA8ADvwNPA08DvwNOA04DvwN0A3QDvwPBAwgCwwMHAgcCwwPCAwcCwgMBAgECwgPEAwECxAMCAgICxAPFAwICxQNRA1EDxQPGAx0FxwNMA0wDxwNLA8cDwANLA0sDwANPA80DzANTA1MDzANUA8wDzgNUA1QDzgPCBNADzwNVA1UDzwNWA1YDzwNXA1cDzwPRA1cD0QNYA1gD0QPSA1gD0gNZA1kD0gPTA8MEHgVaA1oDHgXUA9QDzQNaA1oDzQNTA4gBxwRqAWoBxwSMBMcDHQWzALMAHQVzBNQDHgUTARMBHgV/BB0DHAMUBBQEHAO3Au8BrQRdAV0BrQTwAfQE8wQfBR8F8wQgBf0E/wTzBPME/wQgBQoFIAUJBQkFIAX/BAgFBwUJBQkFBwUGBUcCSwIwAjACSwJeBF8AXQBcAF0AXwD3AsQBnwSaA5oDnwSdBMQBmgO+Ab4BmgOYA78BvgGcA5wDvgGYA54EvwGqA6oDvwGcA8UBxgHAAcABxgHBAaQBogHAAcABogHFAaEBogGjAaMBogGkAaMBqAOhAaEBqAO9AbcCHAO2ArYCHAMhBR8DJAMUBBQEJAMdA9cDKgMiBSIFKgMpA9wBwwLYA9gDwwLJAuIE7gTJAskC7gTYA7gC7gTEAsQC7gTiBMQCxgK4ArgCxgK5Al4A5AJfAF8A5ALrAl8A6wL2AvYC6wLpAvYC6QIXBBcE6QIZBAIEAAQZBBkEAAQXBAIE8QMABAAE8QPtA/ED8gPtA+0D8gPrA1cBUgFZAVkBUgFUAYMCIwX1AfUBIwX2Ae8EJAWDAoMCJAUjBSQF7wQlBSUF7wQ0AzUDJgU0AzQDJgUlBSYFNQM7AzsDNQM2A9IBIQXRAdEBIQUcA3UC5AEnBScF5AHmAX0CRwM/Az8DRwNbA98EdwKlBKUEdwJ2AooDeALcBNwEeAJ5AnUCJwX1BPUEJwUoBfUEKAUBBQEFKAUpBSoF+gQpBSkF+gQBBVAD6wHdBN0E6wF7AisF+wQqBSoF+wT6BCwF/gQrBSsF/gT7BC0FCAUsBSwFCAX+BC4FBwUtBS0FBwUIBQcFLgUDBQMFLgUvBQMFLwX3BPcELwUwBfcEMAX5BPkEMAUxBTEFMgX5BPkEMgUNBXACDQVuAm4CDQUyBSoEQwQoBCgEQwQzBTQFMwXSBNIEMwVDBNIEsgQ0BY0CswSLAocCiwK0BLQEiwKzBK8EBAUMBQwFBAULBQoFHwUgBR8FCgU1Ba0E7wH0BPQE7wHwBK0E9ASuBK4E9AQfBTUFBQUfBR8FBQWuBDUFCwUEBQsFNQUKBWYEBQUEBQQFBQU1BbQEDAWHAocCDAWIAgwFtASvBK8EtASwBIgCBgX2BPYEBgUCBSUDIAMnAycDIAMiBdcDIgUhAyEDIgUgAyEDEgTXA9cDEgQgBBIE/AMgBCAE/AMIBAkECATlA+UDCAT8A+UD5gMJBAkE5gM2BQ0DNwUPAw8DNwUeAx8DHgMkAyQDHgM3BRYF3QIfBB8E3QLWAxUFFgUKBAoEFgUfBAoECwQVBRUFCwQZBeED6QPiA+ID6QPqA/QD8wM4BTgF8wMGBDkFCwQ2BTYFCwQJBDoFGgU7BTsFGgUZBcsEygQ6BToFygQaBTsFGQU5BTkFGQULBDwFPQU+BT4FPQU/BT0FQAU/BT8FQAVBBUAFQgVBBUIFQwVBBUMFRAVBBUEFRAVFBUQFRgVFBUUFRgVHBUYFSAVHBUgFSQVHBUcFSQVKBUkFSwVKBUsFTAVKBUwFTQVKBUoFTQVOBU0FTwVOBfYB+QH3AfcB+QH4AfkB9gH9Af0B9gEjBf0BIwXpBOkEIwUkBeIBjwPhAeEBjwMxAwQC4QEvAy8D4QExAy8D6gQEAgQC6gTkBAwCUgMLAgsCUgMWAw4CCwIXAxcDCwIWAxcD7QQOAg4C7QTmBIoD5gHFBMUE5gHlAeYBigMnBScFigPcBCcF3AQoBSgF3ATZBCgF2QQpBSkF2QQpAqQEpgSlBKUEpgRQA90E3wRQA1AD3wSlBNgE3gTdBN0E3gTfBFUEWATYBNgEWATeBEcD6AHABMAE6AHnAUgDfAJHA0cDfALoAdME1wRIA0gD1wR8Ak0EUATTBNMEUATXBAkD5AQzAzMD5ATqBAQDCQPMAcwBCQMzAwoD5gQ9Az0D5gTtBAIDCgPXAdcBCgM9A+kEJAUZAxkDJAUlBRkDJQUGAwYDJQUmBQYDJgUHAwcDJgU7AwcDOwOiBKIEOwM6AzkD0AE6AzoD0AGiBNABOQPSAdIBOQO1ArYCIQW1ArUCIQXSAQUDBAPLAcsBBAPMAaEEvwTLAcsBvwQFAyMDDAOhBKEEDAO/BCIDDQMjAyMDDQMMAyQDNwUiAyIDNwUNAwMDAgPYAdgBAgPXAb4EAwOgBKAEAwPYAaAEKAO+BL4EKAMQAxEDEAMnAycDEAMoAyIFKQMnAycDKQMRA0wETgRNBE0ETgRQBDsCPQJMBEwEPQJOBD0COwI/Aj8COwI6AlICTQI6AjoCTQI/Ak0CUgJOAk4CUgJQAlwEXQRQAlACXQROAlsE4QJcBFwE4QJdBOECWwTiAuICWwQXBQAD+gIXBRcF+gLiAv4C+QIAAwAD+QL6Au0C6gL+Av4C6gL5Au0C7ALqAuoC7ALoAhgE6AIbBBsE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");var ve=(s,e,t)=>new P(s,e,t),Pn=.0145,ny=.0092,Sf=["index","middle","ring","pinky"],ha=4172287,ts=16726818,bf=4054148,Bt=s=>(s=Math.max(0,Math.min(1,s)),s*s*(3-2*s)),Al=(s,e,t)=>s+(e-s)*t,Tf=null,iy=()=>Tf||(Tf=new yl().parseAsync(ca.buffer.slice(ca.byteOffset,ca.byteOffset+ca.byteLength),""));function sy(s){return new Gt({color:12946019,roughness:.52,sheen:.5,sheenColor:new Ce(16751216),sheenRoughness:.5,clearcoat:.12,clearcoatRoughness:.6})}var kh=class{constructor(e,t){this.g=new yt;let n=e.scene.clone(!0);this.bones={},this.rest={};let i=[];e.scene.traverse(o=>i.push(o));let r=[];n.traverse(o=>r.push(o));let a=new Map(i.map((o,l)=>[o,r[l]]));e.scene.updateMatrixWorld(!0),this.mat=sy(),i.forEach((o,l)=>{if(o.isSkinnedMesh){let c=r[l];c.material=this.mat,c.frustumCulled=!1,c.castShadow=!0,c.bind(new Hi(o.skeleton.bones.map(h=>a.get(h)),o.skeleton.boneInverses),o.bindMatrix),c.skeleton.bones.forEach(h=>{this.bones[h.name]=h,this.rest[h.name]={p:h.position.clone(),q:h.quaternion.clone()}})}}),this.g.add(n),this.bar=t,this.solve(),this.arm=this.forearm(),this.g.add(this.arm),this.pose(0,0,0)}key(e){return this.bones[e]?e:Object.keys(this.bones).find(t=>t.replace(/[^a-z]/gi,"")===e.replace(/[^a-z]/gi,""))}chain(e){return["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"].map(t=>this.key(e+"-finger-"+t))}solve(){this.curl={};let e=this.bar;Sf.forEach(t=>{let n=this.chain(t),i=n.map(l=>this.rest[l].p),r=0,a=i[1].clone(),o=[];for(let l=1;l<4;l++){let c=i[l+1].clone().sub(i[l]),h=Pn+ny*[1.18,1,.88][l-1],u=0,d=!1,f=[1.75,1.95,1.35][l-1];for(;u<f;u+=.01){let g=c.clone().applyAxisAngle(ve(0,0,1),-(r+u)),x=g.length(),p=ve(e.x-a.x,e.y-a.y,0),_=Math.max(0,Math.min(1,(p.x*g.x+p.y*g.y)/(g.x*g.x+g.y*g.y)));if(Math.hypot(p.x-g.x*_,p.y-g.y*_)<h&&u>.05){d=!0;break}}o.push(Math.max(0,u-.01)),r+=Math.max(0,u-.01),a.add(c.clone().applyAxisAngle(ve(0,0,1),-r))}this.curl[t]=o})}forearm(){let e=new yt,t=[[.0265,0],[.027,.03],[.03,.07],[.037,.12],[.044,.17],[.046,.21],[.045,.26],[.045,.27]].map(l=>new ie(l[0],l[1])),n=new je(new qi(new Bs(t).getPoints(40),40),this.mat);n.scale.set(.84,1,1.12),n.castShadow=!0,e.add(n);let i=new wt({color:1316379,roughness:.85}),r=new je(new qi([[.0282,0],[.0312,.004],[.0318,.03],[.0318,.05],[.0298,.055]].map(l=>new ie(l[0],l[1])),40),i);r.scale.set(.9,1,1.12),r.position.y=-.006,r.castShadow=!0,e.add(r),this.bandMat=new wt({color:ts,emissive:ts,emissiveIntensity:.5});let a=new je(new wn(.0324,.0324,.006,40),this.bandMat);a.scale.set(.9,1,1.12),a.position.y=.021,e.add(a);let o=new je(new qi([[.0468,.2],[.0482,.205],[.049,.26],[.0485,.33],[.043,.36],[.03,.375],[1e-4,.38]].map(l=>new ie(l[0],l[1])),40),i);return o.scale.set(.84,1,1.12),o.castShadow=!0,e.add(o),e.position.copy(this.rest[this.key("wrist")].p).add(ve(-.002,.008,.002)),e}pose(e,t,n,i){let r=ve(0,0,1);Sf.forEach((p,_)=>{let S=this.chain(p),A=this.curl[p],T=0,w=Bt(e*1.25-_*.08),b=this.rest[S[1]].p.clone();for(let m=1;m<5;m++){let M=this.rest[S[m]];this.bones[S[m]].position.copy(b),m<4&&(T+=Al([.18,.12,.08][m-1],A[m-1],w),b=b.clone().add(this.rest[S[m+1]].p.clone().sub(M.p).applyAxisAngle(r,-T))),this.bones[S[m]].quaternion.copy(new bt().setFromAxisAngle(r,-T)).multiply(M.q)}});let a=this.bar,o=["thumb-metacarpal","thumb-phalanx-proximal","thumb-phalanx-distal","thumb-tip"].map(p=>this.key(p)),l=o.map(p=>this.rest[p].p),c=[l[0],ve(.004,.012,-.047),ve(-.012,0,-.074),ve(-.02,-.006,-.09)],h=[l[0].clone(),ve(a.x-.003,a.y+.03,-.035),ve(a.x-.033,a.y+.02,-.027),ve(a.x-.047,a.y-.012,-.003)],u=[l[0].clone(),ve(.03,-.004,-.036),ve(a.x+.029,a.y-.022,-.036),ve(a.x+.012,a.y-.034,-.034)],d=Bt(t),f=i?u:h,g=c.map((p,_)=>{let S=p.clone().lerp(f[_],d);if(!i&&_>0){let A=Math.sin(d*Math.PI)*.016;S.x-=A,S.y+=A*.6}return S}),x=g[0].clone();for(let p=0;p<4;p++){let _=this.rest[o[p]];if(this.bones[o[p]].position.copy(x),p<3){let S=l[p+1].clone().sub(l[p]),A=g[p+1].clone().sub(x).normalize();this.q=new bt().setFromUnitVectors(S.clone().normalize(),A),x=x.clone().add(A.multiplyScalar(S.length()*1))}this.bones[o[p]].quaternion.copy(this.q).multiply(_.q)}this.arm.rotation.z=n}};function ua(s,e,t){let n=document.createElement("canvas"),i=n.getContext("2d"),r='800 64px "Saira Condensed", Impact, sans-serif';i.font=r;let a=Math.ceil(i.measureText(s).width)+56;n.width=a,n.height=96,i.font=r,i.fillStyle="rgba(8,9,11,.82)",i.beginPath(),i.roundRect(2,2,a-4,92,26),i.fill(),i.strokeStyle=e,i.lineWidth=4,i.stroke(),i.fillStyle="#fff",i.textBaseline="middle",i.textAlign="center",i.fillText(s,a/2,51);let o=new Wi(n);o.colorSpace=St;let l=new Tr(new Is({map:o,transparent:!0,depthTest:!1}));return l.scale.set(t*a/96,t,1),l.renderOrder=10,l}function El(s,e,t,n){let i=e.clone().sub(s),r=new yt,a=new bt().setFromUnitVectors(ve(0,1,0),i.clone().normalize());return[[t,.95],[t*3.2,.2]].forEach(([o,l])=>{let c=new je(new wn(o,o,i.length(),16,1,!0),new gn({color:n,transparent:!0,opacity:l,depthWrite:!1,blending:Xr}));c.position.copy(s).addScaledVector(i,.5),c.quaternion.copy(a),r.add(c)}),r}var zh=(s,e,t)=>s.traverse(n=>{n.isMesh&&(e!=null&&n.material.color.setHex(e),n.material.__o==null&&(n.material.__o=n.material.opacity),n.material.opacity=n.material.__o*t)});function ry(){let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d");e.fillStyle="#777",e.fillRect(0,0,64,64),e.lineWidth=3;for(let n=-64;n<128;n+=16)e.strokeStyle="#111",e.beginPath(),e.moveTo(n,0),e.lineTo(n+64,64),e.moveTo(n+64,0),e.lineTo(n,64),e.stroke();let t=new Wi(s);return t.wrapS=t.wrapT=Un,t}function Ef(s){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle="#15171c",t.fillRect(0,0,512,512),t.translate(256,256),t.strokeStyle=s,t.lineWidth=10,t.beginPath(),t.arc(0,0,226,0,7),t.stroke(),t.strokeStyle="#2b2f38",t.lineWidth=26,t.beginPath(),t.arc(0,0,196,0,7),t.stroke(),t.fillStyle="#e8ebf0",t.font='800 54px "Saira Condensed", Impact, sans-serif',t.textAlign="center",[0,Math.PI].forEach(i=>{t.save(),t.rotate(i),t.fillText("ROOT STRENGTH",0,-108),t.restore()});let n=new Wi(e);return n.colorSpace=St,n.anisotropy=4,n}function ay(s){let e=new yt,t=new wt({color:13225686,metalness:1,roughness:.24}),n=ry();n.repeat.set(15,42);let i=new wt({color:11186362,metalness:1,roughness:.42,bumpMap:n,bumpScale:3}),r=(o,l,c,h)=>{let u=new je(new wn(o,o,l,40),h||t);return u.rotation.z=Math.PI/2,u.position.x=c,u.castShadow=u.receiveShadow=!0,e.add(u),u},a=.655;if(s==="ez"){a=.4;let o=[[-a,0],[-.27,0],[-.215,-.022],[-.095,.03],[-.045,0],[.045,0],[.095,.03],[.215,-.022],[.27,0],[a,0]].map(u=>ve(u[0],0,u[1])),l=new Dr;for(let u=0;u<o.length-1;u++){let d=o[u].clone(),f=o[u+1].clone(),g=u?d.clone().lerp(f,.12):d,x=u<o.length-2?d.clone().lerp(f,.88):f;l.add(new Fs(g,x)),u<o.length-2&&l.add(new Xi(x,f,f.clone().lerp(o[u+2],.12)))}let c=[];l.curves.forEach(u=>c.push(...u.getPoints(6)));let h=new je(new Nr(new Os(c.filter((u,d)=>!d||u.distanceTo(c[d-1])>1e-4),!1,"centripetal"),260,Pn,20),i);n.repeat.set(70,4),h.castShadow=!0,e.add(h)}else if(s==="hex"){let c=[ve(-.52,0,0),ve(-.33,0,-.3),ve(.33,0,-.3),ve(.52,0,0),ve(.33,0,.3),ve(-.33,0,.3)],h=new wt({color:10133932,metalness:1,roughness:.32});c.forEach((u,d)=>{let f=c[(d+1)%6],g=f.clone().sub(u),x=new je(new wn(.0165,.0165,g.length()+.02,24),h);x.position.copy(u).addScaledVector(g,.5),x.quaternion.setFromUnitVectors(ve(0,1,0),g.normalize()),x.castShadow=!0,e.add(x)}),[-1,1].forEach(u=>{let d=new je(new wn(Pn,Pn,.36,32),i);d.rotation.x=Math.PI/2,d.position.set(u*.31,0,0),d.castShadow=!0,e.add(d),n.repeat.set(5,14),[-1,1].forEach(f=>{let g=ve(u*.31,0,f*.18),x=ve(u*.355,0,f*.245),p=x.clone().sub(g),_=new je(new wn(Pn,Pn,p.length(),20),h);_.position.copy(g).addScaledVector(p,.5),_.quaternion.setFromUnitVectors(ve(0,1,0),p.normalize()),e.add(_)})}),a=.53}else{r(Pn,a*2,0,t),[-1,1].forEach(l=>{r(Pn+2e-4,.255,l*.27,i),r(Pn+2e-4,.2,l*.53,i)}),r(Pn+2e-4,.12,0,i);let o=new wt({color:2106412,metalness:.6,roughness:.6});[-1,1].forEach(l=>r(Pn+6e-4,.008,l*.405,o))}return[-1,1].forEach(o=>{r(.036,.03,o*(a+.012)),r(.0255,.3,o*(a+.17));let l=o<0?"#ff3b22":"#3fa9ff";[0,.056].forEach((c,h)=>{let u=h?.17:.215,d=new je(new wn(u,u,.05,72),[new wt({color:1777188,roughness:.62}),new wt({map:Ef(l),roughness:.6}),new wt({map:Ef(l),roughness:.6})]);d.rotation.z=Math.PI/2,d.position.x=o*(a+.056+c),d.castShadow=!0,e.add(d)})}),e}function oy(s,e,t){let n={dead:!1,step:0,t:0,play:!0,raf:0,last:0,wrong:!1},i;try{i=new gl({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return null}i.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),i.shadowMap.enabled=!0,i.shadowMap.type=Eo,i.toneMapping=qr,i.toneMappingExposure=1.02,i.domElement.style.cssText="position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block",s.appendChild(i.domElement);let r=new zi,a=new Ct(34,1,.02,12),o=new $s(i);r.environment=o.fromScene(new Tl,.04).texture,r.environmentIntensity=.42;let l=new Zi(16773604,2.3);l.position.set(.6,1.8,1.3),l.castShadow=!0,l.shadow.mapSize.set(1024,1024),Object.assign(l.shadow.camera,{left:-.8,right:.8,top:.6,bottom:-.6,near:.2,far:4}),l.shadow.bias=-4e-4,l.shadow.normalBias=.004,r.add(l);let c=new Hn(ts,1.5,4);c.position.set(-1,.3,-.5),r.add(c);let h=new Hn(2068479,2.2,4);h.position.set(1,.3,-.5),r.add(h);let u=new je(new Yi(6,6),new Ur({opacity:.45}));u.rotation.x=-Math.PI/2,u.position.y=-.36,u.receiveShadow=!0,r.add(u);let d=new bl(a,i.domElement);d.enablePan=!1,d.enableDamping=!0,d.minDistance=.28,d.maxDistance=2.6;let f=0;d.addEventListener("start",()=>{f=performance.now(),n.user=!0});let g=e.bar||"bar",x=e.dir==="press";r.add(ay(g));let p=g==="hex"?.31:e.x,_=new yt;r.add(_),_.scale.x=-1;let S=new yt;r.add(S);let A=[],T=x?ve(-.0035,.004,0):ve(-.001,-.016,0),w={over:[ve(0,0,-1),ve(0,1,0),ve(1,0,0)],under:[ve(0,0,1),ve(0,1,0),ve(-1,0,0)],neutral:[ve(1,0,0),ve(0,1,0),ve(0,0,1)]}[e.grip],b=new bt().setFromRotationMatrix(new Be().makeBasis(...w)),m=x?-.24:0,M=x||e.grip==="under"?-1:1,L=x?Math.PI+.16:e.lean!=null?e.lean:.42,C=g==="ez"?Math.atan2(.052,.12):0,O=[new yt,new yt];S.add(O[0]),_.add(O[1]);let F=new yt;r.add(F);let D=.105,z=-1,V=p-(e.grip==="neutral"?0:.045),Z=El(ve(-p,D,0),ve(p,D,0),.0022,ha);F.add(Z),[-1,1].forEach(We=>F.add(El(ve(We*p,.02,0),ve(We*p,D+.018,0),.0016,ha)));let H=ua(e.widthLabel,"#3fa9ff",.052);H.position.set(0,D+.055,0),F.add(H);let $=new yt;[-1,1].forEach(We=>$.add(El(ve(We*.2,-.16,0),ve(We*.2,.062,0),.0014,16777215)));let W=ua("SHOULDERS","#c9ced6",.03);W.position.set(0,-.12,.02),$.add(W),F.add($);let j=El(ve(0,-.13,0),ve(0,.33,0),.0022,bf),fe=ua("STRAIGHT WRIST","#3ddc84",.034),xe=ua("BENT WRIST","#ff3b22",.034),Ge=ua(e.badLabel||"NO THUMB = NO LOCK","#ff3b22",.025);[fe,xe,Ge].forEach(We=>r.add(We));function K(){let We=s.clientWidth,Pe=s.clientHeight;!We||!Pe||(i.setSize(We,Pe,!1),a.aspect=We/Pe,a.updateProjectionMatrix())}let ue=new ResizeObserver(K);ue.observe(s),K();let ye=[5.2,4.2,4.6,5.6,4.8,5.2],Re=x?-1:1,de=()=>Math.max(1,.82/a.aspect),Fe=e.grip==="under"?-1:1,ft=e.grip==="neutral",De=g==="ez"?.49:.66,Qe=[()=>[ve(0,.42,1.28).multiplyScalar(de()*(.62+p*1.5)),ve(0,x?-.01:.035,0)],()=>ft?[ve(p-.42,.12,.16),ve(p,.02,0)]:[ve(p+.24,x?.2:.04,x?-.42:.44*Fe),ve(p,x?-.02:.025,0)],()=>ft?[ve(p-.4,.1,-.2),ve(p,.02,0)]:[ve(p-.2,x?.12:-.05,x?-.44:.46*Fe),ve(p,x?-.015:.02,0)],()=>ft?[ve(p+.1,.2,.8),ve(p,.075,0)]:[ve(p-De,x?.02:.06,.14),ve(p,Re*.075,0)],()=>[ve(.5,.42,1.36).multiplyScalar(de()*(.7+p*1.1)),ve(0,Re*.05,0)],()=>ft?[ve(p-.4,.1,-.2),ve(p,.02,0)]:[ve(p-.2,x?.12:-.05,x?-.44:.46*Fe),ve(p,x?-.015:.02,0)]];iy().then(We=>{n.dead||(A=O.map(Pe=>{let ke=new kh(We,T);ke.g.position.set(-T.x,-T.y,0);let Ut=new yt;return Ut.quaternion.copy(new bt().setFromAxisAngle(ve(1,0,0),L)).multiply(b),Ut.add(ke.g),Pe.add(Ut),ke.sp=Ut,ke}),j.position.copy(A[0].arm.position),j.rotation.z=m,j.traverse(Pe=>{Pe.isMesh&&(Pe.material.depthTest=!1,Pe.renderOrder=5)}),A[0].g.add(j),n.ready=!0,s.setAttribute("data-ready","1"))}).catch(We=>{console.error(We),s.setAttribute("data-failed","1")});let ct=Qe[0]()[0].clone(),Ze=Qe[0]()[1].clone();a.position.copy(ct),d.target.copy(Ze);function Tt(We){let Pe=n.step,ke=n.t,Ut=ke/ye[Pe],Wt=p,N=0,zt=1,nt=1,at=0,se=!1,ht=0,Le=0,we=!1;if(Pe===0&&(Wt=Al(g==="hex"?p:.07,p,Bt((ke-.5)/1.8)),N=1-Bt((ke-2.4)/.8),zt=0,nt=0,ht=Bt((ke-.3)/.6)),Pe===1&&(N=1-Bt((ke-.4)/1.5),zt=0,nt=0),Pe===2&&(zt=Bt((ke-.5)/1.4),nt=Bt((ke-1.7)/1.1)),Pe===3){let U=Bt((ke-.8)/.7)*(1-Bt((ke-2.8)/.8));at=U*.8*M,we=U>.25,Le=Bt((ke-.2)/.5)}Pe===5&&(se=ke>1.2&&ke<3.9,nt=se?Bt((ke-1.2)/.6)*(1-Bt((ke-3.3)/.6)):ke<=1.2?1-Bt((ke-.6)/.6):Bt((ke-3.9)/.7),e.badBend&&(se=!1,nt=1,at=.8*M*Bt((ke-1)/.7)*(1-Bt((ke-3.4)/.8))),we=ke>1.2&&ke<3.7),O.forEach((U,Q)=>{U.position.set(g==="ez"?Al(.07,.155,Bt((Wt-.07)/(p-.07))):Wt,0,g==="ez"?.004:0),U.rotation.y=g==="ez"?C:0}),A.forEach(U=>{U.g.position.set(-T.x+N*.075,-T.y+N*.02,0),U.pose(zt,nt,m+at,se);let Q=we?1:0;U.k=Al(U.k||0,Q,.12),U.mat.emissive.setHex(ts),U.mat.emissiveIntensity=U.k*.2,U.bandMat.color.setHex(we?ts:ha),U.bandMat.emissive.setHex(we?ts:ha)}),O[1].visible=Pe!==3,F.visible=ht>.01||Pe===4,zh(Z,ha,Pe===4?.5:ht),H.material.opacity=Pe===4?.9:ht,W.material.opacity=Pe===4?0:ht*.9,zh($,null,Pe===4?0:ht*.55),j.visible=Pe===3,zh(j,we?ts:bf,Le),fe.visible=Pe===3&&!we&&ke>.3,xe.visible=Pe===3&&we||Pe===5&&we&&!!e.badBend,Ge.visible=Pe===5&&we&&!e.badBend,[fe,xe,Ge].forEach(U=>U.position.set(p,Pe===5?x?.085:-.1:Re*-.1,.02));let E=Qe[Pe](),y=1-Math.pow(.0025,We);n.user||(a.position.lerp(E[0],y),d.target.lerp(E[1],y),Pe!==0&&(a.position.x+=Math.sin(n.T*.7)*6e-4))}n.T=0;function pt(We){if(n.dead)return;let Pe=n.last?Math.min(.05,(We-n.last)/1e3):.016;n.last=We,n.T+=Pe,n.ready&&n.play&&(n.t+=Pe,n.t>=ye[n.step]&&Jt((n.step+1)%ye.length)),Tt(Pe),d.update(),i.render(r,a),n.raf=requestAnimationFrame(pt)}function Jt(We){n.step=We,n.t=0,n.user=!1,t&&t(We)}return window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(n.play=!1),n.raf=requestAnimationFrame(pt),{go:Jt,play(We){n.play=We},get playing(){return n.play},get step(){return n.step},test(We,Pe){n.play=!1,n.step=We,n.t=Pe,n.user=!1;for(let ke=0;ke<60;ke++)Tt(.05);d.update(),i.render(r,a)},end(){n.dead=!0,cancelAnimationFrame(n.raf),ue.disconnect(),d.dispose(),i.dispose(),o.dispose(),i.domElement.remove()}}}window.RS_FORM={mount:oy};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
